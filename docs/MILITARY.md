# Military

Plan mobilization, supply and defense in Victoria 3 **1.15.3** with KMPMP. [Country profiles](COUNTRY_CHANGES_BY_COUNTRY.md) · [Shared features](FEATURES.md) · [All documentation](../README.md#documentation).

[Mobilization](#mobilization-options) · [Fortifications](#fortifications) · [Commander orders](#commander-orders) · [Invasions and naval operations](#invasions-and-naval-operations) · [War support and shortages](#war-support-and-subjects) · [Military technology](#technology-changes-explained)

## Mobilization options

KMPMP adds ten mobilization options across four groups, alongside the bundled Gas, Guns, Garb, and Grub supplies:

| Group | Added options | Unlock and effects |
| --- | --- | --- |
| Doctrines | School of Defence, Grand Battleplan, Superior Firepower, Mass Assault | Napoleonic Warfare and potential supply of the required good. Upkeep is 1 paper per battalion, or 0.5 ammunition for Superior Firepower. The doctrines respectively favor Dug In over Aggressive Maneuver, Careful Maneuver over Blunder, Charted Terrain over Surprise Maneuver, and Aggressive Maneuver over Exhausted. |
| Reconnaissance | Close Air Support, Fighter Planes, Tactical Bombers | Combined Arms Strategy. Consume 2, 2 and 4 aeroplanes respectively. Close Air Support gives +10% offense and +10 percentage points kill rate. Fighter Planes give +10% defense and +10 percentage points recovery rate. Tactical Bombers give +25% offense and +30% defense. |
| Special weapons | Rocket Artillery, Military Playbooks | Rocket Artillery technology unlocks the option. Its 6 artillery upkeep gives +2 siege ability, +15 flat offense and defense, +20% devastation and +5 percentage points kill rate, with −80% battle occupation. Military Playbooks unlock with Line Infantry and potential paper supply. Its 3 paper upkeep gives +50% unit experience gain. |
| Uniforms | Utility Gear | Line Infantry and potential supply of fabric and tools. Can be selected in place of Modern Uniforms. Consumes 1 of each good for +5% offense and defense. |

Changing aircraft or special weapons costs half the formation’s current organization on activation while mobilized. Removing either also incurs that organization cost. Activating Utility Gear while mobilized costs a quarter after the first week of a campaign.

The bundled Gas, Guns, Garb, and Grub options cover arms, food and clothing. Use the mobilization panel to compare their effects and additional upkeep before committing a formation. [Mobilization definitions](../src/common/mobilization_options)

## Fortifications

Forts & Engineers adds a capped fortification building with construction, design, heavy arms, light arms and operating status methods. The defense contributions of bastions, polygonal forts and bunkers are +1.6, +1.4 and +3.2 respectively. The Gatling and automatic machine-gun methods contribute +0.8 and +1.6 defense. The first completed fort gets a fresh reconstruction defense penalty that decays over 52 weeks. Later design or material changes use the native timer. [Reconstruction timing](../src/common/on_actions/FAE_on_actions.txt), [Building](../src/common/buildings/FAE_buildings.txt), [design](../src/common/production_methods/FAE_fort_design.txt), [design adjustments](../src/common/production_methods/zz_kmpmp_FAE_fort_design.txt), [light arms](../src/common/production_methods/FAE_fort_small_arms.txt), [light-arms adjustments](../src/common/production_methods/zz_kmpmp_FAE_fort_small_arms.txt)

While defending a fortified state, a standing fort can favor the defender in battle. Breached fortifications weaken that advantage. [Battle conditions](../src/common/battle_conditions/FAE_battle_conditions.txt)

## Commander orders

For Heavy Barrage, use a commander with an artillery trait and at least 20% of the formation in one eligible artillery or heavy tank type. Fort-Buster Artillery and Interwar Heavy Tanks qualify in KMPMP. Tank Assault requires an Innovative general and at least 30% of the formation in Heavy Tanks or at least 30% in Interwar Heavy Tanks. The bundled order icons distinguish the advance and defend orders in the military interface. [Advance orders](../src/common/commander_orders/kmpmp_00_advance.txt) · [Order icons](../src/common/commander_orders)

A general can use **Rapid Advance (Cavalry Assault)** when any single eligible unit type makes up at least 30% of the formation. Eligible types are Cuirassiers, Hussars, Dragoons, Lancers, Light Tanks and Interwar Light Tanks. KMPMP adds the last type, displayed as **Recon Tank** in English. The order retains +7 flat general advancement speed, +10% offense, morale damage and battle occupation, and +15% casualties taken by the commander’s side. [Advance orders](../src/common/commander_orders/kmpmp_00_advance.txt) · [English unit name](../src/localization/english/kmpmp_interfaces_l_english.yml)

**Commander recruitment.** The default pool size and number of candidates offered each increase from three to five. Commanders leave the recruitment pool at age 50 instead of 55. The random age roll starts at 11 years instead of 20, before the random years are added. Discarded characters are kept for six months by default before deletion, down from twelve. [Gameplay settings](../src/common/defines/kmpmp_00_defines.txt)

## Invasions and naval operations

- **Invasion preparation.** Land and naval invasions wait 30 days instead of 14 after the first army arrives at the invasion front before they can begin advancing. An enemy fleet blocking the landing can still delay a naval invasion.
- **Occupation for war goals.** A state counts as occupied for contesting a war goal once at least 99.99% of it is occupied, up from 50%.
- **Attrition.** When a unit suffers attrition, the base weekly manpower loss ranges from 2.4% to 7.2% of its manpower, down from 4% to 12%.
- **Convoy defense.** Patrols reduce convoy-raiding strength by the number of patrolling ships multiplied by a defense factor of 0.25, up from 0.15.
- **Fleet upgrades.** A mobilized fleet can upgrade up to 2.5% of its total units per week, down from 5%.

[Gameplay settings](../src/common/defines/kmpmp_00_defines.txt)

## War support and subjects

KMPMP adds a −0.02% prestige-from-army-power-projection modifier that scales with total army power projection. [Army prestige modifier](../src/common/static_modifiers/kmpmp_00_code_static_modifiers.txt)

Casualties count less toward war-support loss. The casualty factor is −0.825 instead of Vanilla’s −2.0, scaled by casualties relative to manpower. [War support define](../src/common/defines/kmpmp_00_defines.txt)

There is an extra penalty based on the share of your incorporated states whose controller differs from their owner. The count includes occupation outside the war being evaluated. The contribution is 0 for no occupation, −0.1 below 10%, −0.5 at 10–<25%, −1 at 25–<50%, −2 at 50–<75%, −3 at 75–<90% and −10 at 90% or more. [Occupation count](../src/common/script_values/kmpmp_sv.txt) · [War-support values](../src/common/script_values/zz_kmpmp_war_support_values.txt)

| Journal entry | Who and when | What must happen and what the result does |
| --- | --- | --- |
| [Subject Demobilization](../src/common/journal_entries/kmpmp_subject_demobilization.txt) | A subject fighting in its overlord’s war. | The war-support meter gains one of ten points for every threshold reached from 45 down to 0. At 10 points, weekly processing blocks new mobilization and sends home mobilized armies outside battle. Fleets stay mobilized. The entry and block end if the war ends or the subject leaves it. |
| [Military Goods Shortages](../src/common/journal_entries/kmpmp_military_goods_shortage_je.txt) | Eligible countries committed to a diplomatic play. | Checked weekly. Low is **50% to below 60%** above base price, medium **60% to below 75%**, high **75% or more**. Small arms reduce training by 10/15/30%. Ammunition reduces army recovery by 5/15/25%. Artillery reduces cannon, mobile, shrapnel, siege and fort-buster artillery offense by 5/10/25%. Tanks reduce the offense and defense of mechanized infantry, Panzergrenadiers and tank units by 5/10/15 flat points. Radio shortages start at medium and reduce squad infantry, mechanized infantry, Panzergrenadiers, siege and fort-buster artillery, and tank offense by 10/20%. Leaving the play removes the penalties. [Shortage effects](../src/common/static_modifiers/kmpmp_military_goods_shortage_modifiers.txt) |

The airplane-shortage indicators currently carry no stat penalties. [Shortage values](../src/common/static_modifiers/kmpmp_military_goods_shortage_modifiers.txt)

## Technology changes, explained

The tables give the changes from Vanilla 1.15.3 and the technologies connected to the new entries on the research tree.

### Changes to existing technologies

| Technology | Exact KMPMP effect |
| --- | --- |
| Electric Telegraph | Reduces radicals caused by conquest by 5% and reduces war support lost to casualties by 25%. |
| Military Statistics | Adds 1 maximum investment level to the conscription institution and reduces radicals caused by conquest by 5%. |
| War Propaganda | Reduces radicals caused by conquest by 5%; increases war support gained from battles by 25% and reduces war support lost from battles by 20%. |
| Wargaming | Adds 1 maximum investment level to the conscription institution. |
| Dynamite | Gives Combat Engineers +2 siege ability and disables Difficult Terrain and Very Difficult Terrain. |
| Standing Army | Adds 1 to the maximum level of state fortifications. |
| Napoleonic Warfare | Adds 1 to the maximum level of state fortifications. |
| Field Works | Adds 1 to the maximum level of state fortifications. |
| Breech-Loading Artillery | Adds 2 to the maximum level of state fortifications. |
| Defense in Depth | Adds 2 to the maximum level of state fortifications. |
| Concrete Fortifications | Adds 3 to the maximum level of state fortifications. |

### New KMPMP technologies

| Technology | Effect or unlock | Technology-tree links |
| --- | --- | --- |
| Lessons from the Great War (era 6) | +10% unit recovery rate; +5% army and navy offense and defense; +2 character advancement speed; reduces total combat width by 50%. | Mobile Armor; Chemical Warfare. |
| Anti Tank Defences (era 6) | +2 maximum fortification levels and +5% army defense. | Concrete Fortifications; Lessons from the Great War. |
| Combined Arms Strategy (era 6) | Unlocks the Close Air Support, Air Superiority, and Tactical Bombers mobilization options. | Military Aviation; Lessons from the Great War. |
| Interwar Tanks (era 6) | Unlocks Interwar Heavy Tank and Interwar Light Tank combat units. | Mobile Armor; Lessons from the Great War. |
| Rocket Technology (era 6) | Adds +1 siege ability. | Military Aviation; Chemical Warfare. |
| Rocket Artillery (era 6) | Unlocks the Rocket Artillery mobilization option. | Rocket Technology. |
| Interwar Mechanized Infantry (era 6) | Unlocks the Interwar Infantry combat unit. | NCO Training; Lessons from the Great War. |
| Blitzkrieg (era 6) | +30% occupation, +1 general advancement speed, +30% army movement speed, +5% army offense and defense, and +5 offense for Interwar Mechanized Infantry. | Stormtroopers; Lessons from the Great War. |

[Military technologies](../src/common/technology/technologies/kmpmp_military.txt) · [Technology changes](../src/common/technology/technologies)
