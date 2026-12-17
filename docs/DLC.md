# DLC requirements

## Is DLC required for KMPMP?

The multiplayer, test and single-player variants do not declare a mod-wide DLC
dependency in their launcher metadata. Each of the three files in
[`src/.metadata/`](../src/.metadata) currently has an empty `relationships`
array.

That does not mean every optional feature is available in every DLC configuration.
Some KMPMP definitions check the game's DLC feature flags before enabling a
specific country, journal, company or Interest Group addition. Those checks
affect the gated feature; they are not a launcher dependency for the whole mod.

## Verified example: Colossus of the South

[Victoria 3: Colossus of the South](https://www.paradoxinteractive.com/games/victoria-3/add-ons/victoria-3-colossus-of-the-south)
is Paradox's South America Region Pack, with additional Brazilian content.

KMPMP's Brazil Industrialists setup explicitly checks the
`rp1_content` feature before assigning **The Goods Must Flow**. The player
reference also documents Brazil's **Bacharéis** trait in this DLC context.
KMPMP extends the existing Bacharéis trait definition; it does not create a
separate replacement trait for players without the underlying game content.

The conditional Brazil trait effects are summarized in
[Politics and diplomacy](POLITICS_AND_DIPLOMACY.md#interest-group-trait-effects-and-country-assignments)
and the [Brazil country guide](COUNTRY_CHANGES_BY_COUNTRY.md).

## Practical guidance

- You can install a KMPMP variant without treating Colossus of the South as a
  required dependency for the entire mod.
- Features protected by a DLC feature check are available only when the game
  reports that content as active.
- The repository contains other DLC feature checks. This page documents the
  verified Brazil example, not an exhaustive mapping of every internal feature
  flag to a store product. Do not infer a full DLC list from the example alone.

The installed game and its active DLC configuration remain the source of truth
for which conditional features are available in a particular campaign.
