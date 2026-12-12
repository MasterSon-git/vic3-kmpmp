# Development and testing

Use Git and PowerShell on Windows. The mod needs no compilation; the deployment
scripts use `robocopy`. See [CONTRIBUTING.md](../CONTRIBUTING.md) for development rules.

## Source and variants

`src/` is the shared mod payload. The scripts select a variant's metadata from
`src/.metadata/` and its matching thumbnail. `src_test/` is a test-only overlay applied after `src/`. It currently contains
placeholder files that keep its empty directory structure in Git; deployment
filters those placeholders out. Add intentional test overrides there rather
than duplicating the shared payload.

Run these commands from the repository root, or invoke them by absolute path
from another directory. Each script resolves its source paths relative to its
own location:

| Command | Default local mod folder |
| --- | --- |
| `.\scripts\copy-to-vic3-kmpmp.ps1` | `vic3-kmpmp` |
| `.\scripts\copy-to-vic3-kmpmp_test.ps1` | `vic3-kmpmp-test` |
| `.\scripts\copy-to-vic3-kspmp.ps1` | `vic3-kspmp` |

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
Production and test copy the full shared payload.

Enable the intended local variant in a dedicated launcher playset. Disable other
copies of KMPMP and standalone bundled mods. Treat installed vanilla files and
Workshop subscriptions as read-only references. The workspace paths are
machine-specific. The branch-cleanup script force-deletes local branches and
is not needed for normal development.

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

### Static compatibility checks for Victoria 3 1.15.3

The repository includes a read-only check for the current 1.15.3 target. Run
Node.js 18 or newer from the repository root and pass the installed game's
`game/` directory as the first argument:

```powershell
node scripts/validate-1.15.cjs "C:\Program Files (x86)\Steam\steamapps\common\Victoria 3\game"
```

The check confirms that all three package metadata files target 1.15.3, parses
the mod's Clausewitz scripts, checks for removed game identifiers and verifies
selected integration assumptions. These include journal-entry structure,
define and culture references, mobilization backgrounds, military-shortage and
protectorate rules, scripted progress bars, state-region IDs and province
assignments, supply-ship fields, prestige-good identities, GUI braces and
localization syntax. It does not launch the game or establish runtime,
campaign or multiplayer behavior; use the relevant smoke or in-game tests for
those questions.

This checker explicitly expects version 1.15.3 in the package metadata. When
the supported game version changes, update and revalidate the checker before
using it as evidence for the new target.

### Windows engine smoke tests

The following headless launch was verified with Victoria 3 1.15.3 in #705.

1. Keep Steam running. Use a disposable working directory and an isolated user
   profile. In the profile's `content_load.json`, set `enabledMods` to an array
   containing one object with the current mod package's absolute `path`. Use an
   empty array for Vanilla. Set `disabledDLC` and `enabledUGC` to empty arrays
   for an all-available-DLC test with only the selected mod.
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

3. Use a temporary PowerShell session to set the Steam app IDs and launch the
   installed `binaries/victoria3.exe`. Set `$exe`, `$profile` and `$scratch`
   to the executable, isolated profile and disposable working directory.
   Adjust the end date to exercise the relevant pulses.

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
       ('-userdir="' + $profile + '"')
   )
   Start-Process -FilePath $exe -ArgumentList $arguments -WorkingDirectory $scratch `
       -WindowStyle Hidden -PassThru `
       -RedirectStandardOutput (Join-Path $profile 'stdout.txt') `
       -RedirectStandardError (Join-Path $profile 'stderr.txt')
   ```

4. Check `logs/debug.log` for initialization, mounted DLCs and shutdown, and
   `logs/dedicated_server.log` for the final tick. Compare `logs/error.log`
   with earlier KMPMP logs or a same-version Vanilla control as needed. For
   targeted script checks, inspect the isolated autosaves. Set
   `game.save_file_format` to `zip_text_all` in the isolated settings for
   readable saves.

## Effective-modifier validation

Use Node.js 18.15+ from the mod repository root. For an ordinary PR, compare the
merge base and proposed mod against the same installed game directory.

```powershell
$base = git merge-base origin/main HEAD
node scripts/validate-effective-modifiers.cjs --vanilla $gameDir --mod-base $base --mod-head HEAD
```

