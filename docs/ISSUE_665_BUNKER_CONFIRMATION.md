# Issue #665 — Bunker production-method confirmation feasibility

**Baseline:** KMPMP `main` at `4e64089` (the repository targets Victoria 3 1.15.3).
**Finding:** A reliable, bunker-only interception before the native production-method change has not been established. This PR implements the issue's warning-only fallback: a bunker-specific tooltip in the production-method selection menu. It does not implement modal Confirm/Cancel behavior.

## Scope

Issue [#665](https://github.com/MasterSon-git/vic3-kmpmp/issues/665) asks whether selecting `FAE_pm_bunkers` (Bunkers & Pillboxes) can be intercepted before execution, with the selected production method and building targets preserved until Confirm or Cancel. Any solution must leave unrelated production methods and AI behavior alone.

## Verified mod-side behavior

- `src/common/production_methods/FAE_fort_design.txt` defines `FAE_pm_bunkers` as a normal fort-design production method. It requires `concrete_fortifications` and `FAE_pm_normal`; it is not marked irreversible.
- The bunker method changes the fort's staffing and combat modifiers: 850 soldiers, 150 officers, 150 engineers and 350 laborers per level; +3.6 defense, −0.03 occupation and +6 entrenchment. It also lists `FAE_md_fort_reconstruction` under `timed_modifiers`.
- Bastion and polygonal fort designs also use `FAE_md_fort_reconstruction`. The modifier is defined in `src/common/static_modifiers/FAE_modifiers.txt` as `unit_defense_mult = -0.8`. Therefore the reconstruction penalty is not unique to bunkers.
- Issue [#664](https://github.com/MasterSon-git/vic3-kmpmp/issues/664) and [PR #720](https://github.com/MasterSon-git/vic3-kmpmp/pull/720) document the current 364-day linear reconstruction penalty and the queued-fort timing problem. The warning must not describe the bunker PM as irreversible or imply that only bunkers receive this modifier.

## Confirmation-flow audit

- The supplied Victoria 3 1.15.3 `gui/switch_production_method_menu.gui` confirms that inactive PM entries call `ChangeProductionMethodMenuItem.Execute` directly from their `onclick` handler. Active entries have no click handler. The menu exposes no conditional confirmation step or callback around that execution.
- KMPMP now supplies `src/gui/switch_production_method_menu.gui` as a narrow GUI type override. It selects a dedicated warning tooltip by comparing the production method's texture to the unique `FAE_pm_bunkers` texture; it leaves the native `ChangeProductionMethodMenuItem.Execute` click handler unchanged.
- KMPMP's `src/gui/00_kmpmp_production_methods.gui` customizes the production-method panel and opens the native switch menu through `RightClickMenuManager.ToggleSwitchProductionMethodMenuForType`. It does not itself handle PM selection.
- KMPMP's `src/gui/popups.gui` defines a dedicated `production_method_confirmation_popup`. Its three buttons call `ProductionMethodConfirmationPopup.Cancel`, `ProductionMethodConfirmationPopup.Exempt`, and `ProductionMethodConfirmationPopup.Continue`. This confirms that the popup widget and its engine-facing callbacks are exposed to GUI, but the inspected files contain no call that opens it for `FAE_pm_bunkers`, no condition tying it to a PM, and no evidence that `Continue` replays a deferred `ChangeProductionMethodMenuItem.Execute` with its original building selection.
- The same file also contains the separate generic `default_confirmation_window`, whose Yes/No buttons call `PopupManager.AnswerYes(ConfirmationWindow.Self)` and `PopupManager.AnswerNo(ConfirmationWindow.Self)`. That generic window does not provide the missing PM-specific invocation path.
- The inspected FAE on-action and scripted-effect files do not provide a production-method-selection interception point.

The 1.15.3 switch-menu file was supplied and inspected directly for this review. No undocumented engine API or popup invocation method is assumed. The existence of the dedicated popup and its callbacks is not, by itself, proof that mods can invoke it with a deferred PM action or preserve the original target selection.

## Disposition

Do not add a modal by guessing at a popup API or by broadly replacing the native production-method menu. The current source evidence does not demonstrate a reliable way to preserve the selected PM and all target buildings, cancel without changing them, and restrict the behavior to a player choosing `FAE_pm_bunkers`.

A targeted warning tooltip is implemented for `FAE_pm_bunkers` in the production-method selection menu, with English and German localization. It warns that the method changes fort staffing and combat effects and can trigger the 52-week reconstruction penalty. It is deliberately warning-only: the native click handler still executes immediately, so the tooltip does not pause or cancel the change and does not fully satisfy the requested Confirm/Cancel flow.

Keep #665 open for a follow-up if a supported native interception/callback is demonstrated. Any implementation should pass these focused checks:

1. Confirm applies `FAE_pm_bunkers` to exactly the originally selected target building(s).
2. Cancel leaves every selected building's PM unchanged.
3. Selecting any unrelated PM does not open the warning.
4. AI PM selection is unaffected.
5. Multi-selection and alternate PM-selection entry points do not bypass or duplicate the confirmation.

## Validation

- Inspected the bunker, fort-design group, reconstruction modifier, production-method GUI, generic popup GUI, FAE on-actions/effects, and English/German FAE localization in the repository.
- Reviewed the linked #664 findings and #720 implementation description for the reconstruction timer's actual consequence.
- No gameplay scripts or PM definitions were changed. The new GUI override changes only the tooltip expression; the existing selection callback is preserved. English and German warning strings were added. No country-guide update is needed because this is a UI warning, not new country content.
- Static review confirms the warning condition is tied to the unique bunker PM texture and falls back to `CHANGE_PRODUCTION_METHOD_TOOLTIP` for other methods. The GUI expression uses `EqualTo_string` and `SelectLocalization`, both already used by KMPMP GUI files.
- No in-game UI test was run. The tooltip's visual rendering and runtime texture comparison still need an in-game check; the native modal confirmation remains unimplemented.
- The repository connector does not provide a local Git checkout, so the literal `git diff --check` command could not be run here; changed files were checked for trailing whitespace.
