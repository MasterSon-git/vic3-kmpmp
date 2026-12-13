# Shared features

KMPMP adapts Victoria 3 **1.15.3** for multiplayer. Use the [country profiles](COUNTRY_CHANGES_BY_COUNTRY.md) to choose an opening, then check the rules and systems that every participant shares. [All documentation](../README.md#documentation).

## Military

- **Forts and engineers.** Forts & Engineers lets you build and staff forts to defend important states. Fort design and armament affect defense, and attackers can breach the fortifications in battle. The first completed fort in a state starts a 52-week decaying reconstruction penalty. [Fort mechanics](MILITARY.md#fortifications)
- **Mobilization.** Gas, Guns, Garb, and Grub provides weapons, rations and uniforms. KMPMP adds doctrines, aircraft, rocket artillery, military playbooks and Utility Gear. Compare the goods upkeep before mobilizing. Changing some equipment while mobilized costs organization. [Unlocks, costs and effects](MILITARY.md#mobilization-options)
- **Orders and combat.** Additional order icons help identify each commander’s orders. Heavy Barrage and the cavalry and tank assaults check formation composition. The technology tree extends to a sixth era, with interwar units, air support and new fortification upgrades. [Commander orders](MILITARY.md#commander-orders) · [Military research](MILITARY.md#technology-changes-explained)
- **War support and supply.** Losing control of incorporated states adds a war-support penalty. Military goods shortages can reduce training, recovery and combat stats during a play. Subjects at low war support can have their armies sent home from an overlord’s war. [Thresholds and effects](MILITARY.md#war-support-and-subjects)

## Economy and construction

- **Construction queues.** Pausing the last active completed sector pauses government construction. Resuming the government queue reactivates completed sectors if they are all paused; countries without completed sectors can still use their baseline construction. The private and ship queues have separate controls. [Government construction](ECONOMY.md#government-construction-pauses)
- **Private investment.** Take **Private Constructions Management** in Decisions to restrict where private projects start, block categories of foreign investment and set profitability requirements for expansion. Use a state decree to ban domestic private construction in a particular state. [Private construction](ECONOMY.md#private-construction-controls)
- **Stockpiling.** Use Anbeeld’s Stockpile Economy panel to accumulate a reserve of goods and release it during shortages. Copper is among the supported goods. [Stockpiling](ECONOMY.md#stockpiling)
- **Infrastructure and industry.** Electricity is traded on the national market. Port and railway methods can improve local prices through market access. Make My Railway Profitable Again! adds railway operating choices, Better Canals adds toll and operating methods for Suez, Panama and Kiel, and millet farms can use a palm-oil method. [Production and infrastructure](ECONOMY.md#shared-technology-building-and-production-method-changes) · [Production research](ECONOMY.md#technology-changes-explained)
- **Companies.** Compare changed industries, founding requirements and prosperity effects. Several companies can develop prestige brands through sustained top-three production while prosperous. [Company comparison](COMPANIES.md) · [Prestige goods](COMPANIES.md#kmpmp-premium-prestige-goods-exact-additions-and-effects)
- **State development.** Regional resources and traits change where you can specialize. The Emmigration Edict suppresses immigration and turmoil effects at a living-standard cost, and the Public Health Program raises births and lowers mortality. [Regional changes](STATE_REGIONS.md) · [Decrees](STATE_REGIONS.md#state-decrees)

## Politics and diplomacy

- **Money and obligations.** Send a lump sum through the transfer interface, subject to wartime eligibility and a two-year cooldown per recipient. Redeeming obligations gives a relations boost and has its own six-month cooldown. [Eligibility](POLITICS_AND_DIPLOMACY.md#country-to-country-diplomatic-actions)
- **Territory and diplomatic plays.** Trading states can give the recipient short truces with neighboring countries. Both Trade States Relations settings currently use the same eligibility. The diplomatic-play panel warns before neutrality in relevant allied or defensive-pact situations. Defenders face stricter surrender rules in Open Market and Regime Change plays. [Actions and plays](POLITICS_AND_DIPLOMACY.md#country-to-country-diplomatic-actions)
- **Power Blocs and recognition.** Power Blocs Expanded changes bloc formation and management, including the Cultural Commonwealth identity. KMPMP also changes principles and leverage, with more weight on economic dependence and Foreign Investment. Recognition progress uses GDP per person and living-standard thresholds alongside other checks. [Power Blocs](POLITICS_AND_DIPLOMACY.md#country-ranks-laws-political-groups-and-identities) · [Recognition](POLITICS_AND_DIPLOMACY.md#recognition)
- **Laws and player bonuses.** Enacted laws and approved Interest Groups can confer different effects. Thirteen selectable bonuses offer long-term strategies, such as Autarky or the Military-Industrial Complex, with a 15-year lock between selections. [Laws](POLITICS_AND_DIPLOMACY.md#what-each-changed-law-does) · [Player bonuses](POLITICS_AND_DIPLOMACY.md#thirteen-selectable-player-bonuses)
- **Game rules.** Check the host’s Age of Warfare, Multiculturalism, protectorate-markets and Trading States settings before choosing your strategy. The defaults give players a temporary military-industry boost and use Vanilla protectorate-market rules. [Defaults and effects](POLITICS_AND_DIPLOMACY.md#game-rules)

## Interface and map

- **Top bar and graphs.** The top bar shows additional information, including subsistence workers and regular and conscriptable battalions. GDP has a graph tooltip for following growth. [Top bar](../src/gui/00_kmpmp_topbar.gui) · [GDP tooltip](../src/gui/00_kmpmp_graph_tooltips.gui)
- **Campaign panels.** The outliner makes goods shortages easier to monitor. Military and formation panels expose the bundled controls, the Power Bloc panels adapt creation and management, and lump-sum transfers have a confirmation and a recipient popup. [Outliner](../src/gui/00_kmpmp_outliner_pinnable_types.gui) · [Military panel](../src/gui/00_kmpmp_panel_military.gui) · [Power Bloc panel](../src/gui/00_kates_power_bloc_panel.gui) · [Transfer popup](../src/gui/lump_sum_transfer_popups.gui)
- **Paper-map themes.** Choose **Clean Map**, **IVW - Navy**, **Shaded Relief Map v2** or **Victoria 2 Style Map** in the paper-map theme selector. [Theme definitions](../src/common/themes/kmpmp_themes.txt)

KMPMP’s bundled projects and their authors are listed in the [third-party notices](../THIRD_PARTY_NOTICES.md). For local setup and validation, see [Development and testing](DEVELOPMENT.md).
