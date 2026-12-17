# Development and testing

## Prerequisites

Use Git and PowerShell on Windows. The mod needs no compilation; the deployment
scripts use `robocopy`. The validation commands require **Node.js 18.15 or newer**;
verify the installed version with `node --version`. The scripts use Node.js built-in
modules and need no `npm install`. See [CONTRIBUTING.md](../CONTRIBUTING.md) for
development rules.

### PowerShell execution policy

Windows PowerShell may block `.ps1` scripts under the current execution policy.
Check the effective settings with `Get-ExecutionPolicy -List`. To allow scripts
for only the current PowerShell session, run `Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass`
in that session before invoking repository scripts. The setting is discarded when
the session closes. `MachinePolicy` or `UserPolicy` set by Group Policy takes
precedence; do not change a persistent machine or user policy just to run these
scripts.

## Source and variants

The deployment scripts copy the shared `src/` payload and select the metadata
and thumbnail for each variant. The test variant overlays `src_test/` on that
shared payload. Only the `src_test/` overlay copy excludes the marker files
`_placeholder.txt`, `_placeholder.gui` and `_placeholder.yml`; the standard
multiplayer and single-player copies do not apply that exclusion.

| Command from repository root | Default local mod folder |
| --- | --- |
| `.\scripts\copy-to-vic3-kmpmp.ps1` | `vic3-kmpmp` (Machiavelli MP Mod) |
| `.\scripts\copy-to-vic3-kmpmp_test.ps1` | `vic3-kmpmp-test` (test overlay) |
| `.\scripts\copy-to-vic3-kspmp.ps1` | `vic3-kspmp` (Karesak Community Mod Pack) |

The single-player variant is published on Steam as **Karesak Community Mod
Pack**. Its deployment excludes directories named `defines` and `map`, then
restores `gfx/map/textures/` and `common/defines/kmpmp_00_defines.txt`.
The `map_data/` directory is included.

Local destinations default to `%USERPROFILE%\Documents\Paradox Interactive\Victoria 3\mod`.
Pass `-Destination` with an absolute mod-folder path for redirected Documents
or disposable builds. **Deployment mirrors the source and deletes extra
destination files.** Verify the destination and close the game before replacing
its mod folder. Use a dedicated playset with one variant and keep installed
Vanilla and Workshop files read-only.

### Local branch cleanup

The optional `scripts/git-delete-local-branches-not-on-remote.ps1` utility checks
out `main`, prunes `origin`, then force-deletes local branches whose upstream is
reported as gone. This can remove branch references for unmerged or unpushed
work. Inspect `git branch -vv` and preserve any needed commits before running it;
it is not part of routine setup and should not be run as a general cleanup step.

When preparing a release, set the same `version` in all three
[variant metadata files](../src/.metadata) using `<supported_game_version>+<YYYYMMDD>`.
`supported_game_version` declares game compatibility. All three current
metadata files set it to `1.15.3`; the `version` value adds the shared build date
suffix used for multiplayer build matching.

## Testing and bug reports

Match the scope of testing to the change. For bug reports include the expected
and observed behavior, reproduction steps, game version and checksum, mod build
and variant, playset, enabled DLC and relevant save or log excerpts. Copy logs
before relaunching and remove private information before sharing.
Record checks performed and material gaps in the PR.

### Static compatibility checks

Run the validator commands from the KMPMP checkout root. Set `$gameDir` to the
installed Victoria 3 `game` directory.

```powershell
$gameDir = 'C:\Program Files (x86)\Steam\steamapps\common\Victoria 3\game'
node scripts/validate-1.15.cjs $gameDir
```

The checker validates metadata, including a shared build ID, and checks selected
script, map, GUI, localization and prestige-good definitions.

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

The checker combines the installed Vanilla files and the mod’s shared `src/` for
each snapshot. A numeric path starts with the inherited Vanilla value or the value
in the replacing mod definition. Supported injections at that path add to it.
The report compares the calculated result with the effective value from the
earlier snapshot. For a Vanilla update, use both game versions so the checker
can flag changed Vanilla fields that a whole-definition replacement may mask.

### Compare an ordinary pull request

Compare the merge base with the proposed revision at `HEAD`.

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

Review every new or changed finding in all three categories. Use `--definition ID`
for one definition or `--all` for the full report. Check the source and prior
balance decisions before interpreting a changed total.

- **ERROR** flags changed totals in supported behavior-preserving conversions,
  invalid assignments to supported Boolean modifiers, or a missing inherited
  starting value in an injected character trait weight.
- **REVIEW** flags changed effective values, overlapping contributions,
  uncertain merges, masked Vanilla changes, unverified annotation references
  or changes to inherited trait weight clauses.
- **DOC_MISMATCH** flags incorrect numeric annotations or missing required
  inherited totals.

Exit code `1` signals a new or changed **ERROR**, and `2` signals invalid
inputs. **REVIEW** and **DOC_MISMATCH** can appear with exit code `0`.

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

Follow the [source annotation convention](../CONTRIBUTING.md#source-annotations-for-kmpmp-changes).
Use `--upstream-file common/...txt --upstream-ref REF` to verify an upstream
value against the identified unmodified source. Supply `--upstream PATH` for a
separate Git reference and `--old-upstream-ref REF` when comparing versions.
Without that source, the annotation receives **REVIEW**.

Totals describe isolated script contributions. Check playsets, DLC conditions,
test overlays and runtime scaling in the relevant game or script context. Run
the checker’s deterministic fixtures with the following command.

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
