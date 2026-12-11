const test = require('node:test');
const assert = require('node:assert/strict');
const { build, display, readEntries } = require('./effective-modifiers.cjs');
const { compare } = require('./validate-effective-modifiers.cjs');

// Fixtures go through the script parser, file overlay, entry resolution and diff.
function snapshot(game, mod) {
    const read = (sources, isMod) => readEntries(new Map(Object.entries(sources)
        .map(([file, text]) => ['common/' + file + '.txt', text])), isMod);
    return build(read(game, false), read(mod, true));
}
function one(db, game, mod) {
    return snapshot({ [db + '/00_game']: game }, { [db + '/zz_patch']: mod });
}
const field = (rows, path) => rows.find(row => row.path === path);
const values = row => [row.vanilla, row.injected, row.effective, row.previous].map(display);
const gameplay = rows => rows.filter(row => row.kind !== 'annotation');
const docs = rows => rows.filter(row => row.kind === 'annotation');

test('trait weight injections retain the starting value and ordered inherited conditions', () => {
    const first = 'if = { limit = { share >= 0.20 } multiply = 5 }';
    const second = 'if = { limit = { is_general = yes } multiply = 10 }';
    const extra = 'if = { limit = { has_trait = engineer } multiply = 20 }';
    const base = 'value = 2 ' + first + ' ' + second;
    const state = (inherited, injected) => one('character_traits',
        `gunner = { weight = { ${inherited} } }`, `INJECT:gunner = { weight = { ${injected} } }`);
    const correct = state(base, base + ' ' + extra);
    const broken = state(base, extra);
    const [error] = compare(correct, broken);
    assert.equal(error.id, 'character_traits/gunner');
    assert.equal(error.path, 'weight');
    assert.equal(error.file, 'common/character_traits/zz_patch.txt');
    assert.equal(error.level, 'ERROR');
    assert.match(error.reason, /missing inherited starting value/);
    assert.equal(compare(broken, broken)[0].existing, true);
    assert.deepEqual(compare(broken, correct), []);

    for (const incomplete of ['value = 2', 'value = 2 ' + second + ' ' + first, base.replace('>=', '>')]) {
        const [finding] = compare(correct, state(base, incomplete + ' ' + extra));
        assert.equal(finding.level, 'REVIEW');
        assert.match(finding.reason, /inherited weight clause/);
        assert.equal(finding.existing, false);
    }
    for (const updated of [base + ' ' + first, base.replace('multiply = 10', 'multiply = 12')]) {
        const [drift] = compare(correct, state(updated, base + ' ' + extra));
        assert.equal(drift.kind, 'trait-weight');
        assert.equal(drift.baseFile, 'common/character_traits/00_game.txt');
        assert.equal(drift.existing, false);
        assert.deepEqual(compare(correct, state(updated, updated + ' ' + extra)), []);
    }
});

test('trait weight checks follow active layers and compare scalar and implicit bases', () => {
    const game = { 'character_traits/00_game': 'gunner = { weight = 5 } other = {}' };
    const mod = { 'character_traits/aa_first':
        'TRY_INJECT:gunner = { weight = { value = 5 multiply = 2 } } INJECT:other = { weight = { value = 1 } }' };
    const clean = snapshot(game, mod);
    assert.deepEqual(compare(clean, clean), []);
    const broken = snapshot(game, { ...mod, 'character_traits/zz_last':
        'INJECT_OR_CREATE:gunner = { weight = 5 } INJECT_OR_CREATE:new_trait = { weight = 2 }' });
    const rows = compare(clean, broken);
    assert.equal(rows.length, 1);
    const [row] = rows;
    assert.equal(row.file, 'common/character_traits/zz_last.txt');
    assert.equal(row.baseFile, 'common/character_traits/aa_first.txt');
    assert.match(row.reason, /clause 2 \(multiply\)/);
    const replaced = snapshot(game, { ...mod, 'character_traits/zz_last':
        'INJECT:gunner = { weight = 2 } REPLACE:gunner = { weight = 3 }' });
    assert.deepEqual(compare(broken, replaced), []);
    const patch = 'INJECT_OR_CREATE:gunner = { weight = { multiply = 2 } }';
    const [newTarget] = compare(one('character_traits', '', patch), one('character_traits', 'gunner = {}', patch));
    assert.equal(newTarget.level, 'ERROR');
    assert.equal(newTarget.existing, false);
});

