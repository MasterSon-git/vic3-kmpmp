# Shared features

## Plan your multiplayer campaign

Start here once you know which country you’ll play. Use your country’s
[profile](COUNTRY_CHANGES_BY_COUNTRY.md) for your opening and the
[national guide](COUNTRY_CONTENT.md) when a goal depends on a specific
technology, journal entry or region.

1. **Check the roster and campaign rules.** Find out which neighbors have players
   and ask the host how the lobby handles early wars. Our community usually seats
   a player in either Belgium or the Netherlands and leaves the other to the AI.
   Keeping players in the campaign through the first session is a priority.
   Check the in-game settings too. Multiculturalism can be disabled,
   player protectorates can be kept in separate markets, and Age of Warfare
   changes early arms production and mobilization costs.
   [Game rules](POLITICS_AND_DIPLOMACY.md#game-rules)
2. **Draft a public country agenda.** State your first priority, a later goal
   and what you want from other players. Say which borders, markets or conflicts
   matter to you and which aims depend on an agreement. A few sentences are
   enough. [Example public agenda](#example-public-agenda)
3. **Talk to the players your plan depends on.** Start with neighbors, your
   overlord or subjects, and anyone who controls a region or market you need.
   Agree on what each side offers, when the deal starts and how long it lasts.
   For formal treaties, check the influence cost and the binding period. A
   defensive pact, for example, costs 200 influence in KMPMP.
   [Diplomatic actions and treaties](POLITICS_AND_DIPLOMACY.md#country-to-country-diplomatic-actions)
4. **Plan your first session and a fallback.** In Budget, check how much
   construction you can afford. In Market, check the price of your construction
   inputs before choosing what to build or import. In the Journal and the
   technology tree, check what unlocks your first objective and whether it has a
   deadline. Set a milestone for the end of the session, such as securing an
   input supply or starting the research your route needs. Choose what you’ll
   do next if a deal falls through or a territorial route closes.
   [Economy and construction](ECONOMY.md) · [Regional resources](STATE_REGIONS.md)

Revisit the plan after the first session. See the [military changes](#military)
before preparing for war, and the [companies guide](COMPANIES.md) before
building toward a particular firm or prestige good.

### Example public agenda

This example assumes a Belgian player and an AI Netherlands.

> Belgium’s first priority is affordable construction and a stronger industry.
> We’re open to a trade deal with France and would welcome talks on a guarantee.
> United Netherlands is a later goal if we reach Nationalism and can secure the
> required regions. Until then, we plan to develop as an independent Belgium.

If both Portugal and Spain have players, their five-year starting truce gives
them time to discuss trade, whether either plans to form Iberia, and what
happens when the truce ends.
[Belgium’s opening](COUNTRY_CHANGES_BY_COUNTRY.md#belgium) · [Portugal’s choices](COUNTRY_CHANGES_BY_COUNTRY.md#portugal)

## Military

- **Forts and engineers.** Forts & Engineers lets you build and staff forts to defend important states. Fort design and armament affect defense, and attackers can breach the fortifications in battle. The first completed fort in a state starts a 52-week decaying reconstruction penalty. [Fort mechanics](MILITARY.md#fortifications)
- **Mobilization.** Gas, Guns, Garb, and Grub provides weapons, rations and uniforms. KMPMP adds doctrines, aircraft, rocket artillery, military playbooks and Utility Gear. Compare the goods upkeep before mobilizing. Changing some equipment while mobilized costs organization. [Unlocks, costs and effects](MILITARY.md#mobilization-options)
- **Orders and combat.** Formation composition helps unlock Heavy Barrage and the cavalry and tank assaults. The military research tree extends to a sixth era with interwar units and air support. [Commander orders](MILITARY.md#commander-orders) · [Military research](MILITARY.md#technology-changes-explained)
- **War support and supply.** Losing control of incorporated states adds a war-support penalty. Military goods shortages can reduce training, recovery and combat stats during a play. [Thresholds and effects](MILITARY.md#war-support-and-shortages)

## Economy and construction

- **Construction queues.** Pausing your last active sector pauses government construction. Private and ship queues have separate controls. [Government construction](ECONOMY.md#government-construction-pauses)
- **Private investment.** Use the **Private Constructions Management** decision to restrict private projects and foreign investment. A state decree can ban domestic private construction in that state. [Private construction](ECONOMY.md#private-construction-controls)
- **Stockpiling.** Use Anbeeld’s Stockpile Economy panel to accumulate a reserve of goods and release it during shortages. Copper is among the supported goods. [Stockpiling](ECONOMY.md#stockpiling)
- **Infrastructure and industry.** Electricity is traded on the national market. Port and railway methods can improve local prices through market access. Make My Railway Profitable Again! adds railway operating choices, Better Canals adds toll and operating methods for Suez, Panama and Kiel, and millet farms can use a palm-oil method. [Production and infrastructure](ECONOMY.md#shared-technology-building-and-production-method-changes) · [Production research](ECONOMY.md#technology-changes-explained)
- **Companies.** New and revised companies open different routes to industry and prestige goods. [Companies and brands](COMPANIES.md)
- **State development.** Resource and trait changes create new regional opportunities. Use the Emigration Edict to curb inward migration or the Public Health Program to raise births and lower mortality. [State regions and decrees](STATE_REGIONS.md)
- **Default recovery.** Accrued economic and military penalties fade over 90 days after leaving Default. Re-entry can restore remembered severity; the recovery alert shows the active effects and remaining time. [Default recovery and re-entry](ECONOMY.md#default-recovery-and-re-entry)

## Politics and diplomacy

- **Money and obligations.** Send a lump sum through the transfer interface, subject to wartime eligibility and a two-year cooldown per recipient. Redeeming obligations gives a relations boost and has its own six-month cooldown. [Eligibility](POLITICS_AND_DIPLOMACY.md#country-to-country-diplomatic-actions)
- **Territory and diplomatic plays.** Trading states can give the recipient short truces with neighboring countries. The host can waive the relations requirement for the direct Trade States action. State Transfer treaties use the same eligibility under either setting. The diplomatic-play panel warns before neutrality in relevant allied or defensive-pact situations. Defenders face stricter surrender rules in Open Market and Regime Change plays. [Actions and plays](POLITICS_AND_DIPLOMACY.md#country-to-country-diplomatic-actions)
- **Power Blocs and recognition.** Reform a bloc around a new identity, compare principle effects, and account for the greater leverage from economic dependence. Market Unification creates a customs union at level III. Recognition progress uses GDP per person and living-standard thresholds alongside other checks. [Power Blocs](POWER_BLOCS.md) · [Recognition](POLITICS_AND_DIPLOMACY.md#recognition)
- **Laws and player bonuses.** Enacted laws and approved Interest Groups can confer different effects. Thirteen selectable bonuses offer long-term strategies, such as Autarky or the Military-Industrial Complex, with a 15-year lock between selections. [Laws](POLITICS_AND_DIPLOMACY.md#what-each-changed-law-does) · [Player bonuses](POLITICS_AND_DIPLOMACY.md#thirteen-selectable-player-bonuses)
- **Game rules.** Check the host’s Age of Warfare, Multiculturalism, protectorate-markets and Trade States Relations settings before choosing your strategy. The defaults give players a temporary military-industry boost and use Vanilla protectorate-market rules. [Defaults and effects](POLITICS_AND_DIPLOMACY.md#game-rules)

## Interface and map

- **Top bar and graphs.** Read subsistence workers and the regular and conscriptable battalion counts from the top bar. Hover GDP or Prestige for its graph. The state list shows jobseekers and peasants to help choose where to build. [Top bar](../src/gui/00_kmpmp_topbar.gui) · [GDP tooltip](../src/gui/00_kmpmp_graph_tooltips.gui) · [State list](../src/gui/00_kmpmp_map_list_panel.gui)
- **Campaign panels.** Pin a market in the outliner to see its goods shortages. Military and formation panels expose the bundled controls, the Power Bloc panels adapt creation and management, and lump-sum transfers have a confirmation and a recipient popup. [Outliner](../src/gui/00_kmpmp_outliner_pinnable_types.gui) · [Military panel](../src/gui/00_kmpmp_panel_military.gui) · [Power Bloc panel](../src/gui/00_kates_power_bloc_panel.gui) · [Transfer popup](../src/gui/lump_sum_transfer_popups.gui)
- **Paper-map themes.** KMPMP uses a paper-map view through the zoom range, with closer-range borders and fewer animated map effects. Choose **Clean Map**, **IVW - Navy**, **Shaded Relief Map v2** or **Victoria 2 Style Map** in the paper-map theme selector. [Theme definitions](../src/common/themes/kmpmp_themes.txt) · [Paper-map settings](../src/common/defines/xor_00_graphics.txt)

KMPMP’s bundled projects and their authors are listed in the [third-party notices](../THIRD_PARTY_NOTICES.md). For local setup and validation, see [Development and testing](DEVELOPMENT.md).
