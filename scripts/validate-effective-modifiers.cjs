// Node.js 18.15+. See docs/DEVELOPMENT.md for snapshot inputs and exit codes.
const path = require('node:path');
const { isDeepStrictEqual, parseArgs } = require('node:util');
const { build, databases, display, numericPath, rawFields, readEntries, union, view } = require('./effective-modifiers.cjs');
const { snapshot } = require('./modifier-sources.cjs');
const { annotationFindings } = require('./modifier-annotations.cjs');

// Masked fields are structural differences. Equal subtrees can be skipped
// without evaluating arbitrary trigger or effect logic.
function maskedFields(oldGame, game, full) {
    if (!full?.mod || (!game.layers.length && !oldGame.layers.length)) return [];
    if (oldGame.layers.length > 1 || game.layers.length > 1 || oldGame.issues.length || game.issues.length) {
        const script = view => JSON.stringify(view.layers.map(layer => [layer.file, layer.node]));
        if (script(oldGame) === script(game) && String(oldGame.issues) === String(game.issues)) return [];
        return [{ kind: 'masked', path: '', reason: 'inspect layered Vanilla definition under full replacement' }];
    }
    const was = rawFields(oldGame.layers[0]?.node.children || []);
    const current = rawFields(game.layers[0]?.node.children || []);
    const replacement = rawFields(full.node.children);
    const result = [];
    for (const path of union(was.keys(), current.keys())) {
        const value = current.get(path);
        if (was.get(path) !== value && replacement.get(path) !== value) {
            result.push({ kind: 'masked', path, reason: 'full replacement may mask ' +
                (!current.has(path) ? 'removed' : was.has(path) ? 'modified' : 'added') +
                ' Vanilla field', baseFile: game.layers[0]?.file || oldGame.layers[0]?.file });
        }
    }
    return result;
}

// A trait weight is one script value. Compare its ordered operations before
// any appended mod factors, including every nested limit and comparison.
function weightDifference(inherited, injected) {
    if ([inherited, injected].some(nodes => nodes.length !== 1 || nodes[0].operator !== '=')) {
        return { level: 'REVIEW', reason: 'inspect repeated weight declarations or unexpected assignment operators' };
    }
    const operations = ([node]) => node.children ?? [{ key: 'value', operator: '=', value: node.value }];
    const base = operations(inherited), patch = operations(injected);
    if (base[0]?.key === 'value' && !patch.some(node => node.key === 'value')) {
        return { level: 'ERROR', reason: 'restore the missing inherited starting value before the weight factors' };
    }
    const index = base.findIndex((node, i) => !isDeepStrictEqual(node, patch[i]));
    if (index !== -1) {
        return { level: 'REVIEW',
            reason: `restore or account for inherited weight clause ${index + 1} (${base[index].key}) at its original position` };
    }
}

function traitWeightFindings(layers) {
    const findings = new Map();
    // character_traits.md specifies a default weight of 1 when the base omits it.
    let inherited = [{ key: 'weight', operator: '=', value: '1' }];
    let baseFile = layers[0]?.file;
    for (const layer of layers) {
        const weights = layer.node.children.filter(node => node.key === 'weight');
        if (!weights.length) continue;
        // The resolver starts the active layers with the full definition (also
        // for INJECT_OR_CREATE on a missing target). Later layers are injections.
        if (layer !== layers[0] && layer.mod) {
            const difference = weightDifference(inherited, weights);
            if (difference) {
                const signature = JSON.stringify([baseFile, inherited, layer.file, weights]);
                findings.set(signature, { ...difference, file: layer.file, baseFile });
            }
        }
        inherited = weights;
        baseFile = layer.file;
    }
    return findings;
}

