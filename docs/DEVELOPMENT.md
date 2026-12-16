# Development and testing

Use Git and PowerShell on Windows. The mod needs no compilation; the deployment
scripts use `robocopy`. See [CONTRIBUTING.md](../CONTRIBUTING.md) for development rules.

## Source and variants

`src/` is the shared mod payload. The scripts select a variant's metadata from
`src/.metadata/` and its matching thumbnail. The `src_test/` overlay loads after
`src/`. Deployment skips the placeholder files that keep empty directories in
Git. Add test-only overrides to the overlay.

All three variant metadata files use the same `version` build identifier. Its
format is `<game-version>+<YYYYMMDD>`: the supported game version followed by
the package build date. `supported_game_version` remains the compatibility
field for the game release. Update all three `version` fields together whenever
a new package build is published.

Run these commands from the repository root, or invoke them by absolute path
from another directory. Each script resolves its source paths relative to its
own location. If Windows blocks a checked-out script because of the current
PowerShell execution policy, inspect the script first and use a process-only
exception in that terminal with `Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass`.
It resets when the PowerShell process closes. Do not change the machine-wide
execution policy for this workflow:

| Command | Default local mod folder |
| --- | --- |
| `.\scripts\copy-to-vic3-kmpmp.ps1` | `vic3-kmpmp` |
| `.\scripts\copy-to-vic3-kmpmp_test.ps1` | `vic3-kmpmp-test` |
| `.\scripts\copy-to-vic3-kspmp.ps1` | `vic3-kspmp` |

The **KSPMP** label identifies the local single-player variant. Its metadata
display name is *Karesak Community Mod Pack*; it is separate from the
multiplayer Workshop package published as Machiavelli MP Mod.

