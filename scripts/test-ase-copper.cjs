// Regression checks for the Anbeeld's Stockpile Economy copper integration.
// Run from the repository root with:
//   node --test --test-reporter=tap scripts/test-ase-copper.cjs
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { parse } = require('./clausewitz-parser.cjs');

const root = path.resolve(__dirname, '..');
const read = relative => fs.readFileSync(path.join(root, relative), 'utf8');
const entries = relative => parse(read(relative));
const key = node => node.key.replace(/^(REPLACE_OR_CREATE|REPLACE|INJECT|TRY_INJECT):/, '');
const index = relative => new Map(entries(relative).map(node => [key(node), node]));

function child(node, ...keys) {
    return keys.reduce((parent, name) => parent?.children?.find(entry => entry.key === name), node);
}

function assignment(node, name, value) {
    return node?.children?.some(entry => entry.key === name && entry.operator === '=' && entry.value === value);
}

function assertCopperCounterparts(relative) {
    const definitions = index(relative);
    const leadKeys = [...definitions.keys()].filter(name => name.endsWith('_lead'));
    assert.ok(leadKeys.length > 0, relative + ': expected lead definitions to compare');
    for (const name of leadKeys) {
        const copperName = name.replace(/_lead$/, '_copper');
        const copper = definitions.get(copperName);
        assert.ok(copper, relative + ': missing ' + copperName);
        // Comments and indentation are ignored. Compare the scopes, keys and operands.
        const expected = JSON.parse(JSON.stringify(definitions.get(name)).replace(/(?<![A-Za-z0-9])lead(?![A-Za-z0-9])/g, 'copper'));
        assert.deepEqual(copper, expected, relative + ': ' + copperName + ' differs from its lead counterpart');
    }
}

test('saving and spending methods contribute copper to the workforce goods modifiers', () => {
    const methods = index('src/common/production_methods/ase_production_methods.txt');
    const saving = child(methods.get('pm_ase_stockpile_saving_input'), 'building_modifiers', 'workforce_scaled');
    const spending = child(methods.get('pm_ase_stockpile_spending_output'), 'building_modifiers', 'workforce_scaled');
    assert.ok(assignment(saving, 'goods_input_copper_add', '1'));
    assert.ok(assignment(spending, 'goods_output_copper_add', '1'));
});

test('the generic market-goods effect and both triggers invoke their callbacks for copper', () => {
    const effects = index('src/common/scripted_effects/ase_generated_effects.txt');
    const triggers = index('src/common/scripted_triggers/ase_generated_triggers.txt');
    const paths = [
        [effects.get('ase_perform_effect_for_every_market_goods'), '$effect$'],
        [child(triggers.get('ase_check_trigger_for_any_market_goods'), 'OR'), '$trigger$'],
        [triggers.get('ase_check_trigger_for_all_market_goods'), '$trigger$'],
    ];
    for (const [parent, callback] of paths) {
        const matching = parent?.children?.filter(entry => entry.key === callback && assignment(entry, 'goods', 'copper'));
        assert.equal(matching?.length, 1, callback + ': expected one copper invocation');
    }
});

test('global availability setup and periodic refresh include eligible copper markets', () => {
    const framework = index('src/common/scripted_effects/ase_framework_effects.txt');
    const events = index('src/events/ase_framework_events.txt');
    const onActions = index('src/common/on_actions/ase_on_actions.txt');
    const setup = framework.get('ase_set_up_all_goods_as_available_globally');
    const refresh = framework.get('ase_check_what_goods_are_available_globally');
    const schedule = child(events.get('ase_framework_events.1'), 'immediate');
    const periodic = schedule?.children?.find(entry => entry.key === 'if' &&
        assignment(child(entry, 'limit'), 'ase_num_main_event_executions_modulo_28', '0'));
    assert.ok(assignment(child(setup, 'ase_perform_effect_for_every_market_goods'),
        'effect', 'ase_set_up_the_goods_as_available_globally'));
    assert.ok(assignment(child(refresh, 'ase_perform_effect_for_every_market_goods'),
        'effect', 'ase_reset_goods_available_global_variable'));
    assert.ok(assignment(child(refresh, 'every_market', 'ase_perform_effect_for_every_market_goods'),
        'effect', 'ase_check_if_goods_are_available_in_market'));
    const eligible = child(framework.get('ase_check_if_goods_are_available_in_market'), 'if');
    assert.ok(assignment(child(eligible, 'limit', 'ase_can_market_stockpile_goods'), 'goods', '$goods$'));
    assert.ok(assignment(eligible, 'set_global_variable', 'ase_goods_can_be_stockpiled_$goods$'));
    assert.ok(assignment(periodic, 'ase_check_what_goods_are_available_globally', 'yes'));
    assert.ok(child(onActions.get('on_yearly_pulse_country'), 'events', 'ase_framework_events.1'));
});

test('copper accounting and policy controls match the generated lead implementations', () => {
    assertCopperCounterparts('src/common/script_values/ase_generated_values.txt');
    assertCopperCounterparts('src/common/scripted_guis/ase_generated_scripted_guis.txt');
});

test('modifier types and stockpile modifiers include copper input and output', () => {
    const types = index('src/common/modifier_type_definitions/ase_modifier_types.txt');
    const modifiers = index('src/common/static_modifiers/ase_generated_modifiers.txt');
    for (const name of ['goods_input_copper_mult', 'goods_output_copper_mult']) {
        assert.ok(types.has(name), `Missing modifier type ${name}`);
    }
    assertCopperCounterparts('src/common/static_modifiers/ase_generated_modifiers.txt');
    for (const name of ['ase_stockpile_input_mult_copper', 'ase_stockpile_output_mult_copper']) {
        assert.ok(modifiers.has(name), `Missing per-good modifier ${name}`);
    }
    assert.ok(assignment(modifiers.get('ase_stockpile_input_mult_all_goods'), 'goods_input_copper_mult', '-1'));
    assert.ok(assignment(modifiers.get('ase_stockpile_output_mult_all_goods'), 'goods_output_copper_mult', '-1'));
});

test('the stockpile GUI uses per-good availability and dynamic policy/control keys', () => {
    const gui = read('src/gui/000_ase_stockpile_panel.gui').replace(/^\s*#.*$/gm, '');
    assert.match(gui, /ase_goods_can_be_stockpiled_.*Goods\.GetKey/);
    assert.match(gui, /ase_stockpile_country_change_direction_to_both_.*Goods\.GetKey/);
    assert.match(gui, /ase_stockpile_country_price_target_saving_.*Goods\.GetKey/);
    assert.match(gui, /ase_stockpile_country_price_target_spending_.*Goods\.GetKey/);
    assert.match(gui, /ase_stockpile_country_reserve_weeks_target_.*Goods\.GetKey/);
});

test('English and German localization provide all copper modifier labels', () => {
    const keys = [
        'modifier_goods_input_copper_mult',
        'modifier_goods_input_copper_mult_desc',
        'modifier_goods_output_copper_mult',
        'modifier_goods_output_copper_mult_desc',
        'ase_stockpile_input_mult_copper',
        'ase_stockpile_output_mult_copper',
    ];
    for (const language of ['english', 'german']) {
        const localization = read(`src/localization/${language}/ase_generated_l_${language}.yml`);
        for (const name of keys) {
            assert.match(localization, new RegExp(`^\\s*${name}:`, 'm'), `${language}: missing ${name}`);
        }
    }
});