function inspectPath(p, context) {
    const { old, now, oldGame, game, shadowChanged } = context;
    const was = old.at(p), cur = now.at(p);
    const vanillaChanged = oldGame.at(p).vanillaParts !== game.at(p).vanillaParts;
    const modChanged = was.modParts !== cur.modParts || shadowChanged;
    const changed = vanillaChanged || modChanged || was.total !== cur.total;
    const cause = vanillaChanged ? (modChanged ? 'Vanilla+Mod' : 'Vanilla') : (modChanged ? 'Mod' : 'unresolved');
    const converted = old.full?.mod && (!now.full?.mod || old.full.file !== now.full.file) &&
        now.injections.some(layer => layer.file === old.full.file || !old.injections.some(prior => prior.file === layer.file));
    const result = { path: p, level: 'REVIEW', existing: !changed, cause: changed ? cause : undefined,
        file: cur.added.at(-1)?.file || now.injections.at(-1)?.file || now.full?.file || old.full?.file,
        baseFile: now.full?.file };
    const fields = [...was.added, ...was.inherited, ...cur.added, ...cur.inherited];
    const removedOpaque = was.total === undefined && !cur.added.length && !cur.inherited.length;
    if (cur.total === undefined || removedOpaque) {
        if (!cur.added.length && fields.every(f => f.kind === 'flag')) return;
        const relevant = cur.added.length || (changed && (was.added.length || fields.some(f => f.modifier)));
        if (!relevant) return;
        const flag = cur.added.length && cur.inherited.length &&
            [...cur.added, ...cur.inherited].every(f => f.kind === 'flag' && f.value === cur.added[0].value);
        const raw = fields => fields.map(f => f.kind === 'opaque' ? f.summary : display(f.value)).join('+') || 'absent';
        return { ...result, kind: flag ? 'flag' : 'unsupported', existing: !changed,
            reason: flag ? 'redundant inherited Boolean flag' : 'unresolved field; inspect merge',
            rawBase: raw(cur.inherited), rawInjection: raw(cur.added) };
    }
    Object.assign(result, { vanilla: cur.vanilla, modBase: now.full?.mod ? cur.base : undefined,
        injected: cur.delta, effective: cur.total, previous: was.total,
        previousVanilla: oldGame.at(p).total, sourceVanilla: game.at(p).total });
    const base = cur.vanilla + cur.base;
    if (converted && was.total !== undefined && cur.total !== was.total) {
        // Concurrent upstream balance changes require an intent decision.
        return { ...result, kind: 'conversion', level: vanillaChanged ? 'REVIEW' : 'ERROR',
            requiredDelta: was.total - base, reason: 'full-to-injection conversion changed total' };
    }
    const duplicate = cur.added.find(field => base !== 0n && field.value === base);
    if (duplicate) return { ...result, existing: !changed, file: duplicate.file,
        kind: 'duplicate', reason: 'injection duplicates inherited contribution' };
    if (was.total !== cur.total) {
        return { ...result, kind: 'change', reason: 'effective contribution changed' };
    }
    if (vanillaChanged && oldGame.at(p).total !== game.at(p).total &&
        !context.maskedPaths.has(p) && context.numeric) {
        return { ...result, kind: 'change', reason: 'Vanilla contribution changed' };
    }
}

