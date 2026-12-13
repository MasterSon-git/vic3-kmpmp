# KMPMP — Karesak Multiplayer Mod Pack

KMPMP is short for **Karesak Multiplayer Mod Pack**. It is published on the
[Steam Workshop as Machiavelli MP Mod](https://steamcommunity.com/sharedfiles/filedetails/?id=3009203637).
The pack combines adapted community projects with gameplay, interface and
balance changes for organised Victoria 3 multiplayer campaigns.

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
The repository also provides a local single-player variant. Its internal label
is **KSPMP**, its metadata name is *Karesak Community Mod Pack*, and the
`copy-to-vic3-kspmp.ps1` script deploys it as `vic3-kspmp`. See [Development and
testing](docs/DEVELOPMENT.md#source-and-variants) for local setup.

## For contributors

Bug reports, translations and focused improvements are welcome. Read
[CONTRIBUTING.md](CONTRIBUTING.md) for the development policy and
[Development and testing](docs/DEVELOPMENT.md) for local setup and validation.
Use [GitHub issues](https://github.com/MasterSon-git/vic3-kmpmp/issues) for
reproducible bugs and proposals.

## Project information

[Core contributor credits](CREDITS.md) ·
[Bundled project and author notices](THIRD_PARTY_NOTICES.md) ·
[License terms](LICENSE.md)
