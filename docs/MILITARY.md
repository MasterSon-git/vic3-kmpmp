# Military

Plan mobilization, supply and defense in Victoria 3 **1.15.3** with KMPMP. [Country profiles](COUNTRY_CHANGES_BY_COUNTRY.md) · [Shared features](FEATURES.md) · [All documentation](../README.md#documentation).

[Mobilization](#mobilization-options) · [Fortifications](#fortifications) · [Land units](#land-units) · [Commander orders](#commander-orders) · [Invasions and naval operations](#invasions-and-naval-operations) · [War support and shortages](#war-support-and-shortages) · [Military technology](#technology-changes-explained)

## Mobilization options

KMPMP adds ten mobilization options across four groups, alongside the bundled Gas, Guns, Garb, and Grub supplies:

| Group | Added options | Unlock and effects |
| --- | --- | --- |
| Doctrines | School of Defence, Grand Battleplan, Superior Firepower, Mass Assault | Napoleonic Warfare and potential supply of the required good. Upkeep is 1 paper per battalion, or 0.5 ammunition for Superior Firepower. The doctrines respectively favor Dug In over Aggressive Maneuver, Careful Maneuver over Blunder, Charted Terrain over Surprise Maneuver, and Aggressive Maneuver over Exhausted. |
| Reconnaissance | Close Air Support, Fighter Planes, Tactical Bombers | Combined Arms Strategy. Consume 2, 2 and 4 aeroplanes respectively. Close Air Support gives +10% offense and +10 percentage points kill rate. Fighter Planes give +10% defense and +10 percentage points recovery rate. Tactical Bombers give +25% offense and +30% defense. |
| Special weapons | Rocket Artillery, Military Playbooks | Rocket Artillery technology unlocks the option. Its 6 artillery upkeep gives +2 siege ability, +15 flat offense and defense, +20% devastation and +5 percentage points kill rate, with −80% battle occupation. Military Playbooks unlock with Line Infantry and potential paper supply. Its 3 paper upkeep gives +50% unit experience gain. |
| Uniforms | Utility Gear | Line Infantry and potential supply of fabric and tools. Can be selected in place of Modern Uniforms. Consumes 1 of each good for +5% offense and defense. |

Changing aircraft or special weapons costs half the formation’s current organization on activation while mobilized. Removing either also incurs that organization cost. Activating Utility Gear while mobilized costs a quarter after the first week of a campaign.

### Bundled weapons, rations, and uniforms

Gas, Guns, Garb, and Grub adds equipment and ration choices to the formation’s mobilization panel. Equipment effects can stack where the prerequisites allow it. Goods below are per battalion unless given as a percentage of upkeep.

| Option | Requirement | Upkeep and effects |
| --- | --- | --- |
| Melee Weapons | Default. | −25% offense and defense and −10 percentage points kill rate. |
| Firearms | Gunsmithing and small arms on the market. | 0.5 Small Arms. Cancels the Melee Weapons penalties. Firearms must stay on while their upgrades are active. |
| Percussion Caps | Percussion Cap, Firearms and ammunition on the market. | 0.5 Ammunition. +5 flat offense and defense and +3 percentage points kill rate. |
| Rifling | Rifling and Firearms. | +5% Small Arms upkeep. +5 flat offense and defense and +3 percentage points kill rate. |
| Breechblocks | Repeaters and Firearms. | +10% Small Arms and Ammunition upkeep. +10 flat offense and defense and +5 percentage points kill rate. |
| Bolt Actions | Bolt Action Rifles, Percussion Caps and Breechblocks. | +10% Small Arms and Ammunition upkeep. +10 flat offense and defense and +5 percentage points kill rate. |
| Bread and Meat Rations | Default. | 0.6 Grain and 0.4 Meat. |
| Foraged Rations | Player choice. | Cancels the Bread and Meat ration inputs. Adds +10% devastation, +25% morale loss, −25 percentage points recovery, −25% morale recovery and −50% occupation. |
| Canned Rations | Canneries and groceries on the market. Foraging must be off. | Replaces the default Grain and Meat with 1 Groceries and adds 5 percentage points recovery. |
| Refrigerated Rations | Pasteurization, Canned Rations, and fruit, meat and electricity on the market. | Adds 0.25 Fruit, 0.25 Meat, 0.1 Electricity and 5 percentage points recovery on top of Canned Rations. |
| Traditional Uniforms | Default. | 0.5 Clothes. |
| Full Dress | Line Infantry and luxury clothes on the market. | 0.5 Luxury Clothes. +5 flat offense and +10% morale damage, at a cost of 10 percentage points recovery. |
| Modern Uniforms | Trench Works and steel on the market. Full Dress and Utility Gear must be off. | 0.5 Clothes and 0.1 Steel. +10 flat defense and +5 percentage points recovery. |
| Wine | Wine on the market. | 0.5 Wine. +10% morale recovery, +5% morale damage and +5 percentage points recovery. |

After the opening week, switching firearm equipment can cost half the formation’s current organization. Changing modern ration options while mobilized costs a quarter of its organization, and removing them also consumes morale. Activating Full Dress, Modern Uniforms or Utility Gear while mobilized costs a quarter of current organization. [Bundled options and KMPMP adjustments](../src/common/mobilization_options) · [Opening grace period](../src/common/history/global/GGGG_global.txt)

### Changes to Vanilla supplies

| Option | KMPMP change |
| --- | --- |
| Basic, Extra and Luxurious Supplies | The upkeep surcharge on Small Arms, Artillery, Ammunition, Oil, Radios and Tanks changes from +50%/+25%/+25% to +10%/+15%/+15% respectively. |
| Chocolate, Liquor and Opium | Each adds +5% morale damage and +5 percentage points recovery. Liquor costs 1 unit instead of 0.5. |
| Tobacco | Adds +5% morale damage and −5% morale loss. |
| Truck Transport | Replaces 0.5 Automobiles with 0.75 Engines and requires potential engine supply. Army movement speed goes from +30% to +25%. |
| Motorized Reconnaissance | Replaces 1 Automobile with 1.5 Engines and requires potential engine supply. |
| Flamethrowers | Uses 0.5 Oil instead of 1, plus 1 Fertilizer. Requires potential fertilizer supply as well as oil. |

[Vanilla option adjustments](../src/common/mobilization_options/kmpmp_00_mobilization_option.txt)

## Fortifications

Standing Army unlocks government-funded **Forts**. Each state’s maximum fort level rises with the technologies listed below. A fort in service can defend its owner and wartime allies. Withdrawing it from service removes its battle benefits. Bringing it back temporarily halves its small arms, artillery and ammunition requirements. The first completed level starts with an 80% defense penalty that decays over 52 weeks. Later material and design changes also apply reconstruction, and weapon changes start a 20% rearmament defense penalty. [Fort building](../src/common/buildings/FAE_buildings.txt) · [Reconstruction and combat](../src/common/on_actions/FAE_on_actions.txt)

| Method group | Option and research | Inputs and defensive effect |
| --- | --- | --- |
| Material | Wood Palisades, available with the fort | 60 Wood, 1.2 Tools. +1 entrenchment. |
| Material | Stone and Iron, Shaft Mining | 60 Iron, 2.4 Tools. +2 entrenchment and +0.8 fort defense. |
| Material | Steel and Concrete, Reinforced Concrete | 60 Steel, 6 Tools. +3 entrenchment and +1.6 fort defense. |
| Design | Bastions, available with the fort | +1.6 fort defense and +2 entrenchment. |
| Design | Polygonal Forts, Breech-Loading Artillery | +1.4 fort defense and +4 entrenchment. |
| Design | Bunkers, Concrete Fortifications | +3.2 fort defense and +6 entrenchment. |
| Heavy armament | Parapets, available with the fort | 1.2 each of Artillery and Tools. +0.8 fort defense. |
| Heavy armament | Casemates, Breech-Loading Artillery | 1.2 each of Artillery, Ammunition and Tools. +1.6 fort defense. |
| Heavy armament | Turrets, Defense in Depth | 2.4 each of Artillery, Ammunition and Tools, plus 1.2 Engines. +2.4 fort defense. |
| Light armament | Small Arms, available with the fort | 0.3 Small Arms. |
| Light armament | Gatling Guns, Handcranked Machine Gun | 0.6 each of Small Arms and Ammunition. +0.8 fort defense. |
| Light armament | Automatic Machine Guns, Automatic Machine Guns | 1.2 each of Small Arms and Ammunition. +1.6 fort defense. |

Inputs and flat contributions are for one fully staffed level. Bastions, Polygonal Forts and Bunkers slow enemy battle occupation by 1%, 2% and 3% respectively per fully staffed level before battle modifiers. Fort garrison mortality rises when the fort is used in battle, especially in concurrent battles. [Fort production methods and KMPMP adjustments](../src/common/production_methods)

**Siege and breaches.** In an eligible battle, the defending army’s unit count multiplies the fort’s entrenchment. Attackers’ siege points reduce the defense advantage, with a floor of 25% of the full bonus from this calculation. A breach is a separate battle condition. It gives the attacker +50% offense, +10 percentage points kill rate and +10% occupation, and the defender −25% defense, −10 percentage points kill rate and +30% casualties. Forts apply in land battles away from states with naval fortifications. [Battle modifiers](../src/common/on_actions/FAE_on_actions.txt) · [Breach conditions](../src/common/battle_conditions/FAE_battle_conditions.txt)

**Combat Engineers** unlock with Field Works. They use 2 Tools, add 4 siege points per participating battalion, give +5% defense and give +10% offense on elevated, forested and hazardous terrain. Dynamite adds 2 siege points to engineers. Rocket Artillery equipment contributes 2 siege points per battalion, plus 1 from Rocket Technology. These equipment contributions can add to a unit’s inherent siege value. Three Combat Engineer commander traits improve the chances of a breach or Dug In and reduce the likelihood of Mud. [Engineer option](../src/common/mobilization_options/000_FAE_mobilization_options.txt) · [Siege calculation](../src/common/scripted_effects/FAE_scripted_effects.txt) · [Commander traits](../src/common/character_traits/FAE_skill_traits.txt)

## Land units

All six Vanilla infantry types can upgrade to Panzergrenadiers. Cavalry is available as a default unit group. Existing land units retain their Vanilla Supply Capacity. [Land unit definitions](../src/common/combat_unit_types/kmpmp_00_land_combat_unit_types.txt) · [Unit groups](../src/common/combat_unit_groups/kmpmp_00_combat_unit_groups.txt)

| Existing unit | Supply Capacity | Changed upkeep or combat stats |
| --- | ---: | --- |
| Irregular Infantry | 25 | — |
| Line Infantry | 30 | +10 percentage points recovery. |
| Skirmish Infantry | 40 | +10 percentage points recovery. |
| Trench Infantry | 50 | +10 percentage points recovery. |
| Squad Infantry | 60 | +10 percentage points recovery. |
| Mechanized Infantry | 80 | +10 percentage points recovery. |
| Cannon Artillery | 30 | Kill rate +10 → +20 percentage points, 2 siege. |
| Mobile Artillery | 40 | Kill rate +20 → +30 percentage points, flat morale loss 8 → 7, 3 siege. |
| Shrapnel Artillery | 60 | Kill rate +30 → +40 percentage points, 4 siege. |
| Siege Artillery | 80 | Kill rate +25 → +35 percentage points, flat morale loss 6 → 5, 6 siege. |
| Heavy Tank | 100 | Kill rate +25 → +35 percentage points, 10 siege. Can upgrade to Breakthrough Tanks. |
| Hussars | 25 | — |
| Dragoons | 40 | Grain 1 → 2 and +2 Iron, offense 20 → 30, defense 25 → 20, flat morale loss 8 → 12, −15 percentage points recovery and +5 points kill rate. |
| Cuirassiers | 40 | Grain 1 → 2, Small Arms 2 → 0.5 and +1 Iron, defense 20 → 25, flat morale loss 8 → 10 and −10 percentage points recovery. |
| Lancers | 70 | Small Arms 2 → 1, Iron 2 → 3, offense 30 → 25, defense 20 → 25, flat morale loss 6 → 12, kill rate +5 → +10 percentage points and −10 points recovery. Removes the +5% morale-loss multiplier. |
| Light Tank | 100 | Offense 45 → 60, flat morale loss 4 → 6, −10 percentage points recovery and 8 siege. Can upgrade to Recon Tanks. |
| Shipboard Marines | 30 | — |
| Landing Marines | 45 | — |
| Assault Marines | 60 | — |

| Added unit | Unlock | Offense / defense | Supply Capacity | Upkeep | Other effects |
| --- | --- | ---: | ---: | --- | --- |
| Fort-Buster Artillery | Defense in Depth | 55 / 30 | 80 | 10 Artillery, 10 Ammunition, 1 Radios | 18 siege, +35 percentage points kill rate, +5 flat morale loss, +20% devastation, +10% occupation, −25% naval invasion efficiency and −20% mobilization and movement speed. Cannon, Mobile, Shrapnel and Siege Artillery can upgrade into it. It can also convert to Siege Artillery. |
| Breakthrough Tank | Interwar Tanks | 95 / 40 | 100 | 5 each Tanks, Artillery, Ammunition and Oil, 2 Radios | 12 siege, +40 percentage points kill rate, +3 flat morale loss, +20% morale damage, +25% devastation, −25% naval invasion efficiency and −20% mobilization and movement speed. It can convert to Heavy Tanks. |
| Recon Tank | Interwar Tanks | 75 / 60 | 100 | 3 each Tanks, Artillery, Oil and Ammunition, 2 Radios | 10 siege, +5 flat morale loss, +15% devastation, −10 percentage points recovery, +35% occupation, −25% naval invasion efficiency and +20% mobilization speed. It can convert to Light Tanks. |
| Panzergrenadiers | Interwar Mechanized Infantry | 60 / 70 | 80 | 3 each Small Arms and Ammunition, 2 each Oil and Radios, 1 Tanks | +2 flat morale loss, +10% devastation and +15 percentage points recovery. Blitzkrieg adds another 5 flat offense. |

Artillery Commander traits add +5%/+10%/+15% offense to Fort-Buster Artillery and +5%/+10%/+15% offense and defense to Heavy and Breakthrough Tanks. Fort-Buster and Breakthrough units also contribute to the chance of gaining these traits when they make up at least 20% of a qualifying army. [Artillery commander traits](../src/common/character_traits/zz_kmpmp_skill_traits.txt)

## Commander orders

For Heavy Barrage, use a commander with an artillery trait and at least 20% of the formation in one eligible artillery or heavy tank type. Fort-Buster Artillery and Interwar Heavy Tanks qualify in KMPMP; the Interwar Heavy Tank unit is displayed as **Breakthrough Tank**. Tank Assault requires an Innovative general and at least 30% of the formation in Heavy Tanks or at least 30% in Interwar Heavy Tanks (displayed as **Breakthrough Tanks**). The bundled order icons distinguish the advance and defend orders in the military interface. [Advance orders](../src/common/commander_orders/kmpmp_00_advance.txt) · [Order icons](../src/common/commander_orders)

A general can use **Rapid Advance (Cavalry Assault)** when any single eligible unit type makes up at least 30% of the formation. Eligible types are Cuirassiers, Hussars, Dragoons, Lancers, Light Tanks and Interwar Light Tanks, displayed as **Recon Tanks** in English. KMPMP adds the Interwar Light Tank type. The order retains +7 flat general advancement speed, +10% offense, morale damage and battle occupation, and +15% casualties taken by the commander’s side. [Advance orders](../src/common/commander_orders/kmpmp_00_advance.txt) · [English unit name](../src/localization/english/kmpmp_interfaces_l_english.yml)

**Commander recruitment.** The default pool size and number of candidates offered each increase from three to five. Commanders leave the recruitment pool at age 50 instead of 55. The random age roll starts at 11 years instead of 20, before the random years are added. Discarded characters are kept for six months by default before deletion, down from twelve. [Gameplay settings](../src/common/defines/kmpmp_00_defines.txt)

## Invasions and naval operations

- **Invasion preparation.** Land and naval invasions wait 30 days instead of 14 after the first army arrives at the invasion front before they can begin advancing. An enemy fleet blocking the landing can still delay a naval invasion.
- **Occupation for war goals.** A state counts as occupied for contesting a war goal once at least 99.99% of it is occupied, up from 50%.
- **Attrition.** When a unit suffers attrition, the base weekly manpower loss ranges from 2.4% to 7.2% of its manpower, down from 4% to 12%.
- **Convoy defense.** Patrols reduce convoy-raiding strength by the patrolling flotillas’ combat defense with a factor of 0.25, up from 0.15.
- **Fleet upgrades.** The weekly fleet upgrade cap drops from 5% to 2.5% of the formation.
- **Supply ships.** Supply capacity doubles from 500 to 1,000 per ship. [Supply ship](../src/common/ship_types/kmpmp_00_ship_types.txt)

[Gameplay settings](../src/common/defines/kmpmp_00_defines.txt)

<a name="war-support-and-shortages"></a>

## War support and shortages

KMPMP adds a −0.02% prestige-from-army-power-projection modifier that scales with total army power projection. [Army prestige modifier](../src/common/static_modifiers/kmpmp_00_code_static_modifiers.txt)

Casualties count less toward war-support loss. The casualty factor is −0.825 instead of Vanilla’s −2.0, scaled by casualties relative to manpower. [War support define](../src/common/defines/kmpmp_00_defines.txt)

There is an extra penalty based on the share of your incorporated states whose controller differs from their owner. The count includes occupation outside the war being evaluated. The contribution is 0 for no occupation, −0.1 below 10%, −0.5 at 10–<25%, −1 at 25–<50%, −2 at 50–<75%, −3 at 75–<90% and −10 at 90% or more. [Occupation count](../src/common/script_values/kmpmp_sv.txt) · [War-support values](../src/common/script_values/zz_kmpmp_war_support_values.txt)

Defensive Cooperation and Aggressive Coordination add war support at the levels listed in [Power Blocs](POWER_BLOCS.md#principles). Cinema adds +0.2 through research. These contributions offset other war-support losses. [Cinema](../src/common/technology/technologies/kmpmp_production.txt)

| Journal entry | Who and when | What must happen and what the result does |
| --- | --- | --- |
| [Military Goods Shortages](../src/common/journal_entries/kmpmp_military_goods_shortage_je.txt) | Eligible countries committed to a diplomatic play. | Checked weekly. Low is **50% to below 60%** above base price, medium **60% to below 75%**, high **75% or more**. Small arms reduce training by 10/15/30%. Ammunition reduces army recovery by 5/15/25%. Artillery reduces cannon, mobile, shrapnel, siege and fort-buster artillery offense by 5/10/25%. Tanks reduce the offense and defense of mechanized infantry, Panzergrenadiers and tank units by 5/10/15 flat points. Radio shortages start at medium and reduce squad infantry, mechanized infantry, Panzergrenadiers, siege and fort-buster artillery, and tank offense by 10/20%. Leaving the play removes the penalties. [Shortage effects](../src/common/static_modifiers/kmpmp_military_goods_shortage_modifiers.txt) |

The airplane-shortage indicators warn of expensive supply without imposing a separate combat penalty. [Shortage values](../src/common/static_modifiers/kmpmp_military_goods_shortage_modifiers.txt)

## Technology changes, explained

The tables give the changes from Vanilla 1.15.3 and the technologies connected to the new entries on the research tree.

### Changes to existing technologies

| Technology | Exact KMPMP effect |
| --- | --- |
| Electric Telegraph | Reduces radicals caused by conquest by 5% and reduces war support lost to casualties by 25%. |
| Military Statistics | Adds 1 maximum investment level to the conscription institution and reduces radicals caused by conquest by 5%. |
| War Propaganda | Reduces radicals caused by conquest by 5%; increases war support gained from battles by 25% and reduces war support lost from battles by 20%. |
| Wargaming | Adds 1 maximum investment level to the conscription institution. |
| Dynamite | Gives Combat Engineers +2 siege ability. Its existing terrain effect also disables the bundled Difficult Terrain and Very Difficult Terrain traits. |
| Standing Army | Adds 1 to the maximum level of state fortifications. |
| Napoleonic Warfare | Adds 1 to the maximum level of state fortifications. |
| Field Works | Adds 1 to the maximum level of state fortifications. |
| Breech-Loading Artillery | Adds 2 to the maximum level of state fortifications. |
| Defense in Depth | Adds 2 to the maximum level of state fortifications. |
| Concrete Fortifications | Adds 3 to the maximum level of state fortifications. |

### New KMPMP technologies

| Technology | Effect or unlock | Technology-tree links |
| --- | --- | --- |
| Lessons from the Great War (era 6) | +10% unit recovery rate; +5% army and navy offense and defense; +2 character advancement speed. If either side has the technology, the land-battle calculation halves the size used for both sides before combat-width modifiers and availability limits. The researching country also gains a separate −50% total combat-width modifier. [Battle size](../src/common/script_values/zz_kmpmp_command_values.txt) | Mobile Armor; Chemical Warfare. |
| Anti Tank Defences (era 6) | +2 maximum fortification levels and +5% army defense. | Concrete Fortifications; Lessons from the Great War. |
| Combined Arms Strategy (era 6) | Unlocks the Close Air Support, Fighter Planes, and Tactical Bombers mobilization options. | Military Aviation; Lessons from the Great War. |
| Interwar Tanks (era 6) | Unlocks Breakthrough Tanks and Recon Tanks. | Mobile Armor; Lessons from the Great War. |
| Rocket Technology (era 6) | Adds +1 siege ability. | Military Aviation; Chemical Warfare. |
| Rocket Artillery (era 6) | Unlocks the Rocket Artillery mobilization option. | Rocket Technology. |
| Interwar Mechanized Infantry (era 6) | Unlocks Panzergrenadiers. | NCO Training; Lessons from the Great War. |
| Blitzkrieg (era 6) | +30% occupation, +1 general advancement speed, +30% army movement speed, +5% army offense and defense, and +5 offense for Interwar Mechanized Infantry. | Stormtroopers; Lessons from the Great War. |

[Military technologies](../src/common/technology/technologies/kmpmp_military.txt) · [Technology changes](../src/common/technology/technologies)
