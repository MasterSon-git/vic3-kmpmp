# Power Blocs

Review the bloc changes before choosing an identity, setting principles or reforming. [Shared features](FEATURES.md) · [Politics and diplomacy](POLITICS_AND_DIPLOMACY.md)

## Identities and membership

A member can freely leave at a bloc leverage advantage of **60 or less**, up from **30**. The bloc leader retains its separate exit option. [Identity definitions](../src/common/power_bloc_identities/kmpmp_00_power_bloc_identities.txt)

| Identity | KMPMP changes |
| --- | --- |
| Trade League | The leader gains +5% manufacturing throughput. All members gain +5 percentage points of dividend taxation. |
| Sovereign Empire | All members receive −0.05 subject liberty desire per week. In Vanilla the leader alone receives it. |
| Ideological Union | The leader’s law enactment speed bonus falls from +15% to +10%. Members gain +10% loyalists from legitimacy. |
| Military Treaty Organization | The leader gains +10% unit experience. Members gain −5% loan interest, +10 percentage points unit recovery and +10% Armed Forces political strength. Base cohesion rises from 30% to 40% of its maximum target. |
| Religious Convocation | Members’ conversion bonus rises from +33% to +50%, and military goods cost falls by 2.5%. |
| Cultural Commonwealth | Members, including the leader, gain +2.5% birth rate. |

**Switch identity** is enabled by default in the host’s rules. Open the bloc panel as its leader and use the identity switch to refound the bloc. The reformed bloc starts at zero cohesion. Leverage with non-members resets. Members rejoin with their leverage advantage rebuilt toward 30% of its former value, in 10-point steps. They lose 30 relations with the leader, and subjects also gain 30 liberty desire. The switch preserves unused mandates plus half the levels already invested in principles, rounded down. The script caps this amount at five plus the saved-mandates rule value. That rule defaults to nine and offers 3, 6, 9, 12 or 15. The founding screen accounts for the mandate used when refounding. [Host rules](../src/common/game_rules/kates_power_bloc_game_rules.txt) · [Reform effects](../src/common/scripted_effects/kates_power_bloc_scripted_effects.txt) · [Mandate calculation](../src/common/script_values/kates_power_bloc_script_values.txt)

## Leverage and mandate progress

