# Shared features

KMPMP adapts Victoria 3 **1.15.3** for multiplayer. Use the [country profiles](COUNTRY_CHANGES_BY_COUNTRY.md) to choose an opening, then check the rules and systems that every participant shares. [All documentation](../README.md#documentation).

## Military

- **Forts and engineers.** Forts & Engineers lets you build and staff forts to defend important states. Fort design and armament affect defense, and attackers can breach the fortifications in battle. The first completed fort in a state starts a 52-week decaying reconstruction penalty. [Fort mechanics](MILITARY.md#fortifications)
- **Mobilization.** Gas, Guns, Garb, and Grub provides weapons, rations and uniforms. KMPMP adds doctrines, aircraft, rocket artillery, military playbooks and Utility Gear. Compare the goods upkeep before mobilizing. Changing some equipment while mobilized costs organization. [Unlocks, costs and effects](MILITARY.md#mobilization-options)
- **Orders and combat.** Additional order icons help identify each commander’s orders. Heavy Barrage and the cavalry and tank assaults check formation composition. Infantry, artillery and cavalry units have different combat stats and upkeep. The technology tree extends to a sixth era, with interwar units, air support and new fortification upgrades. [Commander orders](MILITARY.md#commander-orders) · [Land units](MILITARY.md#land-units) · [Military research](MILITARY.md#technology-changes-explained)
- **War support and supply.** Losing control of incorporated states adds a war-support penalty. Military goods shortages can reduce training, recovery and combat stats during a play. [Thresholds and effects](MILITARY.md#war-support-and-shortages)

## Economy and construction

- **Construction queues.** Pausing the last active completed sector pauses government construction. Resuming the government queue reactivates completed sectors if they are all paused; countries without completed sectors can still use their baseline construction. The private and ship queues have separate controls. [Government construction](ECONOMY.md#government-construction-pauses)
- **Private investment.** Take **Private Constructions Management** in Decisions to restrict where private projects start, block categories of foreign investment and set profitability requirements for expansion. Use a state decree to ban domestic private construction in a particular state. [Private construction](ECONOMY.md#private-construction-controls)
- **Stockpiling.** Use Anbeeld’s Stockpile Economy panel to accumulate a reserve of goods and release it during shortages. Copper is among the supported goods. [Stockpiling](ECONOMY.md#stockpiling)
- **Infrastructure and industry.** Electricity is traded on the national market. Port and railway methods can improve local prices through market access. Make My Railway Profitable Again! adds railway operating choices, Better Canals adds toll and operating methods for Suez, Panama and Kiel, and millet farms can use a palm-oil method. [Production and infrastructure](ECONOMY.md#shared-technology-building-and-production-method-changes) · [Production research](ECONOMY.md#technology-changes-explained)
- **Companies.** Compare changed industries, founding requirements and prosperity effects. Several companies can develop prestige brands through sustained top-three production while prosperous. [Company comparison](COMPANIES.md) · [Prestige goods](COMPANIES.md#kmpmp-premium-prestige-goods-exact-additions-and-effects)
- **State development.** Regional resources and traits change where you can specialize. The Emigration Edict suppresses immigration and turmoil effects at a living-standard cost, and the Public Health Program raises births and lowers mortality. [Regional changes](STATE_REGIONS.md) · [Decrees](STATE_REGIONS.md#state-decrees)

- **Default recovery.** Accrued economic and military penalties fade over 90 days after leaving Default. Re-entry can restore remembered severity; the recovery alert shows the active effects and remaining time. [Default recovery and re-entry](ECONOMY.md#default-recovery-and-re-entry)

## Politics and diplomacy

- **Money and obligations.** Send a lump sum through the transfer interface, subject to wartime eligibility and a two-year cooldown per recipient. Redeeming obligations gives a relations boost and has its own six-month cooldown. [Eligibility](POLITICS_AND_DIPLOMACY.md#country-to-country-diplomatic-actions)
- **Territory and diplomatic plays.** Trading states can give the recipient short truces with neighboring countries. The host can waive the relations requirement for the direct Trade States action. The Vanilla setting requires relations above Poor; Ignore allows the action at any relation level. The diplomatic-play panel warns before neutrality in relevant allied or defensive-pact situations. Defenders face stricter surrender rules in Open Market and Regime Change plays. [Actions and plays](POLITICS_AND_DIPLOMACY.md#country-to-country-diplomatic-actions)
- **Power Blocs and recognition.** Reform a bloc around a new identity, compare principle effects, and account for the greater leverage from economic dependence. Market Unification creates a customs union at level III. Recognition progress uses GDP per person and living-standard thresholds alongside other checks. [Power Blocs](POWER_BLOCS.md) · [Recognition](POLITICS_AND_DIPLOMACY.md#recognition)
- **Laws and player bonuses.** Enacted laws and approved Interest Groups can confer different effects. Thirteen selectable bonuses offer long-term strategies, such as Autarky or the Military-Industrial Complex, with a 15-year lock between selections. [Laws](POLITICS_AND_DIPLOMACY.md#what-each-changed-law-does) · [Player bonuses](POLITICS_AND_DIPLOMACY.md#thirteen-selectable-player-bonuses)
- **Game rules.** Check the host’s Age of Warfare, Multiculturalism, protectorate-markets and Trading States settings before choosing your strategy. The defaults give players a temporary military-industry boost and use Vanilla protectorate-market rules. [Defaults and effects](POLITICS_AND_DIPLOMACY.md#game-rules)

## Interface and map

- **Top bar and graphs.** The top bar shows subsistence workers and regular and conscriptable battalion counts. Hover GDP or Prestige to open its graph. The state list shows jobseekers and peasants to help compare potential building locations.
- **Campaign panels.** Pin a market in the outliner to see its goods shortages. The military and formation panels expose the bundled controls; Power Bloc panels adapt bloc creation and management; lump-sum transfers use a confirmation step and recipient popup.

These bullets describe the visible interface rather than linking to `.gui` implementation files. In-game screenshots are not currently maintained in the repository.
- **Paper-map themes.** KMPMP uses a paper-map view through the zoom range, with closer-range borders and fewer animated map effects. Choose **Clean Map**, **IVW - Navy**, **Shaded Relief Map v2** or **Victoria 2 Style Map** in the paper-map theme selector. [Theme definitions](../src/common/themes/kmpmp_themes.txt) · [Paper-map settings](../src/common/defines/xor_00_graphics.txt)

KMPMP’s bundled projects and their authors are listed in the [third-party notices](../THIRD_PARTY_NOTICES.md). For local setup and validation, see [Development and testing](DEVELOPMENT.md).
