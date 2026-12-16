# DLC compatibility

KMPMP targets Victoria 3 **1.15.3**. **You can play KMPMP with the base game and no DLC.** No expansion is an all-or-nothing requirement for the mod; only the optional content listed below is gated. If a DLC is unavailable, its gated additions are not enabled. The table lists gates found in KMPMP's own definitions for this baseline; it is not a complete inventory of DLC checks inherited from Vanilla or bundled upstream projects. See the [Victoria 3 DLC catalogue on Steam](https://store.steampowered.com/dlc/529340/Victoria_3/) for the products themselves.

**Multiplayer:** Victoria 3 shares the host's enabled DLC with the other players for that session. Clients do not each need to own every DLC, but the host must own and enable the DLC content the campaign is meant to use. Agree on the host's DLC setup before starting ([multiplayer DLC discussion](https://steamcommunity.com/app/529340/discussions/0/3470612993461695769/)).

| DLC | Source gate | KMPMP content affected | Source references |
| --- | --- | --- |
| Voice of the People | `voice_of_the_people_content`; the Algerian event file also uses `dlc004`. | The France-specific Industrialists trait assignment and selected Algerian event content. | [Interest Groups](../src/common/interest_groups/kmpmp_00_industrialists.txt) · [Algerian events](../src/events/agitators_events/00_kmpmp_merge_cultures_algeria_events.txt) |
| Colossus of the South | `rp1_content`; selected events also use `dlc008`. | Brazilian and Andean company definitions, and Brazil-specific Interest Group trait assignments. | [Companies](../src/common/company_types/kmpmp_00_companies_cots.txt) · [Armed Forces](../src/common/interest_groups/kmpmp_00_armed_forces.txt) · [Industrialists](../src/common/interest_groups/kmpmp_00_industrialists.txt) · [Brazilian events](../src/events/brazil/00_kmpmp_merge_cultures_brazilian_slavery.txt) · [Pedro events](../src/events/brazil/00_kmpmp_merge_cultures_pedro_brazil_events.txt) |
| Sphere of Influence | `power_bloc_features`, `subject_and_bloc_actions`, and `foreign_investment`; the Caucasus event file also uses `dlc010`. | Added Power Bloc identities, Raise Subject Payments and Knowledge Sharing diplomatic actions, and the foreign-investment treaty article when its feature gate is active. | [Power Bloc identities](../src/common/power_bloc_identities/kmpmp_00_power_bloc_identities.txt) · [Raise Subject Payments](../src/common/diplomatic_actions/kmpmp_32_subjects_raise_payments.txt) · [Knowledge Sharing](../src/common/diplomatic_actions/kmpmp_40_subjects_knowledge_sharing.txt) · [Foreign investment rights](../src/common/treaty_articles/kmpmp_07_foreign_investment_rights.txt) · [Caucasus event gate](../src/events/soi_events/000_kmpmp_merge_cultures_00_ep1_caucasus_events.txt) |
| Pivot of Empire | `ip2_content`. | The British India Armed Forces trait branch. | [Armed Forces](../src/common/interest_groups/kmpmp_00_armed_forces.txt) |
| National Awakening | `ip3_content`. | The Ottoman Sick Man journal/event path and selected Interest Group trait assignments. | [Sick Man journal](../src/common/journal_entries/kmpmp_00_sick_man.txt) · [Interest Groups](../src/common/interest_groups/kmpmp_00_industrialists.txt) |
| The Great Wave | `ep2_content`. | The DLC-specific branch in Japan's Meiji Restoration content. | [Meiji Restoration](../src/common/journal_entries/kmpmp_00_meiji_restoration.txt) |
| Iberian Twilight | `ip4_content`. | Visibility of an added Power Bloc identity. | [Power Bloc identities](../src/common/power_bloc_identities/kmpmp_00_power_bloc_identities.txt) |
| Charters of Commerce | `mp1_treaties`. | The Prohibit Trade with Global Market treaty article. Foreign Investment Rights is also visible when this feature or the separate `foreign_investment` feature is active. | [Treaty articles](../src/common/treaty_articles/kmpmp_17_prohibit_trade_with_global_market.txt) · [Foreign investment rights](../src/common/treaty_articles/kmpmp_07_foreign_investment_rights.txt) |

The Caucasus event definition also contains the explicit gate
`dlc = { dlc010 dlc019 }`. This guide records those source identifiers rather
than assigning an unverified product name to `dlc019`; see the linked event
definition in the Sphere of Influence row.

A feature gate controls only the content named in the table; it does not mean
that the whole mod or a full country route requires that DLC. For campaign
planning, check the relevant country profile and national-content entry as well.