Folders default to `%USERPROFILE%\Documents\Paradox Interactive\Victoria 3\mod\`.
Use `-Destination` with a complete mod-folder path if Documents is redirected
or you want an isolated copy:

```powershell
$testMod = Join-Path $env:TEMP ('kmpmp-test-' + [guid]::NewGuid())
.\scripts\copy-to-vic3-kmpmp_test.ps1 -Destination $testMod
```

**Deployment mirrors the source and deletes extra destination files.** Check the
absolute destination first; never point it at a Git checkout, saves or personal
files. Close the game before replacing its mod folder.

The single-player variant excludes directories named `defines` and `map`,
then restores `gfx/map/textures/` and `common/defines/kmpmp_00_defines.txt`.
This also excludes localization `map/` folders; `map_data/` remains included.
Production and test copy the full shared payload. Use only one variant in a
launcher playset; the single-player variant is the local `vic3-kspmp` package.

Enable the intended local variant in a dedicated launcher playset. Disable other
copies of KMPMP and standalone bundled mods. Treat installed vanilla files and
Workshop subscriptions as read-only references. The absolute paths to your local
checkout, installed game and deployment folders are machine-specific; set them
in your own shell rather than copying another developer's paths. The optional
[branch-cleanup script](../scripts/git-delete-local-branches-not-on-remote.ps1)
force-deletes local branches whose remote tracking branch is gone. It is not
needed for normal development; inspect its behavior before running it.

## Documentation and version maintenance

The player guides describe the mod against the Vanilla **1.15.3** baseline. Those
version labels identify the comparison baseline, not a particular KMPMP package
build. When the target game version changes, update the baseline references in
the player guides and recheck their claims against the new game files. Keep the
package build date in the variant metadata `version` fields rather than copying
a dated build ID into general player documentation.

## Testing and bug reports

- Record game version/checksum, KMPMP build/variant, enabled DLC and playset order.
  Keep a copy of valued saves before testing.
- For in-game checks, use a fresh campaign or a reproducible save just before
  the affected action. Check pulses, save/reload and behavior across builds as
  relevant to the question.
- When testing multiplayer, use matching builds, playset order and game rules on
  host and clients. Check the affected actions and save/rehost or hotjoin where
  relevant; retain host/client evidence if a desync occurs.
- Inspect `logs/error.log` and `logs/game.log` under the Victoria 3 user-data
  folder; `logs/system.log` can help with startup problems. Copy logs before
  relaunching. For a bug report, include expected/actual behaviour, country/date,
  exact steps, relevant DLC, a pre-problem save and useful log excerpts.
  Remove private information before sharing.
- Record the checks performed and material gaps in the PR.

Use [GitHub issues](https://github.com/MasterSon-git/vic3-kmpmp/issues/new/choose)
for reports and proposals.

### Static compatibility checks

Run the read-only compatibility checker with Node.js 18 or newer. This checker
has a lower minimum than the separate effective-modifier validator below,
which requires Node.js 18.15 or newer. From the repository root, set the
installed game directory and pass it to the checker:

```powershell
$gameDir = 'C:\Program Files (x86)\Steam\steamapps\common\Victoria 3\game'
node scripts/validate-1.15.cjs $gameDir
```

The checker verifies that all three variants target 1.15.3 and share one
non-empty package build version. It parses the mod scripts and checks selected
game identifiers, state and province references, journal entries, GUI syntax,
localization and prestige-good definitions. Update and verify the checker when
the target version changes. Use the checks below for engine behavior when needed.

### Windows engine smoke tests

Use this headless launch template for a startup smoke test. It is not a
substitute for a fresh-campaign, feature-specific or multiplayer test.

1. Keep Steam running. Start Victoria 3 normally at least once, then close it;
   this creates the user-data directory and settings files used as the template.
   Set the paths and create a disposable user directory and working directory.
   If Documents is redirected, adjust `$sourceUserDir`. Confirm both source
   settings files exist before copying them. Edit the isolated `content_load.json`
   so `enabledMods` contains only the selected mod package's absolute `path`.
   Use an empty array for Vanilla. Set `disabledDLC` and `enabledUGC` to empty
   arrays for an all-available-DLC test with only the mod.

   ```powershell
   $gameDir = 'C:\Program Files (x86)\Steam\steamapps\common\Victoria 3\game'
   $exe = Join-Path (Split-Path $gameDir -Parent) 'binaries\victoria3.exe'
   $sourceUserDir = Join-Path $env:USERPROFILE 'Documents\Paradox Interactive\Victoria 3'
   $userDir = Join-Path $env:TEMP ('vic3-kmpmp-smoke-user-' + [guid]::NewGuid())
   $scratch = Join-Path $env:TEMP ('vic3-kmpmp-smoke-work-' + [guid]::NewGuid())
   New-Item -ItemType Directory -Force -Path $userDir, $scratch | Out-Null
   $contentLoad = Join-Path $sourceUserDir 'content_load.json'
   $pdxSettings = Join-Path $sourceUserDir 'pdx_settings.json'
   if (!(Test-Path $contentLoad) -or !(Test-Path $pdxSettings)) {
       throw 'Launch Victoria 3 once and verify its user-data settings files before continuing.'
   }
   Copy-Item $contentLoad $userDir
   Copy-Item $pdxSettings $userDir
   ```
2. Use the native `-nosounds` flag. In the profile's `pdx_settings.json`, set
   these keys under `Audio` to numeric zero. Read them back before each launch
   and skip the test if silence cannot be established.

   ```json
   {
     "Audio": {
       "volume.bus:/": 0,
       "volume.vca:/AMBIENT": 0,
       "volume.vca:/MUSIC": 0,
       "volume.vca:/MUSIC_STINGERS": 0,
       "volume.vca:/SFX": 0,
       "volume.vca:/SOUNDTRACK": 0,
       "volume.vca:/UI": 0
     }
   }
   ```

3. Use the same PowerShell session to set the Steam app IDs and launch the
   installed executable. Adjust the end date to exercise the relevant pulses.

   ```powershell
   $env:SteamAppId = '529340'
   $env:SteamGameId = '529340'
   $arguments = @(
       '--renderer=null'
       '-nosounds'
       '--no_crash_reporter'
       '--nopopup'
       '--no_notifications'
       '-handsoff'
       '-run_until=1836.3.15'
       ('-userdir="' + $userDir + '"')
   )
   Start-Process -FilePath $exe -ArgumentList $arguments -WorkingDirectory $scratch `
       -WindowStyle Hidden -PassThru `
       -RedirectStandardOutput (Join-Path $userDir 'stdout.txt') `
       -RedirectStandardError (Join-Path $userDir 'stderr.txt')
   ```

4. Check `logs/debug.log` for initialization, mounted DLCs and shutdown, and
   `logs/dedicated_server.log` for the final tick. Compare `logs/error.log`
   with earlier KMPMP logs or a same-version Vanilla control as needed. For
   targeted script checks, inspect the isolated autosaves. Set
   `game.save_file_format` to `zip_text_all` in the isolated settings for
   readable saves.