function compare(before, after, only, references = {}) {
    const findings = [];
    const uncertain = union(before.loaded.databaseIssues.keys(), after.loaded.databaseIssues.keys(),
        before.vanilla.databaseIssues.keys(), after.vanilla.databaseIssues.keys());
    for (const db of uncertain) {
        const was = union(before.loaded.databaseIssues.get(db) || [], before.vanilla.databaseIssues.get(db) || []);
        const now = union(after.loaded.databaseIssues.get(db) || [], after.vanilla.databaseIssues.get(db) || []);
        for (const issue of union(was, now)) findings.push({ id: db, kind: 'entry', level: 'REVIEW',
            existing: was.has(issue) && now.has(issue), reason: 'database comparison unavailable: ' + issue });
    }
    if (uncertain.has('modifier_type_definitions')) return findings;
    const ids = [...union(before.modIds, after.modIds)].filter(id =>
        !id.startsWith('modifier_type_definitions/') && (!only || id.endsWith('/' + only) || id === only));
    if (only && !ids.length) throw new Error('No matching scoped Mod definition: ' + only);
    for (const id of ids) {
        if (uncertain.has(id.slice(0, id.lastIndexOf('/')))) continue;
        const [old, now, oldGame, game] = [before.loaded, after.loaded, before.vanilla, after.vanilla]
            .map(index => view(index.definitions.get(id), index.types));
        for (const issue of now.issues) {
            findings.push({ id, kind: 'entry', level: 'REVIEW', existing: old.issues.includes(issue), reason: issue });
        }
        for (const [path, files] of now.invalidBooleans) {
            for (const file of files) {
                findings.push({ id, path, file, kind: 'invalid-boolean', level: 'ERROR',
                    existing: old.invalidBooleans.get(path)?.has(file) === true,
                    reason: 'Boolean modifier only accepts yes (found no)' });
            }
        }
        if (now.issues.length) continue;
        const masked = maskedFields(oldGame, game, now.full);
        for (const row of masked) {
            const was = old.at(row.path), cur = now.at(row.path);
            const numeric = numericPath(id, row.path, after.loaded.types) && cur.total !== undefined;
            findings.push({ ...row, id, level: 'REVIEW', existing: false, file: now.full.file,
                ...(numeric ? { effective: cur.total, previous: was.total, vanilla: cur.vanilla,
                    modBase: cur.base, injected: cur.delta, previousVanilla: oldGame.at(row.path).total,
                    sourceVanilla: game.at(row.path).total,
                    cause: was.modParts === cur.modParts ? 'Vanilla' : 'Vanilla+Mod' } : {}) });
        }
        const priorAnnotations = annotationFindings(id, old, oldGame, before.loaded.types, references.before);
        for (const [signature, row] of annotationFindings(id, now, game, after.loaded.types, references.after)) {
            findings.push({ ...row, id, existing: priorAnnotations.has(signature) });
        }
        const shadowChanged = [...oldGame.layers, ...game.layers].some(layer =>
            before.modFiles.has(layer.file) !== after.modFiles.has(layer.file));
        const maskedPaths = new Set(masked.map(row => row.path));
        const context = { old, now, oldGame, game, shadowChanged, maskedPaths };
        const sourcePaths = [...union(oldGame.paths, game.paths)].filter(p => numericPath(id, p, after.loaded.types));
        for (const p of union(now.paths, old.paths, sourcePaths)) {
            if (now.invalidBooleans.has(p)) continue;
            if (id.startsWith('character_traits/') && p === 'weight') {
                const prior = traitWeightFindings(old.layers);
                for (const [signature, row] of traitWeightFindings(now.layers)) {
                    findings.push({ ...row, id, path: p, kind: 'trait-weight', existing: prior.has(signature) });
                }
                continue;
            }
            const row = inspectPath(p, { ...context, numeric: numericPath(id, p, after.loaded.types) });
            if (row) findings.push({ ...row, id });
        }
    }
    return findings;
}

function details(row) {
    const parts = [];
    if (row.effective !== undefined) {
        parts.push('Vanilla=' + display(row.vanilla), 'Vanilla-source=' + display(row.previousVanilla) + ' -> ' + display(row.sourceVanilla));
        if (row.modBase !== undefined) parts.push('mod-base=' + display(row.modBase));
        parts.push('injected=' + display(row.injected), 'effective=' + display(row.effective), 'previous=' + display(row.previous));
        if (row.requiredDelta !== undefined) parts.push('delta-to-preserve=' + display(row.requiredDelta));
    } else if (row.rawBase !== undefined) {
        parts.push('base=' + row.rawBase, 'injected=' + row.rawInjection, 'effective=?');
    }
    if (row.annotation) parts.push('annotation=' + row.annotation, 'documented=' + display(row.documented), 'observed=' + display(row.observed));
    if (row.cause) parts.push('change=' + row.cause);
    if (row.baseFile) parts.push('base-file=' + row.baseFile);
    return parts.join(' ');
}

