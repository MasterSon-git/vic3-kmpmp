# Shared feature overview

This page is a current navigation map for KMPMP's main shared gameplay systems,
interfaces and visual integrations. KMPMP combines original changes with
adapted community projects; see [third-party notices](../THIRD_PARTY_NOTICES.md)
for attribution and licensing.

This is not a file-by-file inventory or a substitute for the source. The
[detailed country content reference](COUNTRY_CONTENT.md) remains the authority
for country-facing requirements, conditions and numerical effects. The
[country-by-country guide](COUNTRY_CHANGES_BY_COUNTRY.md) groups those changes
by recipient country.
by recipient country.

## Country and national content

Country starts, formations, releases, country modifiers, laws, interest-group
traits, journal entries, decisions, events, companies, prestige goods and
state-region changes are documented in the two country references above.
They include the shared country-size bonuses and penalties as well as national
content that can become available during a campaign.

## Military, mobilization and fortifications

- **Forts & Engineers:** adds a fortification building with construction,
  design, armament and maintenance methods; related battle conditions represent
  breaches and their effects. KMPMP also adapts the bundled source to current
  game interfaces and selected naval-invasion behavior. See the
  [fort building](../src/common/buildings/FAE_buildings.txt),
  [battle conditions](../src/common/battle_conditions/FAE_battle_conditions.txt)
  and [fort production methods](../src/common/production_methods/). The
  related event cleanup is in [Forts & Engineers events](../src/events/FAE_events.txt).
  and [fort production methods](../src/common/production_methods/). The
  related event cleanup is in [Forts & Engineers events](../src/events/FAE_events.txt).
- **Military supplies:** the bundled Gas, Guns, Garb, and Grub content supplies
  guns, rations and uniforms as mobilization options. Their definitions are in
  [mobilization options](../src/common/mobilization_options/).
