# KMPMP — Machiavelli MP Mod

KMPMP (Karesak Multiplayer Mod Pack) is the project behind the **Machiavelli MP Mod**, its multiplayer Workshop release for organised Victoria 3 games. It combines community mods with changes to combat, construction, diplomacy and country objectives. Build forts, stockpile goods, manage private investment and explore new campaign goals for countries such as Russia, Japan and the Ottoman Empire. The companion single-player variant is published as **Karesak Community Mod Pack**.

<a name="country-documentation"></a>

## Documentation

- [What changes in KMPMP](docs/FEATURES.md) covers forts, stockpiles, construction, diplomacy and the interface.
- [Country guides](docs/COUNTRY_CHANGES_BY_COUNTRY.md) cover starting conditions, formations and country objectives.
- [DLC requirements](docs/DLC.md) explains whether downloadable content is needed and which features are conditional.

<a name="installation-and-development"></a>

## Installation

Choose a variant on Steam Workshop.

- Multiplayer — [Machiavelli MP Mod](https://steamcommunity.com/sharedfiles/filedetails/?id=3009203637)
- Single-player — [Karesak Community Mod Pack](https://steamcommunity.com/sharedfiles/filedetails/?id=3023612694)

Enable one variant in a dedicated launcher playset. Keep standalone versions of
bundled mods out of that playset. For multiplayer, use the same supported game
version and complete mod build ID, load order and game rules as the host. See
[how to check your build ID](#supported-game-version-and-multiplayer-build-id).

## Supported game version and multiplayer build ID

The multiplayer, test and single-player metadata currently support **Victoria 3 1.15.3**. Check `supported_game_version` in the metadata for the declared game version. The multiplayer metadata's `version` field is the build ID; it follows `<supported_game_version>+<YYYYMMDD>`, and its date suffix changes with each release.

To check the build installed from Steam Workshop, open this file in the Machiavelli MP Mod folder:

`C:\Program Files (x86)\Steam\steamapps\workshop\content\529340\3009203637\.metadata\metadata.json`

The path shown is the default Steam library location. In another Steam library, use the same path below that library's `steamapps` folder. `529340` is Victoria 3's Steam app ID and `3009203637` is the Machiavelli MP Mod Workshop item ID.

Read the `version` field in `metadata.json` and compare the **entire value** with the host's value, including the `+YYYYMMDD` suffix. Do not copy a build ID from an old guide or compare only the supported game-version prefix. For a locally deployed copy, check that copy's `.metadata/metadata.json` instead.

## Contribute

Report reproducible bugs on [GitHub](https://github.com/MasterSon-git/vic3-kmpmp/issues).
See [Contributing](CONTRIBUTING.md) and [Development and testing](docs/DEVELOPMENT.md)
for local setup and development.

## Credits

Thanks to everyone who has helped shape and develop KMPMP:
- Eiwei
  - Concept and overall design direction; the driving force behind KMPMP.
- Yuki
  - GUI bug fixes and testing
- Tziplays
  - Was here
- Waysten
  - Pfuscht auch den ganzen Tag

See [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md) for upstream projects,
authors and source links.

## Licensing

Original KMPMP code uses **0BSD**; original creative contributions use **CC0 1.0**.
Attribution for original work is optional and appreciated. Third-party and
game-derived material retains its own terms and is excluded from these grants.
See [LICENSE.md](LICENSE.md) for the scope.
