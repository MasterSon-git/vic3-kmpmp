# Temporary AI caretaker for previously player-controlled countries

**Issue:** [#730](https://github.com/MasterSon-git/vic3-kmpmp/issues/730)  
**Related issue:** [#319](https://github.com/MasterSon-git/vic3-kmpmp/issues/319)  
**Scope:** research and proposal only; no gameplay or balance changes  
**Target baseline:** Victoria 3 1.15.3 (KMPMP's documented Vanilla comparison version)

## Executive conclusion

A caretaker is **partly feasible**, but the desired result cannot be guaranteed with script-only controls.

The most important baseline fact missed by the first draft is that **Vanilla 1.15.3 already added host-controlled AI handoff**. When a player leaves a multiplayer session, the country is no longer automatically handed to the AI. The host is asked whether the AI should take over and can also hand the country to the AI later through a right-click option. Until the handoff, the country is uncontrolled and takes no actions. This is documented in the official [1.15.3 hotfix notes](https://store.steampowered.com/news/app/529340/view/680768104678034493).

The mod's problem therefore begins **after the host authorizes AI control**, not at the disconnect itself. The native handoff should be reused rather than replaced. The issue's separate case—loading an ongoing save while a former player is absent or late to join—is not described by the patch notes and still needs an in-game test.

The 1.15.3 generated script documentation exposes current control checks (`is_player`, `is_ai`), country and monthly on-actions, and some AI-weighting surfaces. It does not expose a documented historical-player trigger or a dedicated player-join/leave/disconnect on-action. The GUI documentation does expose `PlayerIsHost`, but as a GUI global function, not a script trigger. Consequently:

- A saved country flag can represent historical eligibility, but reliably setting it at every human takeover is the main lifecycle gap.
- Vanilla provides a host-authorized handoff UI; a custom caretaker-release action can be made host-visible, but its action-level authorization and multiplayer synchronization must be tested.
- Some AI behavior can be influenced through strategy weights and narrow AI blocks. The exposed interfaces do not provide a general veto over all voluntary decisions.
- Fleet composition can be influenced through AI ship categories and fleet-composition strategy data, but that does not preserve the player's exact existing formations.
- Building construction attractiveness and auto-expansion can be influenced. The 1.15.3 `can_downsize` addition is specifically for **manual** downsizing and is not a documented AI-downsizing lock.
- No documented script interface was found to lock or preserve individual government construction-queue entries or exact army/fleet organization.
- KMPMP already has an AI-only monthly fort mothballing manager. It would affect eligible caretaker countries unless explicitly accounted for.

**Recommendation:** build no caretaker code until maintainers approve the policy and the remaining local/runtime tests are performed. The strongest viable design is a narrowly scoped caretaker designation layered on top of Vanilla's host handoff, using AI weights where available and explicitly accepting the engine-controlled actions that cannot be intercepted.

## Sources and evidence quality

This report uses three evidence classes:

1. **Official Vanilla 1.15.3 release notes** for the multiplayer handoff and new building downsizing behavior.
2. **Versioned generated script documentation** from the community-maintained [Victoria 3 Modding Digests](https://github.com/Victoria-3-Modding-Co-op/Modding-Digests), specifically the [1.15.3 trigger catalogue](https://github.com/Victoria-3-Modding-Co-op/Modding-Digests/blob/main/1.15.3/docs/triggers.log), [1.15.3 on-action catalogue](https://github.com/Victoria-3-Modding-Co-op/Modding-Digests/blob/main/1.15.3/docs/on_actions.log), [1.15.3 GUI data types](https://github.com/Victoria-3-Modding-Co-op/Modding-Digests/blob/main/1.15.3/docs/data_types_gui.txt), and [1.15.3 script-documentation changes](https://github.com/Victoria-3-Modding-Co-op/Modding-Digests/blob/main/1.15.3/changes_script_docs.md). These are generated/community-maintained references, not a substitute for inspecting the installed game files.
3. **KMPMP source** on `main`, inspected for existing player/AI checks, on-actions, AI values, Power Bloc GUI, building restrictions and military systems.

Paradox's [AI developer diary](https://www.paradoxinteractive.com/games/victoria-3/news/victoria-3-dev-diary-59) is used for the high-level design of AI strategies and economic spending decisions. It is design context, not proof that every described internal score is exposed to modders in 1.15.3.

## 1. Vanilla multiplayer lifecycle and eligibility

### 1.1 What Vanilla 1.15.3 already does

The 1.15.3 hotfix changes the multiplayer handoff:

- A country whose player leaves is not automatically handed to the AI.
- The host is asked whether the AI should take over.
- The host can hand the country to the AI later using a right-click option.
- Until handoff or a return to player control, the country remains uncontrolled and takes no actions.

This is a material change from the assumptions in the first draft. It means the caretaker must not equate “not currently a player” with “AI-controlled.” The country can be **uncontrolled**. The caretaker should run only when the country is actually AI-controlled, not merely when `is_player = no`.

The patch note specifically describes a player leaving a session. It does **not** document what happens when an ongoing save is loaded in a new session and that country's former player has not selected/joined yet. That case must be tested separately.

### 1.2 What script can detect

The 1.15.3 trigger catalogue defines:

- `is_player = yes/no`: true when the country is a player.
- `is_ai = yes/no`: true when the country is controlled by an AI.

Both are current-state checks. No `was_player`, `has_been_player`, or equivalent historical-player trigger was found in the 1.15.3 trigger catalogue.

The 1.15.3 on-action catalogue contains:

- `on_game_started` and `on_game_started_after_lobby` (no root scope);
- `on_monthly_pulse_country` (country root);
- other ordinary country, war, diplomatic and economic events.

A search of the full generated on-action catalogue found no dedicated player-joined, player-left, country-taken-over, or disconnect on-action. This does not prove that the engine has no internal multiplayer callback; it means no such callback is exposed in the inspected script on-action catalogue.

### 1.3 Practical historical designation

A country-level flag is the most suitable candidate storage, for example:

- `kmpmp_caretaker_ever_player`: the country has been controlled by a human in this campaign;
- `kmpmp_caretaker_released`: the host has explicitly released it from caretaker protection.

The intended activation predicate would be:

`kmpmp_caretaker_ever_player = yes`  
AND `kmpmp_caretaker_released = no`  
AND `is_ai = yes`

The flag should be set while the country is human-controlled. The available hooks give only imperfect ways to do this:

- `on_game_started_after_lobby` can iterate countries and mark those that are players at session start. It cannot mark a former player who is absent and already uncontrolled/AI at that moment.
- `on_monthly_pulse_country` can mark a country while `is_player = yes`. This catches later takeovers eventually, but it is not immediate and can miss a short human-control interval if the player leaves before the next monthly pulse.
- A host action at the moment of AI handoff could explicitly designate the country, but adding that action requires a supported and synchronized UI/effect integration. The Vanilla right-click handoff is not documented as a script on-action that a mod can append to.

For an ongoing campaign that has been running with the mod installed, a saved country flag can carry historical eligibility across sessions. A country that was never human-controlled should never receive it. A campaign that installs the mod only after a former player has already left cannot reconstruct that history reliably from `is_ai` alone.

**Finding:** historical eligibility is technically representable, but reliable transition capture is only partially exposed. This is a genuine limitation, not just missing implementation.

### 1.4 Save/reload, country changes and handover

Country flags/variables are the natural persistent state mechanism, but this report did not run a save/reload test. The following must be verified:

- country flags survive save, exit, reload and a new multiplayer lobby;
- a country formation/tag change transfers or intentionally resets caretaker flags;
- annexation, release, subject creation, country recreation and tag switches do not accidentally transfer eligibility to an unrelated country;
- the flag is set before the AI can make disruptive decisions after a resumed session starts;
- a country that is uncontrolled after a player leaves remains inactive until the host chooses AI handoff.

A monthly pulse is not sufficient to guarantee “active from the first AI decision” for a country first designated after a session begins.

## 2. Host control and permanent release

### 2.1 Existing host authorization

Vanilla already supplies the primary host-controlled handoff prompt and right-click handoff option in 1.15.3. This should be retained. The mod should not create a second competing “take over with AI” workflow.

The 1.15.3 GUI data-type catalogue also documents `PlayerIsHost`, a global GUI function returning whether the current player is the host. This can support host-only visibility for a management control. It is **not** a script trigger, and the generated script trigger catalogue contains no `is_host` or `is_multiplayer_host` trigger.

Thus there are two separate findings:

- **Host-only presentation:** a documented GUI check exists.
- **Action-level authorization/synchronization:** not established by the script documentation. A hidden button is not proof that a client cannot invoke the underlying effect, nor proof that a clicked action is synchronized correctly.

The Vanilla handoff is already host-controlled. A new caretaker release action still needs an MP test proving that non-host clients cannot invoke it and that all peers receive the same country flag change.

### 2.2 Recommended release semantics

Keep the historical-player flag separate from the host release flag. Do not erase history when a host releases a country.

Recommended state machine:

| State | Historical flag | Released flag | Current controller | Caretaker |
| --- | --- | --- | --- | --- |
| Ordinary AI country | no | no | AI | off |
| Former player, awaiting host handoff | yes | no | uncontrolled | off |
| Former player, host handed to AI | yes | no | AI | on |
| Host permanently released country | yes | yes | AI | off |
| Released country taken by a human | yes | cleared on confirmed takeover | human | off |
| That human later leaves and AI takes over | yes | no | AI | on again |

The recommended reactivation rule is that a genuine human takeover clears the release flag; a later AI handoff can reactivate caretaker protection. A host release remains in force for as long as the country stays AI-controlled. If maintainers instead intend “permanent” to survive any later human takeover, that must be an explicit policy choice.

The missing player-transition hook makes immediate automatic clearing difficult. The monthly pulse can eventually clear the release flag while `is_player = yes`, but it is not instantaneous. A host UI action may provide a more reliable explicit reactivation path.

### 2.3 Interface

The simplest option is to extend or complement the existing country right-click context workflow with one host-only “release from caretaker” action, if the 1.15.3 GUI can be extended safely. A single consolidated country-management panel is the fallback if a context-menu extension is impractical.

Do not create a separate decision, journal entry or recurring notification per country. The host UI should list only countries that are eligible and currently AI-controlled, show their release status, and update the country flag through a synchronized action.

**Finding:** native AI handoff is available. A custom host-only caretaker-release control is plausible at the GUI level, but action authorization and multiplayer synchronization remain runtime verification items.

## 3. Diplomacy and Power Bloc membership

### 3.1 Power Bloc departure

KMPMP's `src/gui/00_kates_power_bloc_panel.gui` contains a local-player `GetPlayer.LeavePowerBloc` callback. This is the human player's own GUI action; it is not the AI's voluntary departure decision and does not provide an interception point.

The 1.15.0 script-documentation changes include a `leave_power_bloc` effect. That effect makes a country leave its Power Bloc; it does not veto or disable the AI decision to leave.

The general AI system uses administrative, political and diplomatic strategies, plus strategic desires. Those strategies influence broad geopolitical choices and can change over time. However, the inspected 1.15.3 script references do not identify a specific Power Bloc membership-retention weight or a caretaker-only condition that can suppress voluntary departure without suppressing legitimate departure.

Potential influence through broad diplomatic strategy or cohesion-related values is not equivalent to a reliable lock. A global strategy change would also affect ordinary AI countries, contrary to the issue's scope.

**Finding:** no selective Power Bloc departure veto was established. Treat this as an unresolved engine limitation until the actual 1.15.3 Power Bloc AI decision source is inspected. Do not restore membership after each departure: that would be a costly and potentially incorrect snapshot/restore workaround.

### 3.2 Other diplomatic arrangements

The current diplomatic-action type reference documents AI controls such as `will_propose`, `will_break`, `propose_score` and `propose_break_score`. Where an existing pact or action is implemented through one of these scriptable AI blocks, its voluntary proposal/break behavior can potentially be influenced narrowly.

That does not cover every diplomatic relationship, and forced changes are not voluntary AI choices. War outcomes, subject changes, invalidated requirements, treaty enforcement and scripted effects must remain able to change relationships.

**Finding:** selective influence is plausible for some script-defined diplomatic actions; a universal “preserve all diplomacy” switch is not exposed.

## 4. Buildings, budget management and construction

### 4.1 What building definitions expose

The building-type reference documents:

- `ai_value`: the base AI value for a building in a state; this affects building attractiveness, not a documented per-building downsizing veto;
- `ai_privatization_deisre`: AI desire to nationalize/privatize a building;
- `should_auto_expand`: conditions for automatic expansion;
- `can_downsize`: added in 1.15.3 for whether a building can be **manually** downsized.

The official 1.15.3 notes explicitly describe `can_downsize` as controlling manual downsizing. It must not be presented as a way to stop the AI from downsizing a building. The 1.15.3 notes also include a specific fix preventing Trade Center downsizing under the Canton System, which is a game-rule restriction rather than a general caretaker policy.

KMPMP's `src/common/buildings/zw_cpc_11_private_infrastructure.txt` already preserves the Vanilla Canton System restriction with:

`can_downsize = { trade_center_downsizing_allowed = yes }`

It also defines a `should_auto_expand` condition for Trade Centers. These are building-specific rules, not a reusable caretaker mechanism.

### 4.2 AI spending decisions

Paradox's AI developer diary describes economic management as a priority-and-score system. The AI considers both increasing and decreasing spending; low-priority spending is cut first, while Must-Have items are protected. Debt, deficits, reserves and projected market effects influence these decisions.

The same diary explains that AI spending variables account for construction already in the queue and forecast its future buy/sell orders. This is important: the queue is part of the AI's economic forecast, not merely a list of independent items that can safely be frozen without changing its calculations.

The public type references expose building attractiveness, auto-expansion and privatization controls, but the inspected 1.15.3 script documentation does not expose the engine's full spending-priority calculation as a per-country caretaker veto. Raising a building's construction `ai_value` does not prove that the AI will refrain from downsizing it during a fiscal crisis.

**Finding:** construction and auto-expansion can be influenced; AI downsizing can at most be influenced indirectly unless the installed Vanilla source reveals an additional specific hook. Fiscal downsizing must remain possible where required for solvency and normal administration.

### 4.3 Existing KMPMP AI overrides

The current mod already contains a directly relevant AI manager:

- `src/common/on_actions/FAE_on_actions.txt` appends `FAE_oa_on_monthly_pulse` to `on_monthly_pulse`.
- That effect iterates every country with `is_ai = yes`.
- Outside war and committed diplomatic plays, it mothballs all FAE forts when scaled debt is above its thresholds or income is negative with debt.
- When reserves and income recover, it recommissions forts piecemeal, prioritizing the capital and then nearby states.

This manager will also affect a former player's country after the host hands it to the AI. It is not a Vanilla behavior and must be considered explicitly in any caretaker policy. It is also a useful existing KMPMP pattern for a monthly AI manager, but it is a broad world loop and should not be copied without a performance reason.

Other existing AI weighting examples include:

- `src/common/buildings/FAE_buildings.txt`: fort construction `ai_value`;
- `src/common/buildings/kmpmp_06_urban_center.txt`: power-plant `ai_value`;
- `src/common/production_methods/FAE_fort_maintenance.txt`: high AI value for the normal fort maintenance production method.

These values influence AI choices; they do not preserve exact building levels.

A future caretaker policy must decide whether the FAE fort mothballing manager is an allowed fiscal exception. Recommended default: allow it only under genuine financial pressure, and do not treat it as an unwanted voluntary dismantling action.

### 4.4 Construction queue and private investment

No inspected script interface identifies which queue entries were created by the human versus the AI, or exposes a safe way to freeze only human-authored entries while allowing new construction and normal economic rebalancing.

A blanket queue lock could prevent necessary emergency construction and invalidate the AI's spending forecasts. A restore loop could reinsert items the AI deliberately removed for financial or strategic reasons and could repeatedly fight the engine.

Private investment is a separate economic process and should not be frozen as a side effect of protecting the government's construction plan.

**Finding:** preserving the exact existing government queue is not established as scriptable. Sensible continued development is more feasible than exact queue preservation, but may still change the human's plan.

## 5. Armies, fleets and military continuity

### 5.1 What can be influenced

The 1.15.3 generated event-target documentation exposes military formation and combat-unit relationships, and the trigger catalogue includes formation checks such as `is_army`. This lets script inspect some military state.

The 1.15.0 AI ship-category reference explains that `ai_ship_category_weights` in AI strategies controls the desired mix of ships and that `fleet_compositions` controls how those ship categories are split into fleets. These are useful AI design controls, but they describe the AI's desired composition and fleet organization policy. They do not preserve the exact fleets, ship assignments or player-created formation boundaries already present in a save.

No 1.15.3 script hook was identified that lets a mod veto each AI decision to disband, merge, split, reorganize or transfer a particular existing army/fleet, or to remove a battalion/ship from a particular formation. The ability to inspect a military formation or create one through script is not the same as controlling the AI's internal military-management loop.

KMPMP has military formation GUI overrides, historical formation data, commander-order definitions and mobilization-option conditions. These are existing mod systems, not a caretaker protection layer.

### 5.2 Necessary military exceptions

Even if a future hook can discourage voluntary reorganization, it must not prevent:

- mobilization and demobilization;
- assigning forces to fronts and naval missions;
- reinforcement and replacement of losses;
- defense of threatened territory;
- responding to invasions and active wars;
- legal changes caused by state transfer, annexation, subject changes or scripted events.

A rigid “never change any formation” rule could leave forces unusable or prevent the AI from responding to a war. The desired behavior is preservation of the pre-existing organizational structure where possible, not a frozen military.

**Finding:** broad naval composition can be influenced through AI strategy data; exact preservation of existing army/fleet organization is not exposed by the inspected script references. This is one of the largest remaining technical gaps.

## 6. Keep ordinary administration active

The caretaker should not disable the AI or make the country immune to normal game mechanics. It should preserve strategic preparations where possible while allowing routine administration.

Recommended policy boundaries:

| Area | Preserve where possible | Allow |
| --- | --- | --- |
| Diplomacy | Existing voluntary alliances/pacts and Power Bloc membership where a narrow hook exists | Forced treaty changes, invalidation, war outcomes and host release |
| Economy | Existing government construction plans and established buildings when fiscally sustainable | Solvency measures, shortages, emergency infrastructure, normal private investment |
| Military | Existing formations and unit assignments when operationally viable | Mobilization, front/naval assignments, reinforcement, defense, losses and wartime response |
| Politics | Existing laws and government arrangements unless necessary | Elections, political movements, revolutions and other normal game systems |
| Country status | Historical eligibility | Annexation, country formation, subject changes and other legitimate consequences |

The AI is designed to roleplay rather than optimize like a human player. A caretaker can reduce disruptive behavior, but it cannot infer the returning player's unexpressed long-term plans. The issue's acceptance goal should therefore be “minimize avoidable repair,” not “guarantee the country is unchanged.”

## 7. Feasibility matrix

| Requirement | Assessment | Evidence / limitation |
| --- | --- | --- |
| Detect current human control | **Feasible** | 1.15.3 `is_player` trigger |
| Detect current AI control | **Feasible** | 1.15.3 `is_ai` trigger |
| Distinguish uncontrolled from AI | **Feasible at current-state level** | Vanilla 1.15.3 explicitly leaves a country uncontrolled until host handoff; do not use `NOT is_player` as equivalent to AI |
| Remember prior human control | **Partially feasible** | Country flag candidate; no exposed historical-player trigger |
| Detect every player takeover/leave instantly | **Not established** | No dedicated transition/disconnect on-action in generated 1.15.3 catalogue |
| Activate before first AI action on resumed session | **Unverified** | Requires save/lobby runtime test and pre-existing saved flag |
| Host authorizes AI handoff | **Vanilla-supported** | 1.15.3 prompt and right-click handoff |
| Host-only caretaker release UI | **Partially feasible** | `PlayerIsHost` GUI function exists; action-level authorization and synchronization untested |
| Persist host release | **Plausible, untested** | Separate country flag; save/reload and tag-change tests required |
| Preserve Power Bloc membership | **Unresolved** | No narrow AI departure veto found |
| Preserve comparable pacts | **Partially feasible** | Some diplomatic-action AI blocks can influence proposal/break behavior |
| Prevent AI building downsizing | **Not established** | `can_downsize` is documented for manual downsizing; building `ai_value` is not a downsizing veto |
| Continue sensible construction | **Partially feasible** | AI building values and auto-expansion hooks; exact queue ownership/locking not exposed |
| Preserve exact construction queue | **Not established** | No per-entry human/AI ownership hook found |
| Preserve exact army/fleet organization | **Not established** | Fleet mix/composition can be influenced, but no per-formation veto found |
| Allow necessary defense and administration | **Feasible as policy intent** | Avoid blanket restrictions; exact exceptions depend on the narrow hooks eventually selected |
| Multiplayer determinism | **Unverified** | Requires host/client test of all state-changing actions |

## 8. Proposed implementation architecture (for approval only)

If maintainers approve proceeding after the remaining tests, the smallest design is:

1. Reuse Vanilla 1.15.3's existing host-controlled AI handoff. Do not replace its prompt or treat an uncontrolled country as AI-controlled.
2. Store historical eligibility and host release separately on the country. Never infer historical control from current `is_ai`.
3. Activate restrictions only when the historical flag is set, the release flag is not set, and `is_ai = yes`.
4. Mark active human countries at lobby start and through a country-scoped pulse as a best-effort fallback. Explicitly document that this cannot guarantee capture of every brief takeover; if the host UI can reliably mark the country during handoff, prefer that path.
5. Provide one host-only release control, preferably alongside the existing country context action. Use `PlayerIsHost` only for UI visibility until action-level authorization and synchronization are proven.
6. Apply only narrow AI controls that have a verified decision hook. Do not use blanket AI shutdown, repeated snapshot/restore, or a world-wide high-frequency polling loop.
7. Integrate with KMPMP's existing FAE fort mothballing manager and other AI-only scripts. Define fiscal and wartime exceptions rather than silently bypassing them.
8. On human takeover, stop caretaker restrictions immediately where possible; clear the host release flag on confirmed takeover if maintainers approve the reactivation semantics.

This architecture is a proposal, not an implementation claim. The Power Bloc, queue and exact military-preservation requirements remain unfulfilled unless additional Vanilla hooks are found in the installed game source.

## 9. Required runtime test matrix

These tests were not run in this investigation and are required before implementation can be called complete.

| Test | Expected result |
| --- | --- |
| Ordinary AI country in a fresh campaign | No caretaker flag; normal AI behavior |
| Human country at new campaign lobby start | Historical flag is set |
| Former player absent from a resumed save | Existing flag is present before AI decisions; verify actual 1.15.3 lobby behavior |
| Player leaves during a session, host declines AI handoff | Country remains uncontrolled; caretaker does not run |
| Player leaves, host accepts AI handoff | Country becomes AI-controlled; caretaker applies only if historically eligible |
| Host later hands an uncontrolled country to AI by right-click | Same eligibility logic applies |
| Human takes the country back | All caretaker restrictions stop |
| Human retakes a host-released country and later leaves again | Confirm agreed release/reactivation semantics |
| Save/reload and rehost | Both flags persist and are consistent on all peers |
| Client attempts host release | Rejected; no local-only state divergence |
| Host releases country | All clients observe the same release state |
| Country forms a new tag, is annexed or becomes a subject | Flags follow or reset according to approved rules; no unrelated country inherits them |
| Country is in debt, deficit or shortage | Approved fiscal exceptions work; FAE fort manager behaves as specified |
| Country enters a diplomatic play or war | Defense and necessary military actions continue |
| Existing armies/fleets have unusual formations | Measure what the AI changes; no guarantee until tested |
| Several countries are under caretaker | No recurring notifications per country and no material performance regression |

## 10. Maintainer decisions required

Before implementation, maintainers must approve:

- the exact meaning of “previously human-controlled,” including brief takeovers and country formation/transfer;
- whether the host's release survives a later human takeover or is cleared on confirmed takeover;
- which Power Bloc and treaty arrangements are protected;
- whether FAE fort mothballing is allowed as a financial exception;
- which buildings and government construction plans should be preserved;
- how much autonomous construction/development is acceptable;
- which army/fleet changes count as disruptive versus necessary for defense and war;
- the minimum multiplayer and save/reload test matrix.

## 11. KMPMP files reviewed

The repository review included:

- `src/events/00_kmpmp_italian_unification.txt` — current `is_ai` use;
- `src/gui/00_kates_power_bloc_panel.gui` — local-player Power Bloc leave callback;
- `src/common/buildings/FAE_buildings.txt` — fort construction `ai_value`;
- `src/common/buildings/kmpmp_06_urban_center.txt` — power-plant `ai_value`;
- `src/common/production_methods/FAE_fort_maintenance.txt` — production-method AI value;
- `src/common/on_actions/FAE_on_actions.txt` — AI-only fort mothball/recommission manager;
- `src/common/scripted_effects/FAE_scripted_effects.txt` — fort battle calculations with AI-specific values;
- `src/common/buildings/zw_cpc_11_private_infrastructure.txt` — Trade Center auto-expansion and manual downsizing restriction;
- `src/common/on_actions/kmpmp_player_protectorate_on_actions.txt` and `src/common/scripted_triggers/kmpmp_player_protectorate_triggers.txt` — player-only country pulse pattern;
- `src/common/script_values/kates_power_bloc_script_values.txt` — inspected AI-related Power Bloc values; the apparent AI max-principles block is commented out;
- `src/gui/00_kmpmp_military_formation_panel.gui`, military formation history, commander orders and mobilization options — existing military-related mod content.

The repository's `CONTRIBUTING.md`, `AGENTS.md`, `docs/DEVELOPMENT.md` and PR template were also reviewed.

## 12. Remaining evidence limitations

This is a substantially expanded, source-backed investigation, but it is not honest to claim a complete local Vanilla source audit from the GitHub integration alone.

Not available in this environment:

- the installed Victoria 3 1.15.3 `game/common/ai_strategies`, `game/common/defines/00_ai.txt`, military-management definitions and all related Vanilla script files as a complete local tree;
- the user's generated `script_docs` output from the actual installed build;
- a running 1.15.3 multiplayer host/client session and save files for handoff, rehost, country formation and desync tests.

The versioned generated docs and official patch notes narrow the problem substantially, but absence of a hook in the script catalogue is not proof that no engine-side hook exists. The remaining local-source and runtime checks are specifically called out rather than guessed.

No gameplay, balance, localization or country-content files were changed. No player-facing documentation update is needed for this research-only PR.
