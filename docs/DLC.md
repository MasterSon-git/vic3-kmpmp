# DLC compatibility

KMPMP targets Victoria 3 **1.15.3**. The mod can be played with the base game. These are examples of optional DLC gates added or explicitly checked in KMPMP. [Victoria 3 DLC catalogue](https://store.steampowered.com/dlc/529340/Victoria_3/)

**Multiplayer:** This guide does not make a claim about DLC ownership sharing between host and clients: no official Paradox source confirming the behavior for Victoria 3 was identified during this review. Before a campaign, agree on the host's enabled DLC and verify the available content in the multiplayer lobby.

| DLC | Source gate | KMPMP content affected | Source references |
| --- | --- | --- | --- |
| Voice of the People | `voice_of_the_people_content`; the Algerian event file also uses `dlc004`. | The France-specific Industrialists trait assignment and selected Algerian event content. | [Interest Groups](../src/common/interest_groups/kmpmp_00_industrialists.txt) · [Algerian events](../src/events/agitators_events/00_kmpmp_merge_cultures_algeria_events.txt) |
| Colossus of the South | `rp1_content`; selected events also use `dlc008`. | Brazilian and Andean company definitions, and Brazil-specific Interest Group trait assignments. | [Companies](../src/common/company_types/kmpmp_00_companies_cots.txt) · [Armed Forces](../src/common/interest_groups/kmpmp_00_armed_forces.txt) · [Industrialists](../src/common/interest_groups/kmpmp_00_industrialists.txt) · [Brazilian events](../src/events/brazil/00_kmpmp_merge_cultures_brazilian_slavery.txt) · [Pedro events](../src/events/brazil/00_kmpmp_merge_cultures_pedro_brazil_events.txt) |
| Sphere of Influence | `power_bloc_features`, `subject_and_bloc_actions`, and `foreign_investment`; the Caucasus event file also uses `dlc010`. | Added Power Bloc identities, Raise Subject Payments and Knowledge Sharing diplomatic actions, and the foreign-investment treaty article when its feature gate is active. | [Power Bloc identities](../src/common/power_bloc_identities/kmpmp_00_power_bloc_identities.txt) · [Raise Subject Payments](../src/common/diplomatic_actions/kmpmp_32_subjects_raise_payments.txt) · [Knowledge Sharing](../src/common/diplomatic_actions/kmpmp_40_subjects_knowledge_sharing.txt) · [Foreign investment rights](../src/common/treaty_articles/kmpmp_07_foreign_investment_rights.txt) · [Caucasus event gate](../src/events/soi_events/000_kmpmp_merge_cultures_00_ep1_caucasus_events.txt) |
| Pivot of Empire | `ip2_content`. | The British India Armed Forces trait branch. | [Armed Forces](../src/common/interest_groups/kmpmp_00_armed_forces.txt) |
| National Awakening | `ip3_content`. | The Ottoman Sick Man journal/event path and selected Interest Group trait assignments. | [Sick Man journal](../src/common/journal_entries/kmpmp_00_sick_man.txt) · [Interest Groups](../src/common/interest_groups/kmpmp_00_industrialists.txt) |
| The Great Wave | `ep2_content`. | The DLC-specific branch in Japan's Meiji Restoration content. | [Meiji Restoration](../src/common/journal_entries/kmpmp_00_meiji_restoration.txt) |
| Iberian Twilight | `ip4_content`. | Visibility of an added Power Bloc identity. | [Power Bloc identities](../src/common/power_bloc_identities/kmpmp_00_power_bloc_identities.txt) |
| Charters of Commerce | `mp1_treaties`. | The Prohibit Trade with Global Market treaty article. Foreign Investment Rights is also visible when this feature or the separate `foreign_investment` feature is active. | [Treaty articles](../src/common/treaty_articles/kmpmp_17_prohibit_trade_with_global_market.txt) · [Foreign investment rights](../src/common/treaty_articles/kmpmp_07_foreign_investment_rights.txt) |

The Caucasus event definitions use `dlc = { dlc010 dlc019 }` for Sphere of Influence and State and Revolution. [Caucasus event definitions](../src/events/soi_events/000_kmpmp_merge_cultures_00_ep1_caucasus_events.txt)

A feature gate controls only the content named in the table; it does not mean
that the whole mod or a full country route requires that DLC. For campaign
planning, check the relevant country profile and national-content entry as well.
