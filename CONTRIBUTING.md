# Contributing to KMPMP

These are the development rules for human contributors and coding agents.
Keep changes focused and practical for a community-maintained multiplayer modpack.

## Workflow

- Search existing issues and PRs. Discuss larger gameplay or balance proposals
  with maintainers before implementing them; routine fixes can go straight to a PR.
- Start independent work from current `main` on a descriptive branch. Keep each
  PR focused and use Draft while work is incomplete.
- Use `Closes #123` for every issue the PR is intended to resolve on merge,
  including in drafts. Do not substitute `Refs` for a closing link. Use
  `Refs #123` only for related or genuinely partial work that must leave the
  issue open; explain the remaining scope for partial work. Before merging,
  verify that closing links match the issues whose acceptance criteria are met.
- Explain the purpose, gameplay/compatibility effects and testing in the PR.
  Leave merging to maintainer review.
- Resolve in-scope corrections in the current PR. Use separate issues for concrete
  defects or meaningful, actionable improvements outside its scope.
- Preserve unrelated local changes. Keep generated installations, logs, saves,
  personal settings and vanilla reference copies out of commits.

## Modding conventions

- Follow nearby formatting, preserve load-order filenames and upstream prefixes,
  and use `kmpmp_` for new original definitions where appropriate.
- Verify compatibility work against actual game files and script documentation
  for the target build. Preserve intentional KMPMP gameplay and balance changes;
  follow the vanilla-update policy below when upstream behavior changes.
- Keep overrides small. Prefer replacing individual GUI types or definitions
  when the game reliably loads them and inherits the surrounding definitions.
  Keep the full GUI file when that is required for compatibility. Avoid broad
  cleanup or restructuring in an unrelated fix. Review all affected variants
  before changing compatibility declarations.
- Preserve file encoding, including UTF-8 BOMs and language headers in localization.
  Provide English and German localization for new player-facing text, or note
  any missing translations.

**Commented-out code is not a historical archive.** Remove obsolete KMPMP
implementations. Git history preserves them. In a `REPLACE` definition, a
targeted override, or a full-file override such as a GUI file, preserve relevant
upstream instructions as comments when a structural replacement obscures the
original callback, condition, or block. Put the reference beside the replacement
at its original logical location. Verify the source and version, keep the
instruction faithful to upstream, and explain the intentional change with
`# kmpmp`. Compare and update these maintained references during Vanilla or
bundled-mod migrations. Remove them when the upstream behavior disappears.
Use Git history for old implementations, PRs for completed migration decisions,
and issues for unresolved work.

## Source annotations for KMPMP changes