For compatibility updates, identify the previous and target vanilla snapshots
and the corresponding mod revisions. For a vanilla reference Git repository
with `src/game/common`, `game/common` or `common` at its root, run

```powershell
node scripts/validate-effective-modifiers.cjs --vanilla $vanillaRepo --old-vanilla-ref $oldGameRef --vanilla-ref $newGameRef --mod-base $oldModRef --mod-head $newModRef
```

Omit `--vanilla-ref` to read the current game files, including untracked files.
Use `--old-vanilla $oldGameDir` for a separate previous installation. Omit both
old-vanilla options to reuse the current game snapshot. Omit `--mod-head`
to check local edits under `src/`. For historical pre-entry-mode mod bases
only, `--legacy-base` enables the former implicit full-replacement behavior.
The commands read Git objects directly and leave reference checkouts intact.

The report groups new/changed and existing findings and previews five per
severity. Use `--definition ID` or `--all` for details. Each numeric result
shows the inherited vanilla value, any bundled mod base, the sum of injected
mod contributions, the effective value, and its previous value.

- **ERROR** means a behavior-preserving conversion broke the prior total on
  an unchanged Vanilla field, or an active mod entry assigns `no` to a
  registered Boolean modifier in a supported list. These types only accept
  `yes`; omit an inherited flag from a full replacement to remove it.
- **REVIEW** identifies duplicate contributions or flags, effective-value
  changes, uncertain merges, unavailable annotation references and changed
  Vanilla paths masked by replacements. Equal contributions do not prove a bug.
- **DOC_MISMATCH** identifies an incorrect numeric source annotation or a
  missing required inherited injection total. It is not a gameplay error.

Review new or changed findings in all three categories. Old/new effective and
Vanilla-source values describe changes, not prescribed balance targets.
Consult issues, PRs and source explanations to decide whether to retain a
delta, ratio or absolute total. Conversion delta-to-preserve is diagnostic.

For character traits, the same command checks each injected `weight` against
the formula it replaces. It reports an `ERROR` for an omitted inherited starting
value and a `REVIEW` when the parsed inherited clauses differ or appear out of
order. Compare the named files, including nested limits and multipliers. The
check accepts additional operations after the inherited formula. It compares
script structure and does not evaluate selection probabilities.

Exit code `1` indicates a new or changed `ERROR`. Code `2` indicates an input
error. Other completed comparisons return `0`, including those with `REVIEW` or `DOC_MISMATCH` findings.

The checker applies same-path file shadowing and entry modes to the shared
payload. `INJECT` adds to an existing modifier list and `REPLACE` discards the
earlier entry. A missing target is reported for either strict mode, skipped
for `TRY_*`, and created for `*_OR_CREATE`. The supported databases and
recipient paths are listed in [the schema table](../scripts/effective-modifiers.cjs).
The table follows the installed `common/` schemas, including
`production_methods/production_methods.md`. Generated `docs/modifiers.log`
can help verify modifier identities for the build in question.
[Paradox documents the entry modes and additive arithmetic in Dev Diary 164.](https://forum.paradoxplaza.com/forum/developer-diary/victoria-3-dev-diary-164-marvelous-modding-monday.1868975/)

Arithmetic covers direct numeric literals up to six decimal places in these
containers and registered keys at the root of static modifiers. Boolean flags,
expressions, repeated blocks and ordinary fields require source review.
Numeric annotations are checked on active assignments at supported modifier
paths, plus unique direct numeric root-field source references in single-layer
definitions of supported databases. Inline `# kmpmp: total = X` describes the final effective value;
`vanilla = X` refers to a unique matching current Vanilla field. Repeated or
opaque paths and explicitly historical/template references are not treated as
verified numeric values. Comment metadata does not affect script equality.
For `upstream = X`, provide an independently identified original source file
and version with `--upstream-file common/...txt --upstream-ref REF` (a known
unmodified import in mod Git history), optionally `--upstream PATH` for a
separate source Git repository and `--old-upstream-ref REF` when comparing
versions. Only the exact selected same-path file is used; an adapted bundled
file is not evidence of its original Workshop value. Without such evidence,
numeric upstream annotations receive REVIEW. No additional downloads required.
Totals describe isolated script contributions. External playsets, DLC gates,
test overlays, runtime scaling and databases outside the table require
separate inspection. Run the deterministic fixtures with
`node --test --test-reporter=tap scripts/test-effective-modifiers.cjs`.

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