test('#666: duplicate socialist hostility; removing the injected 50 restores the inherited total', () => {
    const p = 'modifier/hostility';
    const game = 'law = { modifier = { hostility = 50 } }';
    const correct = one('laws', game, 'INJECT:law = { modifier = { tax = 0.25 } }');
    const broken = one('laws', game, 'INJECT:law = { modifier = { tax = 0.25 hostility = 50 } }');
    const suspect = field(gameplay(compare(correct, broken)), p);
    assert.equal(suspect.kind, 'duplicate');
    assert.deepEqual(values(suspect), ['50', '50', '100', '50']);
    assert.equal(suspect.level, 'REVIEW');
    assert.equal(field(docs(compare(correct, broken)), p).level, 'DOC_MISMATCH');
    const fixed = field(gameplay(compare(broken, correct)), p);
    assert.equal(fixed.level, 'REVIEW');
    assert.deepEqual(values(fixed), ['50', '0', '50', '100']);
    assert.equal(field(gameplay(compare(broken, broken)), p).existing, true);
});

test('#688: copying newly inherited law and technology fields, including a Boolean', () => {
    const cases = [
        ['laws', 'law_council_republic', 'country_other_country_socialist_government_hostility_impact_add', '50'],
        ['technology/technologies', 'electric_telegraph', 'country_war_support_casualties_mult', '-0.25'],
        ['technology/technologies', 'war_propaganda', 'country_war_support_battles_increase_mult', '0.25'],
        ['technology/technologies', 'psychiatry', 'country_infamy_generation_mult', '-0.05'],
        ['technology/technologies', 'nationalism', 'country_homeland_infamy_reduction_bool', 'yes'],
    ];
    for (const [db, id, key, value] of cases) {
        const block = id + ' = { modifier = { ' + key + ' = ' + value + ' } }';
        const original = 'INJECT:' + id + ' = { modifier = { local_bonus = 1 } }';
        const old = one(db, id + ' = {}', original);
        const bad = one(db, block, 'INJECT:' + block.replace('modifier = {', 'modifier = { local_bonus = 1'));
        const good = one(db, block, original);
        const row = field(gameplay(compare(old, bad)), 'modifier/' + key);
        assert.equal(row.kind, value === 'yes' ? 'flag' : 'duplicate');
        assert.equal(row.cause, 'Vanilla+Mod');
        if (value === 'yes') assert.equal(row.effective, undefined);
        else assert.equal(Number(display(row.effective)), Number(value) * 2);
        assert.ok(compare(good, good).length === 0);
    }
});

test('#691: reject literal no only for registered Boolean types in active modifier lists', () => {
    const game = {
        'modifier_type_definitions/00_types': 'customs_union = { boolean = yes } numeric_bool = {}',
        'power_bloc_principles/00_game': 'market = { power_bloc_modifier = { customs_union = yes } }',
    };
    const patch = 'power_bloc_principles/zz_patch';
    const state = script => snapshot(game, { [patch]: script });
    const clean = state('');
    const bad = state(`INJECT:market = {
        power_bloc_modifier = { customs_union = no numeric_bool = no unknown_bool = no }
        member_modifier = { customs_union = yes }
        ai_weight = { customs_union = no }
    }`);
    const errors = (before, after) => compare(before, after).filter(row => row.level === 'ERROR');
    const introduced = errors(clean, bad);
    assert.equal(introduced.length, 1);
    const [error] = introduced;
    assert.equal(error.path, 'power_bloc_modifier/customs_union');
    assert.equal(error.file, 'common/' + patch + '.txt');
    assert.match(error.reason, /only accepts yes/);
    assert.equal(error.existing, false);
    assert.equal(errors(bad, bad)[0].existing, true);

    const full = state(`REPLACE:market = {
        member_modifier = { customs_union = no }
        member_modifier = { bonus = 0.5 }
    }`);
    assert.equal(errors(clean, full)[0].path, 'member_modifier/customs_union');
    const fixed = state('INJECT:market = { power_bloc_modifier = { customs_union = no } } REPLACE:market = {}');
    assert.deepEqual(errors(bad, fixed), []);
});

