# AI coding agents

Read [CONTRIBUTING.md](CONTRIBUTING.md) first; it is the authoritative development
policy. These safeguards apply to automated work:

- Check Git status and the active branch before editing. Preserve unrelated
  tracked/untracked changes; do not reset, clean, stash or overwrite others' work.
- Follow the task's branch and PR instructions. Keep unrelated tasks separate;
  do not push to another branch or merge without authorization.
- Check compatibility against the target game's files and generated script
  documentation. Do not invent engine APIs or change gameplay or balance
  beyond the task's scope.
- Follow CONTRIBUTING.md's script-semantics and historical defect-investigation
  policy before making bugfix recommendations, including during reviews.
  Multi-clause `NOT = { A B }` in Victoria 3 trigger blocks behaves as NOR,
  not NAND. Check engine semantics, current behavior, historical Vanilla,
  Git history, issues and later balance decisions. Do not equate obsolete
  branches or compatibility code with a gameplay defect. Separate confirmed
  defects from unresolved intent and report evidence before proposing fixes.
- For version updates, follow CONTRIBUTING.md's vanilla-update policy: establish
  each affected override's purpose, carry over compatible vanilla changes and
  document concrete evidence for exclusions. A full replacement or a vanilla
  balance change alone does not justify retaining old vanilla behavior.
- Treat external vanilla and Workshop sources as read-only. Do not modify their
  files or Git repositories. Run Git commands from an explicitly selected
  working directory, and keep experimental files outside those repositories.
- Avoid unsolicited restructuring or broad refactoring. A `kmpmp_` filename
  does not establish ownership of everything it contains.
- Deployment scripts mirror directories and may delete existing destination
  files. Verify the destination path and use disposable folders for testing.
  Do not run the branch-deletion utility as part of routine setup.
- Follow CONTRIBUTING.md's validation policy and review the final diff. Report
  what each check established and any material gaps.
- Follow CONTRIBUTING.md's source-comment convention and verify actual
  upstream provenance and merge behavior. For replacements (including
  nonadditive injected blocks), use inline markers for changed/added fields,
  leading markers for wholly added blocks or definitions, and paired
  `# kmpmp: begin` / `# kmpmp: end` only where they distinguish consecutive
  additions from retained upstream content. For purely additive injections,
  omit redundant ownership markers on new contributions; require verified
  `# kmpmp: total = X` on additive changes to existing numeric modifiers
  whenever their effective contribution can be established. Use the actual
  modifier path, recipient and applicable inherited contributions.
  Never infer scope from blank lines or mark an inherited mixed block as
  wholly custom. Identify verified templates once above new definitions.
  Preserve inherited comments and distinguish verified `vanilla =`,
  third-party `upstream =`, and effective `total =` references. Never guess
  provenance or values or erase unverified context. Before treating
  commented-out code as a maintained upstream reference, verify its source
  and version. In a comment-only cleanup, preserve deliberately disabled
  upstream blocks; reevaluate them against upstream on version updates.
- Run the [effective-modifier validator](docs/DEVELOPMENT.md#effective-modifier-validation)
  for changes to modifier contributions, injected character trait weights,
  entry-mode conversions and vanilla updates.
  Investigate every new or changed `ERROR`, `REVIEW` and `DOC_MISMATCH`.
  Correct the cause or document in the PR why the result is acceptable.
  Exit code 0 can still leave `REVIEW` or `DOC_MISMATCH` findings open. Unchanged, pre-existing findings do not block independent work.
- **Player documentation is part of implementation.** Before completing any
  change (including a Vanilla compatibility update) that affects player-facing
  content described in `docs/COUNTRY_CHANGES_BY_COUNTRY.md` or
  `docs/COUNTRY_CONTENT.md`, check the relevant sections and update affected
  entries **in the same PR**. Cover new/changed country formations, starts,
  releasables, national journal entries, decisions, events, country modifiers,
  companies, state-region content, and shared mechanics documented there.
  Keep overview and detailed reference consistent, with accurate paths/links.
  Include the shared feature overview (docs/FEATURES.md), when present, for
  affected shared mechanics. Follow CONTRIBUTING.md's audience and scope
  policy: write for players, consolidate repeated details, and keep historical
  script analysis in issues/PRs, not player guides.
  Verify claims against effective mod behavior and current Vanilla/upstream;
  never present inherited behavior as a new KMPMP change. If no update is
  needed, state `Country docs: reviewed, no update needed` with a brief
  reason in the PR. Scope the review to affected content; do not perform a
  full documentation audit for unrelated changes. Research-only tasks that
  do not change behavior are not subject to this update requirement.
- Keep issue and PR descriptions focused on the current outcome. Update the
  summary rather than appending work logs. Useful intermediate findings and
  progress may be discussed in comments, in moderation. Follow the writing
  rules in CONTRIBUTING.md.