- **Invitations.** A bloc needs 175 leverage advantage to invite a country instead of 200.
- **Economic ties.** Economic dependence uses a base contribution of 300 instead of 200. Foreign Investment doubles that contribution instead of multiplying it by 1.5.
- **Culture and religion.** Sharing a heritage group, language group or tradition qualifies for 100 cultural-proximity leverage. Shared heritage adds 50, and shared heritage together with a shared language group or tradition adds another 50. The four primary-culture discrimination multipliers are 0.8, 0.85, 0.9 and 0.95, up from 0.6, 0.7, 0.8 and 0.9 respectively. Where the separate religious-discrimination penalty applies, the multiplier rises from 0.7 to 0.85. A Religious Convocation with Sacred Civics gets 125 leverage from shared state religion instead of 100.
- **Population.** Population-based resistance scales per 1.2 million people instead of per million. It reaches the existing cap at 120 million people instead of 100 million.
- **Leadership.** A successful leadership challenge takes 36 months instead of 12. The bloc founder retains its 0.75 factor, so its successful challenge takes 27 months instead of nine. The Weak Power Bloc cohesion penalty is −25% instead of −50%.
- **Mandates.** The leader’s positive flat mandate bonuses add to the bloc’s progress. Its national percentage modifiers then scale the total. Great Power rank supplies +15%. [Other sources of mandate progress](COUNTRY_CONTENT.md#country-balance)

  Country-specific flat bonuses are read from the **Power Bloc leader**, not summed across all members. Small Nation and Medium Nation each provide **+4 flat mandate progress** when that country leads the bloc. This is not +4% and does not apply when the country is merely a member.

[Leverage and mandate formulas](../src/common/script_values/zz_kmpmp_01_power_bloc_values.txt) · [Gameplay settings](../src/common/defines/kmpmp_00_defines.txt) · [Country ranks](../src/common/country_ranks/kmpmp_00_country_ranks.txt)

## Principles

Rows give the effects that differ from Vanilla at each level. Bonuses apply to members unless the row specifies the bloc, its leader or an institution. An effect repeated at a higher level is already included in that level.

| Principle | Level | KMPMP changes |
| --- | --- | --- |
| Construction | II–III | −10% loan interest at both levels. III also adds +15% construction-sector throughput. |
| Internal Trade | I–III | Manufacturing throughput +5%, +10%, +10%. |
| Market Unification | I–II | I removes the +10% infrastructure bonus. II gives the bloc +100 trade advantage in place of its customs union. Use III to unify markets through this principle. |
| Advanced Research | III | The Innovation cap bonus falls from +5 to +4 per Schools institution level. |
| Defensive Cooperation | I–III | National Defence institution change speed +25%/+40%/+50% and cost −10%/−25%/−50%. II and III add −10% military wages and +0.5/+0.75 war support respectively. III also adds −5% mobilization and military-goods costs and removes automatic participation in fellow members’ defensive plays. |
| Aggressive Coordination | I–III | Adds +0.75/+1/+1 war support. II and III reduce war support lost to casualties by 35% instead of 15%. III changes bloc cohesion −10 → −5 and member infamy generation +15% → −10%, adds +5 percentage points recovery and reduces military-goods costs by 10%. |
| External Trade | I–III | +10% supply-ship construction efficiency at every level. II and III add 100 state trade capacity and +5%/+10% manufacturing throughput respectively. III also adds +30% trade quantity. |
| Food Standardization | I–III | Agriculture throughput rises from +10% to +15%/+15%/+20%. Mortality changes from −10% to −5% at II and −7.5% at III. |
| Police Coordination | I–III | Home Affairs institution change speed +25%/+40%/+50% and cost −10%/−25%/−50%. III raises the per-level Police authority bonus from +50 to +65. |
| Transportation Infrastructure | I–III | Pollution’s health reduction changes by −2.5%/−5%/−10%. II and III add +2.5%/+5% total infrastructure. III also adds 5 percentage points to market access price impact. |
| Military Industry | I–III | +10% munitions-plant throughput at every level. |
| Colonial Offices | I–III | Health System institution change speed +25%/+40%/+50% and cost −10%/−25%/−50%. III adds +5% unincorporated building throughput, plus +25 authority and +2% construction in unincorporated states per Colonial Affairs level. |
| Foreign Investment | I–III | +25% investment-pool contribution efficiency for engineers and shopkeepers at each level. II and III add +10% influence. III adds +5 percentage points of government-dividend efficiency and +5% authority. |
| Creative Legislature | Group, III | The group requires Ideological Union. III adds 10 percentage points to law enactment success. |
| Freedom of Movement | I–III | Migration quota rises by +15%/+20%/+20% instead of +25%. II and III give +30% mass migration attraction instead of +50%. III adds 5 percentage points education access. |
| Exploit Members | III | Cohesion changes −20 → −10 and the income transfer factor to the leader rises from 5% to 10%. |
| Sacred Civics | II–III | Reduces radical growth from standard-of-living changes at each acceptance level by 7.5%/15%. III also reduces wages of pops outside the state religion by 25%. |
| Ideological Truth | Group, I–III | The group no longer requires Ideological Union. All levels remove the −33 opposition agitator popularity penalty. II and III reduce Bolster and Suppress costs by 50% instead of 25%. III adds −15% radical growth from standard-of-living changes at each acceptance level and −30 percentage points political movement radicalism. |
| Companies | I–III | +15% Industrialist political strength at each level. II and III add +10% capitalist investment-pool contribution efficiency. III gives two free charters instead of one. |
| Shared Canon | II–III | Assimilation rises from +10% to +25% at both levels. |

[Principle definitions](../src/common/power_bloc_principles/kmpmp_00_power_bloc_principles.txt) · [Principle groups](../src/common/power_bloc_principle_groups/kmpmp_00_power_bloc_principle_groups.txt) · [Bloc statues](ECONOMY.md#shared-technology-building-and-production-method-changes)
