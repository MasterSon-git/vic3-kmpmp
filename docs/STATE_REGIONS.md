# State regions

Use the resource examples and state traits below to plan regional industries. The [country profiles](COUNTRY_CHANGES_BY_COUNTRY.md) cover other opening changes.

[Resources](#country-facing-state-region-economic-changes) · [State traits](#state-traits) · [Incorporation](#incorporation) · [Decrees](#state-decrees)

<a name="state-region-changes-by-1836-owner"></a>

<a name="country-facing-state-region-economic-changes"></a>

## Resource opportunities

Start with the goods your opening needs. If Iron is expensive in your market,
compare the cost of expanding a local mine with importing it. A higher regional
cap gives you room to expand. Check how many levels already exist and whether
the state can staff more. In a split region, use the capacity in your own state
panel when choosing what to build. An undiscovered oil deposit is a later
opportunity, so plan your opening around goods you can already access.

The table compares Vanilla and KMPMP at the 1836 start. Mine and logging figures
are building level caps. Farms and plantations share arable land.

| Opening | State region | Vanilla → KMPMP |
| --- | --- | --- |
| Japan and Ezochi | Yezo (split) | Iron 4 → 43, lead 5 → 50, sulfur 22 → 47, logging 9 → 21, coal 59 → 56 |
| Japan | Tohoku | Coal 6 → 30, arable land 80 → 100 |
| Japan | Shikoku and Kanto | Shikoku iron 4 → 30 and new coal capacity of 25. Kanto gains an oil deposit of 15. |
| Poland and Russia | Płock (split) | Coal 24 → 54, logging 8 → 20, new iron capacity of 30 |
| Poland and Russia | Warszawa and Baku | Warszawa logging 9 → 15. Baku oil deposit 100 → 150. |
| Austria and Hungary | Styria, Great Hungarian Plain and Ruthenia | Styria gains sulfur capacity of 15, Great Hungarian Plain arable land 110 → 130, and Ruthenia gains iron capacity of 30. |
| Iberia | Alentejo and Galicia | Alentejo coal 4 → 30, iron 16 → 30 and logging 2 → 10. Galicia iron 4 → 36. |
| Norway | Eastern, Northern and Western Norway | Arable land 20 → 40 in Eastern and Western Norway, 20 → 30 in Northern Norway. Western Norway also gains an oil deposit of 25. |
| Ottoman Empire and Persia | Aydin, Baghdad and Irak-i-Ajami | Aydin gains iron capacity of 30 and arable land 35 → 47. Baghdad arable land 40 → 55. Irak-i-Ajami iron 7 → 27. |
| Caribbean | Bahamas and West Indies (split) | The Bahamas gains tobacco and arable land rises from 10 to 30. West Indies arable land 30 → 40. |
| Bolivia and North Peru | Antofagasta and Lima | Antofagasta gains coal capacity of 30 and arable land 10 → 60. Lima arable land 40 → 77, iron 21 → 30, sulfur 28 → 40 and logging 11 → 20. |

[State-region source files](../src/map_data/state_regions)

## State traits

Croatia, Dalmatia, Montenegro and Istria gain Natural Harbors. The trait gives
+10% port and shipyard throughput, +15% trade capacity and +5 percentage points
of market access price impact. Corrientes loses Paraná River, Basra and Baghdad
lose Euphrates River, and Diyarbakir loses Tigris River.

- **Terrain.** Victoria Tweaks Mod shifts construction penalties from named
  geographic traits to Difficult Terrain (−10% state construction efficiency)
  and Very Difficult Terrain (−20%). Dynamite cancels both penalties.
  [Terrain](../src/common/state_traits/vtm_generic_traits.txt) · [Construction offsets](../src/common/state_traits/vtm_construction_traits.txt)
- **Rivers and straits.** Many river and strait traits add 5 points of market
  access price impact. Check which traits apply to the state you are developing.
  [River and strait traits](../src/common/state_traits/kmpmp_rivers_traits.txt)
- **Caribbean Sea.** Western Cuba, the Bahamas, West Indies, Puerto Rico, Jamaica
  and Haiti gain +10% sugar and tobacco plantation throughput.
  [Caribbean trait](../src/common/state_traits/kmpmp_traits.txt)

## Incorporation

KMPMP reduces base incorporation time from 25 to 10 years for unrelated homelands and from 15 to 10 years for shared-tradition or shared-trait-group matches. The [nation-size modifiers](COUNTRY_CONTENT.md#country-balance) also give Small Nation +15%, Medium Nation +10%, and Massive Empire +5% incorporation speed. [Incorporation defines](../src/common/defines/kmpmp_00_defines.txt)

## State decrees

Emmigration Edict and Public Health Program each cost **100 Authority**. The private construction ban has its own cost and eligibility. [Private construction controls](ECONOMY.md#private-construction-controls)

| Decree | Unlock and effects |
| --- | --- |
| Emmigration Edict | Romanticism. In a state connected to its market without Greener Grass Campaign, gives −1 standard of living, −25% turmoil effects and −75% migration attraction. |
| Public Health Program | Unlocks with Centralization and gives +9% birth rate and −5% mortality in the state. |

| Changed decree | KMPMP change |
| --- | --- |
| Road Maintenance | Adds +10% construction-sector throughput in the state. |
| Emergency Relief | Adds −35% radical growth from standard-of-living changes at each acceptance level, +10 percentage points peasant education access and +15% population-based bureaucracy cost. |
| Promote Social Mobility | Adds +10% university and arts-academy throughput. Also applies to the Tsar variant. |
| Promote National Values | Requires Centralization instead of Nationalism. Assimilation and conversion each rise from +50% to +200%. The Tsar variant raises both from +65% to +250%. Both add +25% loyalist growth under Full Acceptance and Second-class Citizen. |
| Encourage Manufacturing Industry | Adds +5% state construction efficiency. Also applies to the Tsar variant. |
| Greener Grass Campaign | Excludes states with the Emmigration Edict, including under the Tsar variant. Its contribution to the monthly cultural-community creation chance rises from 0.5 to 1.5 percentage points before other modifiers and caps. [Community calculation](../src/common/script_values/kmpmp_cultural_community_values.txt) |
| Enlistment Efforts | Training rate +25% → +35%, or +30% → +40% under the Tsar variant. |

[New decrees](../src/common/decrees/kmpmp_new_decrees.txt) · [Changed decrees](../src/common/decrees/kmpmp_00_decrees.txt) · [Tsar variants](../src/common/decrees/kmpmp_tsarpoints_decrees.txt)
