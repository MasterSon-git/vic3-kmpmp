# DLC requirements

## Is DLC required for KMPMP?

The multiplayer, test and single-player variants do not declare a mod-wide DLC
dependency in their launcher metadata. Each of the three files in
[`src/.metadata/`](../src/.metadata) has an empty `relationships` array.

That does **not** make every KMPMP feature available without DLC. The mod
checks the game's DLC feature flags for specific identities, diplomatic
actions, treaty articles, country-specific Interest Group assignments,
companies and journal-entry effects. When the relevant pack is not active,
the gated addition is unavailable or the script follows its non-DLC branch.

## DLC-gated KMPMP content

The list below maps the DLC checks currently present in the KMPMP source. It
covers KMPMP's own conditional hooks; it is not a catalogue of every feature
provided by each Paradox pack.

| Victoria 3 DLC | Conditional KMPMP content |
| --- | --- |
| [Sphere of Influence](https://www.paradoxinteractive.com/games/victoria-3/add-ons/victoria-3-sphere-of-influence) | Several additional Power Bloc identities and Power Bloc editing controls check the Power Bloc feature flag. KMPMP's **Raise Payments** and **Knowledge Sharing** diplomatic actions check the subject-and-bloc actions feature. The Foreign Investment Rights treaty article is also visible with Sphere of Influence's foreign-investment feature (or with the Charters of Commerce treaty feature listed below). These gates affect the specific identities, controls, actions and article; do not assume every KMPMP Power Bloc option is available without the pack. |
| [Charters of Commerce](https://www.paradoxinteractive.com/games/victoria-3/add-ons/victoria-3-charters-of-commerce) | The **Prohibit Trade with Global Market** treaty article is gated by this pack's treaty feature. The **Foreign Investment Rights** article and selected historical treaty content also accept this pack's treaty feature as an alternative to Sphere of Influence's foreign-investment feature. |
| [Voice of the People](https://www.paradoxinteractive.com/games/victoria-3/add-ons/victoria-3-voice-of-the-people) | France's Industrialists use a conditional trait-assignment branch when the pack is active. The French-specific traits in that branch are not a general KMPMP requirement. |
| [Colossus of the South](https://www.paradoxinteractive.com/games/victoria-3/add-ons/victoria-3-colossus-of-the-south) | Brazil's Industrialists receive **The Goods Must Flow** through a DLC-checked assignment; Brazil's Armed Forces use a separate conditional trait branch. KMPMP's South American company definitions also use the pack's feature flag. |
| [Pivot of Empire](https://www.paradoxinteractive.com/games/victoria-3/add-ons/victoria-3-pivot-of-empire) | The British India Company's Armed Forces receive the **Divided Ranks**, **Imperial Service** and **Veerta** trait assignment branch when this pack is active. |
| [National Awakening](https://www.paradoxinteractive.com/games/victoria-3/add-ons/victoria-3-national-awakening) | The Ottoman Empire's **Sick Man** failure path adds the **Great Eastern Crisis** journal entry only when this pack is active. KMPMP also has a DLC-checked Industrialists assignment branch for Norway and Greece. |
| [The Great Wave](https://www.paradoxinteractive.com/games/victoria-3/add-ons/victoria-3-the-great-wave) | Japan's Meiji Restoration progress check uses the **Iwakura mission** completion condition when this pack is active; without it, the script checks the earlier Meiji Diplomacy journal completion instead. Some Algerian restoration event choices also add the Barbary Pirates modifier only when this pack is active. |
| [Iberian Twilight](https://www.paradoxinteractive.com/games/victoria-3/add-ons/victoria-3-iberian-twilight) | An additional **Cultural** Power Bloc identity is visible only when this pack's content feature is active. |

## Multiplayer and mixed DLC ownership

Victoria 3 multiplayer uses the host's available DLC set for the session. A
joining player does not need to own every pack that the host has available;
the host's DLC content is shared with participants. Conversely, a guest owning
a pack that the host does not have available does not add that pack's content
to the session. Ask the host which packs are active before the campaign and
treat that as the effective DLC set for all players.

This matters for KMPMP because DLC-gated content is evaluated against the
session's active set. For example, a host with Sphere of Influence can make
the corresponding Power Bloc options available to participants who do not
own it; a participant's own copy of Sphere of Influence does not activate
those options when the host does not have the pack.

DLC sharing does not replace the other multiplayer requirements: everyone
should still use the same Victoria 3 version, complete KMPMP build ID, mod
variant, load order and game rules. See the [README multiplayer build
instructions](../README.md#supported-game-version-and-multiplayer-build-id).

## Practical guidance

- You can install a KMPMP variant without owning every DLC listed above.
- A specific DLC is needed only for the feature branches that check it; the
  rest of the mod remains available subject to the base game's requirements.
- The list reflects the DLC feature flags found in the repository's current
  source. Re-check it when updating KMPMP to a later Victoria 3 version or
  adding new conditional content.

The installed game and the host's active DLC set are the source of truth for
which conditional features are available in a particular campaign.
