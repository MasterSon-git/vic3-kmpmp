# Economy and construction

Production, infrastructure, construction controls and research in Victoria 3 **1.15.3** with KMPMP. For local opportunities see the [state-region tables](STATE_REGIONS.md) and [company comparison](COMPANIES.md). [Country profiles](COUNTRY_CHANGES_BY_COUNTRY.md) · [Shared features](FEATURES.md) · [All documentation](../README.md#documentation).

[Government construction](#government-construction-pauses) · [Private construction](#private-construction-controls) · [Stockpiling](#stockpiling) · [Production and infrastructure](#shared-technology-building-and-production-method-changes) · [Railways](#railway-production-methods) · [Canals](#canal-production-methods) · [Technology](#technology-changes-explained)

## Government construction pauses

Pausing the last active completed construction sector also pauses the government queue. When you resume government construction from the queue, its shortcut, or Budget **Resume All**, the game reactivates your completed sectors if they are all output-paused. If any completed sector is already active, the other sectors stay paused. Countries without completed sectors can still resume and build with the free baseline.

Resuming a sector on its own leaves the government queue in its current state. The government controls leave private construction and the ship queue independent. The Budget **Pause All** and **Resume All** buttons still include the ship queue.

## Private construction controls

Take **Private Constructions Management** in Decisions to add its journal entry. The player-only **Ban Private Constructions** decree costs no authority and blocks domestic private construction in the state where it is active.

- **Domestic investment.** Restrict private investors to incorporated states or to expanding existing buildings. Set a maximum expansion size for projects already under construction. The panel includes separate filters by building and category. The Mines toggle covers copper, and resetting building bans clears its restriction.
- **Foreign investment.** Block outbound projects by manufacturing, agriculture, resources or infrastructure. Limit inbound investment to expansions in manufacturing and infrastructure or agriculture.
- **Profit filters.** Ordinary buildings need at least 90% occupancy, 100% market access and weekly profit of at least 200 times the building level. Railways need 90% occupancy. At relative infrastructure of 1 or less, a railway must be subsidized or profitable. Above 1, it needs 100% market access, no goods shortage and the same profit threshold as ordinary buildings.

Projects already underway continue if eligibility changes. Privatization is independent of the construction controls.

[Management decision](../src/common/decisions/zw_cpc_decisons.txt) · [Journal entry](../src/common/journal_entries/zw_cpc_je.txt)

## Stockpiling

Open a good’s detail panel from the Market or a state and expand the stockpile controls. Buy into reserves when prices are low and release them at higher prices. Set a default policy, override it for individual goods, and prioritize particular states from the state goods view. The reserve displays show the market, country and local amounts where applicable. Copper is supported when the market has demand or potential supply. The old Man-o-Wars and Ironclads goods are no longer stockpiled. The system manages its own saving and spending buildings. [Goods panel](../src/gui/000_ase_goods_panel.gui) · [Stockpile controls](../src/gui/000_ase_stockpile_panel.gui) · [Market eligibility](../src/common/scripted_triggers/ase_stockpiling_triggers.txt)

| Host rule | Default |
| --- | --- |
| Saving and spending price targets | Saving at a 15% discount and spending at a 10% premium relative to base price. |
| Price target restrictions | Saving targets below base price and spending targets above base price. The host can lift those restrictions. |
| Goods enabled for players | Military goods. The player can set good-specific saving and spending policies. |
| Goods eligible for the AI | Military goods and most industrial goods. |
| Share of stockpiling states | 85% for players, 25% for AI countries. |
| Target reserve and maximum setting | Each factor defaults to 100% of the 52-week base. Both factors are host-configurable. |
| Prioritized state share bonus | 50%. |
| AI eligibility | Minor Power rank or above. A centralized AI market leader with a player in its market can also qualify. |

**Remove Everything Related to Stockpiling** clears the system’s buildings, stored goods and country and market state. The cleanup only runs when there is no second player country. [Host rules](../src/common/game_rules/ase_game_rules.txt) · [Reserve settings](../src/common/script_values/ase_stockpiling_values.txt) · [Cleanup decision](../src/common/decisions/ase_decisions.txt)

## Shared technology, building, and production-method changes

Across the production, society and military trees, KMPMP changes 33 existing technologies and adds 22. The [sixth era](../src/common/technology/eras/kmpmp_eras.txt) has a base research cost of 20,000. Find the other research branches in [Military](MILITARY.md#technology-changes-explained) and [Politics and diplomacy](POLITICS_AND_DIPLOMACY.md#society-technologies).

| Buildings and production methods | Effective changes from vanilla 1.15.3 |
| --- | --- |
| Power plants and private construction | Electricity moves through the national market and cannot be traded internationally. The AI no longer prioritizes the first power plant in every state. Controllable Private Construction adds government and private construction conditions across industries, agriculture, resources and infrastructure, including eligibility checks for Trade Centers and opium plantations. [Power plants](../src/common/buildings/kmpmp_06_urban_center.txt), [CPC Trade Centers](../src/common/buildings/zw_cpc_11_private_infrastructure.txt), [CPC plantations](../src/common/buildings/zw_cpc_04_plantations.txt), [player controls](#private-construction-controls) |
| Electricity and activation | The following methods can be activated before electricity is available: electric sewing machines, power looms, six industry-specific assembly lines, brine electrolysis, electric arc steelmaking and engines, arc-welded ships and construction, radios, electric fencing, refrigerated storage and rail cars, flash freezing, electric rollers and sawmills, arcades, electric streetlights, film art and electric trains. Their electricity inputs remain in their recipes. [Industry](../src/common/production_methods/kmpmp_01_industry.txt), [livestock](../src/common/production_methods/kmpmp_02_agro.txt), [resources](../src/common/production_methods/kmpmp_09_misc_resource.txt), [urban methods](../src/common/production_methods/kmpmp_06_urban_center.txt), [construction](../src/common/production_methods/kmpmp_13_construction.txt) |
| Industry, farming and oil | At full workforce, Canned Meat uses 20 → 25 meat. Bolt Action Rifles uses 10 → 5 oil and produces 100 → 95 small arms. Radio Production changes its telephone-output adjustment from −20 to −30 and radio output from 40 to 50. Steam and combustion derricks produce 60 → 65 and 100 → 110 oil respectively. Palm Groves on millet farms exchanges 15 grain output for 10 oil. Per level, slaughterhouses shift 200 jobs from machinists to laborers and mechanized slaughterhouses shift 350. [Industry](../src/common/production_methods/kmpmp_01_industry.txt), [oil](../src/common/production_methods/kmpmp_09_misc_resource.txt), [millet farms](../src/common/production_methods/pm_palm_oil.txt), [slaughterhouses](../src/common/production_methods/kmpmp_02_agro.txt) |
| Ports | Cargo, Industrial and Modern Ports each add 5 percentage points of market access price impact in their state, independent of building level. [Port methods](../src/common/production_methods/kmpmp_11_private_infrastructure.txt) |
| Shipyards | Per fully staffed level, Metal Shipbuilding produces 52 Steamers from 24 Steel, 8 Coal and 8 Engines. Arc-Welding Shipbuilding produces 64 Steamers from 24 Steel, 24 Electricity and 8 Engines. Both recipes use and produce 20% fewer goods. They still provide 15 and 20 Ship Construction points respectively. [Shipyard production methods](../src/common/production_methods/kmpmp_01_industry.txt) |
| Urban centers and monuments | Increased Exchange changes migration attraction from +20% to +10%. The Mosque of Djenné changes education access from +20 to +8 percentage points at full workforce. [Urban centers](../src/common/production_methods/kmpmp_06_urban_center.txt), [monuments](../src/common/production_methods/kmpmp_08_monuments.txt) |
| Power Bloc statues | At full workforce, Sovereign Empire changes prestige +3 → +5 and state decree cost −25% → −20%. Ideological Union changes influence +5 → +7 and state pop political strength +25% → 0%, adding +15% tax capacity, +5% tax collection and +10% government-administration throughput. Military Treaty replaces +3 prestige with +3 diplomatic maneuvers and +1% state birth rate. Trade League switches +10% population-based infrastructure to +10% total infrastructure. Religious Convocation raises conversion from +25% to +100% and adds 1 percentage point of education access. The Cultural Commonwealth method employs 500 clerks per level and gives +3 country prestige per level. Each fully staffed level adds +10% migration attraction and +15% assimilation in the host state. The Prestige Only and No Effects monument rules use their usual fallback methods. [Statue methods](../src/common/production_methods/kmpmp_08_monuments.txt) |
| Railways and canals | Choose between alternative infrastructure, transportation, staffing and upkeep profiles. See [Railways](#railway-production-methods) and [Canals](#canal-production-methods). |

**Market access and finance.** The effect of market access on state prices starts at 65% instead of 75%, and unincorporated states subtract 5 points instead of 10. At full strength, Default reduces throughput by 40% instead of 50% and adds −200% training rate. See [Default recovery and re-entry](#default-recovery-and-re-entry). Bankruptcy starts at −50% prestige instead of −75%, and its penalties fully decay after four years instead of ten. In default, debt can exceed the credit limit by up to 10% of that limit, up from 1%. Government-owned debt adds 50% government-dividend waste instead of 100%. [Gameplay settings](../src/common/defines/kmpmp_00_defines.txt)

**Nationalization.** When a production building is nationalized, it keeps its economies-of-scale bonus under the current settings.

## Default recovery and re-entry

The four Default penalties start at 10% of full strength and increase toward full strength over 365 days. At full strength they give −40% building throughput, −200% training rate, −50% unit offense, and −50% unit defense.

After you leave Default, the **Recovery from Default** modifier starts at the severity you reached and fades linearly over 90 days. The Recovery alert shows the active effects and time remaining. Borrowing rules follow your native Default status.

The game remembers your exit severity in full for 30 days, then fades that memory to zero over the next 60 days. If you enter Default again during recovery, progression resumes from the higher of the remembered severity and the usual 10% entry strength. **Carried Default Penalties** and **Default Carry Adjustment** together show the extra contribution in the country modifiers panel. The combined Default penalties are capped at full strength. Each exit starts a new recovery from the severity reached in that episode. Bankruptcy clears recovery and remembered severity.

[Default hooks](../src/common/on_actions/kmpmp_default_recovery_on_actions.txt) · [Scaling](../src/common/script_values/kmpmp_default_recovery_values.txt) · [Recovery and carry modifiers](../src/common/static_modifiers/kmpmp_default_recovery_modifiers.txt)

## Railway production methods

Make My Railway Profitable Again! adds railway method groups. Each table entry gives the contribution of its own method. Goods, infrastructure and pollution figures are for a fully staffed level. Jobs scale per level. Market access price impact is a state bonus independent of the building’s level.

| Engine method | Unlock | Inputs | Transportation | Infrastructure | Market access price impact |
| --- | --- | --- | ---: | ---: | ---: |
| Experimental | Railways | 5 Engines, 2 Coal | 20 | 20 | +2.5 points |
| Steam | Steel Railway Cars | 5 Engines, 3 Coal | 25 | 25 | +5 points |
| Joint Steam | Steel Railway Cars and Transportation Infrastructure III | 6 Engines, 4 Coal | 30 | 30 | +5 points |
| Electric | Electric Railway | 5 Engines, 6 Electricity | 30 | 30 | +10 points |
| Joint Electric | Electric Railway and Transportation Infrastructure III | 6 Engines, 4 Electricity | 40 | 40 | +10 points |
| Diesel | Compression Ignition | 5 Engines, 6 Oil | 40 | 40 | +15 points |
| Joint Diesel | Compression Ignition and Transportation Infrastructure III | 6 Engines, 8 Oil | 50 | 55 | +15 points |

Ordinary and joint steam trains use 3/4 Coal instead of 5/6 in Vanilla. Ordinary and joint electric trains consume 6/4 Electricity instead of 8/10 and produce 30/40 Transportation instead of 35/45. You can select electric train methods before electricity is available, but you still need supply to operate them.

| Additional group | Method | Requirement and effects |
| --- | --- | --- |
| Passenger carriages | None; Wooden; Steel; Electric | None adds no passenger service. Wooden uses 8 Wood for 10 Transportation and 100 clerks. Steel Railway Cars unlocks Steel, using 5 Steel for 15 Transportation and 200 clerks. Electric Railway unlocks Electric, using 5 Steel and 5 Electricity for 25 Transportation, 200 clerks and 100 machinists. |
| Track gauge | Narrow; Standard; Broad; Electrified | Standard is the reference. Narrow gives −5 Transportation, −5 Infrastructure and 100 fewer laborers and machinists each. Broad gives +5 Transportation, +5 Infrastructure and 100 more laborers and machinists each. Electrified requires Electric Railway and gives +10 Transportation, +10 Infrastructure and 200 machinists for 5 Electricity. |
| Automation | None; Watertube Boiler; Rotary Valve Engine; Steam Donkey | The three upgrades require their respective technologies and are barred by Industry Banned. Watertube Boiler replaces 100 laborers for 1 Tool and 1 Coal and adds 5 pollution. Rotary Valve Engine replaces 200 laborers for 2 Tools and 2 Coal and adds 7.5 pollution. Steam Donkey replaces 300 laborers for 2 Engines and 3 Coal and adds 10 pollution. |

[Railway building](../src/common/buildings/zzz_mrpa_railway.txt) · [Railway methods](../src/common/production_methods/zzz_mrpa_railway.txt) · [KMPMP rail adjustments](../src/common/production_methods/zzzz_kmpmp_mrpa_railway.txt)

## Canal production methods

Suez, Panama and Kiel have four operating choices and a separate government-run ownership method. Each operating method adds +10% supply-ship construction efficiency per fully staffed level. Inputs, outputs, prestige, infrastructure and minting below use the same scaling. Jobs and migration attraction scale by building level.

| Operating method | Inputs | Production and state effects | Prestige | Jobs per level |
| --- | --- | --- | ---: | --- |
| Basic | 50 Tools, 100 Coal, 100 Wood | 300 Services, 300 Transportation, 50 Infrastructure and +20% migration attraction | 70, down from 100 | 1,000 clerks, 1,500 machinists, 250 bureaucrats |
| Toll Tariffs only | 25 Tools, 50 each Coal, Wood and Paper | +1,000 minting and +20% migration attraction | 70 | 1,000 clerks, 1,000 machinists, 250 bureaucrats |
| Electric Canal | 50 Tools, 50 Engines, 200 Electricity | 350 Services, 500 Transportation, 50 Infrastructure and +20% migration attraction | 100 | 1,000 clerks, 2,000 machinists, 300 bureaucrats |
| Petro Canal | 50 Tools, 50 Engines, 300 Oil | 500 Services, 600 Transportation, 50 Infrastructure and +20% migration attraction | 150 | 1,500 clerks, 3,500 machinists, 500 bureaucrats |

The separate ownership method adds +20% migration attraction and 800 bureaucrat jobs per level, plus four bureaucrat shares. [Canal buildings](../src/common/buildings/bc_10_canals.txt) · [Operating and ownership methods](../src/common/production_methods/bc_10_canals.txt)

## Technology changes, explained

The tables give the changes from Vanilla 1.15.3 and the technologies connected to the new entries on the research tree.

### Changes to existing technologies

| Technology | Exact KMPMP effect |
| --- | --- |
| Flash Freezing | Adds +5% throughput to fishing wharves and +5% throughput to whaling buildings. |

### New KMPMP technologies

| Technology | Effect or unlock | Technology-tree links |
| --- | --- | --- |
| International Tradehubs (era 5) | +10% port throughput. | Concrete Dockyards. |
| Modern Farming (era 5) | +10% plantation throughput and +15% agriculture throughput; reduces harvest losses from floods, wildfires, extreme winds, and drought by 20%. | Nitrogen Fixation; Mechanized Farming. |
| Elastan (era 5) | +10% chemical plant throughput. | Art Silk. |
| Modern Communication (era 6) | +10% railway and electrics industry throughput. | Radio; Electric Railway. |
| Modern Drilling (era 6) | +15% oil-extraction throughput. | Compression Ignition; Electrical Capacitors; Oil Turbine. |
| Modern Foodproduction (era 6) | +20% livestock-ranch throughput and +10% food-industry throughput. | Dough Rollers; Flash Freezing. |
| Modern Infrastructure (era 6) | +15% railway and motor-industry throughput and +10% government-administration throughput. | Electric Railway; Compression Ignition; Arc Welding. |
| Cinema (era 6) | +10% electrics-industry throughput and +0.2 war support from technology. | Radio. |

[Production technologies](../src/common/technology/technologies/kmpmp_production.txt) · [New era](../src/common/technology/eras/kmpmp_eras.txt) · [Technology changes](../src/common/technology/technologies)