- Use the exact, searchable marker `# kmpmp` (lowercase, one space after `#`)
  for intentional KMPMP deviations from the applicable Vanilla or bundled-mod
  source. Every marker must have an unambiguous scope:
  - **Existing definition or mixed block:** mark each changed or individually
    added field/list entry inline, e.g. `unit_recovery_rate_add = -0.1 # kmpmp`.
    Leave unchanged inherited content unmarked. Do not mark an entire inherited
    block merely because some or all of its fields were changed. Apply this
    rule to replacements, including fields or nested blocks replaced through
    an injection.
  - **Additive injections:** where verified merge behavior makes the injected
    content an addition to the upstream definition, omit bare ownership
    markers on newly added fields, list entries and blocks. Their contribution
    is already apparent from the injection. Do not wrap pure additions in
    begin/end ranges. For injected numeric modifiers with an inherited
    contribution, annotate each changed effective value with `total = X`
    as described below. Keep meaningful explanations and source attribution.
    Do not assume every field in an `INJECT` merges additively: a copied or
    replaced block (such as a trait's `weight`) follows the replacement rules.
  - **Entirely added block in a replacement:** place one marker immediately above the opening
    assignment. Its matching closing brace defines the end of the scope.
    Do not repeat the marker on the contained fields. An existing upstream
    block with altered contents is not an entirely added block.
  - **Consecutive additions without their own enclosing block:** prefer inline
    markers for isolated additions. Where a group of related additions benefits
    from one annotation, use paired standalone `# kmpmp: begin` and
    `# kmpmp: end` comments (the begin marker may explain the group). Both
    must be at the same nesting level. Only new KMPMP entries belong inside
    the range; do not include unchanged upstream entries or hide individual
    changed upstream values in it. Blank lines never define marker scope.
    Use ranges only where they distinguish additions from retained or replaced
    upstream content; they are not required inside purely additive injections.
    Do not introduce a script block solely to group comments.
  - **Entirely new KMPMP definition:** place one marker immediately above the
    definition, even when it uses `REPLACE_OR_CREATE`. If adapted from a
    verified existing definition, identify the template by its source and
    exact key, with an issue/PR reference where useful. A template is not
    the same-key Vanilla baseline. Consolidate useful verified template
    comparisons in the header comment rather than labeling individual
    fields as deviations from that template. Do not repeat ownership
    markers within the definition; retain useful technical explanations
    and third-party attribution. Do not mark unchanged imported third-party
    definitions as new KMPMP content.
- A deliberately disabled, verified upstream field or block is visibly removed
  by commenting it out; no additional marker is needed on each commented line.
  Preserve its original scope/content and explain non-obvious suppression
  as described above. Do not turn every omitted upstream field into a
  commented reference, and never invent one to make the annotations look
  complete.
- For a value changed in a full replacement, optionally record the verified
  Vanilla reference value: `building_example_mult = 0.15 # kmpmp: vanilla = 0.10`.
  When the source is a bundled third-party mod instead, use
  `# kmpmp: upstream = X` with a verified value from that mod, not `vanilla`.
  These reference annotations also apply to nonnumeric fields such as dates,
  identifiers and booleans. For an additive numeric injection that changes
  an existing upstream modifier, record the verified effective contribution
  including applicable inherited modifiers:
  `building_example_mult = 0.05 # kmpmp: total = 0.15`.
  This annotation is required when the total can be established reliably.
  It is the effective contribution at the corresponding definition, modifier
  path and recipient, not the combined in-game value from unrelated sources.
  If a modifier is entirely new at that path, do not add a redundant total.
  If the result varies by supported variant or condition, document the
  verified scope or explain the uncertainty; never invent one universal total.
  The code before `#` is always the actual assigned value. Unless explicitly
  stated otherwise, `vanilla`, `upstream` and `total` refer to the currently
  supported baseline; they are not immutable balance targets.
  Address or justify new/changed `DOC_MISMATCH` findings independently of
  technical `ERROR` and balance `REVIEW` findings. The validator does not infer
  design intent from historical numeric values.
- For a non-obvious change use a short explanation, e.g.
  `# kmpmp: Keep this modifier when replacing the Vanilla weight formula.`
  Add a relevant issue or PR reference when useful. All reference values and
  totals must be supported by the actual source and proven merge behavior.
  Do not guess a Vanilla value or total, or present a context-dependent result
  as unconditional. For an existing modifier with an unverified total, retain
  useful context and explain the uncertainty instead of supplying a number.
- Include version numbers in KMPMP source comments only when a specific version
  introduced a relevant behavioral change, compatibility requirement or technical
  constraint that explains the current implementation. Do not record a version
  merely to identify the last verified upstream baseline. Update comments when
  the referenced behavior or values change, not simply because a new version is
  released. Keep historical values, verification records and migration details
  in Git history, issues or PRs unless they remain necessary to understand the
  current implementation. Preserve upstream attribution and license notices.
- Preserve original upstream comments, technical explanations and verified
  reference values when normalizing. Keep unchanged third-party source files
  untouched where practical for later upstream diffs; annotate only actual
  KMPMP deviations in adapted files. Do not replace meaningful comments with
  bare `# kmpmp`, rewrite them merely for style, or silently delete disabled
  upstream reference code in a comment-only cleanup.
- During Vanilla or bundled-mod updates, reassess whether the intended balance
  change remains useful and refresh or remove stale reference comments. Do not
  preserve a historical total merely to satisfy a comment. When editing existing
  code, normalize legacy markers such as `#kmpmp`, `# 0.10` and `# = 0.15`
  only after verifying the actual meaning and provenance of each comment.
  If provenance cannot be established, preserve the existing information and
  report the uncertainty instead of inventing or deleting context.

## Script semantics and historical defect investigation

- Verify trigger and effect semantics against the supported game's generated
  script documentation and known working examples before diagnosing a defect.
  In Victoria 3 trigger blocks, multi-clause `NOT = { A B }` behaves like
  `NOR`: neither A nor B may be true. It is not `NAND`, which negates their
  conjunction. Use explicit logic gates for new code when grouping matters.
- Before classifying behavior in an established mechanic as a bug, inspect
  current effective behavior, relevant Git history, issues, PRs, balance
  decisions and historical Vanilla sources where available. Distinguish
  deliberate changes, disabled or obsolete code, compatibility workarounds
  and superseded designs from genuine defects. A stale comment or unreachable
  branch alone does not establish a gameplay bug.
- Cite the evidence for the intended behavior and the actual discrepancy.
  Check existing trackers before opening new issues. If intent or engine
  semantics remain uncertain, report the uncertainty for maintainer decision;
  do not restore historical behavior or change balance on assumption. Prefer
  existing validation evidence and targeted static analysis before new runtime
  tests.

## Database entry modes and modifiers

- When converting `REPLACE` to `INJECT`, preserve the effective modifier unless
  a balance change is approved. For each recipient and scaling path, the
  additive delta is the intended total minus the inherited value, including
  contributions from bundled mods. If the merge behavior is unclear, check
  the game's schema before using this calculation.
- During a vanilla update, let existing injections inherit new vanilla modifiers.
  Copying an inherited numeric modifier into the injection counts it twice.
  Recheck intentional KMPMP deltas when their vanilla base changes.
- `INJECT` does not guarantee a recursive merge of nested script structures.
  The game adds numeric contributions in supported modifier blocks. Other
  fields can replace inherited content. Check how the game reads each field
  before relying on a merge. When an injection replaces a whole vanilla block,
  keep the vanilla content the mod still needs and compare it with the updated
  block at each vanilla version update.
- In character traits, `INJECT` replaces the entire `weight` script value.
  Keep the inherited starting value and operations in order before appending
  new factors. The same trait's `command_modifier` accepts additive bonuses.

## Vanilla updates

Follow updated vanilla behavior wherever it is compatible with the purpose of
our mod changes. Preserve KMPMP's design intent when vanilla mechanics change.
Historical values and exact gameplay outcomes may change in support of that
intent. Include focused balance adjustments needed for compatibility in the
version update and seek maintainer approval for substantial balance changes.

- Compare old vanilla, the existing mod and new vanilla at the definition and
  field level. Include full replacements, injections and inherited helpers;
  matching filenames alone is insufficient.
- Establish why an affected mod override exists before deciding what to retain.
  Use its diff against old vanilla and relevant code comments, Git history,
  issues or PRs. Copied vanilla fields are not intentional custom balance merely
  because they appear in a mod file.
- Carry over relevant upstream changes that do not conflict with that purpose,
  including new fields inside full replacements. Assess custom values against
  current vanilla strengths, costs, alternatives and plausible stacking.
- Account for relevant upstream changes in the PR as inherited, ported, excluded
  or unresolved. Group related inherited changes to keep the summary concise.
  For each exclusion, name the affected definition, the mod goal being protected,
  the concrete conflict or balance impact and supporting source/issue/PR.
  Uncertainty is not evidence of an intentional exception: leave it unresolved
  and ask the maintainer when a decision is needed.
- In new or touched overrides, explain the purpose of intentional deviations in
  a concise source comment, with an issue/PR reference where available. Keep
  version-specific audit results in the PR, not in general documentation or
  commented-out implementations.

## Testing and documentation

Follow [Development and testing](docs/DEVELOPMENT.md). Run relevant static checks
and `git diff --check`. Reuse existing automated tests and validation evidence;
add focused regression tests where they provide meaningful coverage. Source
inspection, established engine semantics and static checks generally suffice for
straightforward changes such as adjusting numeric modifier values. Require
runtime tests only to resolve material uncertainties or concrete risks. Do not
require save/reload, multiplayer testing or extensive campaign tests by default.

Stop when the acceptance criteria are met and material risks are addressed.
Untested hypothetical edge cases and optional additional test coverage are not
merge or issue-closure blockers. The maintainer may accept documented residual
risk. Track concrete defects discovered later as separate bug reports rather than
keeping completed work open indefinitely.

Report the checks performed, what they establish and any material gaps. Describe
parsing, headless loading and in-game tests at their actual scope. Update
documentation when behaviour or workflow changes.

**Player documentation (required for affected content)**

Write for players preparing for or playing a campaign, especially multiplayer.
Explain the effective difference from supported Vanilla, who can use it, and
the conditions and effects. Include inherited mechanics when they explain a
mod-specific change. Verify opening conditions and outcomes against the
effective mod and the target Vanilla or upstream source.

Use the [shared overview](docs/FEATURES.md) for systems players share and the
[country profiles](docs/COUNTRY_CHANGES_BY_COUNTRY.md) for openings and campaign
choices. Keep exact requirements, effects and tables in
[national content](docs/COUNTRY_CONTENT.md) or the relevant
[thematic reference](docs/FEATURES.md). Summarize country-relevant facts
in profiles and link to the detailed entry. Include the values players need to
compare choices or meet requirements. Source links are optional references for
verification. Use developer docs, issues or PRs for implementation and history.

Player documentation describes verified gameplay behavior and relevant
gameplay restrictions. Do not maintain lists of known bugs, pending fixes,
validation gaps or unresolved technical questions in player guides. Track these
in GitHub issues or pull requests instead. Omit unverified claims rather than
documenting their verification status. Include known limitations or workarounds
only where they directly affect player decisions.

Update affected profiles, overview and reference sections in the same PR as
player-facing changes. For Vanilla updates, verify affected comparisons and
record the game version and migration findings in the PR.
If no update is needed, state `Country docs: reviewed, no update needed`
with a brief reason. Research-only tasks without behavior changes are exempt.

**Documentation scope:** Keep general documentation (such as
`docs/DEVELOPMENT.md`) focused on reusable development procedures,
architecture, conventions and operational constraints. Do not add
issue-specific test matrices, acceptance criteria, implementation summaries
or feature-specific validation instructions there; keep those in the
relevant GitHub issue or pull request. Add to general documentation only
when the guidance remains useful across independent development tasks.
Review documentation changes for this distinction before opening a PR.

## Issues, pull requests and documentation

**Describe the current state, not the history of getting there.** Write issues
and pull requests for someone reading them later: explain the goal, what changed
or is proposed, relevant validation and remaining blockers or decisions.
Update the opening description as work progresses instead of appending a running
log of commits, attempts, investigations or repeated test results.

Distinguish mandatory acceptance criteria from optional validation suggestions.
Do not expand required testing during review without identifying a concrete risk
or unresolved requirement. Do not turn optional validation into a blocker.

Keep validation in the issue or PR description concise: state relevant checks,
outcomes and important gaps. Discussion comments may record useful intermediate
findings, decisions, progress updates or focused test details in reasonable
amounts. Avoid step-by-step work diaries, repeated status updates, raw logs and
self-congratulatory summaries. Incorporate lasting conclusions into the main
description; use Git history for older implementations, and keep permanent
documentation focused on current behaviour and lasting constraints.

## Upstream work and licensing

Original KMPMP contributions are licensed as described in [LICENSE.md](LICENSE.md).
Only present work as original KMPMP material if you hold the rights to
license it under those terms. When importing or adapting upstream work,
identify its project, author, source and known reuse terms in the PR.
Acknowledge the original authors and projects in
[THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).
Keep license obligations in `LICENSE.md` and preserve the full upstream license
texts. Required notices must also ship in mod packages, including test builds.

Do not present third-party material as original KMPMP work or assume that
publicly available content is free to reuse. See [LICENSE.md](LICENSE.md) for
the license scope and required notices.

Keep discussions respectful and focused on the mod. Avoid personal attacks and
posting private information.
