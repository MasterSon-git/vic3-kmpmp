# Temporary AI caretaker for previously player-controlled countries

**Issue:** [#730](https://github.com/MasterSon-git/vic3-kmpmp/issues/730)  
**Scope:** research only; no gameplay or balance changes  
**Repository baseline reviewed:** KMPMP `main`, whose player documentation identifies Victoria 3 1.15.3 as its Vanilla comparison baseline.

## Executive finding

A caretaker mode is a plausible design direction, but this repository-only review does **not** establish that the required Vanilla hooks exist. In particular, it does not prove that script can identify the multiplayer host, observe player-to-AI transitions early enough to persist campaign history, or selectively suppress the relevant AI decisions for diplomacy, buildings and military formations.

The current KMPMP source demonstrates that scripts can test current player/AI control in some contexts and that the mod already exposes host-configurable game rules. Those facts are not sufficient to establish historical player ownership, host authorization, or a synchronized caretaker lifecycle. No caretaker implementation should be started from these assumptions. The issue's requested inspection of the installed Vanilla 1.15.3 script files, generated documentation and multiplayer runtime remains a necessary next step.

## Evidence inspected in KMPMP

| Area | Repository evidence | What it establishes — and what it does not |
| --- | --- | --- |
| Current control state | `src/events/00_kmpmp_italian_unification.txt` uses `is_ai = yes`; existing KMPMP event code also uses `is_player = yes`. | These predicates are used by the mod. They describe current control, not a persistent record that a country was previously human-controlled. |
| Host-configurable controls | `src/common/game_rules/ase_game_rules.txt` contains existing host-facing stockpile settings; `docs/POLITICS_AND_DIPLOMACY.md` documents several host-selectable rules. | The project already uses host-configurable game rules. It does not prove that script can identify the host player or restrict an arbitrary decision/action to the host. |
| Power Bloc departure | `src/gui/00_kates_power_bloc_panel.gui` contains a local-player `GetPlayer.LeavePowerBloc` callback. | The GUI exposes the player's own leave action. This is not the AI's membership decision or an interception hook for AI departures. |
| Building AI | `src/common/buildings/FAE_buildings.txt` has a building `ai_value` used to weight fort construction. | Building construction attractiveness can be influenced in at least this bundled definition. It says nothing about demolition/downsizing decisions, and is not evidence that a caretaker can freeze a player's building setup. |
| Military setup | The targeted repository searches did not locate a KMPMP caretaker policy or a relevant army/fleet preservation override. | Absence in these searches is not proof that the engine exposes no military AI controls. Vanilla military-management definitions and generated documentation were not available in this repository review. |
| Existing adjacent work | [#319](https://github.com/MasterSon-git/vic3-kmpmp/issues/319) explicitly notes that a building losing levels does not by itself prove an autonomous AI downgrade; ownership, war, scripts and state transfers can also change levels. | Any future detection/restoration approach must attribute causes rather than treating every observed state change as a voluntary AI action. #319 remains separate. |

## Feasibility by requirement

### 1. Eligibility and lifecycle

- **Current player/AI status:** evidenced in existing KMPMP script usage.
- **Previously human-controlled during this campaign:** not established. A country flag/variable could be a candidate for persistent campaign state, but the reviewed material does not prove when a reliable transition can be detected, whether the relevant on-actions run before a resumed session's first AI decisions, or how the value behaves through save/reload and country formation.
- **Return to human control:** should be automatic by making caretaker restrictions conditional on the country being AI-controlled; this is a design requirement, not a verified implementation.
- **Fresh campaign:** must not receive historical-human designation merely because a country is unoccupied at session start. The current repository evidence does not provide a complete history mechanism.

**Assessment:** unresolved pending Vanilla on-action/trigger documentation and an actual save/reload + host/client test. Do not equate `is_ai` / `is_player` with historical ownership.

### 2. Host release and authorization

The project has host-configurable game rules, but no inspected source establishes a script trigger for “this executing player is the multiplayer host,” nor a host-only country-targeted action with synchronized execution. A UI visibility condition alone would not be a security boundary unless the underlying effect/action also validates authorization.

A persistent release state would need to take precedence over historical player status while the country remains AI-controlled. A later human takeover could clear or supersede that release, but the precise reactivation rule is a maintainer decision. The release operation must be validated on the host and clients and survive save/rehost.

**Assessment:** host identity, authorization and MP synchronization are unverified. Do not implement a public decision or rely on client-side GUI hiding as authorization.

### 3. Preserve established arrangements

| Area | Selective control supported by inspected evidence | Main unresolved question |
| --- | --- | --- |
| Power Bloc membership | None demonstrated for AI decisions. The inspected GUI callback is a human player's own leave action. | Which Vanilla AI strategy/decision selects voluntary departure, and can its weight/eligibility be overridden without blocking forced removal or other legitimate changes? |
| Existing buildings | Construction `ai_value` weighting is present in a bundled building definition. | Where are voluntary demolition and downsizing decisions defined? Can they be selectively discouraged while still allowing insolvency, ownership changes, scripted effects and other unavoidable outcomes? |
| Armies and fleets | None demonstrated in KMPMP source. | Are formation, transfer, disband, merge/split and composition choices exposed as independently weighted AI actions? Which military operations are required for defense and wartime response? |
| Construction queue | No evidence inspected that the queue can be selectively frozen or protected from AI changes. | Can player-issued queue items be distinguished from AI-created plans, and can normal construction continue without overwriting the former? |

The desired distinction is between **voluntary AI choices** and forced or systemic consequences. A broad prohibition on all changes would risk blocking legitimate diplomacy, wartime operations, financial recovery, scripted outcomes and normal private-sector behavior. Snapshot-and-restore polling would also risk mistaking causes, creating repeated work, and producing multiplayer divergence; it should not be the default approach.

### 4. Useful administration

The safer design target is not a frozen country. Ordinary economic and military administration should remain active where it does not dismantle established player preparations. Construction and queue continuity are desirable, but the AI cannot be assumed to infer the player's intended long-term strategy.

Before selecting exceptions, inspect the actual AI decision points and test representative cases: severe deficits/debt, shortages, mobilization, active war, threatened territory, forced diplomatic changes and scripted country changes. These are test scenarios, not a proposal to grant immunity from their consequences.

## Recommended direction for maintainer discussion

1. **Do not implement caretaker behavior yet.** First complete the missing Vanilla 1.15.3 source/documentation audit.
2. Prefer a small persistent country-level designation for “previously human-controlled in this campaign,” set only while a human actually controls the country, if the engine exposes a reliable transition/on-action. Keep a separate host-authorized opt-out state. This is a candidate model, not a confirmed API.
3. Make every caretaker restriction conditional on both designation and current AI control. Ordinary AI countries and countries in a fresh campaign remain unchanged.
4. Prefer narrowly scoped AI weights/strategies over hard blocks. Preserve the construction queue and military formations only where the engine exposes reliable decision-level controls.
5. Keep unavoidable game consequences and necessary wartime/economic responses active. Do not promise perfect preservation of player intent.
6. If host identity or decision-level controls are not exposed, report the limitation rather than approximating host authorization with client-side UI or using recurring snapshots.

## Decisions required before implementation

Maintainers need to approve:

- the exact definition of “previously human-controlled” (including brief takeovers and country formation/transfer);
- how a host permanently releases a country, how that choice persists, and what a later human takeover does to it;
- which diplomatic arrangements, buildings, queue items and military structures are protected;
- which economic, defensive, wartime and forced-change exceptions remain permitted;
- how much autonomous construction/development is acceptable;
- the minimum multiplayer validation required after the engine capabilities are established.

## Validation and limitations

- Reviewed the repository's `CONTRIBUTING.md`, `AGENTS.md`, `docs/DEVELOPMENT.md`, PR template and relevant KMPMP script/GUI examples.
- Searched KMPMP source for player/AI predicates, AI strategy references, Power Bloc departure UI, host controls and military AI references; inspected the relevant matches listed above.
- Confirmed the repository's documented Vanilla comparison baseline is 1.15.3.
- **Not performed:** inspection of an installed Vanilla 1.15.3 game directory or its generated scripting documentation; runtime multiplayer host/client tests; save/reload tests; game-version/checksum/DLC matrix; parser or headless launch checks.
- Those gaps prevent definitive classification of the engine's available hooks. This report is therefore a source-backed preliminary feasibility assessment, not a claim that the Vanilla audit or feature acceptance criteria are complete.
- No player-facing content or country documentation update is needed: this PR changes no gameplay or player workflow.