const ascii = value => String(value).replace(/[^\x20-\x7e]/g, c => '\\u' + c.charCodeAt(0).toString(16).padStart(4, '0'));
function print(findings, all) {
    console.log('Scope: shared src/common, supported modifier paths and injected character trait weights (see docs/DEVELOPMENT.md).');
    // Put actionable arithmetic ahead of opaque fields in the bounded preview.
    const priority = ['entry', 'invalid-boolean', 'trait-weight', 'conversion', 'duplicate', 'flag', 'annotation', 'change', 'masked', 'unsupported'];
    for (const existing of [false, true]) for (const level of ['ERROR', 'REVIEW', 'DOC_MISMATCH']) {
        const rows = findings.filter(row => row.existing === existing && row.level === level)
            .sort((a, b) => priority.indexOf(a.kind) - priority.indexOf(b.kind));
        const kinds = new Map();
        for (const row of rows) kinds.set(row.kind, (kinds.get(row.kind) || 0) + 1);
        const counts = [...kinds].map(([kind, count]) => count + ' ' + kind).join(', ');
        console.log((existing ? 'Existing ' : 'New/changed ') + level + ': ' + rows.length + (counts ? ' (' + counts + ')' : ''));
        for (const row of rows.slice(0, all ? Infinity : 5)) {
            console.log(ascii('  ' + row.id + (row.path ? '/' + row.path : '') + ' [' + (row.file || 'no active file') + (row.line ? ':' + row.line : '') +
                '] ' + row.reason + ' | ' + details(row)));
        }
        if (!all && rows.length > 5) console.log('  ... use --definition ID or --all');
    }
}

function main() {
    const options = Object.fromEntries(['vanilla', 'vanilla-ref', 'old-vanilla', 'old-vanilla-ref', 'mod-base',
        'mod-head', 'definition', 'upstream', 'upstream-ref', 'old-upstream-ref', 'upstream-file'].map(key => [key, { type: 'string' }]));
    options.all = options['legacy-base'] = { type: 'boolean' };
    const { values: args } = parseArgs({ options });
    if (!args.vanilla || !args['mod-base']) throw new Error('Required: --vanilla PATH --mod-base REF (see docs/DEVELOPMENT.md)');
    const repo = path.resolve(__dirname, '..');
    const cache = new Map();
    function load(dir, ref, mod = false) {
        const key = JSON.stringify([path.resolve(dir), ref, mod]);
        if (!cache.has(key)) {
            const { files } = snapshot(dir, ref, databases, mod);
            cache.set(key, { entries: readEntries(files, mod) });
        }
        return cache.get(key);
    }
    const game = load(args.vanilla, args['vanilla-ref'] || 'WORKTREE');
    const oldGame = args['old-vanilla'] || args['old-vanilla-ref'] ?
        load(args['old-vanilla'] || args.vanilla, args['old-vanilla-ref'] || 'WORKTREE') : game;
    const oldMod = load(repo, args['mod-base'], true);
    const mod = load(repo, args['mod-head'] || 'WORKTREE', true);
    // An upstream reference must be explicitly identified by the maintainer.
    // The selected source revision must contain the original same-path file.
    const upstreamOptions = ['upstream', 'upstream-ref', 'old-upstream-ref', 'upstream-file'];
    let references = {};
    if (upstreamOptions.some(key => args[key])) {
        if (!args['upstream-ref'] || !args['upstream-file'] ||
            [args['upstream-ref'], args['old-upstream-ref']].includes('WORKTREE')) {
            throw new Error('Upstream verification requires a Git --upstream-ref REF and --upstream-file common/...txt');
        }
        function reference(ref) {
            const file = args['upstream-file'];
            const entries = load(args.upstream || repo, ref, !args.upstream).entries;
            if (!entries.has(file)) throw new Error('Missing selected upstream file: ' + file + ' at ' + ref);
            return new Map([[file, { index: build(new Map([[file, entries.get(file)]]), new Map()).vanilla,
                label: (args.upstream || 'mod Git history') + '@' + ref }]]);
        }
        references = { before: reference(args['old-upstream-ref'] || args['upstream-ref']),
            after: reference(args['upstream-ref']) };
    }
    const findings = compare(build(oldGame.entries, oldMod.entries, args['legacy-base']), build(game.entries, mod.entries),
        args.definition, references);
    print(findings, args.all);
    return findings.some(row => !row.existing && row.level === 'ERROR') ? 1 : 0;
}

if (require.main === module) {
    try { process.exitCode = main(); }
    catch (err) { console.error('INPUT ERROR: ' + ascii(err.message)); process.exitCode = 2; }
}
module.exports = { compare };