test('#667: convert a full replacement to a delta; preserve the former total', () => {
    const game = { 'static_modifiers/00_game': 'in_default = { building_throughput_add = -0.50 }',
        'modifier_type_definitions/00_types': 'building_throughput_add = {}' };
    const state = (mode, n) => snapshot(game, { 'static_modifiers/zz_mod':
        mode + ':in_default = { building_throughput_add = ' + n + ' }' });
    const old = state('REPLACE', -0.4), bad = state('INJECT', -0.1), good = state('INJECT', 0.1);
    const [row] = gameplay(compare(old, bad));
    assert.equal(row.kind, 'conversion');
    assert.equal(row.level, 'ERROR');
    assert.deepEqual(values(row), ['-0.5', '-0.1', '-0.6', '-0.4']);
    assert.equal(display(row.requiredDelta), '0.1');
    assert.deepEqual(gameplay(compare(old, good)), []);
});

test('#606: outdated Rayon baseline; keep recipients, scaling and changed upstream intent distinct', () => {
    const pm = (mode, wood) => mode + 'pm_rayon = { building_modifiers = { workforce_scaled = { wood = ' + wood +
        ' } level_scaled = { wood = 2 } } state_modifiers = { workforce_scaled = { wood = 7 } } }';
    const old = one('production_methods', pm('', 40), pm('REPLACE:', 20));
    const bad = one('production_methods', pm('', 10),
        'INJECT:pm_rayon = { building_modifiers = { workforce_scaled = { wood = -20 } } }');
    const [row] = gameplay(compare(old, bad));
    assert.equal(row.kind, 'conversion');
    assert.equal(row.level, 'REVIEW');
    assert.equal(row.path, 'building_modifiers/workforce_scaled/wood');
    assert.deepEqual(values(row), ['10', '-20', '-10', '20']);
    const good = one('production_methods', pm('', 10), '');
    assert.equal(field(gameplay(compare(old, good)), row.path).level, 'REVIEW');
});

test('#606: distinguish a wrong Bloc delta from a retained inherited discount', () => {
    const game = 'exploit = { power_bloc_modifier = { cohesion = -20 } } foreign = { member_modifier = { cost = -0.5 } }';
    const state = mod => one('power_bloc_principles', game, mod);
    const old = state('REPLACE:exploit = { power_bloc_modifier = { cohesion = -10 } } REPLACE:foreign = { member_modifier = { cost = -0.5 } }');
    const bad = state('INJECT:exploit = { power_bloc_modifier = { cohesion = -10 } } INJECT:foreign = { member_modifier = { cost = -0.5 } }');
    const good = state('INJECT:exploit = { power_bloc_modifier = { cohesion = 10 } } INJECT:foreign = {}');
    const rows = gameplay(compare(old, bad));
    assert.deepEqual(rows.map(row => [row.level, display(row.effective), display(row.requiredDelta)]),
        [['ERROR', '-30', '10'], ['ERROR', '-1', '0']]);
    assert.deepEqual(gameplay(compare(old, good)), []);
});

