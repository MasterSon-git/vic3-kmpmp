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
const entries = relative => parse(read(relative)).filter(node => node.children);
const key = node => node.key.replace(/^(REPLACE_OR_CREATE|REPLACE|INJECT|TRY_INJECT):/, '');
const index = relative => new Map(entries(relative).map(node => [key(node), node]));

function hasAssignment(node, name, expected) {
    if (!node) return false;
    if (node.key === name && String(node.value).replace(/^"|"$/g, '') === expected) return true;
    return (node.children || []).some(child => hasAssignment(child, name, expected));
}

function assertCopperCounterparts(relative, minimum = 1) {
    const definitions = index(relative);
    const leadKeys = [...definitions.keys()].filter(name => name.endsWith('_lead'));
    assert.ok(leadKeys.length >= minimum, `${relative}: expected at least ${minimum} lead templates`);
    for (const name of leadKeys) {
        const copperName = name.replace(/_lead$/, '_copper');
        assert.ok(definitions.has(copperName), `${relative}: missing ${copperName} (counterpart of ${name})`);
    }
}

test('saving and spending production methods include copper', () => {
    const methods = index('src/common/production_methods/ase_production_methods.txt');
    assert.ok(hasAssignment(methods.get('pm_ase_stockpile_saving_input'), 'goods_input_copper_add', '1'));
    assert.ok(hasAssignment(methods.get('pm_ase_stockpile_spending_output'), 'goods_output_copper_add', '1'));
});

test('copper participates in availability and generic goods checks', () => {
    const effects = index('src/common/scripted_effects/ase_generated_effects.txt');
    const triggers = index('src/common/scripted_triggers/ase_generated_triggers.txt');
    assert.ok(hasAssignment(effects.get('ase_perform_effect_for_every_market_goods'), 'goods', 'copper'));
    assert.ok(hasAssignment(triggers.get('ase_check_trigger_for_any_market_goods'), 'goods', 'copper'));
    assert.ok(hasAssignment(triggers.get('ase_check_trigger_for_all_market_goods'), 'goods', 'copper'));
});

test('generated per-good values and scripted GUI controls cover every lead definition', () => {
    assertCopperCounterparts('src/common/script_values/ase_generated_values.txt', 10);
    assertCopperCounterparts('src/common/scripted_guis/ase_generated_scripted_guis.txt', 20);
});

test('modifier types and stockpile modifiers include copper input and output', () => {
    const types = index('src/common/modifier_type_definitions/ase_modifier_types.txt');
    const modifiers = index('src/common/static_modifiers/ase_generated_modifiers.txt');
    for (const name of ['goods_input_copper_mult', 'goods_output_copper_mult']) {
        assert.ok(types.has(name), `Missing modifier type ${name}`);
    }
    for (const name of ['ase_stockpile_input_mult_copper', 'ase_stockpile_output_mult_copper']) {
        assert.ok(modifiers.has(name), `Missing per-good modifier ${name}`);
    }
    assert.ok(hasAssignment(modifiers.get('ase_stockpile_input_mult_all_goods'), 'goods_input_copper_mult', '-1'));
    assert.ok(hasAssignment(modifiers.get('ase_stockpile_output_mult_all_goods'), 'goods_output_copper_mult', '-1'));
});

test('the stockpile GUI uses per-good availability and dynamic goods keys', () => {
    const gui = read('src/gui/000_ase_stockpile_panel.gui');
    assert.match(gui, /ase_goods_can_be_stockpiled_.*Goods\.GetKey/);
    assert.match(gui, /ase_stockpile_country_change_direction_to_both_.*Goods\.GetKey/);
    assert.match(gui, /ase_stockpile_country_price_target_saving_.*Goods\.GetKey/);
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