- **Additional mobilization options:** KMPMP adds four doctrine choices, three aircraft options, Rocket Artillery, Military Playbooks and the Utility Gear uniform option. These add battle-condition modifiers, aircraft or artillery support, siege capability, unit experience, or offense/defense bonuses. See [doctrines](../src/common/mobilization_options/kmpmp_doctrines.txt), [reconnaissance](../src/common/mobilization_options/kmpmp_reconnaissance.txt), [special weapons](../src/common/mobilization_options/kmpmp_special_weapons.txt) and [Utility Gear](../src/common/mobilization_options/kmpmp_GGGG_uniforms.txt).
- **War support and recognition:** KMPMP adds an incorporated-state occupation component to war-support changes and revises recognition progress to use GDP per capita and average standard of living alongside the existing progress conditions. The exact tiers and thresholds are in the [country content reference](COUNTRY_CONTENT.md#country-systems-that-update-during-play); implementation is in [war-support values](../src/common/script_values/zz_kmpmp_war_support_values.txt) and [recognition progress](../src/common/scripted_progress_bars/zz_kmpmp_00_victoria_progress_bars.txt).
- **Military-goods shortages:** countries participating in diplomatic plays
  receive a journal entry that checks military-goods prices weekly and applies
  the corresponding shortage effects. The exact tiers, thresholds and affected
  unit statistics are listed in the
  [national journal-entry reference](COUNTRY_CONTENT.md#complete-national-journal-entry-inventory).
  See the [journal entry](../src/common/journal_entries/kmpmp_military_goods_shortage_je.txt)
  and [supporting effects](../src/common/scripted_effects/kmpmp_military_goods_shortage_effects.txt).
- **Orders and combat presentation:** custom commander orders, combat-unit
  definitions, character traits and battle graphics are maintained under
  [commander orders](../src/common/commander_orders/),
  [combat units](../src/common/combat_unit_types/) and
  [character traits](../src/common/character_traits/).

## Economy, construction and production

- **Stockpile economy:** the Anbeeld's Stockpile Economy integration provides
  separate saving and spending buildings, production methods and stockpile
  controls. KMPMP adds copper to the existing goods input/output handling.
  See the [building definitions](../src/common/buildings/ase_buildings.txt),
  [production methods](../src/common/production_methods/ase_production_methods.txt),
  [stockpiling effects](../src/common/scripted_effects/ase_stockpiling_effects.txt)
  and [stockpile interface](../src/gui/000_ase_stockpile_panel.gui). The
  related framework events are in [stockpile events](../src/events/ase_framework_events.txt).
  and [stockpile interface](../src/gui/000_ase_stockpile_panel.gui). The
  related framework events are in [stockpile events](../src/events/ase_framework_events.txt).
- **Private construction:** the Controllable Private Construction integration
  provides player controls over eligible private construction and investment.
  The country reference documents the available filters and their conditions
  under [private construction controls](COUNTRY_CONTENT.md#private-construction-controls).
  The source includes the
  [management journal entry](../src/common/journal_entries/zzz_zw_cpc_je.txt),
  [scripted controls](../src/common/scripted_buttons/zzz_zw_cpc_scripted_buttons.txt)
  and [building overrides](../src/common/buildings/).
- **State decrees:** adds the Emmigration Edict, which suppresses migration attraction and turmoil effects at a standard-of-living cost, and the Public Health Program, which increases birth rate and reduces mortality. Their unlocks and exact effects are in the [decree definitions](../src/common/decrees/kmpmp_new_decrees.txt) and [country content reference](COUNTRY_CONTENT.md#shared-mobilization-options-and-decrees).
- **Canals, railways and production methods:** the pack adapts the Suez, Panama
  and Kiel canal buildings, integrates railway production choices and adds a
  palm-oil production method. Numeric and country-facing effects are in the
  [shared technology, building and production-method reference](COUNTRY_CONTENT.md#shared-technology-building-and-production-method-changes).
  Implementation files include [canals](../src/common/buildings/bc_10_canals.txt),
  [canal methods](../src/common/production_methods/bc_10_canals.txt),
  [railway methods](../src/common/production_methods/zzz_mrpa_railway.txt)
  and [palm oil](../src/common/production_methods/pm_palm_oil.txt).
- **Companies and prestige goods:** company definitions, building scopes,
  prosperity conditions and prestige-good effects are covered by the
  [company and prestige-good reference](COUNTRY_CONTENT.md#company-building-scopes-and-prosperity-effects).

## Diplomacy and territorial tools

- **Country-to-country actions:** KMPMP changes the state-trading action and
  selected subject pacts, including Raise Payments, Exempt from Service,
  Grant Own Market, Support Regime and Knowledge Sharing. It also adapts
  Break Truce. Requirements and numerical effects are documented in the
  [diplomatic-action reference](COUNTRY_CONTENT.md#country-to-country-diplomatic-actions).
  The main definitions are in
  [diplomatic actions](../src/common/diplomatic_actions/).
- **Diplomatic-play interface rules:** adds warnings before declaring neutrality when relevant alliance or defensive-pact relationships exist, and custom eligibility checks for giving in or capitulating in Open Market and Regime Change plays. See the [scripted GUI rules](../src/common/scripted_guis/kmpmp_diplomatic_play_gui.txt) and [diplomatic-play panel](../src/gui/00_kmpmp_diplomatic_play_panel.gui).
- **Money transfers:** the lump-sum transfer interface is implemented through
  scripted GUI actions and effects, with confirmation and popup windows. See
  [effects](../src/common/scripted_effects/lump_sum_transfer_effects.txt),
  [confirmation window](../src/gui/lump_sum_transfer_confirmation.gui) and
  [popup window](../src/gui/lump_sum_transfer_popups.gui). A sender cannot send
  another transfer to the same recipient for two years; a delayed hidden event
  clears the recipient from the sender’s sent-to list. See the [cooldown trigger](../src/common/scripted_triggers/lump_sum_transfer_triggers.txt)
  and [cleanup event](../src/events/kmpmp_money_transfer_events.txt).
- **Treaty articles:** the pack includes definitions for treaty-based
  interactions such as alliances, defensive pacts, guarantees, independence
  support, debt and money transfers, state transfers, investment rights and
  military assistance. See the [treaty article definitions](../src/common/treaty_articles/).

Some source files describe disabled or experimental content rather than an
available gameplay feature. For example,
`kmpmp_annex_any_subject` currently has `always = no` in its potential
conditions, so it is not an active diplomatic action.

## Power Blocs, laws and game rules

- **Game options:** KMPMP defines options for Age of Warfare, the relations
  condition used by Trade States, Multiculturalism and player-protectorate
  markets. Their defaults and effects are described in the
  [country options reference](COUNTRY_CONTENT.md#country-ranks-laws-political-groups-and-identities)
  and [game-rule definitions](../src/common/game_rules/).
- **Power Blocs:** the pack includes custom identity and principle definitions,
  scripted interactions and dedicated formation and management panels. See
  [identities](../src/common/power_bloc_identities/),
  [principles](../src/common/power_bloc_principles/),
  [Power Bloc panel](../src/gui/00_kates_power_bloc_panel.gui) and
  [formation panel](../src/gui/00_kates_power_bloc_formation_panel.gui). KMPMP also replaces the leverage-gain calculation, including the economic-dependence, cultural-proximity and discrimination/religion factors, and adds positive country-level mandate modifiers to mandate progress. The calculation changes are summarized in the [country content reference](COUNTRY_CONTENT.md#country-ranks-laws-political-groups-and-identities) and implemented in [Power Bloc script values](../src/common/script_values/zz_kmpmp_01_power_bloc_values.txt).
- **Monuments:** custom monument production methods and their effects are
  documented in the [country content reference](COUNTRY_CONTENT.md#shared-technology-building-and-production-method-changes)
  and implemented in [monument methods](../src/common/production_methods/kmpmp_08_monuments.txt).

## Interface, map and localization

- **Interface changes:** the mod adapts the top bar, diplomatic-play and
  military panels, outliner, graph tooltips, stockpile controls and other
  screens. The diplomatic-play interface also adds alliance/defensive-pact warnings and custom Give In/Capitulate eligibility. The relevant definitions are in [GUI files](../src/gui/).
- **Map themes and artwork:** selectable themes and map textures are defined
  under [theme definitions](../src/common/themes/kmpmp_themes.txt),
  [map textures](../src/gfx/map/textures/) and
  [paper-map models](../src/gfx/models/papermap/).
- **Localization:** English and German text for KMPMP systems is maintained
  under [English localization](../src/localization/english/) and
  [German localization](../src/localization/german/). Imported projects may
  retain additional localization files in their own language folders.

## Development and attribution

See [Development and testing](DEVELOPMENT.md) for local deployment, variants,
validation, engine smoke tests and Workshop packaging. See
[Contributing](../CONTRIBUTING.md) for source annotations, compatibility
updates and documentation policy. [Third-party notices](../THIRD_PARTY_NOTICES.md)
identify the bundled projects and their licensing information.