test('supply capacity: deliberate balance change is REVIEW, stale annotation is separate', () => {
    const ship = (bonus, total) => one('ship_types', 'supply = { modifier = { capacity = 500 } }',
        'INJECT:supply = { modifier = { capacity = ' + bonus + ' # kmpmp: total = ' + total + '\n } }');
    const correct = ship(500, 1000), wrong = ship(400, 1000);
    assert.equal(gameplay(compare(correct, correct))[0].kind, 'duplicate');
    assert.deepEqual(docs(compare(correct, correct)), []);
    const [regression] = gameplay(compare(correct, wrong));
    assert.equal(regression.level, 'REVIEW');
    assert.deepEqual(values(regression), ['500', '400', '900', '1000']);
    assert.equal(docs(compare(correct, wrong))[0].level, 'DOC_MISMATCH');
    assert.equal(docs(compare(wrong, wrong))[0].existing, true);
    assert.deepEqual(compare(wrong, ship(400, 900)), []);
});

test('unchanged injection with a Vanilla-only change, including a newly inherited key', () => {
    const mod = 'TRY_INJECT:option = { unit_modifier = { strength = 2 extra = 3 } upkeep_modifier = { strength = 5 } }';
    const state = body => one('mobilization_options', 'option = { unit_modifier = { ' + body + ' } }', mod);
    const rows = gameplay(compare(state('strength = 4'), state('strength = 8 extra = 3')));
    assert.deepEqual(values(field(rows, 'unit_modifier/strength')), ['8', '2', '10', '6']);
    assert.equal(field(rows, 'unit_modifier/extra').kind, 'duplicate');
    assert.ok(rows.every(row => row.cause === 'Vanilla'));
    assert.equal(rows.length, 2);
});

test('all six modes obey their missing-target behavior; replacement resets earlier injections', () => {
    const state = (mode, game = '') => one('laws', game, mode + ':law = { modifier = { x = 2 } }');
    const empty = one('laws', '', '');
    for (const mode of ['TRY_INJECT', 'TRY_REPLACE']) assert.deepEqual(compare(empty, state(mode)), []);
    for (const mode of ['INJECT', 'REPLACE']) assert.equal(compare(empty, state(mode))[0].kind, 'entry');
    for (const mode of ['INJECT_OR_CREATE', 'REPLACE_OR_CREATE']) {
        assert.equal(compare(empty, state(mode))[0].level, 'REVIEW');
    }
    const game = { 'laws/00_game': 'law = { modifier = { x = 10 } }' };
    for (const mode of ['REPLACE', 'TRY_REPLACE', 'REPLACE_OR_CREATE']) {
        const after = snapshot(game, { 'laws/aa_first': 'TRY_INJECT:law = { modifier = { x = 8 } }',
            'laws/bb_last': mode + ':law = { modifier = { x = 2 } }' });
        assert.equal(field(gameplay(compare(empty, after)), 'modifier/x').effective, 2000000n);
    }
});

test('same-file shadow and bundled upstream bases, including a KMPMP-only path', () => {
    const game = { 'power_bloc_principles/00_base': 'bloc = { leader_modifier = { x = 90 } }' };
    const bundled = { 'power_bloc_principles/00_base': 'bloc = { member_modifier = { x = 4 } }' };
    const patched = { ...bundled, 'power_bloc_principles/zz_patch':
        'INJECT:bloc = { member_modifier = { x = 4 } leader_modifier = { x = 4 } institution_modifier = { x = 4 } }' };
    const rows = gameplay(compare(snapshot(game, bundled), snapshot(game, patched)));
    const duplicate = field(rows, 'member_modifier/x');
    assert.deepEqual(values(duplicate), ['0', '4', '8', '4']);
    assert.equal(display(duplicate.modBase), '4');
    assert.equal(duplicate.baseFile, 'common/power_bloc_principles/00_base.txt');
    assert.ok(rows.filter(row => row.kind === 'duplicate').length === 1);
    assert.equal(display(field(rows, 'institution_modifier/x').effective), '4');
});

