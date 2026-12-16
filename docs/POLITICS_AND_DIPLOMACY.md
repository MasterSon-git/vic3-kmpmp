# Politics and diplomacy

Game rules, power and recognition, domestic politics, Power Blocs and diplomacy in Victoria 3 **1.15.3** with KMPMP. For individual countries, see [starting conditions](COUNTRY_CONTENT.md#start-setup) and [treaties and truces](COUNTRY_CONTENT.md#historical-diplomacy-differences). [Country profiles](COUNTRY_CHANGES_BY_COUNTRY.md) · [Shared features](FEATURES.md) · [All documentation](../README.md#documentation).

[Game rules](#game-rules) · [Diplomatic actions](#country-to-country-diplomatic-actions) · [Power Blocs](POWER_BLOCS.md) · [Recognition](#recognition) · [Laws](#what-each-changed-law-does) · [Interest Groups](#interest-group-trait-effects-and-country-assignments) · [Player bonuses](#thirteen-selectable-player-bonuses) · [Society technologies](#society-technologies)

## Game rules

| Rule | Default | Other settings or conditions |
| --- | --- | --- |
| Age of Warfare | Player countries get a 25-year decaying modifier with +60% Arms Industries, Artillery Foundries and Munitions Plants throughput, −30% mobilization goods requirements, and −15% Small Arms, Ammunition and Artillery input. | Disable the modifier or apply it to all countries. |
| Multiculturalism | The law is available. | The host can ban the law. |
| Protectorate markets | Vanilla market rules. | The host can keep player-controlled protectorates in their own markets. The monthly rule exempts Trade League members and members of blocs with Market Unification III. |
| Trading States relations | Ignore relations. | Direct trades and Transfer State treaties use the same relations eligibility in either setting. |
| Monument effects | Full effects. | Prestige Only and No Effects also apply to Cultural Commonwealth statues. |
| Power Bloc identity switch and saved mandates | Switch enabled, nine saved mandates. | The host can disable switching and change the limit. [Bloc rules](POWER_BLOCS.md#identities-and-membership) |
| AI siege bonus | No extra siege multiplier for the AI. | Forts & Engineers offers Low, Medium, High, Very High and Extreme settings. [Fortifications](MILITARY.md#fortifications) |
| Stockpiling | Military goods are enabled for players initially. | Configure price targets, reserve sizes, coverage, favored states and which AI countries and goods participate. [Stockpile rules](ECONOMY.md#stockpiling) |

[Game options](../src/common/game_rules) · [Starting rule effects](../src/events/kmpmp_apply_game_rules.txt)

## Country-to-country diplomatic actions

These rules cover changes to actions, treaties and diplomatic plays available across countries.

| Replaced or added action | KMPMP change |
| --- | --- |
| Increase/damage relations | Influence cost falls from 150 to 50 for improving relations and from 100 to 50 for damaging them. Progress and caps are inherited. |
| Break truce | Available against a truce partner to a non-revolutionary country that can start aggressive plays and has not committed to a play. Breaking it creates 10% radicals and a five-year penalty. The diplomatic incident starts at 1 infamy per million target population, bounded between 5 and the Infamous threshold, then modified by infamy generation. You must honor the next truce with that target before breaking another one. [Action](../src/common/diplomatic_actions/break_truce.txt) · [Infamy calculation](../src/common/script_values/break_truce.txt) |
| Redeem obligation | Adds a six-month bilateral cooldown so the same pair cannot repeatedly convert obligations into relation gain; redeeming gives +30 relations and clears the obligation. |
| Trade States action | The host can choose **Ignore** to waive the relations threshold, or **Vanilla** to require relations above Poor. Other requirements, including diplomatic relevance and territorial checks, still apply. The direct trade gives both participants −150 influence for three years and creates six-month one-way truces from the land recipient to eligible third-party neighbors. [Trade action](../src/common/diplomatic_actions/kmpmp_04_trade_states.txt) |
| Lump-sum transfer | Send money to a country at peace, fighting alongside you, or fighting without a player enemy. Open **Budget → Money Transfer**, choose the amount and find the recipient by region. The minimum is £1,000. The sender can use reserves and unused credit, up to the recipient’s unused reserve capacity plus its debt. Each sender has a two-year cooldown per recipient. [Transfer eligibility](../src/common/scripted_triggers/lump_sum_transfer_triggers.txt) |
| Rivalry | The pact’s forced duration rises from 12 to 60 months. |
| Embargo | The pact’s forced duration rises from 12 to 60 months. |
| Subject actions | Raise Payments costs 30 influence (was 25), Exempt from Service 10 (was 0). Support Regime costs 75 (was 50), with legitimacy −5 for the actor and +15 for the target (was −10/+20). Knowledge Sharing costs 75 (was 50), with technology spread −5%/+15% (was −10%/+25%). An overlord cannot cancel Grant Own Market while the protectorate meets the host rule’s forced-market conditions. |
| Diplomatic-play changes | Targets may add war goals in revolutions and secessions. The Scandinavian leadership and unification plays require Nationalism in place of Pan-Nationalism. Their interest-marker and infamy fields are inherited. The interface warns before declaring neutrality when the initiator is an ally or the target has an alliance or defensive pact. Targets of Open Market and Regime Change plays cannot Give In. In a war with either goal, the defender’s war leader can capitulate and either side can use Propose Peace only once the defender’s war support is at or below 10. [Play and war controls](../src/common/scripted_guis/kmpmp_diplomatic_play_gui.txt) |

**AI participation.** An AI with at least 1.5 times its opponents’ military strength stops seeking sways, down from twice their strength. Plays involving a subject reduce AI neutrality by 70 instead of 50. AI reverse sways give much less weight to offering to become a subject and penalize offers to transfer an existing subject more heavily. [AI settings](../src/common/defines/vtm_00_ai.txt)

### Treaty articles

The **Transfer State** article charges 150 influence and can create six-month one-way truces from the state recipient to eligible neighboring countries. [Treaty transfer](../src/common/treaty_articles/kmpmp_06_transfer_state.txt)

The **Transfer State** article charges 150 influence and can create six-month one-way truces from the state recipient to eligible neighboring countries. [Treaty transfer](../src/common/treaty_articles/kmpmp_06_transfer_state.txt)

Transfer State charges 150 influence to the source and applies −150 influence to the recipient through the article. Its negotiation checks exclude countries committed to a play and require diplomatic relevance. The initiator must be out of default and free of revolutionary status. Prohibit Trade with Global Market stops reducing relations automatically.

| Treaty article | Influence, Vanilla → KMPMP |
| --- | ---: |
| Defensive Pact | 100 → 200 |
| Guarantee Independence | 50 → 100 |
| Support Independence | 50 → 25 |
| Take on Debt | 0 → 125 |
| Transfer Money | 25 → 100 |
| Transfer State | 0 → 150 |
| Foreign Investment Rights | 25 → 100 |
| Military Assistance | 25 → 50 |
| Transfer Goods | 10 → 75 |
| Acquire Monopoly for Company | 25 → 75 |
| Law Commitment | 25 → 150 |

The Foreign Investment Rights article also applies −100 influence to its source. If China starts AI-controlled, an Alliance, Defensive Pact or Foreign Investment Rights agreement needs a player on one side and a country outside the Chinese-country list on the other. See [China’s opening](COUNTRY_CHANGES_BY_COUNTRY.md#china).

Use the treaty draft’s binding-period arrows to adjust the term in years. Click to move by one year, Shift-click by five, Ctrl-click by ten or Alt-click by twenty. The draft selector spans three to 99 years. [Treaty draft controls](../src/gui/right_click_menu.gui)

**Enforced articles.** Transfer Money infamy scales with the amount relative to the payer’s fixed income. The main amount contributes 5–50 infamy, with a separate surcharge for existing incoming transfers and a deduction when defending against the payer. Transfer Goods infamy scales with the requested quantity and the target market’s sell orders, with a variable contribution of 0–15. The wartime Occupy State article is available against the opposing side for an eligible state. It costs no influence, maneuvers or infamy, and uses control of the target state for contesting the war goal. [Money](../src/common/treaty_articles/kmpmp_05_transfer_money.txt) · [Goods](../src/common/treaty_articles/kmpmp_13_goods_transfer.txt) · [Occupation](../src/common/treaty_articles/kmpmp_occupy_state.txt)

The full changes are in the [diplomatic actions](../src/common/diplomatic_actions), [diplomatic plays](../src/common/diplomatic_plays/kmpmp_00_diplomatic_plays.txt), and [treaty articles](../src/common/treaty_articles).

**Radicals from conquest.** The base radicalization rate drops from 10% to 0% when a conquered state is both a homeland and claimed by the conqueror. It drops from 30% to 0% when only one condition applies. The default rate stays at 50% when neither condition applies. [Gameplay settings](../src/common/defines/kmpmp_00_defines.txt)

## Country ranks, laws, political groups, and identities

| Definition group | All KMPMP changes |
| --- | --- |
| Country ranks | Relative prestige thresholds change from 0.75 to 0.65 for Great Powers, 0.50 to 0.40 for Major Powers and 0.15 to 0.14 for Minor Powers. Great Powers gain +15% mandate progress. Major Powers gain −15% influence, Minor and Insignificant Powers −25% each, alongside their vanilla flat influence. Technology spread for Unrecognized Major, Regional and ordinary Unrecognized Powers changes from −15% to −10%, −20% to −15% and −25% to −12.5%, respectively. The Decentralized throughput penalty changes from −40% to 0%. |
| Law definitions | Adds the law effects listed below. Institution effects scale with investment while the corresponding law is enacted; KMPMP does not enact them automatically. Multiculturalism and Militarized Police replace their vanilla definitions. |
| Interest-group definitions | The replacements change the Armed Forces and Industrialists enable scripts. They add German trait branches. The Industrialists also include branches for the British East India Company and other company countries. The vanilla attraction and leader-weight fields are carried over. |
| Interest-group traits | KMPMP adds effects to eleven existing traits and defines four KMPMP traits. The table below gives every changed effect and the country or religion rule that assigns the trait. KMPMP also changes the Armed Forces and Industrialists trait assignment rules. |
| Character ideology | The Fascist country trigger uses Nationalism in place of Political Agitation and retains the Brazil exclusion. The replacement carries over vanilla law stances and leader weights. |
| Power Blocs | Member and leader bonuses, market integration, bloc leverage, identity reform and principle effects change. [Power Bloc comparison](POWER_BLOCS.md) |

[Country ranks](../src/common/country_ranks/kmpmp_00_country_ranks.txt) · [Laws](../src/common/laws) · [Interest Group traits](../src/common/interest_group_traits) · [Fascist ideology](../src/common/ideologies/kmpmp_01_character_ideologies.txt)

## Recognition

Enforcing war goals no longer grants or removes progress in **Earning Recognition**. [War-goal effects](../src/common/scripted_effects/kmpmp_wargoal_enforced_effects.txt)

Each month, GDP per capita of at least 1 and average standard of living above 12 each give +1, replacing Vanilla’s top-20 rankings in those categories. GDP per capita of 0.8 or less gives −1 in place of Vanilla’s penalty for absolute GDP outside the top 30. Standard of living below 10 also gives −1. The bonus for a top-10 absolute GDP and the other Vanilla checks still apply. [Recognition progress](../src/common/scripted_progress_bars/zz_kmpmp_00_victoria_progress_bars.txt)

## What each changed law does

**Assimilation and conversion.** Each base monthly rate rises from 0.2% to 0.4% of an eligible pop. Assimilation in homelands still uses a 0.75 factor, giving a base rate of 0.3% there. Conversion in unincorporated states still uses a 0.1 factor, giving a base rate of 0.04% there. Laws and other modifiers can adjust these rates. [Gameplay settings](../src/common/defines/kmpmp_00_defines.txt)

Each value is the contribution of the enacted law in vanilla → KMPMP. Institution effects are per investment level. Only changed fields are shown. [Law definitions](../src/common/laws)

| Law | Effective change |
| --- | --- |
| State Religion | Acceptance from State Religion +25 → +30. |
| Total Separation | Acceptance from State Religion +15 → +20, Acceptance from Religious Traits +15 → +20, Acceptance from Religious Trait Groups +15 → +20, Acceptance from no shared Religious Traits +15 → +20. |
| State Atheism | Authority +200 → +300, Acceptance from State Religion +15 → +30, Acceptance from no shared Religious Traits -10 → -15. |
| Ethnostate | Birth Rate 0% → +8%, Migration Attraction 0% → -10%, Migration Restrictiveness 0 → -10. |
| National Supremacy | Migration Attraction 0% → -5%. |
| Cultural Exclusion | Migration Attraction 0% → +5%. |
| Multiculturalism | The game-rule ban hides the law and blocks enactment and imposition. |
| Frontier Colonization | Per institution level — Migration Attraction in Unincorporated States 0% → +5%, Colonial Growth Generation 0 → +0.1. |
| Colonial Resettlement | Per institution level — Education Access in Unincorporated States 0% → +4%, Manufacturing Industries Throughput in Unincorporated States 0% → +2%, Infrastructure 0% → +3%. |
| Colonial Exploitation | Per institution level — Agriculture Throughput in Unincorporated States 0% → +3%, Plantations Throughput in Unincorporated States 0% → +3%, Rubber Plantations Throughput in Unincorporated States 0% → +3%, Mines Throughput in Unincorporated States 0% → +3%, Oil Extractors Throughput in Unincorporated States 0% → +3%, Forestries Throughput in Unincorporated States 0% → +3%. |
| Autocracy | Migration Attraction 0% → -10%. |
| Technocracy | Max Number of Companies +1 → 0, Free Company Charters +1 → 0, Consumption Tax Cost 0% → -20%, Education Access 0% → +5%, Migration Attraction 0% → +5%, Workforce Ratio 0% → +3%. |
| Oligarchy | Authority +100 → +150, Migration Attraction 0% → -5%. |
| Landed Voting | Aristocrats Investment Pool contribution efficiency 0% → +15%. |
| Wealth Voting | Migration Attraction 0% → +5%. |
| Census Suffrage | Migration Attraction 0% → +10%. |
| Universal Suffrage | Migration Attraction 0% → +15%. |
| Anarchy | Authority −50% → −25%. Grants +10% qualifications, +5 percentage points of education access, and a 25-point minimum legitimacy floor. The floor rises to 50 points with Ideological Truth III. |
| Single-Party State | Authority +250 → +200, Migration Attraction 0% → -10%. |
| Traditionalism | Market Access Price Impact -15% → -10%. |
| Interventionism | Government Dividends Efficiency +25% → +30%. |
| Agrarianism | Aristocrats Investment Pool contribution efficiency +50% → +80%, Clergymen Investment Pool contribution efficiency +50% → +80%,  Capitalists Investment Pool contribution efficiency -25% → -20%. |
| Industry Banned | Agriculture Throughput +10% → +20%, Plantations Throughput +10% → +20%, Production Research Speed -25% → -10%, Technology Spread for Production -25% → -10%, Government Dividends Efficiency +30% → +50%, Education Access for Peasants -10% → 0%. |
| Laissez-Faire | Loan interest rate -25% → +20%, Throughput 0% → +10%. |
| Cooperative Ownership | Manufacturing Industries Throughput 0% → +10%, Mines Throughput 0% → +10%. |
| Command Economy | Government Dividends Efficiency +40% → +35%, Taxation Capacity 0% → +25%, Throughput 0% → -10%,  Bureaucracy 0% → -10%. |
| Private Schools | Per institution level — Education Access (Wealth-based) +0.5% → +0.8%, Assimilation 0% → +10%. |
| Monarchy | Political Strength of  Aristocrats +25% → +15%, Armed Forces Political Strength 0% → +10%. |
| Presidential Republic | Legitimacy from including the Head of State In Government +10 → +15, Legitimacy penalty from Ideological Incompatibility +20% → +15%,  Authority +100 → +150, Migration Attraction 0% → +5%. |
| Parliamentary Republic | Migration Attraction 0% → +10%. |
| Theocracy | Legitimacy from including the Head of State In Government +20 → +25, Legitimacy penalty from Ideological Incompatibility +10% → 0%,  Authority +200 → +250, Radicalism increases for the Full Acceptance Status 0% → -10%, Radicalism increases for the Second-class Citizen Status 0% → -20%, Loyalism increases for the Full Acceptance Status 0% → +10%, Loyalism increases for the Second-class Citizen Status 0% → +20%. |
| Council Republic | Authority 0 → +100, Dividends Tax Rate 0% → +5%, Decree Cost 0% → -5%. |
| Corporate State | Max Number of Companies 0 → +1, Free Company Charters 0 → +1. |
| Charity Hospitals | Per institution level — Mortality -3% → -1%, Birth Rate 0% → +1.5%. |
| Private Health Insurance | Per institution level — Mortality per Wealth -0.2% → -0.3%, Pollution Health Effects Reduction -10% → -17.5%, Standard of Living for the Upper Strata +0.5 → +1, Standard of Living for the Middle Strata 0 → +0.5. |
| [Old Age Pension](../src/common/laws/kmpmp_02_welfare.txt) | Mortality falls by 1% per Social Security level in incorporated states, reaching −5% at level 5. The existing workforce reduction, welfare payments, dependent wages and minimum wage still apply. |
| Secret Police | Per institution level — Suppression impact on Political Movement attraction -5% → -10%, Political Movement Activism -5% → -10%. |
| Guaranteed Liberties | Per institution level — Conscriptable Battalions 0% → -0.5%, Migration Attraction 0% → +8%. |
| No Migration Controls | Leverage Resistance -25% → 0%, Migration Restrictiveness 0 → +20. |
| Migration Controls | Migration Restrictiveness +60 → +50. |
| Local Police Force | Per institution level — State Penalties from Turmoil -5% → -20%. |
| Dedicated Police Force | Per institution level — State Penalties from Turmoil 0% → -8%. |
| Militarized Police Force | Identification Documents replaces Mass Surveillance as the unlock. Per police level, turmoil effects gain −10% and turmoil mortality changes from +0.4% to +0.5%. The investment cap, Armed Forces strength, radicalism and enactment rules are inherited. |
| Women in the Workplace | Birth Rate -5% → -4%. |
| Debt Slavery | Capitalists Investment Pool contribution efficiency 0% → +10%. |
| Slave Trade | Birth Rate 0% → +1%, Plantations Throughput 0% → +5%,  Aristocrats Investment Pool contribution efficiency 0% → +25%, Technology Spread 0% → +10%. |
| Legacy Slavery | Birth Rate 0% → +2%, Plantations Throughput 0% → +10%,  Aristocrats Investment Pool contribution efficiency 0% → +10%, Technology Spread 0% → +5%. |
| Free Trade | Trade Capacity 0% → +25%. |
| Peasant Levies | Conscription Rate +4% → +3%, Military Goods Cost -10% → -20%. |
| Professional Army | Adds the conscription institution.<br>Morale Loss -10% → -5%, Conscription Rate +1% → +0.5%, Maximum Conscription Limit +50 → +55, Weekly Experience Gain for Armies +100% → +35%, Max National Defence Institution Investment 0 → +3.<br>Per institution level — Conscription Rate 0% → +0.3%, Army Offense 0% → +5%, Army Defense 0% → +5%, Armed Forces Political Strength 0% → +5%, Military Goods Cost 0% → +1%. |
| National Militia | Adds the conscription institution.<br>Morale Loss -5% → 0%, Barracks Max Level +5 → +35, Military Goods Cost 0% → -10%, Weekly Experience Gain for Armies 0% → +5%, Max National Defence Institution Investment 0 → +3.<br>Per institution level — Conscription Rate 0% → +0.5%, Army Offense 0% → +1%, Army Defense 0% → +4%, Mobilization Goods Requirements 0% → -2%. |
| Mass Conscription | Adds the conscription institution.<br>Conscription Rate +3% → +4%, Training Rate +100% → +85%, Barracks Max Level +100 → +125, Weekly Experience Gain for Armies 0% → -10%, Max National Defence Institution Investment 0 → +3.<br>Per institution level — Conscription Rate 0% → +1%, Army Offense 0% → +2%, Army Defense 0% → +2%, Mobilization Goods Requirements 0% → -1%. |

## Interest-group trait effects and country assignments

These are the KMPMP changes to trait effects; any vanilla effect named alongside it remains part of the trait unless the row says it is replaced. Trait bonuses follow the approval threshold attached to that Interest Group trait.

| Trait and Interest Group | Countries or conditions that receive it | What KMPMP changes and what the trait does |
| --- | --- | --- |
| **Élan Vital** — Armed Forces | France and any country with French as a primary culture. | Adds +5% army defense to the existing +15% army offense. |
| **El Buen Jefe** — Armed Forces | Countries whose primary culture is Hispanophone, belongs to the European heritage group, and is not Iberian. This includes eligible Spanish-speaking Latin American countries; Spain itself is excluded by the heritage check. | Adds +10% army offense and +10% army defense to the existing +10% authority. |
| **Asceticism** — Devout | Countries with Hindu, Mahayana, Theravada, or Confucian state religion. | Adds +1% birth rate and reduces radical growth from standard-of-living changes by 15% at each of the five culture-acceptance levels. Its existing −15% radicals from political movements remains. |
| **Da’wat** — Devout | Countries with Sunni, Shiite, or Ibadi state religion, including the Ottoman Empire’s separate Devout assignment. | Adds +5 percentage points to education access. The existing +20% conversion remains. |
| **Secular Shrine Theory** — Devout | Countries with Shinto state religion, including Japan. | Raises the conversion bonus from +15% to +20% and adds +2.5% birth rate. |
| **Work Ethic** — Devout | Countries with Protestant state religion, except the British East India Company. | Adds −2.5% mortality to the existing +5% company throughput. |
| **Zaibatsu Cooperation** — Industrialists | Japan. | Changes manufacturing-building tax from +10% to 0%, and adds +10% tax dividends, +5% state construction, and +5% authority. |
| **Kommerskollegium** — Industrialists | Sweden. | Adds +5% tax dividends to its existing +5% capitalist investment-pool efficiency and +10% mining-building tax. |
| **The Goods Must Flow** — Industrialists | Brazil when the relevant downloadable content is active. | Adds +10% production-technology research speed to the existing +10% infrastructure. |
| **Bacharéis** — Intelligentsia | Brazil when the relevant downloadable content is active. | Adds +10% Society-technology research speed and reduces radical growth from standard-of-living changes by 10% at each culture-acceptance level. Its existing −10% radicals from political movements remains. |
| **Wiener Walzer** — Landowners | Austria and Germany formed from Austria. | Adds +15% aristocrat investment-pool efficiency to the existing +15% prestige. |
| **Battotai** — Armed Forces | Japan after Meiji completion, if Japan opted into the start bonus. | Adds +12.5% army offense and defense and +2.5% morale damage; reduces army recovery by 5%. |
| **Banzai** — Armed Forces | Japan after Meiji completion, if Japan opted into the start bonus. | Adds +10% military-technology research speed and reduces radicals from conquest by 10%. |
| **An Army with a State** — Armed Forces | Prussia, the North German Federation, and Germany. | Adds +10% army offense and defense and reduces military-goods costs by 2.5%. |
| **Made in Germany** — Industrialists | Prussia, the North German Federation, and Germany. | Adds +2.5% manufacturing-building tax, +2.5% tax dividends, and +10% capitalist investment-pool efficiency. |

The new German on-enable branches assign An Army with a State and Made in Germany. In the company-country branch, DEI, Russian America, HBC and other company countries use Colonialist in place of Laissez-Faire. The British East India Company has its own named Industrialists branch. [Armed Forces assignments](../src/common/interest_groups/kmpmp_00_armed_forces.txt), [Industrialist assignments](../src/common/interest_groups/kmpmp_00_industrialists.txt).

## Shared political journals

| Journal entry | Who and when | What changed, what must happen, and what the result does |
| --- | --- | --- |
| [Corn Laws](../src/common/journal_entries/kmpmp_00_corn_laws.txt) | Powerful Landowners in government under Protectionism or Mercantilism. | KMPMP lowers the grain premium needed to activate from over 25% to over 20%, and doubles the monthly selection weight of corn_laws.2 from 10 to 20. Free Trade retains the vanilla completion event. The loyalist and Landowner effects displayed in the journal are tooltips for that event. |
| [Strike!](../src/common/journal_entries/kmpmp_00_strike_je.txt) | Appears after Political Agitation and Human Rights, if the country is not a Council Republic, Trade Unions are non-marginal with at least 10% clout, and Industrialists are non-marginal. | It can activate when the Trade Unions are out of government with approval below 0; Workplace Safety or Social Security is below level 3; and an incorporated state has laborers or machinists with at least 20% radicals plus a worker pop employed in manufacturing, mining, or private infrastructure with standard of living below 15 and acceptance level 4 or higher. The strike has a 60-month progress target and event pulses. At the end, the event appeases or crushes the strikers according to whether the government chose a negotiator or breaker. Council Republic invalidates and ends the entry. |
| [Heir Schooling](../src/common/journal_entries/kmpmp_character_je.txt) | Available through a character interaction for an heir aged 8 or younger; the ruler must not be a subject or personal-union junior. | Starting schooling gives the heir’s current Interest Group −2 approval for two years, marks the heir as in school for ten years, and adds 2 percentage points tax waste for ten years. A popup offers up to three non-marginal Interest Groups other than the heir’s current group, weighted toward groups with more clout; the chosen group gets +1 approval for two years. When the ten-year schooling period ends, the heir joins the selected group. If the heir dies first, the entry, cost modifier, and saved choice are removed. [Popup choices](../src/events/kmpmp_character_schooling_events.txt) |
| [Truce Broken with Another Country](../src/common/journal_entries/kmpmp_break_truce_je.txt) | Country that broke a truce; one entry is tracked for each target. | The target is added to a list of countries whose next truce must be honored. When a new truce is made with that target, the entry waits until it expires, then removes the restriction and allows another truce break against that country. |

## Thirteen selectable player bonuses

The bonus decisions are visible to players, have zero AI chance, and can be taken only when the country is not under the 15-year selection lock. Taking one removes the previously selected bonus and applies the new one. The bonus itself has no fixed end date; it remains until replaced, except Unite the Workers of the World, which is also removed if its maintenance requirements stop being met.

| Bonus decision | Additional requirements | Full effect while active |
| --- | --- | --- |
| The Art of the Deal | No Interest Group requirement. | +20% artillery input cost; −20% ship supply efficiency; +15% authority; +400 influence; +20 diplomatic maneuvers; +7,000 minting; +13 weekly innovation; +15% technology spread. |
| Imperialist Overseas Empire | No Interest Group requirement. | −10% army offense and defense in owned territory; −15% ship supply efficiency; +10% income from subjects; −20% radicals from conquest; +20% trade advantage; +20% colony growth; +10% ship armor and hull damage; −20% unit supply consumption; in unincorporated states, +10% building throughput, +10 percentage points education access, and +5% construction efficiency; −10% port-connection cost. |
| Military-Industrial Complex | Armed Forces and Industrialists must each have at least 10% clout and positive approval. | +15% military wages; −5% military-goods cost; +10% army offense and defense; +10% production and military research speed; −10% Society research speed and spread; 10% less loyalist growth and 10% more radical growth from standard-of-living changes at all five cultural acceptance levels. |
| State Capitalism | No Interest Group requirement. | +150 authority; −25% capitalist investment-pool efficiency; −5% Society research speed and spread; +10% tax on dividends; −15.5% decree cost; +10% construction-sector throughput. |
| Autarky | No Interest Group requirement. | −30% trade advantage; −10% decree cost; +2.5% state construction efficiency; +15% army offense and defense on owned territory; +10% throughput for agriculture, mines, fishing, whaling, oil extraction, rubber, and universities; +150 authority. |
| Social & Welfare State | Intelligentsia must have at least 10% clout and positive approval. | −100 authority; −10% company throughput bonus; −10% production and −5% military research speed; +40% government wages; +10 percentage points education access and +0.5 percentage points per wealth level; +3% birth rate; +15% university throughput; 10% more loyalist growth at all five cultural acceptance levels; +15% Society research speed. |
| Corporative Socialism | Trade Unions must have at least 15% clout and +5 approval. | −5% production and Society research speed and spread; +5% dividend tax, manufacturing tax, and mining tax; −20% mobilization-goods requirements; +150 authority; +2% birth rate; −2% mortality. |
| Military Police State | Armed Forces need at least 25% clout and +10 approval; Petty Bourgeoisie need at least 20% clout and +10 approval. | −10% technology spread; −15% mass-migration attraction; −10% Society research speed; +2% birth rate; −2% mortality; +25% army offense and defense; 10% less radical growth from standard-of-living changes at all five cultural acceptance levels; +150 authority. |
| Tycoon Capitalism | Industrialists need at least 5% clout and +5 approval. | −10% military research speed; +4% mortality; +1 expected minimum standard of living for lower strata; +10% company throughput bonus, dividend tax, manufacturing tax, and state construction efficiency; +20% capitalist investment-pool efficiency. |
| Rhine Capitalism | No Command Economy or Council Republic. Armed Forces, Industrialists, and Trade Unions each need at least 15% clout and +5 approval. | −5% bureaucracy and authority; +10% manufacturing tax and dividend tax; +1 standard of living for all pops; +5 percentage points working-adult ratio; +2% birth rate; +5% army offense and defense; +15% minimum wages. |
| Unite the Workers of the World | Trade Unions need at least 20% clout; country must have Council Republic and Command Economy or Cooperative Ownership; it cannot have Landed, Wealth, Census, or Universal Suffrage or Single-Party State, and it cannot have an alliance. | +100 diplomatic maneuvers; −20% infamy generation; −10% military-goods cost; +10 base legitimacy; −25% radicals from conquest; +10 flat army offense and defense; −30% morale loss; −20% mobilization-goods requirements; +30% training rate. It notifies other player countries when chosen. Monthly checks remove the bonus and selection lock if the eligibility rules cease to hold. |
| Influential State | Year 1870 or later and the country leads a Power Bloc. | +800 influence; −10% infamy decay; +10% state construction efficiency; +50% leverage generation; +5 Power Bloc mandate progress. |
| Arsenal of Democracy | Wealth, Census, or Universal Suffrage; Presidential or Parliamentary Republic; Philosophical Pragmatism researched; Armed Forces at 20% clout and +10 approval; Intelligentsia at 15% clout and +10 approval. | −5% loan interest; +10% Arms Industries, Munitions Plants, and Artillery Foundries throughput; +10% army offense and defense; +2.5% ship armor and hull damage; +50 authority; +2 percentage points conscription rate. |

[Bonus decisions](../src/common/decisions/kmpmp_player_boost_decisions.txt) · [Bonus values](../src/common/static_modifiers/kmpmp_player_boost_modifiers.txt)

## Shared modifiers

| Bonus or penalty | Direct gameplay effects |
| --- | --- |
| Legislative Efficiency | Training Rate: 35%; Military goods cost: -10% |
| Political Dysfunction | Opposition IG approval −10 → 0 and radicals from political movements +20% → 0%. Adds −40% training rate, +20% military goods cost and +10% tax waste. |
| Diplomatic Overreach | Infamy Decay: -50%; Innovation: -30%; Mandate Progress: -30% |
| Reputable | Authority: 10%; Influence: +100; Radicals from Conquest: -15% |
| Notorious | Authority: -10%; Influence: -100; Trade Advantage: -15%; Innovation: -5%; Government Dividends Efficiency: -5%; Military goods cost: 5%; Technology Spread: -10% |
| Pariah | Trade Advantage: -50%; Technology Spread: -25%; Influence: -100; Authority: -20%; Innovation: -15%; Government Dividends Efficiency: -10%; Military goods cost: 10% |
| Humiliated by Rival | Influence: -25% |
| Weak Power Bloc | Cohesion −50% → −25%. |
| Broken truce | Authority: -15%; Influence: -15%; Infamy Decay: -25%; Opposition Interest Group approval: -8 |
| Capitulating to a revolution | Abdicating as monarch applies −10 base legitimacy for ten years. Resigning from office applies −15 base legitimacy for ten years. [Capitulation](../src/common/scripted_effects/kmpmp_00_victoria_scripted_effects.txt) · [Modifiers](../src/common/static_modifiers/kmpmp_character_modifiers.txt) |

## Society technologies

These are KMPMP’s changes to the Society tree. Economic effects of Society research are included here so players can compare the technologies in one place.

### Changes to existing technologies

| Technology | KMPMP effect |
| --- | --- |
| Organized Sports | Reduces radicals caused by conquest by 5% and increases infamy decay by 10%. |
| Psychiatry | Adds +5% infamy decay alongside the inherited −5% infamy generation. |
| Realism | Reduces infamy generated by 5%. |
| Nationalism | Adds −3% infamy generation alongside the inherited homeland-based infamy reduction. |
| Postal Savings | The building cash-reserve bonus rises from +20% to +30%. |
| Civilizing Mission | Reduces radicals caused by conquest by 5% and infamy generated by 5%. |
| Anarchism | Reduces radicals caused by conquest by 5%. |
| Socialism | Adds 5 percentage points to government-dividend efficiency. |
| Corporatism | Reduces radicalism growth under Full Acceptance by 10% and under Second-class Citizen by 5%; increases the effect of Market Access on state prices by 5%. |
| Pan-Nationalism | Adds −5% infamy generation alongside the inherited shared-language infamy reduction. |
| Camera | Reduces infamy generated by 5% and reduces resistance to diplomatic leverage by 25%. |
| Philosophical Pragmatism | Adds +5% infamy decay alongside the inherited −5% infamy generation. |
| Identification Documents | Increases the effect of Market Access on state prices by 5%. |
| Zeppelins | Market access price impact changes from +5% to 0%. |
| Central Planning | Government-dividend efficiency changes from +5% to 0%. Adds one maximum company. |
| Psychoanalysis | Adds +5% infamy decay and −5% radicals from conquest alongside the inherited −5% infamy generation. |
| Film | Reduces infamy generated by 5% and resistance to diplomatic leverage by 25%. |
| Multilateral Alliances | Reduces radicals caused by conquest by 5%. |
| Macroeconomics | Maximum companies change from +1 to 0 and market access price impact from +5% to 0%. Adds +25% building cash reserves. |
| Behaviorism | Adds +5% infamy decay alongside the inherited −5% infamy generation. |
| Paved Roads | Adds 20 state trade capacity and increases the effect of Market Access on state prices by 5%. |

### New KMPMP technologies

| Technology | Effect or unlock | Technology-tree links |
| --- | --- | --- |
| Highways (era 6) | −5% military-goods cost; automobile consumption gives +0.5 infrastructure; raises the population-based infrastructure cap by 40 and adds 1 population-based infrastructure; adds 40 state trade capacity. | Paved Roads. |
| Filmworks (era 6) | Reduces radicals caused by conquest by 5%, increases infamy decay by 10%, and increases assimilation and conversion by 50%. | Behaviorism; Mass Propaganda. |
| Vaccination campaigns (era 6) | Reduces health-system institution cost by 10% and mortality by 5%. | Antibiotics; Mass Propaganda. |
| Abolish the gold standard (era 6) | Gives buildings +75% cash reserves. | Macroeconomics; Modern Financial Instruments. |
| Public flights (era 6) | +10% state infrastructure and +10% railway and automotive-industry throughput. | Zeppelins; Paved Roads. |
| Globalism (era 6) | Adds 1 maximum company, +25% state trade capacity, and +10% supply-ship construction efficiency. | Multilateral Alliances; Modern Financial Instruments. |

[Society technology changes](../src/common/technology/technologies/kmpmp_30_society.txt) · [New technologies](../src/common/technology/technologies/kmpmp_society.txt)
