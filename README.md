# KMPMP — Karesak Multiplayer Mod Pack

KMPMP is a community mod pack for **Victoria 3 multiplayer**, published as
[Machiavelli MP Mod on Steam Workshop](https://steamcommunity.com/sharedfiles/filedetails/?id=3009203637).
It combines adapted community mods with features, interface changes and balance
adjustments developed by KMPMP contributors for organised multiplayer games.

Features include fortifications and engineers, military supplies and stockpiling,
private-construction controls, canal and railway changes, selected Power Bloc
functionality, diplomatic tools, country content and paper-map themes.

<a name="country-documentation"></a>

## Documentation

Player guides compare KMPMP with Vanilla Victoria 3 **1.15.3**.

- [Shared features](docs/FEATURES.md) covers gameplay systems, interface changes, and map themes.
- [Country profiles](docs/COUNTRY_CHANGES_BY_COUNTRY.md) help you plan a multiplayer opening and choose campaign goals.
- [National content](docs/COUNTRY_CONTENT.md) lists exact starts, formations, journal entries, decisions and events.

| Reference | What you can look up |
| --- | --- |
| [Companies](docs/COMPANIES.md) | Founding requirements, industries, prosperity, prestige goods and headquarters |
| [State regions](docs/STATE_REGIONS.md) | Resources, state traits, 1836 ownership, incorporation and decrees |
| [Economy](docs/ECONOMY.md) | Construction, stockpiles, production methods and production research |
| [Military](docs/MILITARY.md) | Forts, mobilization, supply, war support and military research |
| [Politics and diplomacy](docs/POLITICS_AND_DIPLOMACY.md) | Game rules, laws, Interest Groups, diplomatic actions and Society research |
| [Power Blocs](docs/POWER_BLOCS.md) | Identities, reform, leverage, membership and principle effects |
| [DLC compatibility](docs/DLC.md) | Optional DLC-gated content and campaign features |
| [Development and testing](docs/DEVELOPMENT.md) | Local installation, variants, validation and bug reports |

<a name="installation-and-development"></a>

## Installation

Subscribe to KMPMP on Steam Workshop and enable it in a dedicated launcher
playset. Enable only one KMPMP variant in a playset. KMPMP includes adapted
versions of the projects listed in [third-party notices](THIRD_PARTY_NOTICES.md);
keep their separate Workshop versions out of this playset. All multiplayer
participants should use matching game and mod versions, playset order and game
rules. The host creates the campaign with the selected playset and shares the
build ID, load order and game rules. Clients should select the matching build
and playset before joining.

Check the selected variant's `version` field in its mod metadata to identify the
KMPMP build. `supported_game_version` is separate and identifies the compatible
Victoria 3 release. All multiplayer participants should use the same build ID.
For local single-player use, the repository also provides the `vic3-kspmp`
variant; create it with `scripts/copy-to-vic3-kspmp.ps1` and follow the
[variant instructions](docs/DEVELOPMENT.md#source-and-variants). For a local
checkout or test build, see [Development and testing](docs/DEVELOPMENT.md).

## Contribute

Bug reports, translations and focused improvements are welcome.
[CONTRIBUTING.md](CONTRIBUTING.md) is the authoritative development policy;
[AGENTS.md](AGENTS.md) adds safeguards for AI coding agents.
Use [GitHub issues](https://github.com/MasterSon-git/vic3-kmpmp/issues) for
reproducible bugs and proposals.

## Credits

Thanks to everyone who has helped shape and develop KMPMP:
- Eiwei
  - Concept and overall design direction; the driving force behind KMPMP.
- Yuki
  - GUI bug fixes and testing
- Additional community contributors: Tziplays and Waysten

See [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md) for upstream projects,
authors and source links.

## Licensing

Original KMPMP code uses **0BSD**; original creative contributions use **CC0 1.0**.
Attribution for that original work is optional and appreciated; commercial reuse
is permitted. Third-party and game-derived material retains its own terms and
is excluded from these grants. See [LICENSE.md](LICENSE.md) for the scope.