test('identify a copied contribution among several injections and respect definition identity', () => {
    const game = { 'laws/00_game': 'law = { modifier = { x = 50 } } other = { modifier = { y = 50 } }' };
    const original = { 'laws/aa_patch': 'INJECT:law = { modifier = { x = 2 } }' };
    const after = { ...original, 'laws/zz_patch': 'TRY_INJECT:law = { modifier = { x = 50 y = 50 } }' };
    const rows = gameplay(compare(snapshot(game, original), snapshot(game, after)));
    assert.equal(field(rows, 'modifier/x').kind, 'duplicate');
    assert.deepEqual(values(field(rows, 'modifier/x')), ['50', '52', '102', '52']);
    assert.equal(field(rows, 'modifier/x').file, 'common/laws/zz_patch.txt');
    assert.deepEqual(values(field(rows, 'modifier/y')), ['0', '50', '50', '0']);
});

test('review masked nested fields, opaque effects, repeated containers and nonliteral values', () => {
    const mod = 'REPLACE:law = { modifier = { tax = 1 } }';
    const old = one('laws', 'law = { modifier = { tax = 1 } }', mod);
    const newer = one('laws', 'law = { modifier = { tax = 2 } effect = { add = x add = y } }', mod);
    const masked = compare(old, newer);
    assert.deepEqual(masked.map(row => row.path).sort(), ['effect/add', 'modifier/tax']);
    assert.ok(masked.every(row => row.kind === 'masked'));
    const ambiguous = one('laws', 'law = { modifier = { tax = 3 } modifier = { tax = 7 } }',
        'INJECT:law = { modifier = { tax = 2 } weight = { value = 8 } ordinary = 3 }');
    const opaque = compare(old, ambiguous);
    for (const p of ['modifier/tax', 'weight', 'ordinary']) {
        assert.equal(field(opaque, p).kind, 'unsupported');
        assert.equal(field(opaque, p).effective, undefined);
    }
    const expression = one('laws', 'law = { modifier = { tax = @rate } }', 'INJECT:law = { modifier = { tax = 2 } }');
    assert.equal(field(compare(old, expression), 'modifier/tax').kind, 'unsupported');
    const conditional = one('laws', 'law = { modifier = { tax = 3 if = { tax = 1 } } }',
        'INJECT:law = { modifier = { tax = 2 } }');
    assert.equal(field(compare(old, conditional), 'modifier/tax').effective, undefined);
});

test('unexpanded includes prevent claiming a total for the affected definition or database', () => {
    const patch = 'INJECT:law = { modifier = { tax = 2 } }';
    const old = one('laws', 'law = { modifier = { tax = 2 } }', patch);
    for (const game of ['law = { inline_script = law_base }', 'inline_script = law_database']) {
        const [row] = compare(old, one('laws', game, patch));
        assert.equal(row.level, 'REVIEW');
        assert.equal(row.kind, 'entry');
        assert.equal(row.effective, undefined);
    }
});

test('Vanilla drift, comment-only repair, and missing versus new-only totals', () => {
    const state = (base, comment) => one('laws', 'law = { modifier = { x = ' + base + ' } }',
        'INJECT:law = { modifier = { x = -0.5 ' + comment + '\n new_bonus = 2 } }');
    const old = state(1, '# kmpmp: total = 0.5');
    const stale = state(1.2, '# kmpmp: total = 0.5');
    const good = state(1.2, '# kmpmp: total = 0.7. Explanation.');
    const [change] = gameplay(compare(old, stale));
    assert.equal(change.cause, 'Vanilla');
    assert.deepEqual(values(change), ['1.2', '-0.5', '0.7', '0.5']);
    assert.deepEqual([change.previousVanilla, change.sourceVanilla].map(display), ['1', '1.2']);
    const [mismatch] = docs(compare(old, stale));
    assert.equal(mismatch.level, 'DOC_MISMATCH');
    assert.equal(mismatch.existing, false);
    assert.equal(mismatch.line, 1);
    assert.deepEqual(compare(stale, good), []);
    const [missing] = docs(compare(good, state(1.2, '')));
    assert.equal(missing.annotation, 'total');
    assert.match(missing.reason, /missing required/);
    const [nonnumeric] = docs(compare(good, state(1.2, '# kmpmp: vanilla = unknown')));
    assert.equal(nonnumeric.level, 'DOC_MISMATCH');
    assert.match(nonnumeric.reason, /missing required/);
    const [changedComment] = docs(compare(stale, state(1.2, '# kmpmp: total = 0.6')));
    assert.equal(changedComment.existing, false);
    assert.equal(docs(compare(stale, stale))[0].existing, true);
});

