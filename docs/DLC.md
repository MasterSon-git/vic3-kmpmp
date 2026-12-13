# DLC compatibility

KMPMP targets Victoria 3 **1.15.3**. The mod pack does not declare one
all-or-nothing DLC requirement. Some optional event chains and features are
shown only when the corresponding Paradox DLC is enabled.

This is an index of explicit DLC gates in the bundled event and Power Bloc
definitions, not a complete list of every DLC check inherited from Vanilla.

| DLC | Gated KMPMP content |
| --- | --- |
| Voice of the People | Selected Algerian event content. The event file has a direct Voice of the People DLC gate. [Algerian events](../src/events/agitators_events/00_kmpmp_merge_cultures_algeria_events.txt) |
| Colossus of the South | Selected Brazil-related event content. [Brazilian slavery events](../src/events/brazil/00_kmpmp_merge_cultures_brazilian_slavery.txt) · [Pedro events](../src/events/brazil/00_kmpmp_merge_cultures_pedro_brazil_events.txt) |
| Sphere of Influence | The added Power Bloc identities use the Power Bloc feature gate. It is also required for the bundled Caucasus event chain. [Power Bloc identities](../src/common/power_bloc_identities/kmpmp_00_power_bloc_identities.txt) · [Caucasus events](../src/events/soi_events/000_kmpmp_merge_cultures_00_ep1_caucasus_events.txt) |
| Pivot of Empire | The bundled Caucasus event chain explicitly checks for Pivot of Empire together with Sphere of Influence. [Caucasus events](../src/events/soi_events/000_kmpmp_merge_cultures_00_ep1_caucasus_events.txt) |

Other bundled definitions can use Vanilla DLC feature checks for individual
options, companies or diplomatic features. Those checks do not imply that the
whole mod requires the DLC. Where a DLC changes a country-specific outcome,
consult the relevant country profile and national-content entry.
