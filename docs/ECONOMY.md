# Economy and construction

Production, infrastructure, construction controls and research in Victoria 3 **1.15.3** with KMPMP. For local opportunities see the [state-region tables](STATE_REGIONS.md) and [company comparison](COMPANIES.md). [Country profiles](COUNTRY_CHANGES_BY_COUNTRY.md) · [Shared features](FEATURES.md) · [All documentation](../README.md#documentation).

[Government construction](#government-construction-pauses) · [Private construction](#private-construction-controls) · [Stockpiling](#stockpiling) · [Production and infrastructure](#shared-technology-building-and-production-method-changes) · [Technology](#technology-changes-explained)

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

Open the stockpile panel to buy and store goods during a surplus, then release them into your market when needed. The saving and spending buildings handle the inputs and outputs, including copper. The panel controls these buildings in place of the ordinary construction, expansion and downsizing actions. [Stockpile panel](../src/gui/000_ase_stockpile_panel.gui) · [Stockpile methods](../src/common/production_methods/ase_production_methods.txt)

**Remove Everything Related to Stockpiling** clears the system’s buildings, stored goods and country and market state. The cleanup only runs when there is no second player country. The decision is intended for removing the stockpiling system from an ongoing save. [Cleanup decision](../src/common/decisions/ase_decisions.txt)

## Shared technology, building, and production-method changes

Across the production, society and military trees, KMPMP changes 33 existing technologies and adds 22. The [sixth era](../src/common/technology/eras/kmpmp_eras.txt) has a base research cost of 20,000. Find the other research branches in [Military](MILITARY.md#technology-changes-explained) and [Politics and diplomacy](POLITICS_AND_DIPLOMACY.md#society-technologies).

| Buildings and production methods | Effective changes from vanilla 1.15.3 |
| --- | --- |
| Power plants and private construction | Electricity supplies the national market. The AI no longer prioritizes the first power plant in every state. Controllable Private Construction adds government and private construction conditions across industries, agriculture, resources and infrastructure, including eligibility checks for Trade Centers and opium plantations. [Power plants](../src/common/buildings/kmpmp_06_urban_center.txt), [CPC Trade Centers](../src/common/buildings/zw_cpc_11_private_infrastructure.txt), [CPC plantations](../src/common/buildings/zw_cpc_04_plantations.txt), [player controls](#private-construction-controls) |
| Electricity and activation | The following methods can be activated before electricity is available: electric sewing machines, power looms, six industry-specific assembly lines, brine electrolysis, electric arc steelmaking and engines, arc-welded ships and construction, radios, electric fencing, refrigerated storage and rail cars, flash freezing, electric rollers and sawmills, arcades, electric streetlights, film art and electric trains. Their electricity inputs remain in their recipes. [Industry](../src/common/production_methods/kmpmp_01_industry.txt), [livestock](../src/common/production_methods/kmpmp_02_agro.txt), [resources](../src/common/production_methods/kmpmp_09_misc_resource.txt), [urban methods](../src/common/production_methods/kmpmp_06_urban_center.txt), [construction](../src/common/production_methods/kmpmp_13_construction.txt) |
| Industry, farming and oil | At full workforce, Canned Meat uses 20 → 25 meat. Bolt Action Rifles uses 10 → 5 oil and produces 100 → 95 small arms. Radio Production changes its telephone-output adjustment from −20 to −30 and radio output from 40 to 50. Steam and combustion derricks produce 60 → 65 and 100 → 110 oil respectively. Palm Groves on millet farms exchanges 15 grain output for 10 oil. Per level, slaughterhouses shift 200 jobs from machinists to laborers and mechanized slaughterhouses shift 350. [Industry](../src/common/production_methods/kmpmp_01_industry.txt), [oil](../src/common/production_methods/kmpmp_09_misc_resource.txt), [millet farms](../src/common/production_methods/pm_palm_oil.txt), [slaughterhouses](../src/common/production_methods/kmpmp_02_agro.txt) |
| Ports and railways | Cargo, Industrial and Modern Ports each add 5 percentage points of market access price impact in their state, independent of building level. Experimental, steam, electric and diesel trains add 2.5, 5, 10 and 15 points respectively. Ordinary/joint steam trains use 3/4 coal instead of 5/6. Ordinary/joint electric trains use 6/4 electricity instead of 8/10 and produce 30/40 transportation instead of 35/45. Make My Railway Profitable Again! supplies the passenger, gauge and automation choices. [Ports](../src/common/production_methods/kmpmp_11_private_infrastructure.txt), [railway methods](../src/common/production_methods/zzz_mrpa_railway.txt), [KMPMP rail adjustments](../src/common/production_methods/zzzz_kmpmp_mrpa_railway.txt) |
| Shipyards | Per fully staffed level, Metal Shipbuilding produces 52 Steamers from 24 Steel, 8 Coal and 8 Engines. Arc-Welding Shipbuilding produces 64 Steamers from 24 Steel, 24 Electricity and 8 Engines. Both recipes use and produce 20% fewer goods. They still provide 15 and 20 Ship Construction points respectively. [Shipyard production methods](../src/common/production_methods/kmpmp_01_industry.txt) |
| Urban centers and monuments | Increased Exchange changes migration attraction from +20% to +10%. The Mosque of Djenné changes education access from +20 to +8 percentage points at full workforce. [Urban centers](../src/common/production_methods/kmpmp_06_urban_center.txt), [monuments](../src/common/production_methods/kmpmp_08_monuments.txt) |
| Power Bloc statues | At full workforce, Sovereign Empire changes prestige +3 → +5 and state decree cost −25% → −20%. Ideological Union changes influence +5 → +7 and state pop political strength +25% → 0%, adding +15% tax capacity, +5% tax collection and +10% government-administration throughput. Military Treaty replaces +3 prestige with +3 diplomatic maneuvers and +1% state birth rate. Trade League switches +10% population-based infrastructure to +10% total infrastructure. Religious Convocation raises conversion from +25% to +100% and adds 1 percentage point of education access. The Cultural Commonwealth method employs 500 clerks per level and gives +3 country prestige per level. Each fully staffed level adds +10% migration attraction and +15% assimilation in the host state. The Prestige Only and No Effects monument rules use their usual fallback methods. [Statue methods](../src/common/production_methods/kmpmp_08_monuments.txt) |
| Suez, Panama and Kiel canals | Better Canals adds an ownership group and toll, electric and petroleum methods. At full workforce the basic canal gives 70 prestige (vanilla 100), +10% supply-ship construction efficiency and 50 infrastructure. It uses 50 tools, 100 coal and 100 wood, produces 300 services and 300 transportation, and employs 1,000 clerks, 1,500 machinists and 250 bureaucrats per level. [Buildings](../src/common/buildings/bc_10_canals.txt), [methods](../src/common/production_methods/bc_10_canals.txt) |

**Market access and finance.** The effect of market access on state prices starts at 65% instead of 75%, and unincorporated states subtract 5 points instead of 10. Defaulting on loans reduces throughput by 40% instead of 50% and adds −200% training rate. Bankruptcy starts at −50% prestige instead of −75%, and its penalties fully decay after four years instead of ten. In default, debt can exceed the credit limit by up to 10% of that limit, up from 1%. Government-owned debt adds 50% government-dividend waste instead of 100%. [Gameplay settings](../src/common/defines/kmpmp_00_defines.txt)

**Nationalization.** Nationalized building levels incur no separate economies-of-scale penalty under the 1.15.3 settings. The switch that applies that penalty is off.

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