## Effective-modifier validation

Use this checker when changing numeric modifier contributions, injected character
trait weights, script entry modes, or Vanilla compatibility. It compares script
definitions; it does not simulate a campaign or calculate every modifier that
may affect a country in a live game.

### What the checker compares

For an ordinary pull request, it compares three snapshots:

- **Vanilla:** the installed Victoria 3 game files for the target version.
- **Mod base:** the KMPMP revision before the proposed changes, usually the merge
  base with `main`.
- **Mod head:** the proposed KMPMP revision, usually the current branch's `HEAD`.

The checker combines the Vanilla snapshot with the selected mod files, then
compares that result with the previous Vanilla-plus-mod snapshot. When comparing
numeric fields it reports the values it can resolve from the script files.

### Terms used in the report

| Term | Meaning |
| --- | --- |
| **Vanilla value** | The numeric value in the supported game's original definition. |
| **Mod base** | A value already supplied by an earlier KMPMP file that replaces the Vanilla definition. |
| **Injected value** | The contribution added by a KMPMP `INJECT` entry. |
| **Effective value** | The sum the checker can establish for that modifier path: Vanilla value, any replacing mod base, and the injected contribution. It is not necessarily the final in-game value after unrelated modifiers or conditions. |
| **Previous value** | The effective value calculated from the earlier Vanilla and KMPMP snapshots. |
| **Entry mode** | The instruction at the start of a script definition that tells the game how the mod definition interacts with an earlier definition. |
| **Masked Vanilla field** | A field changed in a newer Vanilla version that may be hidden because a mod replaces the whole definition. |

An `INJECT` entry adds supported numeric modifier contributions to the existing
definition. A `REPLACE` entry replaces the earlier definition, so any inherited
content needed by the mod must be included in the replacement. Other fields and
nested blocks do not necessarily merge recursively; inspect their game schema.

### Compare an ordinary pull request

Use Node.js 18.15 or newer from the mod repository root. Set `$gameDir` to the
installed Victoria 3 `game` directory. The merge base is the starting KMPMP
revision; `HEAD` is the proposed revision.

```powershell
$gameDir = 'C:\Program Files (x86)\Steam\steamapps\common\Victoria 3\game'
$base = git merge-base origin/main HEAD
node scripts/validate-effective-modifiers.cjs --vanilla $gameDir --mod-base $base --mod-head HEAD
```

For compatibility updates, compare a previous and target Vanilla snapshot and
the corresponding mod revisions. For a Vanilla reference Git repository with
`src/game/common`, `game/common` or `common` at its root, set the paths and
Git references before running:

```powershell
$vanillaRepo = 'C:\path\to\vanilla-reference-repository'
$oldGameRef = 'previous-vanilla-commit'
$newGameRef = 'target-vanilla-commit'
$oldModRef = 'previous-mod-commit'
$newModRef = 'target-mod-commit'
node scripts/validate-effective-modifiers.cjs --vanilla $vanillaRepo --old-vanilla-ref $oldGameRef --vanilla-ref $newGameRef --mod-base $oldModRef --mod-head $newModRef
```

Options for less common comparisons:

- Omit `--vanilla-ref` to read the current files in the Vanilla directory or
  worktree, including untracked files.
- Use `--old-vanilla $oldGameDir` when the previous Vanilla version is in a
  separate installed game directory. Omit both old-Vanilla options to reuse the
  current Vanilla snapshot as the previous one.
- Omit `--mod-head` to check local KMPMP edits under `src/`.
- Use `--legacy-base` only for historical mod bases from before the checker
  supported explicit entry modes.

The checker reads Git objects directly and does not change the Vanilla
reference checkout.

### Read the results

The report separates **new or changed** findings from findings that already
existed in the comparison base. It previews five findings per category. Use
`--definition ID` to inspect one definition or `--all` to print every finding.
For a numeric path it shows the inherited Vanilla value, any replacing mod
base, the injected contribution, the calculated effective value and its
previous value. The difference needed to preserve an earlier total is
diagnostic information, not an automatic balance recommendation.

- **ERROR** means a behavior-preserving conversion changed the previous total
  on an unchanged Vanilla field, or an active mod entry assigns `no` to a
  registered Boolean modifier in a supported list. These Boolean fields accept
  `yes`; omit an inherited flag from a full replacement to remove it.
