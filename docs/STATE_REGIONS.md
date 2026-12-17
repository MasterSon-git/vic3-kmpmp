# State regions

Use the resource examples and state traits below to plan regional industries. The [country profiles](COUNTRY_CHANGES_BY_COUNTRY.md) cover other opening changes.

[Resources](#country-facing-state-region-economic-changes) · [State traits](#state-traits) · [Incorporation](#incorporation) · [Decrees](#state-decrees)

<a name="state-region-changes-by-1836-owner"></a>

<a name="country-facing-state-region-economic-changes"></a>

## Resource opportunities

These examples show where KMPMP changes the resource choices available to a
country at the 1836 start. In a split region, check the resource potential
shown for your holding in the state panel. Region-wide caps and deposits cover
the whole region, including land held by other countries.

| Campaign | Resource opportunities |
| --- | --- |
| Japan and Ezochi | Yezo has much more iron, lead, sulfur and lumber potential with slightly less coal. Tohoku gains coal and arable land, Shikoku gains coal and iron, and Kanto gains undiscovered oil. |
| Poland and Russia | Split Płock gains coal and logging capacity and can support iron mines. Warszawa gains logging. Baku has more undiscovered oil. |
| Austria and Hungary | Styria gains sulfur. Great Hungarian Plain gains arable land and Ruthenia gains iron. |
| Iberia | Alentejo gains coal, iron and logging capacity. Galicia has more iron. |
| Norway | All three regions gain arable land. Western Norway also gains an undiscovered oil deposit. |
| Ottoman Empire and Persia | Aydin gains iron and arable land. Baghdad gains arable land, and Irak-i-Ajami has more iron. |
| Caribbean | The Bahamas gains arable land and can grow tobacco. The split West Indies region gains arable land. |
| Bolivia and North Peru | Antofagasta gains coal and more arable land. Lima has more room for iron and sulfur mines, logging and agriculture. |

See the [state-region definitions](../src/map_data/state_regions) for the
underlying caps, crops and deposits.

## State traits

Croatia, Dalmatia, Montenegro and Istria gain Natural Harbors. Corrientes loses
Paraná River, Basra and Baghdad lose Euphrates River, and Diyarbakir loses
Tigris River.

- **Terrain.** Victoria Tweaks Mod shifts construction penalties from named
  geographic traits to Difficult Terrain and Very Difficult Terrain. Dynamite
  cancels the penalties from both of those traits.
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
