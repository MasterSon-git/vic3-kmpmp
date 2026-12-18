# Confirmation before changing fort production methods

Issue [#665](https://github.com/MasterSon-git/vic3-kmpmp/issues/665) requires a Confirm/Cancel dialog before a player changes any fort production method at war. Cancel must leave every selected fort unchanged. At peace the native click should apply the choice directly. This includes design, material and operational mode, from individual building panels and bulk controls.

## Victoria 3 1.15.3

- Installed `gui/switch_production_method_menu.gui` routes selection through `ChangeProductionMethodMenuItem.Execute`. The detail and goods-state panels send a building, the production-method panel can send a building type, and the building browser maintains its own selection. They converge on the same menu callback. The 1.15.3 GUI catalogue exposes `Execute` as a void function and provides no command-returning alternative or target-list accessor on the item.
- Installed `gui/popups.gui` and `interfaces_l_english.yml` identify the native production-method dialog as a low-productivity safeguard. Its Cancel, Continue and Exempt buttons act on an engine-created popup. The documented `PopupManager.AskConfirmation` route takes a command, as in Declare Bankruptcy and building downsizing. The PM item's void callback cannot be passed to that route. `PopupManager` exposes no method to open the native PM dialog for a selected item.
- A GUI-local dialog could defer the callback only if it can retain the transient menu item and its original individual or bulk targets, prevent other selections while open, and validate those targets at Confirm. Neither the catalogue nor the shipped GUI establishes that lifetime across closing or rebuilding the right-click menu. Reconstructing the change with `activate_production_method` would select by building type in a state or country and could bypass native selection or validation. The documented `on_production_method_changed` is a post-change notification.
- The previous warning file used the same path as the shipped switch-menu file but contained only a partial type. Dropping it restores Vanilla's menu, stock tooltip and execution path. A tooltip cannot preserve a choice for Cancel.

## Capital relocation

[#673](https://github.com/MasterSon-git/vic3-kmpmp/issues/673) requires confirmation for each permitted national-capital relocation. The issue also records the maintainer's request for market-capital confirmation. The installed `common/map_interaction_types/map_interaction_types.txt` assigns `move_capital` and `move_market_capital` separate engine map modes. Their entries expose a sound and interaction text, with no confirmation field. No exposed GUI command for either map click was found in the generated catalogue. The scripted `set_capital` effect alone does not establish parity with native eligibility, penalties or cooldown. These interactions need a separate interception design and validation.

The stock menu remains in use. The evidence supports keeping #665 open until an actual pre-execution path can be shown to preserve single and bulk selection and make Cancel side-effect free.