test('numeric annotations allow explanatory commas but reject decimal commas', () => {
    const state = comment => one('laws', 'law = { modifier = { x = 0 } }',
        'INJECT:law = { modifier = { x = -10 ' + comment + '\n } }');
    const correct = state('# kmpmp: total = -10, half the Vanilla cohesion penalty (#688).');
    assert.deepEqual(compare(correct, correct), []);

    for (const decimal of ['-10,5', '-10, 5']) {
        const [finding] = docs(compare(state('# kmpmp: total = ' + decimal),
            state('# kmpmp: total = ' + decimal)));
        assert.equal(finding.level, 'DOC_MISMATCH');
        assert.match(finding.reason, /missing verifiable numeric total/);
    }
});

test('full replacement changes and same-key Vanilla references', () => {
    const state = (v, x, note) => one('laws', 'law = { modifier = { x = ' + v + ' } }',
        'REPLACE:law = { modifier = { x = ' + x + ' # kmpmp: vanilla = ' + note + '\n } }');
    const before = state(1, 0.5, '1'), after = state(1, 0.6, '1');
    assert.deepEqual(compare(before, before), []);
    const [change] = compare(before, after);
    assert.equal(change.level, 'REVIEW');
    assert.equal(change.cause, 'Mod');
    assert.deepEqual([change.previous, change.effective].map(display), ['0.5', '0.6']);
    const drift = compare(after, state(1.2, 0.6, '1'));
    const [mismatch] = docs(drift);
    assert.equal(mismatch.level, 'DOC_MISMATCH');
    assert.equal(display(mismatch.observed), '1.2');
    assert.equal(gameplay(drift)[0].kind, 'masked');
    const template = one('laws', 'other = { modifier = { x = 1 } }',
        'REPLACE_OR_CREATE:law = { modifier = { x = 0.5 # kmpmp: vanilla = 1\n } }');
    assert.equal(docs(compare(template, template))[0].level, 'REVIEW');
});

test('source locations ignore quoted hashes, disabled code, BOM and multiline assignments', () => {
    const { parse } = require('./clausewitz-parser.cjs');
    assert.deepEqual(parse('x = 1 # note'), parse('\uFEFFx = 1'));
    const game = 'law = { modifier = { x = 1 y = 2 } }';
    const patch = '\uFEFFINJECT:law = {\n label = "hash # kmpmp: total = 99"\n modifier = {\n' +
        '# x = 8 # kmpmp: total = 99\n x =\n 0.5 # kmpmp: total = 1.5. Explanation\n' +
        ' y = 0.5 # kmpmp: total = 2.4\n } }';
    const state = one('laws', game, patch);
    const [row] = docs(compare(state, state));
    assert.equal(row.path, 'modifier/y');
    assert.equal(row.line, 7);
    assert.equal(row.existing, true);
    const moved = one('laws', game, '\n' + patch);
    assert.equal(docs(compare(state, moved))[0].existing, true);
    const repeated = one('laws', game, 'INJECT:law = { modifier = { x = 0.5 # kmpmp: total = 9\n x = 2 } }');
    assert.equal(docs(compare(state, repeated))[0].level, 'REVIEW');
});

