# KMPMP source audit against Victoria 3 1.15.3

This audit compares every file under `src/` with the Victoria 3 **1.15.3** game
files supplied for this check, including the variant metadata and thumbnails in
that tree. Country references use the official in-game country names,
including **Ottoman Empire**.

## Results

| Check | Result |
| --- | ---: |
| Source files inventoried from `src/` | 825 |
| Added file paths | 724 |
| Same-path files modified from vanilla | 101 |
| Same-path files byte-identical to vanilla | 0 |
| Script and localization definitions extracted | 6,629 |
| Definitions with no vanilla match in their database scope | 5,282 |
| Definitions differing from a vanilla match | 881 |
| Definitions token-identical to a vanilla match | 463 |
| Optional `TRY_INJECT` definitions with no vanilla target | 3 |
| Unresolved definition matches | 0 |

The file counts include text, localization, interface, image, metadata and other
resource files. The repository's `src_test/` tree contains 109 placeholder files;
the test deployment script filters all of them out, so the test variant has no
additional live game files to compare. The 101 modified same-path files are 92
`.txt`, 4 `.gui`, 3 `.dds`, 1 `.fxh`, and 1 `.settings`. The 724 added paths
are 428 `.txt`, 137 `.yml`, 121 `.dds`, 26 `.gui`, 4 `.settings`, 3 `.json`, 3
`.png`, and 2 `.asset` files. No vanilla path is removed or replaced wholesale
by a `replace_path` declaration in the shared payload.

## Complete inventories

- [Source file inventory](audits/source-file-inventory.tsv) lists all 825
  tracked files, their byte sizes and SHA-256 hashes, whether the same relative
  path exists in vanilla, and the vanilla size/hash where it does.
- [Definition inventory](audits/definition-inventory.tsv) lists each extracted
  definition or localization key, its source path and line, matching vanilla
  path and line, and comparison result.
- [Machine-readable summary](audits/definition-summary.json) gives counts by
  data directory and comparison status.
- [Audit script](../scripts/audit-vanilla-1.15.3.cjs) regenerates the inventories
  against a local 1.15.3 game installation.

Run the audit from the repository root with:

```powershell
node scripts/audit-vanilla-1.15.3.cjs . "C:\Program Files (x86)\Steam\steamapps\common\Victoria 3\game" docs/audits
```

## Comparison rules and limits

The file inventory is exhaustive for `src/`: every tracked source path is
hashed against the vanilla file at the same relative path. Added paths have no
vanilla file at that location. The mod uses overlay files and has no
`replace_path` declaration, so the inventory does not imply that vanilla files
absent from `src/` were removed.

The definition inventory tokenizes script blocks and localization values,
ignoring comments and whitespace. It matches definitions by database scope and
ID, preferring the exact vanilla relative path. Repeated container groups in
`common/defines` and named color entries are compared at the individual value
level. `common/history`, `gfx/` and `gui/` are tracked in the exhaustive file
inventory; their repeated structural keys or resource formats do not support
reliable cross-file definition matching in this parser.

These inventories establish which files and extracted definitions differ from
1.15.3. A syntactic comparison is not a playthrough test or a complete
human-written explanation of every gameplay consequence. The country and
feature references remain the readable explanations; the TSV files provide the
exhaustive source-level index for this baseline.

## Source annotation correction

The audit also checked the eight starting-fleet comments in
`src/common/history/military_formations/kmpmp_00_military_formations_europe.txt`
against the 1.15.3 military-formation history. The vanilla ship counts match:
Prussia 1, Austria 5, Sweden 18, Two Sicilies 11, Sardinia-Piedmont 5, Portugal
9, Spain 9, and the United States of America 21. Their source comments now name
1.15.3 instead of 1.15.2.