- **REVIEW** identifies duplicate contributions or flags, effective-value
  changes, uncertain merges, unavailable annotation references and changed
  Vanilla fields that may be hidden by a replacement. Equal contributions do
  not prove a bug; review the design intent and the source.
- **DOC_MISMATCH** identifies an incorrect numeric source annotation or a
  missing required inherited total for an injection. It is a documentation
  mismatch, not a gameplay error.

Review every new or changed finding in all three categories. Existing findings
are shown for context. Consult the issue, earlier PRs and source explanations
before deciding whether an effective-value change should remain.

For character traits, the checker compares an injected `weight` formula with
the inherited formula it replaces. It reports an **ERROR** when the inherited
starting value is missing and a **REVIEW** when inherited clauses differ or
appear in a different order. Compare nested conditions and multipliers in the
named files. The check compares script structure; it does not calculate the
actual selection probability.

Exit code `1` means a new or changed **ERROR** was found. Exit code `2` means
the checker could not use its inputs. A completed comparison returns `0` even
when it contains **REVIEW** or **DOC_MISMATCH** findings.

### What the checker covers and what needs source review

The checker follows same-path file shadowing and the supported database entry
modes in the shared `src/` payload:

- `INJECT` adds supported modifier contributions to an existing definition.
- `REPLACE` discards the earlier definition and uses the replacement.
- A missing target is an error for strict modes, skipped for `TRY_*` modes, and
  created for `*_OR_CREATE` modes.

The supported databases and modifier paths are listed in the
[schema table](../scripts/effective-modifiers.cjs). The table follows the
installed `common/` schemas, including
`production_methods/production_methods.md`. The generated
`docs/modifiers.log` can help identify modifier names for the build being
checked. Paradox explains entry modes and additive arithmetic in
[Dev Diary 164](https://forum.paradoxplaza.com/forum/developer-diary/victoria-3-dev-diary-164-marvelous-modding-monday.1868975/).

Arithmetic checks cover direct numeric literals with up to six decimal places
in the supported modifier containers and registered keys at the root of static
modifiers. Boolean flags, expressions, repeated blocks and ordinary fields
need manual source review. Numeric annotations are checked on active assignments
at supported modifier paths, plus unique direct numeric root-field source
references in single-layer definitions of supported databases.

### Source annotations and limits

KMPMP source comments can record why a value differs from Vanilla or an
upstream mod:

- `# kmpmp: total = X` records the final effective contribution at the
  corresponding definition, modifier path and recipient.
- `# kmpmp: vanilla = X` records a matching numeric field in the current
  Vanilla source.
- `# kmpmp: upstream = X` records a value from a separately identified
  original third-party source.

A Vanilla annotation must match a unique current Vanilla field. Repeated or
opaque paths and explicitly historical or template references are not treated
as verified numeric values. Comment metadata does not change script equality.

To verify an `upstream = X` annotation, provide the original source file and
version with `--upstream-file common/...txt --upstream-ref REF`; the selected
revision must contain the original, unmodified file. Optionally pass
`--upstream PATH` for a separate source Git repository and
`--old-upstream-ref REF` when comparing versions. An adapted bundled file is
not proof of the original Workshop value. Without the identified original
source, numeric upstream annotations receive **REVIEW**. No extra downloads
are required.

These totals describe the isolated script contributions only. External
playsets, DLC gates, test overlays, runtime scaling and databases outside the
supported table can affect the game separately and require separate inspection.
Run the checker's deterministic fixtures with:

```powershell
node --test --test-reporter=tap scripts/test-effective-modifiers.cjs
```

## Notices and Workshop publishing

Each deployment calls `scripts/copy-legal-notices.ps1` after copying the payload.
It checks and copies `LICENSE.md`, `THIRD_PARTY_NOTICES.md` and `LICENSES/`
to the mod root, outside game-definition folders. Native copy errors
(`robocopy` codes 8 or higher) and missing required notices stop deployment.

For packaging changes, test all three variants in disposable folders and check
metadata, thumbnails and legal files. For a manually assembled package, run
`.\scripts\copy-legal-notices.ps1 -Destination 'C:\path\to\assembled-mod'`.

The scripts prepare local folders; upload the complete selected folder through
the launcher. Check the notices are present before uploading and in a downloaded
Workshop copy afterward. The three MIT texts in `LICENSES/third-party/` must
remain included.
