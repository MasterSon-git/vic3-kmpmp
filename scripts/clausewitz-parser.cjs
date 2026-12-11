const assert = require('node:assert/strict');

// Tokens retain offsets so quoted strings and comments cannot masquerade as code.
function tokens(source) {
    const pattern = /#[^\r\n]*|"(?:\\.|[^"\\])*"|[{}]|[=<>!?]+|[^\s{}=<>!?#"\uFEFF]+/g;
    return [...source.matchAll(pattern)].filter(match => !match[0].startsWith('#'))
        .map(match => ({ value: match[0], offset: match.index }));
}
// Source metadata must not participate in semantic tree equality (e.g. trait weights).
const locations = new WeakMap();
function location(node) { return locations.get(node); }

function parse(source) {
    const starts = [0, ...[...source.matchAll(/\r\n|\r|\n/g)].map(match => match.index + match[0].length)];
    function locate(node, value) {
        const end = value.offset + value.value.length;
        let lo = 0, hi = starts.length;
        while (lo + 1 < hi) {
            const mid = (lo + hi) >>> 1;
            if (starts[mid] <= end) lo = mid;
            else hi = mid;
        }
        const tail = source.slice(end, starts[lo + 1] ?? source.length);
        const comment = /^[ \t]*(#[^\r\n]*)[\r\n]*$/.exec(tail)?.[1];
        locations.set(node, { line: lo + 1, comment });
    }
    const input = tokens(source);
    let position = 0;
    function block(nested = false) {
        const entries = [];
        while (position < input.length) {
            const token = input[position++];
            if (token.value === '}') {
                assert(nested, `Unexpected closing brace at ${token.offset}`);
                return entries;
            }
            if (token.value === '{') {
                entries.push({ key: '', children: block(true) });
                continue;
            }
            const node = { key: token.value };
            if (/^[=<>!?]+$/.test(input[position]?.value || '')) {
                node.operator = input[position++].value;
                const value = input[position++];
                assert(value, `Missing value for ${node.key}`);
                node.value = value.value;
                if (node.value === '{') node.children = block(true);
                else locate(node, value);
            }
            entries.push(node);
        }
        assert(!nested, 'Unclosed block');
        return entries;
    }
    return block();
}

module.exports = { tokens, parse, location };
