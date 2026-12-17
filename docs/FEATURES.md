# What changes in KMPMP

This guide covers systems shared across countries. See the [country profiles](COUNTRY_CHANGES_BY_COUNTRY.md)
for changes to individual starts and objectives, or the [national reference](COUNTRY_CONTENT.md)
for formation requirements and journal rewards.

[Military](#military) · [Economy and construction](#economy-and-construction) · [Politics and diplomacy](#politics-and-diplomacy) · [Interface and map](#interface-and-map)

## Military

- **Forts and engineers.** Forts & Engineers lets you build and staff forts to defend important states. Fort design and armament affect defense, and attackers can breach the fortifications in battle. The first completed fort in a state starts a 52-week decaying reconstruction penalty. [Fort mechanics](MILITARY.md#fortifications)
- **Mobilization.** Gas, Guns, Garb, and Grub provides weapons, rations and uniforms. KMPMP adds doctrines, aircraft, rocket artillery, military playbooks and Utility Gear. Compare the goods upkeep before mobilizing. Changing some equipment while mobilized costs organization. [Unlocks, costs and effects](MILITARY.md#mobilization-options)
- **Orders and combat.** Formation composition helps unlock Heavy Barrage and the cavalry and tank assaults. The military research tree extends to a sixth era with interwar units and air support. [Commander orders](MILITARY.md#commander-orders) · [Military research](MILITARY.md#technology-changes-explained)
- **War support and supply.** Losing control of incorporated states adds a war-support penalty. Military goods shortages can reduce training, recovery and combat stats during a play. [Thresholds and effects](MILITARY.md#war-support-and-shortages)

## Economy and construction

- **Construction queues.** Pausing your last active sector pauses government construction. Private and ship queues have separate controls. [Government construction](ECONOMY.md#government-construction-pauses)
- **Private investment.** Use the **Private Constructions Management** decision to restrict private projects and foreign investment. A state decree can ban domestic private construction in that state. [Private construction](ECONOMY.md#private-construction-controls)
- **Stockpiling.** Open a good’s detail panel from Market or a state to find the stockpile controls. Anbeeld’s Stockpile Economy can save and release goods at the prices you set, including Copper. [Stockpiling](ECONOMY.md#stockpiling)
- **Infrastructure and industry.** Electricity is traded on the national market. Port and railway methods can improve local prices through market access. Make My Railway Profitable Again! adds railway operating choices, Better Canals adds toll and operating methods for Suez, Panama and Kiel, and millet farms can use a palm-oil method. [Production and infrastructure](ECONOMY.md#shared-technology-building-and-production-method-changes) · [Production research](ECONOMY.md#technology-changes-explained)
- **Companies.** New and revised companies open different routes to industry and prestige goods. [Companies and brands](COMPANIES.md)
- **State development.** Resource and trait changes create new regional opportunities. Use the Emigration Edict to curb inward migration or the Public Health Program to raise births and lower mortality. [State regions and decrees](STATE_REGIONS.md)
- **Default recovery.** Accrued economic and military penalties fade over 90 days after leaving Default. Re-entry can restore remembered severity; the recovery alert shows the active effects and remaining time. [Default recovery and re-entry](ECONOMY.md#default-recovery-and-re-entry)

## Politics and diplomacy

- **Money and obligations.** Open **Budget → Money Transfer** to send a lump sum. Wartime eligibility applies, and each recipient has a two-year cooldown. Redeeming obligations gives a relations boost and has its own six-month cooldown. [Eligibility](POLITICS_AND_DIPLOMACY.md#country-to-country-diplomatic-actions)
- **Territory and diplomatic plays.** Trading states can give the recipient short truces with neighboring countries. The host can waive the relations requirement for the direct Trade States action. State Transfer treaties use the same eligibility under either setting. The diplomatic-play panel warns before neutrality in relevant allied or defensive-pact situations. Defenders face stricter surrender rules in Open Market and Regime Change plays. [Actions and plays](POLITICS_AND_DIPLOMACY.md#country-to-country-diplomatic-actions)
- **Power Blocs and recognition.** Reform a bloc around a new identity, compare principle effects, and account for the greater leverage from economic dependence. Market Unification creates a customs union at level III. Recognition progress uses GDP per person and living-standard thresholds alongside other checks. [Power Blocs](POWER_BLOCS.md) · [Recognition](POLITICS_AND_DIPLOMACY.md#recognition)
- **Laws and player bonuses.** Enacted laws and approved Interest Groups can confer different effects. Thirteen selectable bonuses offer long-term strategies, such as Autarky or the Military-Industrial Complex, with a 15-year lock between selections. [Laws](POLITICS_AND_DIPLOMACY.md#what-each-changed-law-does) · [Player bonuses](POLITICS_AND_DIPLOMACY.md#thirteen-selectable-player-bonuses)
- **Game rules.** Age of Warfare, Multiculturalism, protectorate markets and Trade States Relations are configurable. By default, player countries get a temporary military-industry boost and protectorates follow Vanilla market rules. [Defaults and effects](POLITICS_AND_DIPLOMACY.md#game-rules)

## Interface and map

- **Top bar and graphs.** Read subsistence workers and the regular and conscriptable battalion counts from the top bar. Hover GDP or Prestige for its graph. The state list shows jobseekers and peasants to help choose where to build. [Top bar](../src/gui/00_kmpmp_topbar.gui) · [GDP tooltip](../src/gui/00_kmpmp_graph_tooltips.gui) · [State list](../src/gui/00_kmpmp_map_list_panel.gui)
- **Campaign panels.** Pin a market in the outliner to see its goods shortages. Military and formation panels expose the bundled controls, the Power Bloc panels adapt creation and management, and lump-sum transfers have a confirmation and a recipient popup. [Outliner](../src/gui/00_kmpmp_outliner_pinnable_types.gui) · [Military panel](../src/gui/00_kmpmp_panel_military.gui) · [Power Bloc panel](../src/gui/00_kates_power_bloc_panel.gui) · [Transfer popup](../src/gui/lump_sum_transfer_popups.gui)
- **Paper-map themes.** KMPMP uses a paper-map view through the zoom range, with closer-range borders and fewer animated map effects. Choose **Clean Map**, **IVW - Navy**, **Shaded Relief Map v2** or **Victoria 2 Style Map** in the paper-map theme selector. [Theme definitions](../src/common/themes/kmpmp_themes.txt) · [Paper-map settings](../src/common/defines/xor_00_graphics.txt)

KMPMP’s bundled projects and their authors are listed in the [third-party notices](../THIRD_PARTY_NOTICES.md). For local setup and validation, see [Development and testing](DEVELOPMENT.md).
