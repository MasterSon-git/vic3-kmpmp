# Economy and construction

Manage construction, stockpiles and infrastructure. For local opportunities see [state regions](STATE_REGIONS.md) and [companies](COMPANIES.md).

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

The research tree extends to a [sixth era](../src/common/technology/eras/kmpmp_eras.txt).
See [Military](MILITARY.md#technology-changes-explained) and
[Politics and diplomacy](POLITICS_AND_DIPLOMACY.md#society-technologies) for the other branches.

- **Electricity.** Trade electricity within the national market. You can activate
  electricity-using production methods before power is available, so check supply
  before switching. [Electricity production](../src/common/buildings/kmpmp_06_urban_center.txt)
- **Local prices.** Base market access price impact drops from 75% to 65%. The
  penalty for an unincorporated state shrinks from 10 to 5 points. Cargo,
  Industrial and Modern Ports each add 5 points in their state.
  [Defines](../src/common/defines/kmpmp_00_defines.txt) · [Port methods](../src/common/production_methods/kmpmp_11_private_infrastructure.txt)
- **Industry.** Palm Groves on millet farms exchanges 15 Grain for 10 Oil per
  fully staffed level. Steam Derricks produce 65 Oil instead of 60, and
  Combustion Derricks produce 110 instead of 100. Metal and Arc-Welded shipbuilding
  use and produce 20% fewer goods while retaining ship construction.
  [Palm Groves](../src/common/production_methods/pm_palm_oil.txt) · [Oil methods](../src/common/production_methods/kmpmp_09_misc_resource.txt) · [Shipbuilding](../src/common/production_methods/kmpmp_01_industry.txt)
- **Bankruptcy.** The prestige penalty starts at −50% and decays over four
  years. In default, debt can exceed the credit limit by up to 10% of that limit.
  [Default recovery](#default-recovery-and-re-entry)

## Default recovery and re-entry

The four Default penalties start at 10% of full strength and increase toward full strength over 365 days. At full strength they give −40% building throughput, −200% training rate, −50% unit offense, and −50% unit defense.

After you leave Default, the **Recovery from Default** modifier starts at the severity you reached and fades linearly over 90 days. The Recovery alert shows the active effects and time remaining. Borrowing rules follow your native Default status.

The game remembers your exit severity in full for 30 days, then fades that memory to zero over the next 60 days. If you enter Default again during recovery, progression resumes from the higher of the remembered severity and the usual 10% entry strength. **Carried Default Penalties** and **Default Carry Adjustment** together show the extra contribution in the country modifiers panel. The combined Default penalties are capped at full strength. Each exit starts a new recovery from the severity reached in that episode. Bankruptcy clears recovery and remembered severity.

[Default hooks](../src/common/on_actions/kmpmp_default_recovery_on_actions.txt) · [Scaling](../src/common/script_values/kmpmp_default_recovery_values.txt) · [Recovery and carry modifiers](../src/common/static_modifiers/kmpmp_default_recovery_modifiers.txt)

## Railway production methods

**Make My Railway Profitable Again!** adds separate engine, carriage, track
gauge and automation choices. Choose a gauge based on how much Infrastructure
and Transportation the state needs and how many workers it can spare. Changes
below are per level compared with Standard Gauge. Output and Infrastructure
scale with staffing.

| Gauge | Transportation and Infrastructure | Jobs and inputs |
| --- | --- | --- |
| Narrow | −5 each | −100 Laborers and −100 Machinists |
| Broad | +5 each | +100 Laborers and +100 Machinists |
| Electrified | +10 each | +200 Machinists and 5 Electricity at full staffing. Requires Electric Railway. |

Automation reduces labor requirements in exchange for extra inputs and
pollution. Railway methods can also improve the effect of market access on
local prices.

[Bundled railway methods](../src/common/production_methods/zzz_mrpa_railway.txt) · [KMPMP adjustments](../src/common/production_methods/zzzz_kmpmp_mrpa_railway.txt)

## Canal production methods

**Better Canals** adds operating choices for Suez, Panama and Kiel. Compare
what each method buys and produces per fully staffed level.

| Method | Inputs | Output | Prestige |
| --- | --- | --- | ---: |
| Basic | 50 Tools, 100 Coal, 100 Wood | 300 Services, 300 Transportation | 70 |
| Toll Tariffs only | 25 Tools, 50 Coal, 50 Wood, 50 Paper | +1,000 minting | 70 |
| Electric Canal | 50 Tools, 50 Engines, 200 Electricity | 350 Services, 500 Transportation | 100 |
| Petro Canal | 50 Tools, 50 Engines, 300 Oil | 500 Services, 600 Transportation | 150 |

The three production methods also add 50 Infrastructure at full staffing. All
four methods give +10% supply-ship construction efficiency per fully staffed
level. Government ownership is a separate choice that adds bureaucrat jobs and
migration attraction.

[Operating and ownership methods](../src/common/production_methods/bc_10_canals.txt)

## Technology changes, explained

Use the production branch of the research tree to check paths to these technologies.

### Changes to existing technologies

| Technology | Exact KMPMP effect |
| --- | --- |
| Flash Freezing | Adds +5% throughput to fishing wharves and +5% throughput to whaling buildings. |

### New KMPMP technologies

| Technology | Effect or unlock |
| --- | --- |
| International Tradehubs (era 5) | +10% port throughput. |
| Modern Farming (era 5) | +10% plantation throughput and +15% agriculture throughput; reduces harvest losses from floods, wildfires, extreme winds, and drought by 20%. |
| Elastan (era 5) | +10% chemical plant throughput. |
| Modern Communication (era 6) | +10% railway and electrics industry throughput. |
| Modern Drilling (era 6) | +15% oil-extraction throughput. |
| Modern Foodproduction (era 6) | +20% livestock-ranch throughput and +10% food-industry throughput. |
| Modern Infrastructure (era 6) | +15% railway and motor-industry throughput and +10% government-administration throughput. |
| Cinema (era 6) | +10% electrics-industry throughput and +0.2 war support from technology. |

[Production technologies](../src/common/technology/technologies/kmpmp_production.txt) · [New era](../src/common/technology/eras/kmpmp_eras.txt) · [Technology changes](../src/common/technology/technologies)
