# HAM-FEAT-03 - input/audio

Class: feat
Version: 0.0.1
Status: recovered draft; tests NOT RUN.

## Contract

input/audio: per-cartridge controller actions; adaptive layout; audio recovery, diagnostics and spatialization.

## Recovery scope

Current product: Arcade Machine, browser application. Native, CLI and VS Code requirements retained here are historical options pending scope resolution. Physical ownership is proposed because the source supplies cross-cutting relationships.

## Embedded acceptance suite

| Case | Input and action | Expected output | Verification | Validation | Status |
|---|---|---|---|---|---|
| HAM-FEAT-03-POS | Qualified browser game build, admitted original cartridge and saved replay; Exercise each owned atomic specification with its positive fixture: Portrait/landscape uses full available safe area; Keyboard/touch/gamepad equivalent logical actions; Actual hardware test tone and game sounds audible. | Exercise each owned atomic specification with its positive fixture: Portrait/landscape uses full available safe area; Keyboard/touch/gamepad equivalent logical actions; Actual hardware test tone and game sounds audible. | Retain build digest, actual outcome and comparison with this oracle. | Confirm the player or maintainer can complete this node's stated goal. | NOT RUN |
| HAM-FEAT-03-NEG | Same build and controlled failure fixture; Repeat with the recorded negative fixtures: Tiny viewport warns, no inaccessible controls; Disconnected device neutralized; Blocked audio shows recovery action. | Failure remains observable and the required acceptance condition does not pass. Preserve previous saved state. | Inspect expected diagnostic, denied action or failed suite and its evidence. | Intended user can identify the failure and available recovery action. | NOT RUN |

## Regression and evidence

Run this node's own suite and the suites of its children and explicit dependencies. Deduplicate by execution identity. Missing required evidence leaves the node unqualified. Record actual output, exact build, browser, fixture digest and evidence link. Verification and validation are separate results.

## Trace links

Parent: [HAM-DRIV-03](../../DiversePlayersScreens.driv-0.0.1.md).

- [HAM-SPEC-INT-006](specifications/HAM-SPEC-INT-006-PortraitLandscapeUsesFullAvailableSafeArea/PortraitLandscapeUsesFullAvailableSafeArea.spec-0.0.1.md)
- [HAM-SPEC-INT-007](specifications/HAM-SPEC-INT-007-KeyboardTouchGamepadEquivalentLogicalActions/KeyboardTouchGamepadEquivalentLogicalActions.spec-0.0.1.md)
- [HAM-SPEC-INT-008](specifications/HAM-SPEC-INT-008-ActualHardwareTestToneAndGameSoundsAudible/ActualHardwareTestToneAndGameSoundsAudible.spec-0.0.1.md)

Source: recovered spec/engineering.md, sections 1, 2 and 16. Existing IDs retained.

## Feature integration acceptance

Install a pinned browser release with an admitted original cartridge. Execute each linked atomic scenario through the browser entry point, then reload and verify the resulting state and visible diagnostics. Combine one normal operation with one child failure to test recovery at the feature boundary. Pass only when this feature suite and every required child result have recorded verification and player/maintainer validation evidence. Historical editor/native child targets remain deferred. Record actual output, release/browser versions, fixtures, run ID and evidence URI.
