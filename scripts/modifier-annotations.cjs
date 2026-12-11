const { location } = require('./clausewitz-parser.cjs');
const { fixed, numericPath, view } = require('./effective-modifiers.cjs');

// The first value is the annotation; later explanatory prose is not a value.
// A terminal sentence dot is allowed, but dates and longer expressions are not.
function annotation(comment) {
    const match = /^# kmpmp:\s*(total|vanilla|upstream)\s*=\s*(.*)$/.exec(comment || '');
    if (!match) return;
    const value = /^([+-]?(?:\d+(?:\.\d+)?|\.\d+))(?=$|\s|[.(#])/.exec(match[2]);
    if (!value || /^\.\d/.test(match[2].slice(value[0].length))) return { name: match[1] };
    return { name: match[1], value: fixed(value[1]), raw: value[1], tail: match[2].slice(value[0].length) };
}

// Only a unique literal at the matching active source path is a reference.
// Do not compare a new definition to a template, or an adapted file to itself.
function referenceAt(source, path) {
    const row = source.at(path);
    if (row.total === undefined || row.inherited.length !== 1 || row.inherited[0].kind !== 'number') return;
    return { value: row.total, file: row.inherited[0].file };
}

function annotationFindings(id, resolved, vanilla, types, references = new Map()) {
    const findings = new Map();
    if (resolved.issues.length) return findings;
    const occurrences = new Map();
    for (const [index, layer] of resolved.layers.entries()) {
        if (!layer.mod) continue;
        function visit(nodes, parent = '') {
            for (const node of nodes) {
                const path = parent ? parent + '/' + node.key : node.key;
                if (node.children) { visit(node.children, path); continue; }
                if (!numericPath(id, path, types) || node.operator !== '=') continue;
                const loc = location(node);
                const note = annotation(loc?.comment);
                const field = layer.fields.get(path);
                const total = resolved.at(path);
                const exact = field?.kind === 'number' && field.nodes[0] === node && total.total !== undefined;
                const inherited = index > 0 && resolved.layers.slice(0, index)
                    .some(prior => prior.fields.get(path)?.kind === 'number');
                const key = JSON.stringify([layer.file, layer.mode, path]);
                const ordinal = occurrences.get(key) || 0;
                occurrences.set(key, ordinal + 1);
                function report(level, name, reason, documented, observed, baseFile) {
                    const row = { path, file: layer.file, line: loc?.line, kind: 'annotation', level,
                        annotation: name, reason, documented, observed, baseFile };
                    // Line shifts and unrelated comments must not turn old findings into new ones.
                    const signature = JSON.stringify([key, ordinal, level, name, reason,
                        String(documented), String(observed), baseFile, node.value]);
                    findings.set(signature, row);
                }
                // Nonnumeric vanilla/upstream annotations are outside numeric validation.
                if (note && note.value === undefined && note.name !== 'total') continue;
                if (!exact) {
                    if (note) report('REVIEW', note.name, 'annotation cannot be verified at an ambiguous modifier path',
                        note.value, undefined, layer.file);
                    continue;
                }
                if (inherited && !layer.mode.includes('REPLACE') && note?.name !== 'total') {
                    report('DOC_MISMATCH', 'total', 'missing required inherited modifier total', undefined,
                        total.total, total.inherited[0]?.file || total.added[0]?.file);
                }
                if (!note) continue;
                if (note.name === 'total') {
                    if (note.value === undefined) {
                        report('DOC_MISMATCH', 'total', 'missing verifiable numeric total', undefined,
                            total.total, total.inherited[0]?.file || total.added[0]?.file);
                    } else if (note.value !== total.total) {
                        report('DOC_MISMATCH', 'total', 'documented total differs from active effective contribution',
                            note.value, total.total, total.inherited[0]?.file || total.added[0]?.file);
                    }
                    continue;
                }
                const supplied = note.name === 'upstream' ? references.get(layer.file) : undefined;
                const source = note.name === 'vanilla' ? vanilla :
                    supplied && view(supplied.index.definitions.get(id), types);
                const ref = source && referenceAt(source, path);
                // Explicit historical/template labels are not current same-key references.
                if (!ref || /^\s*(?:\(|from\s+)(?:historical|template|old\s+vanilla|vanilla\s+\d)/i.test(note.tail || '')) {
                    report('REVIEW', note.name, note.name === 'upstream' ?
                        'upstream source/version not identified at this path' : 'current same-key Vanilla reference unavailable or qualified',
                        note.value, undefined, supplied?.label);
                } else if (ref.value !== note.value) {
                    report('DOC_MISMATCH', note.name, 'documented reference differs from selected source',
                        note.value, ref.value, ref.file + (supplied ? ' @ ' + supplied.label : ''));
                }
            }
        }
        visit(layer.node.children);
    }
    return findings;
}

module.exports = { annotationFindings };
