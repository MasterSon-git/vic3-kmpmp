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

function hasAssignment(node, name, expected) {
    if (!node) return false;
    if (node.key === name && String(node.value).replace(/^"|"$/g, '') === expected) return true;
    return (node.children || []).some(child => hasAssignment(child, name, expected));
}

function assertCopperCounterparts(relative) {
    const definitions = index(relative);
    const leadKeys = [...definitions.keys()].filter(name => name.endsWith('_lead'));
    assert.ok(leadKeys.length > 0, `${relative}: expected lead definitions to compare`);
    for (const name of leadKeys) {
        const copperName = name.replace(/_lead$/, '_copper');
        assert.ok(definitions.has(copperName), `${relative}: missing ${copperName} (counterpart of ${name})`);
    }
}

test('saving and spending production methods preserve the lead ratios for copper', () => {
    const methods = index('src/common/production_methods/ase_production_methods.txt');
    assert.ok(hasAssignment(methods.get('pm_ase_stockpile_saving_input'), 'goods_input_lead_add', '1'));
    assert.ok(hasAssignment(methods.get('pm_ase_stockpile_saving_input'), 'goods_input_copper_add', '1'));
    assert.ok(hasAssignment(methods.get('pm_ase_stockpile_spending_output'), 'goods_output_lead_add', '1'));
    assert.ok(hasAssignment(methods.get('pm_ase_stockpile_spending_output'), 'goods_output_copper_add', '1'));
});

test('copper participates in the generic market-goods effect and any/all triggers', () => {
    const effects = index('src/common/scripted_effects/ase_generated_effects.txt');
    const triggers = index('src/common/scripted_triggers/ase_generated_triggers.txt');
    assert.ok(hasAssignment(effects.get('ase_perform_effect_for_every_market_goods'), 'goods', 'copper'));
    assert.ok(hasAssignment(triggers.get('ase_check_trigger_for_any_market_goods'), 'goods', 'copper'));
    assert.ok(hasAssignment(triggers.get('ase_check_trigger_for_all_market_goods'), 'goods', 'copper'));
});

test('global availability setup and refresh remain generic for existing saves', () => {
    const framework = read('src/common/scripted_effects/ase_framework_effects.txt');
    const events = read('src/events/ase_framework_events.txt');
    const onActions = read('src/common/on_actions/ase_on_actions.txt');
    assert.match(framework, /ase_set_up_all_goods_as_available_globally\s*=\s*\{[\s\S]*?ase_perform_effect_for_every_market_goods/);
    assert.match(framework, /ase_check_what_goods_are_available_globally\s*=\s*\{[\s\S]*?ase_perform_effect_for_every_market_goods/);
    assert.match(framework, /set_global_variable\s*=\s*ase_goods_can_be_stockpiled_\$goods\$/);
    assert.match(framework, /ase_check_if_goods_are_available_in_market/);
    assert.match(events, /ase_check_what_goods_are_available_globally\s*=\s*yes/);
    assert.match(events, /ase_num_main_event_executions_modulo_28\s*=\s*0/);
    assert.match(onActions, /on_yearly_pulse_country\s*=\s*\{[\s\S]*?ase_framework_events\.1/);
});

test('all generated per-good script values and scripted GUI actions have copper counterparts', () => {
    assertCopperCounterparts('src/common/script_values/ase_generated_values.txt');
    assertCopperCounterparts('src/common/scripted_guis/ase_generated_scripted_guis.txt');
    const values = index('src/common/script_values/ase_generated_values.txt');
    for (const name of [
        'ase_stockpile_market_volume_records_copper',
        'ase_stockpile_market_volume_average_copper',
        'ase_stockpile_country_price_target_saving_copper',
        'ase_stockpile_country_price_target_spending_copper',
        'ase_stockpile_market_reserve_copper',
        'ase_stockpile_market_reserve_target_copper',
        'ase_stockpile_market_transfer_copper',
        'ase_stockpile_country_transfer_copper',
        'ase_stockpile_state_transfer_copper',
    ]) assert.ok(values.has(name), `Missing accounting/value definition ${name}`);
    const guis = index('src/common/scripted_guis/ase_generated_scripted_guis.txt');
    for (const name of [
        'ase_stockpile_country_change_direction_to_both_copper',
        'ase_stockpile_country_change_direction_to_saving_copper',
        'ase_stockpile_country_change_direction_to_spending_copper',
        'ase_stockpile_country_change_direction_to_none_copper',
        'ase_stockpile_country_price_target_saving_increase_copper',
        'ase_stockpile_country_price_target_spending_increase_copper',
        'ase_stockpile_country_reserve_weeks_target_increase_copper',
        'ase_stockpile_state_toggle_is_prioritized_copper',
        'ase_stockpile_state_reset_priority_and_direction_copper',
    ]) assert.ok(guis.has(name), `Missing policy/control definition ${name}`);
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
    assert.ok(hasAssignment(modifiers.get('ase_stockpile_input_mult_all_goods'), 'goods_input_copper_mult', '-1'));
    assert.ok(hasAssignment(modifiers.get('ase_stockpile_output_mult_all_goods'), 'goods_output_copper_mult', '-1'));
});

test('the stockpile GUI uses per-good availability and dynamic policy/control keys', () => {
    const gui = read('src/gui/000_ase_stockpile_panel.gui');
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