test('mixed layers and recipient paths use the active effective value; shadowed annotations are ignored', () => {
    const game = { 'production_methods/00_game': 'pm = { building_modifiers = { workforce_scaled = { x = 90 } } }' };
    const mod = {
        'production_methods/00_game': 'pm = { building_modifiers = { workforce_scaled = { x = 1 } level_scaled = { x = 4 } } }',
        'production_methods/aa_patch': 'INJECT:pm = { building_modifiers = { workforce_scaled = { x = 0.2 # kmpmp: total = 1.5\n } } }',
        'production_methods/zz_patch': 'INJECT:pm = { building_modifiers = { workforce_scaled = { x = 0.3 # kmpmp: total = 1.5\n } level_scaled = { x = 1 # kmpmp: total = 5\n } } }',
    };
    const state = snapshot(game, mod);
    assert.deepEqual(docs(compare(state, state)), []);
    const replaced = snapshot(game, { ...mod, 'production_methods/zzz_reset': 'REPLACE:pm = {}' });
    assert.deepEqual(docs(compare(state, replaced)), []);
});

test('upstream annotations require an explicitly identified original source', () => {
    const file = 'common/laws/zz_patch.txt';
    const state = one('laws', '', 'REPLACE_OR_CREATE:law = { modifier = { x = 3 # kmpmp: upstream = 2\n } }');
    const [unavailable] = docs(compare(state, state));
    assert.equal(unavailable.level, 'REVIEW');
    const reference = n => new Map([[file, { index: snapshot({ 'laws/zz_patch': 'law = { modifier = { x = ' + n + ' } }' }, {}).vanilla, label: 'Original v1' }]]);
    assert.deepEqual(docs(compare(state, state, undefined, { before: reference(2), after: reference(2) })), []);
    const [stale] = docs(compare(state, state, undefined, { before: reference(2), after: reference(4) }));
    assert.equal(stale.level, 'DOC_MISMATCH');
    assert.equal(stale.existing, false);
    assert.equal(display(stale.observed), '4');
});

test('trait weight comment edits preserve semantic equality', () => {
    const a = one('character_traits', 'trait = { weight = { value = 2 } }',
        'INJECT:trait = { weight = { value = 2 # explanation\n multiply = 3 } }');
    const b = one('character_traits', 'trait = { weight = { value = 2 } }',
        'INJECT:trait = { weight = { value = 2 # other explanation\n multiply = 3 } }');
    assert.deepEqual(compare(a, b), []);
});

test('removed Vanilla fields under replacements and whole-file shadowing remain visible', () => {
    const patch = 'REPLACE:law = { modifier = { x = 1 } }';
    const old = one('laws', 'law = { modifier = { x = 2 } }', patch);
    const now = one('laws', 'law = {}', patch);
    const [masked] = compare(old, now);
    assert.equal(masked.kind, 'masked');
    assert.match(masked.reason, /removed/);
    assert.deepEqual([masked.previousVanilla, masked.sourceVanilla, masked.effective].map(display), ['2', '0', '1']);
    const game = { 'laws/00_game': 'law = { modifier = { x = 2 } }' };
    const [shadowed] = compare(snapshot(game, {}), snapshot(game, { 'laws/00_game': '' }));
    assert.equal(shadowed.cause, 'Mod');
    assert.deepEqual(values(shadowed), ['0', '0', '0', '2']);
});

test('inline scripts inside modifier containers and unsupported precision are not guessed', () => {
    const state = one('laws', 'law = { modifier = { x = 1 inline_script = bonus } }',
        'INJECT:law = { modifier = { x = 2 # kmpmp: total = 3\n } }');
    assert.equal(docs(compare(state, state))[0].level, 'REVIEW');
    assert.equal(gameplay(compare(state, state))[0].effective, undefined);
    const precision = one('laws', 'law = { modifier = { x = 1 } }',
        'INJECT:law = { modifier = { x = 2 # kmpmp: total = 3.0000001\n } }');
    assert.equal(docs(compare(precision, precision))[0].level, 'REVIEW');
});

test('unambiguous ordinary root source references do not imply additive semantics', () => {
    const state = one('treaty_articles', 'treaty = { cost = 100 }',
        'REPLACE:treaty = { cost = 50 # kmpmp: vanilla = 90\n }');
    const [row] = compare(state, state);
    assert.equal(row.level, 'DOC_MISMATCH');
    assert.equal(row.path, 'cost');
    assert.equal(display(row.observed), '100');
});
