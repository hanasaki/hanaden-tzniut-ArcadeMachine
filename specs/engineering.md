# Arcade Machine - integrated engineering specification 0.0.2

Copyright 2026 Frederick Bloom. AGPL-3.0-only.

Derived reader edition of the individually owned 0.0.2 Markdown under [strategies](strategies/). The owned nodes are the normative SSOT; this document and mirrored JSON suites are derived views, not alternate editable contracts. Design authority: [Draft003 architecture](../docs/arch-design/ArcadeMachine.arch.0.0.2-draft-003.md). This reconciliation uses Bash-only documentation assembly, not inherited Python scripts; future Bash or Rust/ZScript automation requires separate approved qualification.

Current authorized phase is documentation handoff. Product implementation BLOCKED by missing exact toolchain and qualified isolation. Product tests, independent execution verification, validation, and release qualification NOT RUN. Scope Alpha nodes define intended 0.0.2 requirements subject to wave/target/owner gates; Conditional and Deferred nodes are retained for trace and do not silently enter the alpha product. Runtime-derived ABI and HGL freeze after complete direct-host G5. First source-only cartridge G8, then independently distinct second game without host change. No custom VM, native game payload, bundled browser, external library packs or network multiplayer. Host-private Zenoh Rust messaging approved; minimal approved features and exact stable/dated-nightly mise pins to qualify. Bash, Rust/ZScript, JSON/JSONL, approved Git/mise only; further tools/libraries require authority.

Every node owns its positive, negative and boundary cases. Roll up enrolled direct ownership and explicit prerequisite evidence; inherited cross-references are impact/trace only and never extra parents. Freeze unique expected leaf identities per qualification run; shared evidence references deduplicate, repeated and unexpected actual executions block, retries remain separately evidenced work (SPEC-029). Consult the pinned full source applicability register at docs/references/EngineeringReferenceApplicability-0.0.2.md. Preserve original IDs and POS/NEG case IDs; 0.0.2 versioned filenames replace active 0.0.1 paths (historical copies in Git history). New gap nodes are derived from Draft003, not added games/product scope.

## Requirements index

- [HAM-STRAT-01 - Portable engine and safe cartridge ecosystem](strategies/HAM-STRAT-01-PortableUniversalGameEngineAndSafeCartridgeEcosystem/PortableUniversalGameEngineAndSafeCartridgeEcosystem.strat-0.0.2.md)
- [HAM-MOTI-01 - Common portable engine](strategies/HAM-STRAT-01-PortableUniversalGameEngineAndSafeCartridgeEcosystem/motivators/HAM-MOTI-01-CommonPortableEngine/CommonPortableEngine.moti-0.0.2.md)
- [HAM-DRIV-01 - Fragmented devices](strategies/HAM-STRAT-01-PortableUniversalGameEngineAndSafeCartridgeEcosystem/motivators/HAM-MOTI-01-CommonPortableEngine/drivers/HAM-DRIV-01-FragmentedDevices/FragmentedDevices.driv-0.0.2.md)
- [HAM-FEAT-01 - Universal cabinet](strategies/HAM-STRAT-01-PortableUniversalGameEngineAndSafeCartridgeEcosystem/motivators/HAM-MOTI-01-CommonPortableEngine/drivers/HAM-DRIV-01-FragmentedDevices/features/HAM-FEAT-01-UniversalCabinet/UniversalCabinet.feat-0.0.2.md)
- [HAM-SPEC-INT-001 - Native and browser replay have equal canonical hashes](strategies/HAM-STRAT-01-PortableUniversalGameEngineAndSafeCartridgeEcosystem/motivators/HAM-MOTI-01-CommonPortableEngine/drivers/HAM-DRIV-01-FragmentedDevices/features/HAM-FEAT-01-UniversalCabinet/specifications/HAM-SPEC-INT-001-SameReplayMatchesNativeWasmCanonicalHashes/SameReplayMatchesNativeWasmCanonicalHashes.spec-0.0.2.md)
- [HAM-SPEC-INT-002 - Launch and play offline](strategies/HAM-STRAT-01-PortableUniversalGameEngineAndSafeCartridgeEcosystem/motivators/HAM-MOTI-01-CommonPortableEngine/drivers/HAM-DRIV-01-FragmentedDevices/features/HAM-FEAT-01-UniversalCabinet/specifications/HAM-SPEC-INT-002-LaunchAndPlayOffline/LaunchAndPlayOffline.spec-0.0.2.md)
- [HAM-SPEC-INT-035 - Verified embedded host library graph](strategies/HAM-STRAT-01-PortableUniversalGameEngineAndSafeCartridgeEcosystem/motivators/HAM-MOTI-01-CommonPortableEngine/drivers/HAM-DRIV-01-FragmentedDevices/features/HAM-FEAT-01-UniversalCabinet/specifications/HAM-SPEC-INT-035-VerifiedEmbeddedHostLibraryGraph/VerifiedEmbeddedHostLibraryGraph.spec-0.0.2.md)
- [HAM-MOTI-05 - Safe cartridge ecosystem](strategies/HAM-STRAT-01-PortableUniversalGameEngineAndSafeCartridgeEcosystem/motivators/HAM-MOTI-05-SafeCartridgeEcosystem/SafeCartridgeEcosystem.moti-0.0.2.md)
- [HAM-DRIV-05 - Untrusted inputs and packages](strategies/HAM-STRAT-01-PortableUniversalGameEngineAndSafeCartridgeEcosystem/motivators/HAM-MOTI-05-SafeCartridgeEcosystem/drivers/HAM-DRIV-05-UntrustedInputsAndPackages/UntrustedInputsAndPackages.driv-0.0.2.md)
- [HAM-FEAT-06 - Source-only cartridges and HGL](strategies/HAM-STRAT-01-PortableUniversalGameEngineAndSafeCartridgeEcosystem/motivators/HAM-MOTI-05-SafeCartridgeEcosystem/drivers/HAM-DRIV-05-UntrustedInputsAndPackages/features/HAM-FEAT-06-CartridgesAndHgl/CartridgesAndHgl.feat-0.0.2.md)
- [HAM-SPEC-INT-014 - HGL compiles reproducibly to standard WASM](strategies/HAM-STRAT-01-PortableUniversalGameEngineAndSafeCartridgeEcosystem/motivators/HAM-MOTI-05-SafeCartridgeEcosystem/drivers/HAM-DRIV-05-UntrustedInputsAndPackages/features/HAM-FEAT-06-CartridgesAndHgl/specifications/HAM-SPEC-INT-014-HglSourceCompilesReproducibly/HglSourceCompilesReproducibly.spec-0.0.2.md)
- [HAM-SPEC-INT-015 - Standard WASM module validation and sandbox](strategies/HAM-STRAT-01-PortableUniversalGameEngineAndSafeCartridgeEcosystem/motivators/HAM-MOTI-05-SafeCartridgeEcosystem/drivers/HAM-DRIV-05-UntrustedInputsAndPackages/features/HAM-FEAT-06-CartridgesAndHgl/specifications/HAM-SPEC-INT-015-StandardWasmModuleValidationAndSandbox/StandardWasmModuleValidationAndSandbox.spec-0.0.2.md)
- [HAM-SPEC-INT-016 - Canonical source-only archive round trip](strategies/HAM-STRAT-01-PortableUniversalGameEngineAndSafeCartridgeEcosystem/motivators/HAM-MOTI-05-SafeCartridgeEcosystem/drivers/HAM-DRIV-05-UntrustedInputsAndPackages/features/HAM-FEAT-06-CartridgesAndHgl/specifications/HAM-SPEC-INT-016-CanonicalArchiveAndManifestRoundTrip/CanonicalArchiveAndManifestRoundTrip.spec-0.0.2.md)
- [HAM-SPEC-INT-017 - Native persistent install and browser import](strategies/HAM-STRAT-01-PortableUniversalGameEngineAndSafeCartridgeEcosystem/motivators/HAM-MOTI-05-SafeCartridgeEcosystem/drivers/HAM-DRIV-05-UntrustedInputsAndPackages/features/HAM-FEAT-06-CartridgesAndHgl/specifications/HAM-SPEC-INT-017-NativePersistentInstallAndOfflineBrowserImport/NativePersistentInstallAndOfflineBrowserImport.spec-0.0.2.md)
- [HAM-SPEC-INT-036 - Runtime-derived ABI and capability profile](strategies/HAM-STRAT-01-PortableUniversalGameEngineAndSafeCartridgeEcosystem/motivators/HAM-MOTI-05-SafeCartridgeEcosystem/drivers/HAM-DRIV-05-UntrustedInputsAndPackages/features/HAM-FEAT-06-CartridgesAndHgl/specifications/HAM-SPEC-INT-036-RuntimeDerivedAbiAndCapabilityProfile/RuntimeDerivedAbiAndCapabilityProfile.spec-0.0.2.md)
- [HAM-SPEC-INT-048 - First HGL cartridge matches direct host reference](strategies/HAM-STRAT-01-PortableUniversalGameEngineAndSafeCartridgeEcosystem/motivators/HAM-MOTI-05-SafeCartridgeEcosystem/drivers/HAM-DRIV-05-UntrustedInputsAndPackages/features/HAM-FEAT-06-CartridgesAndHgl/specifications/HAM-SPEC-INT-048-FirstHglCartridgeMatchesDirectHost/FirstHglCartridgeMatchesDirectHost.spec-0.0.2.md)
- [HAM-SPEC-INT-049 - Bounded host-derived WASM cache](strategies/HAM-STRAT-01-PortableUniversalGameEngineAndSafeCartridgeEcosystem/motivators/HAM-MOTI-05-SafeCartridgeEcosystem/drivers/HAM-DRIV-05-UntrustedInputsAndPackages/features/HAM-FEAT-06-CartridgesAndHgl/specifications/HAM-SPEC-INT-049-BoundedHostDerivedWasmCache/BoundedHostDerivedWasmCache.spec-0.0.2.md)
- [HAM-FEAT-07 - Content and technical security](strategies/HAM-STRAT-01-PortableUniversalGameEngineAndSafeCartridgeEcosystem/motivators/HAM-MOTI-05-SafeCartridgeEcosystem/drivers/HAM-DRIV-05-UntrustedInputsAndPackages/features/HAM-FEAT-07-ContentAndTechnicalSecurity/ContentAndTechnicalSecurity.feat-0.0.2.md)
- [HAM-SPEC-INT-018 - Independent compile and load approval gates](strategies/HAM-STRAT-01-PortableUniversalGameEngineAndSafeCartridgeEcosystem/motivators/HAM-MOTI-05-SafeCartridgeEcosystem/drivers/HAM-DRIV-05-UntrustedInputsAndPackages/features/HAM-FEAT-07-ContentAndTechnicalSecurity/specifications/HAM-SPEC-INT-018-CompileAndLoadIndependentlyGateReviewedExactAssets/CompileAndLoadIndependentlyGateReviewedExactAssets.spec-0.0.2.md)
- [HAM-SPEC-INT-019 - Visible ratings provenance license](strategies/HAM-STRAT-01-PortableUniversalGameEngineAndSafeCartridgeEcosystem/motivators/HAM-MOTI-05-SafeCartridgeEcosystem/drivers/HAM-DRIV-05-UntrustedInputsAndPackages/features/HAM-FEAT-07-ContentAndTechnicalSecurity/specifications/HAM-SPEC-INT-019-RatingsProvenanceAndLicenseVisible/RatingsProvenanceAndLicenseVisible.spec-0.0.2.md)
- [HAM-SPEC-INT-020 - Bounded extraction and decompression](strategies/HAM-STRAT-01-PortableUniversalGameEngineAndSafeCartridgeEcosystem/motivators/HAM-MOTI-05-SafeCartridgeEcosystem/drivers/HAM-DRIV-05-UntrustedInputsAndPackages/features/HAM-FEAT-07-ContentAndTechnicalSecurity/specifications/HAM-SPEC-INT-020-BoundedExtractionDecompression/BoundedExtractionDecompression.spec-0.0.2.md)
- [HAM-STRAT-02 - Player freedom, inclusion and offline gameplay](strategies/HAM-STRAT-02-PlayerFreedomAdaptivePresentationAccessibilityOfflineAndLocalMult/PlayerFreedomAdaptivePresentationAccessibilityOfflineAndLocalMult.strat-0.0.2.md)
- [HAM-MOTI-02 - Seamless transitions](strategies/HAM-STRAT-02-PlayerFreedomAdaptivePresentationAccessibilityOfflineAndLocalMult/motivators/HAM-MOTI-02-SeamlessTransitions/SeamlessTransitions.moti-0.0.2.md)
- [HAM-DRIV-02 - Switches corrupt sessions](strategies/HAM-STRAT-02-PlayerFreedomAdaptivePresentationAccessibilityOfflineAndLocalMult/motivators/HAM-MOTI-02-SeamlessTransitions/drivers/HAM-DRIV-02-SwitchesCorruptSessions/SwitchesCorruptSessions.driv-0.0.2.md)
- [HAM-FEAT-02 - Graphics](strategies/HAM-STRAT-02-PlayerFreedomAdaptivePresentationAccessibilityOfflineAndLocalMult/motivators/HAM-MOTI-02-SeamlessTransitions/drivers/HAM-DRIV-02-SwitchesCorruptSessions/features/HAM-FEAT-02-Graphics/Graphics.feat-0.0.2.md)
- [HAM-SPEC-INT-003 - Live render transitions preserve state](strategies/HAM-STRAT-02-PlayerFreedomAdaptivePresentationAccessibilityOfflineAndLocalMult/motivators/HAM-MOTI-02-SeamlessTransitions/drivers/HAM-DRIV-02-SwitchesCorruptSessions/features/HAM-FEAT-02-Graphics/specifications/HAM-SPEC-INT-003-2d25dLiveSwitchPreservesState/2d25dLiveSwitchPreservesState.spec-0.0.2.md)
- [HAM-SPEC-INT-004 - True 3D movement and collision](strategies/HAM-STRAT-02-PlayerFreedomAdaptivePresentationAccessibilityOfflineAndLocalMult/motivators/HAM-MOTI-02-SeamlessTransitions/drivers/HAM-DRIV-02-SwitchesCorruptSessions/features/HAM-FEAT-02-Graphics/specifications/HAM-SPEC-INT-004-True3dEntityMovesInAllDeclaredAxes/True3dEntityMovesInAllDeclaredAxes.spec-0.0.2.md)
- [HAM-SPEC-INT-005 - Independent grayscale medium high palette](strategies/HAM-STRAT-02-PlayerFreedomAdaptivePresentationAccessibilityOfflineAndLocalMult/motivators/HAM-MOTI-02-SeamlessTransitions/drivers/HAM-DRIV-02-SwitchesCorruptSessions/features/HAM-FEAT-02-Graphics/specifications/HAM-SPEC-INT-005-GrayscaleMediumHighPaletteSwitch/GrayscaleMediumHighPaletteSwitch.spec-0.0.2.md)
- [HAM-FEAT-12 - Original cartridge portfolio](strategies/HAM-STRAT-02-PlayerFreedomAdaptivePresentationAccessibilityOfflineAndLocalMult/motivators/HAM-MOTI-02-SeamlessTransitions/drivers/HAM-DRIV-02-SwitchesCorruptSessions/features/HAM-FEAT-12-OriginalCartridgePortfolio/OriginalCartridgePortfolio.feat-0.0.2.md)
- [HAM-SPEC-INT-033 - Distinct cartridge on unchanged host](strategies/HAM-STRAT-02-PlayerFreedomAdaptivePresentationAccessibilityOfflineAndLocalMult/motivators/HAM-MOTI-02-SeamlessTransitions/drivers/HAM-DRIV-02-SwitchesCorruptSessions/features/HAM-FEAT-12-OriginalCartridgePortfolio/specifications/HAM-SPEC-INT-033-NewOriginalCartridgeRunsWithoutChangingCabinetCode/NewOriginalCartridgeRunsWithoutChangingCabinetCode.spec-0.0.2.md)
- [HAM-SPEC-INT-034 - Conditional local chess legal opponent](strategies/HAM-STRAT-02-PlayerFreedomAdaptivePresentationAccessibilityOfflineAndLocalMult/motivators/HAM-MOTI-02-SeamlessTransitions/drivers/HAM-DRIV-02-SwitchesCorruptSessions/features/HAM-FEAT-12-OriginalCartridgePortfolio/specifications/HAM-SPEC-INT-034-LocalChessOpponentMakesLegalMoves/LocalChessOpponentMakesLegalMoves.spec-0.0.2.md)
- [HAM-SPEC-INT-040 - Complete original direct-host reference before ABI](strategies/HAM-STRAT-02-PlayerFreedomAdaptivePresentationAccessibilityOfflineAndLocalMult/motivators/HAM-MOTI-02-SeamlessTransitions/drivers/HAM-DRIV-02-SwitchesCorruptSessions/features/HAM-FEAT-12-OriginalCartridgePortfolio/specifications/HAM-SPEC-INT-040-CompleteDirectHostReferenceBeforeAbi/CompleteDirectHostReferenceBeforeAbi.spec-0.0.2.md)
- [HAM-MOTI-03 - Player control and inclusion](strategies/HAM-STRAT-02-PlayerFreedomAdaptivePresentationAccessibilityOfflineAndLocalMult/motivators/HAM-MOTI-03-PlayerControlAndInclusion/PlayerControlAndInclusion.moti-0.0.2.md)
- [HAM-DRIV-03 - Diverse players and screens](strategies/HAM-STRAT-02-PlayerFreedomAdaptivePresentationAccessibilityOfflineAndLocalMult/motivators/HAM-MOTI-03-PlayerControlAndInclusion/drivers/HAM-DRIV-03-DiversePlayersScreens/DiversePlayersScreens.driv-0.0.2.md)
- [HAM-FEAT-03 - Input and audio](strategies/HAM-STRAT-02-PlayerFreedomAdaptivePresentationAccessibilityOfflineAndLocalMult/motivators/HAM-MOTI-03-PlayerControlAndInclusion/drivers/HAM-DRIV-03-DiversePlayersScreens/features/HAM-FEAT-03-InputAudio/InputAudio.feat-0.0.2.md)
- [HAM-SPEC-INT-006 - Safe available viewport across orientations](strategies/HAM-STRAT-02-PlayerFreedomAdaptivePresentationAccessibilityOfflineAndLocalMult/motivators/HAM-MOTI-03-PlayerControlAndInclusion/drivers/HAM-DRIV-03-DiversePlayersScreens/features/HAM-FEAT-03-InputAudio/specifications/HAM-SPEC-INT-006-PortraitLandscapeUsesFullAvailableSafeArea/PortraitLandscapeUsesFullAvailableSafeArea.spec-0.0.2.md)
- [HAM-SPEC-INT-007 - Equivalent normalized physical inputs](strategies/HAM-STRAT-02-PlayerFreedomAdaptivePresentationAccessibilityOfflineAndLocalMult/motivators/HAM-MOTI-03-PlayerControlAndInclusion/drivers/HAM-DRIV-03-DiversePlayersScreens/features/HAM-FEAT-03-InputAudio/specifications/HAM-SPEC-INT-007-KeyboardTouchGamepadEquivalentLogicalActions/KeyboardTouchGamepadEquivalentLogicalActions.spec-0.0.2.md)
- [HAM-SPEC-INT-008 - Actual hardware audio and recovery](strategies/HAM-STRAT-02-PlayerFreedomAdaptivePresentationAccessibilityOfflineAndLocalMult/motivators/HAM-MOTI-03-PlayerControlAndInclusion/drivers/HAM-DRIV-03-DiversePlayersScreens/features/HAM-FEAT-03-InputAudio/specifications/HAM-SPEC-INT-008-ActualHardwareTestToneAndGameSoundsAudible/ActualHardwareTestToneAndGameSoundsAudible.spec-0.0.2.md)
- [HAM-MOTI-04 - Local resilience](strategies/HAM-STRAT-02-PlayerFreedomAdaptivePresentationAccessibilityOfflineAndLocalMult/motivators/HAM-MOTI-04-LocalResilience/LocalResilience.moti-0.0.2.md)
- [HAM-DRIV-04 - Service and network loss](strategies/HAM-STRAT-02-PlayerFreedomAdaptivePresentationAccessibilityOfflineAndLocalMult/motivators/HAM-MOTI-04-LocalResilience/drivers/HAM-DRIV-04-ServiceNetworkLoss/ServiceNetworkLoss.driv-0.0.2.md)
- [HAM-FEAT-04 - Cabinet session](strategies/HAM-STRAT-02-PlayerFreedomAdaptivePresentationAccessibilityOfflineAndLocalMult/motivators/HAM-MOTI-04-LocalResilience/drivers/HAM-DRIV-04-ServiceNetworkLoss/features/HAM-FEAT-04-CabinetSession/CabinetSession.feat-0.0.2.md)
- [HAM-SPEC-INT-009 - Live difficulty and skill transaction](strategies/HAM-STRAT-02-PlayerFreedomAdaptivePresentationAccessibilityOfflineAndLocalMult/motivators/HAM-MOTI-04-LocalResilience/drivers/HAM-DRIV-04-ServiceNetworkLoss/features/HAM-FEAT-04-CabinetSession/specifications/HAM-SPEC-INT-009-LiveDifficultyChangesAtValidBoundary/LiveDifficultyChangesAtValidBoundary.spec-0.0.2.md)
- [HAM-SPEC-INT-010 - Player count lives and assisted score](strategies/HAM-STRAT-02-PlayerFreedomAdaptivePresentationAccessibilityOfflineAndLocalMult/motivators/HAM-MOTI-04-LocalResilience/drivers/HAM-DRIV-04-ServiceNetworkLoss/features/HAM-FEAT-04-CabinetSession/specifications/HAM-SPEC-INT-010-UserAddsLivesAndAssistedScoreIsDistinguished/UserAddsLivesAndAssistedScoreIsDistinguished.spec-0.0.2.md)
- [HAM-SPEC-INT-011 - Catalog filter and SemVer](strategies/HAM-STRAT-02-PlayerFreedomAdaptivePresentationAccessibilityOfflineAndLocalMult/motivators/HAM-MOTI-04-LocalResilience/drivers/HAM-DRIV-04-ServiceNetworkLoss/features/HAM-FEAT-04-CabinetSession/specifications/HAM-SPEC-INT-011-CatalogFiltersByDateSemverTypeRating/CatalogFiltersByDateSemverTypeRating.spec-0.0.2.md)
- [HAM-SPEC-INT-012 - Idle demo and contextual offline help](strategies/HAM-STRAT-02-PlayerFreedomAdaptivePresentationAccessibilityOfflineAndLocalMult/motivators/HAM-MOTI-04-LocalResilience/drivers/HAM-DRIV-04-ServiceNetworkLoss/features/HAM-FEAT-04-CabinetSession/specifications/HAM-SPEC-INT-012-IdleDemoAndContextualHelp/IdleDemoAndContextualHelp.spec-0.0.2.md)
- [HAM-SPEC-INT-037 - Durable scoped settings](strategies/HAM-STRAT-02-PlayerFreedomAdaptivePresentationAccessibilityOfflineAndLocalMult/motivators/HAM-MOTI-04-LocalResilience/drivers/HAM-DRIV-04-ServiceNetworkLoss/features/HAM-FEAT-04-CabinetSession/specifications/HAM-SPEC-INT-037-DurableScopedSettings/DurableScopedSettings.spec-0.0.2.md)
- [HAM-SPEC-INT-038 - Gameplay-first on-demand settings](strategies/HAM-STRAT-02-PlayerFreedomAdaptivePresentationAccessibilityOfflineAndLocalMult/motivators/HAM-MOTI-04-LocalResilience/drivers/HAM-DRIV-04-ServiceNetworkLoss/features/HAM-FEAT-04-CabinetSession/specifications/HAM-SPEC-INT-038-GameplayFirstOnDemandSettings/GameplayFirstOnDemandSettings.spec-0.0.2.md)
- [HAM-SPEC-INT-039 - Ordered configurable cartridge roots](strategies/HAM-STRAT-02-PlayerFreedomAdaptivePresentationAccessibilityOfflineAndLocalMult/motivators/HAM-MOTI-04-LocalResilience/drivers/HAM-DRIV-04-ServiceNetworkLoss/features/HAM-FEAT-04-CabinetSession/specifications/HAM-SPEC-INT-039-OrderedConfigurableCartridgeRoots/OrderedConfigurableCartridgeRoots.spec-0.0.2.md)
- [HAM-FEAT-05 - Local multiplayer](strategies/HAM-STRAT-02-PlayerFreedomAdaptivePresentationAccessibilityOfflineAndLocalMult/motivators/HAM-MOTI-04-LocalResilience/drivers/HAM-DRIV-04-ServiceNetworkLoss/features/HAM-FEAT-05-Multiplayer/Multiplayer.feat-0.0.2.md)
- [HAM-SPEC-INT-013 - Conditional same-device multiplayer](strategies/HAM-STRAT-02-PlayerFreedomAdaptivePresentationAccessibilityOfflineAndLocalMult/motivators/HAM-MOTI-04-LocalResilience/drivers/HAM-DRIV-04-ServiceNetworkLoss/features/HAM-FEAT-05-Multiplayer/specifications/HAM-SPEC-INT-013-SameDeviceMultiplayerAndChessLocally/SameDeviceMultiplayerAndChessLocally.spec-0.0.2.md)
- [HAM-STRAT-03 - Self-contained knowledge, distribution, rebuild and recovery](strategies/HAM-STRAT-03-SelfContainedKnowledgeDistributionRebuildAndRecovery/SelfContainedKnowledgeDistributionRebuildAndRecovery.strat-0.0.2.md)
- [HAM-MOTI-06 - Reproducibility](strategies/HAM-STRAT-03-SelfContainedKnowledgeDistributionRebuildAndRecovery/motivators/HAM-MOTI-06-Reproducibility/Reproducibility.moti-0.0.2.md)
- [HAM-DRIV-06 - Lost code and context](strategies/HAM-STRAT-03-SelfContainedKnowledgeDistributionRebuildAndRecovery/motivators/HAM-MOTI-06-Reproducibility/drivers/HAM-DRIV-06-LostCodeContext/LostCodeContext.driv-0.0.2.md)
- [HAM-FEAT-08 - Unified CLI and editor tooling](strategies/HAM-STRAT-03-SelfContainedKnowledgeDistributionRebuildAndRecovery/motivators/HAM-MOTI-06-Reproducibility/drivers/HAM-DRIV-06-LostCodeContext/features/HAM-FEAT-08-UnifiedTooling/UnifiedTooling.feat-0.0.2.md)
- [HAM-SPEC-INT-021 - CLI command graph full help schema and status](strategies/HAM-STRAT-03-SelfContainedKnowledgeDistributionRebuildAndRecovery/motivators/HAM-MOTI-06-Reproducibility/drivers/HAM-DRIV-06-LostCodeContext/features/HAM-FEAT-08-UnifiedTooling/specifications/HAM-SPEC-INT-021-EveryCliCommandProvidesFullHelpAndSchema/EveryCliCommandProvidesFullHelpAndSchema.spec-0.0.2.md)
- [HAM-SPEC-INT-022 - Actual runtime debug across targets](strategies/HAM-STRAT-03-SelfContainedKnowledgeDistributionRebuildAndRecovery/motivators/HAM-MOTI-06-Reproducibility/drivers/HAM-DRIV-06-LostCodeContext/features/HAM-FEAT-08-UnifiedTooling/specifications/HAM-SPEC-INT-022-DebugCurrentActualRuntimeAcrossTargets/DebugCurrentActualRuntimeAcrossTargets.spec-0.0.2.md)
- [HAM-SPEC-INT-023 - Read-only fsck and separate repair candidate](strategies/HAM-STRAT-03-SelfContainedKnowledgeDistributionRebuildAndRecovery/motivators/HAM-MOTI-06-Reproducibility/drivers/HAM-DRIV-06-LostCodeContext/features/HAM-FEAT-08-UnifiedTooling/specifications/HAM-SPEC-INT-023-FsckIsReadOnlyAndRepairWritesSeparateCandidate/FsckIsReadOnlyAndRepairWritesSeparateCandidate.spec-0.0.2.md)
- [HAM-SPEC-INT-024 - Embedded thin VSIX and compatible CLI](strategies/HAM-STRAT-03-SelfContainedKnowledgeDistributionRebuildAndRecovery/motivators/HAM-MOTI-06-Reproducibility/drivers/HAM-DRIV-06-LostCodeContext/features/HAM-FEAT-08-UnifiedTooling/specifications/HAM-SPEC-INT-024-ThinIdePackageAndCompatibleCliStart/ThinIdePackageAndCompatibleCliStart.spec-0.0.2.md)
- [HAM-SPEC-INT-025 - Deferred standalone VSIX target variant](strategies/HAM-STRAT-03-SelfContainedKnowledgeDistributionRebuildAndRecovery/motivators/HAM-MOTI-06-Reproducibility/drivers/HAM-DRIV-06-LostCodeContext/features/HAM-FEAT-08-UnifiedTooling/specifications/HAM-SPEC-INT-025-StandaloneTargetVsixIfApprovedBootsOffline/StandaloneTargetVsixIfApprovedBootsOffline.spec-0.0.2.md)
- [HAM-SPEC-INT-041 - Embedded reference developer onboarding](strategies/HAM-STRAT-03-SelfContainedKnowledgeDistributionRebuildAndRecovery/motivators/HAM-MOTI-06-Reproducibility/drivers/HAM-DRIV-06-LostCodeContext/features/HAM-FEAT-08-UnifiedTooling/specifications/HAM-SPEC-INT-041-EmbeddedReferenceDeveloperOnboarding/EmbeddedReferenceDeveloperOnboarding.spec-0.0.2.md)
- [HAM-FEAT-09 - Self-export and rebuild](strategies/HAM-STRAT-03-SelfContainedKnowledgeDistributionRebuildAndRecovery/motivators/HAM-MOTI-06-Reproducibility/drivers/HAM-DRIV-06-LostCodeContext/features/HAM-FEAT-09-SelfExport/SelfExport.feat-0.0.2.md)
- [HAM-SPEC-INT-026 - Exact website docs and system extraction](strategies/HAM-STRAT-03-SelfContainedKnowledgeDistributionRebuildAndRecovery/motivators/HAM-MOTI-06-Reproducibility/drivers/HAM-DRIV-06-LostCodeContext/features/HAM-FEAT-09-SelfExport/specifications/HAM-SPEC-INT-026-WebsiteDocsAndFullDistributionExtractExactly/WebsiteDocsAndFullDistributionExtractExactly.spec-0.0.2.md)
- [HAM-SPEC-INT-027 - Offline documentation and reproducible view](strategies/HAM-STRAT-03-SelfContainedKnowledgeDistributionRebuildAndRecovery/motivators/HAM-MOTI-06-Reproducibility/drivers/HAM-DRIV-06-LostCodeContext/features/HAM-FEAT-09-SelfExport/specifications/HAM-SPEC-INT-027-SelfContainedDocumentationRebuildsOffline/SelfContainedDocumentationRebuildsOffline.spec-0.0.2.md)
- [HAM-STRAT-04 - Continuously verified game engineering](strategies/HAM-STRAT-04-ContinuouslyVerifiedGameEngineering/ContinuouslyVerifiedGameEngineering.strat-0.0.2.md)
- [HAM-MOTI-07 - Verify composition](strategies/HAM-STRAT-04-ContinuouslyVerifiedGameEngineering/motivators/HAM-MOTI-07-VerifyComposition/VerifyComposition.moti-0.0.2.md)
- [HAM-DRIV-07 - Passing parts may fail together](strategies/HAM-STRAT-04-ContinuouslyVerifiedGameEngineering/motivators/HAM-MOTI-07-VerifyComposition/drivers/HAM-DRIV-07-PassingPartsMayFailTogether/PassingPartsMayFailTogether.driv-0.0.2.md)
- [HAM-FEAT-10 - Engineering composition](strategies/HAM-STRAT-04-ContinuouslyVerifiedGameEngineering/motivators/HAM-MOTI-07-VerifyComposition/drivers/HAM-DRIV-07-PassingPartsMayFailTogether/features/HAM-FEAT-10-EngineeringProcess/EngineeringProcess.feat-0.0.2.md)
- [HAM-SPEC-INT-028 - Scoped reconstruction from exact base](strategies/HAM-STRAT-04-ContinuouslyVerifiedGameEngineering/motivators/HAM-MOTI-07-VerifyComposition/drivers/HAM-DRIV-07-PassingPartsMayFailTogether/features/HAM-FEAT-10-EngineeringProcess/specifications/HAM-SPEC-INT-028-ScopedChildCanReconstructCandidateFromExactBase/ScopedChildCanReconstructCandidateFromExactBase.spec-0.0.2.md)
- [HAM-SPEC-INT-029 - Recursive suites count distinct executions](strategies/HAM-STRAT-04-ContinuouslyVerifiedGameEngineering/motivators/HAM-MOTI-07-VerifyComposition/drivers/HAM-DRIV-07-PassingPartsMayFailTogether/features/HAM-FEAT-10-EngineeringProcess/specifications/HAM-SPEC-INT-029-NestedSuitesDeduplicateLeafIdsAndEvidence/NestedSuitesDeduplicateLeafIdsAndEvidence.spec-0.0.2.md)
- [HAM-SPEC-INT-030 - Independent dual digests and direct comparison](strategies/HAM-STRAT-04-ContinuouslyVerifiedGameEngineering/motivators/HAM-MOTI-07-VerifyComposition/drivers/HAM-DRIV-07-PassingPartsMayFailTogether/features/HAM-FEAT-10-EngineeringProcess/specifications/HAM-SPEC-INT-030-BothIndependentDigestsAndByteComparisonMatch/BothIndependentDigestsAndByteComparisonMatch.spec-0.0.2.md)
- [HAM-MOTI-08 - Governed workforce](strategies/HAM-STRAT-04-ContinuouslyVerifiedGameEngineering/motivators/HAM-MOTI-08-GovernedWorkforce/GovernedWorkforce.moti-0.0.2.md)
- [HAM-DRIV-08 - Unmanaged delegation](strategies/HAM-STRAT-04-ContinuouslyVerifiedGameEngineering/motivators/HAM-MOTI-08-GovernedWorkforce/drivers/HAM-DRIV-08-UnmanagedDelegation/UnmanagedDelegation.driv-0.0.2.md)
- [HAM-FEAT-13 - Governed workforce and continuity](strategies/HAM-STRAT-04-ContinuouslyVerifiedGameEngineering/motivators/HAM-MOTI-08-GovernedWorkforce/drivers/HAM-DRIV-08-UnmanagedDelegation/features/HAM-FEAT-13-GovernedWorkforceAndContinuity/GovernedWorkforceAndContinuity.feat-0.0.2.md)
- [HAM-SPEC-INT-042 - Qualified recursive worker isolation](strategies/HAM-STRAT-04-ContinuouslyVerifiedGameEngineering/motivators/HAM-MOTI-08-GovernedWorkforce/drivers/HAM-DRIV-08-UnmanagedDelegation/features/HAM-FEAT-13-GovernedWorkforceAndContinuity/specifications/HAM-SPEC-INT-042-QualifiedRecursiveWorkerIsolation/QualifiedRecursiveWorkerIsolation.spec-0.0.2.md)
- [HAM-SPEC-INT-043 - Recursive impact and HITL decisions](strategies/HAM-STRAT-04-ContinuouslyVerifiedGameEngineering/motivators/HAM-MOTI-08-GovernedWorkforce/drivers/HAM-DRIV-08-UnmanagedDelegation/features/HAM-FEAT-13-GovernedWorkforceAndContinuity/specifications/HAM-SPEC-INT-043-RecursiveImpactAndHitlDecisions/RecursiveImpactAndHitlDecisions.spec-0.0.2.md)
- [HAM-SPEC-INT-044 - Chronicle continuity and recovery](strategies/HAM-STRAT-04-ContinuouslyVerifiedGameEngineering/motivators/HAM-MOTI-08-GovernedWorkforce/drivers/HAM-DRIV-08-UnmanagedDelegation/features/HAM-FEAT-13-GovernedWorkforceAndContinuity/specifications/HAM-SPEC-INT-044-ChronicleContinuityAndRecovery/ChronicleContinuityAndRecovery.spec-0.0.2.md)
- [HAM-SPEC-INT-047 - Shared tool registry consumer qualification](strategies/HAM-STRAT-04-ContinuouslyVerifiedGameEngineering/motivators/HAM-MOTI-08-GovernedWorkforce/drivers/HAM-DRIV-08-UnmanagedDelegation/features/HAM-FEAT-13-GovernedWorkforceAndContinuity/specifications/HAM-SPEC-INT-047-SharedToolRegistryConsumerQualification/SharedToolRegistryConsumerQualification.spec-0.0.2.md)
- [HAM-STRAT-05 - Content, rights, software and game-state integrity](strategies/HAM-STRAT-05-ContentRightsSoftwareAndGameStateIntegrity/ContentRightsSoftwareAndGameStateIntegrity.strat-0.0.2.md)
- [HAM-MOTI-10 - Distribution compatibility](strategies/HAM-STRAT-05-ContentRightsSoftwareAndGameStateIntegrity/motivators/HAM-MOTI-10-DistributionCompatibility/DistributionCompatibility.moti-0.0.2.md)
- [HAM-DRIV-10 - Platform restrictions](strategies/HAM-STRAT-05-ContentRightsSoftwareAndGameStateIntegrity/motivators/HAM-MOTI-10-DistributionCompatibility/drivers/HAM-DRIV-10-PlatformRestrictions/PlatformRestrictions.driv-0.0.2.md)
- [HAM-FEAT-11 - Platform distribution and release](strategies/HAM-STRAT-05-ContentRightsSoftwareAndGameStateIntegrity/motivators/HAM-MOTI-10-DistributionCompatibility/drivers/HAM-DRIV-10-PlatformRestrictions/features/HAM-FEAT-11-PlatformDistributionAndReleasePolicy/PlatformDistributionAndReleasePolicy.feat-0.0.2.md)
- [HAM-SPEC-INT-031 - Explicit loopback website serving](strategies/HAM-STRAT-05-ContentRightsSoftwareAndGameStateIntegrity/motivators/HAM-MOTI-10-DistributionCompatibility/drivers/HAM-DRIV-10-PlatformRestrictions/features/HAM-FEAT-11-PlatformDistributionAndReleasePolicy/specifications/HAM-SPEC-INT-031-StaticWebsiteServedLoopbackWithExplicitOrAutomaticPort/StaticWebsiteServedLoopbackWithExplicitOrAutomaticPort.spec-0.0.2.md)
- [HAM-SPEC-INT-032 - Qualified native/browser offline target modes](strategies/HAM-STRAT-05-ContentRightsSoftwareAndGameStateIntegrity/motivators/HAM-MOTI-10-DistributionCompatibility/drivers/HAM-DRIV-10-PlatformRestrictions/features/HAM-FEAT-11-PlatformDistributionAndReleasePolicy/specifications/HAM-SPEC-INT-032-OfflineEligibleNativeAndBrowserModes/OfflineEligibleNativeAndBrowserModes.spec-0.0.2.md)
- [HAM-STRAT-06 - Open stewardship, attribution and independent hosting](strategies/HAM-STRAT-06-OpenStewardshipAndCopyleftAttributionAndIndependentHosting/OpenStewardshipAndCopyleftAttributionAndIndependentHosting.strat-0.0.2.md)
- [HAM-MOTI-09 - Durable stewardship](strategies/HAM-STRAT-06-OpenStewardshipAndCopyleftAttributionAndIndependentHosting/motivators/HAM-MOTI-09-DurableStewardship/DurableStewardship.moti-0.0.2.md)
- [HAM-DRIV-09 - Untracked proprietary forks](strategies/HAM-STRAT-06-OpenStewardshipAndCopyleftAttributionAndIndependentHosting/motivators/HAM-MOTI-09-DurableStewardship/drivers/HAM-DRIV-09-UntrackedProprietaryForks/UntrackedProprietaryForks.driv-0.0.2.md)
- [HAM-FEAT-14 - Source stewardship and independent hosting](strategies/HAM-STRAT-06-OpenStewardshipAndCopyleftAttributionAndIndependentHosting/motivators/HAM-MOTI-09-DurableStewardship/drivers/HAM-DRIV-09-UntrackedProprietaryForks/features/HAM-FEAT-14-SourceStewardshipAndIndependentHosting/SourceStewardshipAndIndependentHosting.feat-0.0.2.md)
- [HAM-SPEC-INT-045 - Release rights and dependency closure](strategies/HAM-STRAT-06-OpenStewardshipAndCopyleftAttributionAndIndependentHosting/motivators/HAM-MOTI-09-DurableStewardship/drivers/HAM-DRIV-09-UntrackedProprietaryForks/features/HAM-FEAT-14-SourceStewardshipAndIndependentHosting/specifications/HAM-SPEC-INT-045-ReleaseRightsAndDependencyClosure/ReleaseRightsAndDependencyClosure.spec-0.0.2.md)
- [HAM-SPEC-INT-046 - Attribution corresponding source and hosting](strategies/HAM-STRAT-06-OpenStewardshipAndCopyleftAttributionAndIndependentHosting/motivators/HAM-MOTI-09-DurableStewardship/drivers/HAM-DRIV-09-UntrackedProprietaryForks/features/HAM-FEAT-14-SourceStewardshipAndIndependentHosting/specifications/HAM-SPEC-INT-046-AttributionCorrespondingSourceAndHosting/AttributionCorrespondingSourceAndHosting.spec-0.0.2.md)

## Complete owned contracts and embedded suites

### HAM-STRAT-01 - Portable engine and safe cartridge ecosystem

Copyright 2026 Frederick Bloom. AGPL-3.0-only.

Class: strat
Version: 0.0.2
Status: active 0.0.2 design contract; qualification NOT RUN.
Scope: Alpha.

#### Contract

Provide one deterministic, offline native and browser host with trusted library profiles and source-only HGL cartridges; derive ABI after complete direct-host proof.

Design trace seeds: D-02 D-03 D-04 D-11 REC-T03 REC-T05 REC-T11 REC-T15a. Exact limits, fixture values and feature enrollment not yet approved remain explicit prerequisites, not invented results.

Reconciles existing 0.0.1 ID and its two existing case IDs. Prior title: HAM-STRAT-01 - Portable universal game engine and safe cartridge ecosystem.. Historical path retained in Git history; 0.0.2 supersedes active revision.

#### Embedded acceptance suite

| Case | Input and action | Expected output | Verification | Validation | Status |
|---|---|---|---|---|---|
| HAM-STRAT-01-POS | Run qualified native and browser original reference, then admitted HGL version with same seed and logical input. | Canonical state/effects agree across targets; independent admission and offline play accepted. | Independent reviewer checks composed evidence and exact expected result, plus own case distinct from enrolled child/dependency runs. | Independent player or maintainer exercises the stated positive use case and confirms actual outcome, not only a log. | NOT RUN |
| HAM-STRAT-01-NEG | Present altered cartridge or divergence in same replay. | Reject altered source or hold parity qualification; previous state intact. | Independent reviewer checks composed evidence and exact expected result, plus own case distinct from enrolled child/dependency runs. | Independent intended user observes safe denial or failure, preserved state/artifact as applicable and actionable recovery. | NOT RUN |
| HAM-STRAT-01-EDGE | Select target without approved adapter. | Capability unavailable, no support claim. | Independent reviewer checks composed evidence and exact expected result, plus own case distinct from enrolled child/dependency runs. | Independent intended user exercises the named boundary and observes documented result and limitation. | NOT RUN |

#### Trace links

Primary parent: Constitution/charter (owner ratification pending).

Owned children:
- [HAM-MOTI-01](strategies/HAM-STRAT-01-PortableUniversalGameEngineAndSafeCartridgeEcosystem/motivators/HAM-MOTI-01-CommonPortableEngine/CommonPortableEngine.moti-0.0.2.md)
- [HAM-MOTI-05](strategies/HAM-STRAT-01-PortableUniversalGameEngineAndSafeCartridgeEcosystem/motivators/HAM-MOTI-05-SafeCartridgeEcosystem/SafeCartridgeEcosystem.moti-0.0.2.md)

Explicit execution prerequisites:
- None additional.

Inherited cross-references (impact only):
- None.

#### Regression and evidence

Run this node own suite and enrolled child/dependency suites; unique expected case/vector/revision/build/target/fixture leaf per qualification run counted once; shared references deduplicate, repeated/unexpected executions block and retries remain separate work evidence (SPEC-029). Required missing/failed/blocked/NOT RUN evidence prevents acceptance. Record actual output, UTC, source/build/profile/policy/tool/fixture/target hashes, run/attempt, reviewer and raw evidence; verification and intended-use validation separate. Conditional/deferred scope is not required for alpha unless separately approved and enrolled. No test was executed; implementation remains BLOCKED pending tool and isolation qualification.

### HAM-MOTI-01 - Common portable engine

Copyright 2026 Frederick Bloom. AGPL-3.0-only.

Class: moti
Version: 0.0.2
Status: active 0.0.2 design contract; qualification NOT RUN.
Scope: Alpha.

#### Contract

Run same deterministic logical game on qualified native and browser adapters; isolate device effects from simulation.

Design trace seeds: REC-T03 REC-T04 REC-T05. Exact limits, fixture values and feature enrollment not yet approved remain explicit prerequisites, not invented results.

Reconciles existing 0.0.1 ID and its two existing case IDs. Prior title: HAM-MOTI-01 - common portable engine. Historical path retained in Git history; 0.0.2 supersedes active revision.

#### Embedded acceptance suite

| Case | Input and action | Expected output | Verification | Validation | Status |
|---|---|---|---|---|---|
| HAM-MOTI-01-POS | Replay on both targets under varied frame scheduling. | Canonical state and normalized event/effect sequence match. | Independent reviewer checks composed evidence and exact expected result, plus own case distinct from enrolled child/dependency runs. | Independent player or maintainer exercises the stated positive use case and confirms actual outcome, not only a log. | NOT RUN |
| HAM-MOTI-01-NEG | Run mismatched seed/profile or unsupported GPU. | Mismatch diagnosed and qualification denied. | Independent reviewer checks composed evidence and exact expected result, plus own case distinct from enrolled child/dependency runs. | Independent intended user observes safe denial or failure, preserved state/artifact as applicable and actionable recovery. | NOT RUN |
| HAM-MOTI-01-EDGE | Rendering frame count differs. | Logical replay equal, binary artifacts not compared across targets. | Independent reviewer checks composed evidence and exact expected result, plus own case distinct from enrolled child/dependency runs. | Independent intended user exercises the named boundary and observes documented result and limitation. | NOT RUN |

#### Trace links

Primary parent: [HAM-STRAT-01](strategies/HAM-STRAT-01-PortableUniversalGameEngineAndSafeCartridgeEcosystem/PortableUniversalGameEngineAndSafeCartridgeEcosystem.strat-0.0.2.md).

Owned children:
- [HAM-DRIV-01](strategies/HAM-STRAT-01-PortableUniversalGameEngineAndSafeCartridgeEcosystem/motivators/HAM-MOTI-01-CommonPortableEngine/drivers/HAM-DRIV-01-FragmentedDevices/FragmentedDevices.driv-0.0.2.md)

Explicit execution prerequisites:
- None additional.

Inherited cross-references (impact only):
- None.

#### Regression and evidence

Run this node own suite and enrolled child/dependency suites; unique expected case/vector/revision/build/target/fixture leaf per qualification run counted once; shared references deduplicate, repeated/unexpected executions block and retries remain separate work evidence (SPEC-029). Required missing/failed/blocked/NOT RUN evidence prevents acceptance. Record actual output, UTC, source/build/profile/policy/tool/fixture/target hashes, run/attempt, reviewer and raw evidence; verification and intended-use validation separate. Conditional/deferred scope is not required for alpha unless separately approved and enrolled. No test was executed; implementation remains BLOCKED pending tool and isolation qualification.

### HAM-DRIV-01 - Fragmented devices

Copyright 2026 Frederick Bloom. AGPL-3.0-only.

Class: driv
Version: 0.0.2
Status: active 0.0.2 design contract; qualification NOT RUN.
Scope: Alpha.

#### Contract

Reduce platform fragmentation via common logical simulation and verified target adapters.

Design trace seeds: REC-T03 REC-T04. Exact limits, fixture values and feature enrollment not yet approved remain explicit prerequisites, not invented results.

Reconciles existing 0.0.1 ID and its two existing case IDs. Prior title: HAM-DRIV-01 - fragmented devices. Historical path retained in Git history; 0.0.2 supersedes active revision.

#### Embedded acceptance suite

| Case | Input and action | Expected output | Verification | Validation | Status |
|---|---|---|---|---|---|
| HAM-DRIV-01-POS | Run same replay native and browser. | Canonical trace equal despite target implementation differences. | Independent reviewer checks composed evidence and exact expected result, plus own case distinct from enrolled child/dependency runs. | Independent player or maintainer exercises the stated positive use case and confirms actual outcome, not only a log. | NOT RUN |
| HAM-DRIV-01-NEG | Inject adapter discrepancy. | Mismatch blocks target qualification. | Independent reviewer checks composed evidence and exact expected result, plus own case distinct from enrolled child/dependency runs. | Independent intended user observes safe denial or failure, preserved state/artifact as applicable and actionable recovery. | NOT RUN |
| HAM-DRIV-01-EDGE | Unsupported adapter. | Explicit unavailable, no hardware claim. | Independent reviewer checks composed evidence and exact expected result, plus own case distinct from enrolled child/dependency runs. | Independent intended user exercises the named boundary and observes documented result and limitation. | NOT RUN |

#### Trace links

Primary parent: [HAM-MOTI-01](strategies/HAM-STRAT-01-PortableUniversalGameEngineAndSafeCartridgeEcosystem/motivators/HAM-MOTI-01-CommonPortableEngine/CommonPortableEngine.moti-0.0.2.md).

Owned children:
- [HAM-FEAT-01](strategies/HAM-STRAT-01-PortableUniversalGameEngineAndSafeCartridgeEcosystem/motivators/HAM-MOTI-01-CommonPortableEngine/drivers/HAM-DRIV-01-FragmentedDevices/features/HAM-FEAT-01-UniversalCabinet/UniversalCabinet.feat-0.0.2.md)

Explicit execution prerequisites:
- None additional.

Inherited cross-references (impact only):
- [HAM-FEAT-11](strategies/HAM-STRAT-05-ContentRightsSoftwareAndGameStateIntegrity/motivators/HAM-MOTI-10-DistributionCompatibility/drivers/HAM-DRIV-10-PlatformRestrictions/features/HAM-FEAT-11-PlatformDistributionAndReleasePolicy/PlatformDistributionAndReleasePolicy.feat-0.0.2.md)

#### Regression and evidence

Run this node own suite and enrolled child/dependency suites; unique expected case/vector/revision/build/target/fixture leaf per qualification run counted once; shared references deduplicate, repeated/unexpected executions block and retries remain separate work evidence (SPEC-029). Required missing/failed/blocked/NOT RUN evidence prevents acceptance. Record actual output, UTC, source/build/profile/policy/tool/fixture/target hashes, run/attempt, reviewer and raw evidence; verification and intended-use validation separate. Conditional/deferred scope is not required for alpha unless separately approved and enrolled. No test was executed; implementation remains BLOCKED pending tool and isolation qualification.

### HAM-FEAT-01 - Universal cabinet

Copyright 2026 Frederick Bloom. AGPL-3.0-only.

Class: feat
Version: 0.0.2
Status: active 0.0.2 design contract; qualification NOT RUN.
Scope: Alpha.

#### Contract

Deterministic common engine, host-local typed async InfoBus, verified host library registry, native/browser adapters and one deterministic tick owner. Use the owner-approved Rust Zenoh library for bounded typed private host messaging with minimal approved features; no external broker, ambient network or mandatory service for offline play. Exact versions and board limits require independent qualification.

Design trace seeds: REC-T03 REC-T04 REC-T20. Exact limits, fixture values and feature enrollment not yet approved remain explicit prerequisites, not invented results.

Reconciles existing 0.0.1 ID and its two existing case IDs. Prior title: HAM-FEAT-01 - universal cabinet. Historical path retained in Git history; 0.0.2 supersedes active revision.

#### Embedded acceptance suite

| Case | Input and action | Expected output | Verification | Validation | Status |
|---|---|---|---|---|---|
| HAM-FEAT-01-POS | Run direct reference both targets under varied frame/worker delivery. | Equal canonical state/effects, native hardware witnessed. | Independent reviewer checks composed evidence and exact expected result, plus own case distinct from enrolled child/dependency runs. | Independent player or maintainer exercises the stated positive use case and confirms actual outcome, not only a log. | NOT RUN |
| HAM-FEAT-01-NEG | Late invalid event, bad cell or adapter failure. | Typed denial/fault; no partial commit. | Independent reviewer checks composed evidence and exact expected result, plus own case distinct from enrolled child/dependency runs. | Independent intended user observes safe denial or failure, preserved state/artifact as applicable and actionable recovery. | NOT RUN |
| HAM-FEAT-01-EDGE | Bounded queue saturated. | Backpressure/fault with stable replay. | Independent reviewer checks composed evidence and exact expected result, plus own case distinct from enrolled child/dependency runs. | Independent intended user exercises the named boundary and observes documented result and limitation. | NOT RUN |

#### Trace links

Primary parent: [HAM-DRIV-01](strategies/HAM-STRAT-01-PortableUniversalGameEngineAndSafeCartridgeEcosystem/motivators/HAM-MOTI-01-CommonPortableEngine/drivers/HAM-DRIV-01-FragmentedDevices/FragmentedDevices.driv-0.0.2.md).

Owned children:
- [HAM-SPEC-INT-001](strategies/HAM-STRAT-01-PortableUniversalGameEngineAndSafeCartridgeEcosystem/motivators/HAM-MOTI-01-CommonPortableEngine/drivers/HAM-DRIV-01-FragmentedDevices/features/HAM-FEAT-01-UniversalCabinet/specifications/HAM-SPEC-INT-001-SameReplayMatchesNativeWasmCanonicalHashes/SameReplayMatchesNativeWasmCanonicalHashes.spec-0.0.2.md)
- [HAM-SPEC-INT-002](strategies/HAM-STRAT-01-PortableUniversalGameEngineAndSafeCartridgeEcosystem/motivators/HAM-MOTI-01-CommonPortableEngine/drivers/HAM-DRIV-01-FragmentedDevices/features/HAM-FEAT-01-UniversalCabinet/specifications/HAM-SPEC-INT-002-LaunchAndPlayOffline/LaunchAndPlayOffline.spec-0.0.2.md)
- [HAM-SPEC-INT-035](strategies/HAM-STRAT-01-PortableUniversalGameEngineAndSafeCartridgeEcosystem/motivators/HAM-MOTI-01-CommonPortableEngine/drivers/HAM-DRIV-01-FragmentedDevices/features/HAM-FEAT-01-UniversalCabinet/specifications/HAM-SPEC-INT-035-VerifiedEmbeddedHostLibraryGraph/VerifiedEmbeddedHostLibraryGraph.spec-0.0.2.md)

Explicit execution prerequisites:
- None additional.

Inherited cross-references (impact only):
- None.

#### Regression and evidence

Run this node own suite and enrolled child/dependency suites; unique expected case/vector/revision/build/target/fixture leaf per qualification run counted once; shared references deduplicate, repeated/unexpected executions block and retries remain separate work evidence (SPEC-029). Required missing/failed/blocked/NOT RUN evidence prevents acceptance. Record actual output, UTC, source/build/profile/policy/tool/fixture/target hashes, run/attempt, reviewer and raw evidence; verification and intended-use validation separate. Conditional/deferred scope is not required for alpha unless separately approved and enrolled. No test was executed; implementation remains BLOCKED pending tool and isolation qualification.

### HAM-SPEC-INT-001 - Native and browser replay have equal canonical hashes

Copyright 2026 Frederick Bloom. AGPL-3.0-only.

Class: spec
Version: 0.0.2
Status: active 0.0.2 design contract; qualification NOT RUN.
Scope: Alpha.

#### Contract

From same approved reference seed/ticks/logical inputs, native/browser canonical state hash at each checkpoint and normalized effect sequence MUST match, independently of render cadence or worker scheduling. Exercise Zenoh-backed private host messaging in approved target adapters; no external service or networking required for offline game.

Design trace seeds: REC-T03 REC-T15a. Exact limits, fixture values and feature enrollment not yet approved remain explicit prerequisites, not invented results.

Reconciles existing 0.0.1 ID and its two existing case IDs. Prior title: HAM-SPEC-INT-001 - Same browser replay matches canonical state hashes across repeated runs; historical native parity remains deferred. Historical path retained in Git history; 0.0.2 supersedes active revision.

#### Engineering contract and deterministic replay vectors

**Preconditions.** G4 adapters, exact approved original reference revision, same game/profile/configuration, canonical serialization/version, simulation tick rule, fixture/seed, ordered logical inputs and independent expected-state oracle are fixed in a fixture manifest before run. Native and browser binaries have separate identity hashes; only their normalized simulation artifacts are compared. The serialization schema and exact fixture game values are driver decisions at discovery, not a prematurely frozen HGL ABI.

**State and events.** One simulation owner commits each tick. Normalize control inputs and accepted settings against logical tick and declared stable ordering key; renderer/frame rate, physical timestamp, hardware completion order and Zenoh scheduling cannot advance simulation or affect game random stream. Tag asynchronous replies with request/tick/revision and reject stale or duplicate results; bounded queue overflow has explicit backpressure or fault. Stage state and effects before commit, emit each permitted effect once after commit. Serialize gameplay state (entity IDs/positions/velocities, score, lives, player/skill settings affecting simulation, random state, tick and declared rule state), with stable version/order and unambiguous numeric representation. Exclude presentation-only color, physical timestamp, device IDs and logging order. Any exclusion must be justified against actual game effects. No hash-only test: compare independently expected fields and logical effects, then compare normalized serialized bytes/hash.

| Illustrative fixture, not frozen gameplay values | Observable oracle |
|---|---|
| Fix seed S, initial state S0, a manifest of expected states at ticks 0..N and ordered start, movement, action, release, collision and score events declared by the original reference. Run A and B schedules with different frame/worker cadence. | Independent game-rule oracle supplies exact expected positions, collision/score/life transitions and serialized states per tick; compare A/B native/browser state bytes and digest at every checkpoint and exact normalized effect sequence. Same-tick ordering uses the same declared key, not wall time. |
| Synthetic queue fixture capacity B=2; admit events e1/e2, then e3, duplicate e1 and late reply for prior revision. B=2 is a test boundary, not release limit. | Defined bounded backpressure/denial/fault for e3; duplicate/stale cannot commit twice or change unrelated state. Record queue occupancy, rejection and canonical state before/after; cancellation leaves last committed tick. |
| Change seed/profile or alter one expected event while preserving other input metadata. | Replay identity mismatch or exact first divergent checkpoint diagnosed. No assertion of parity based only on two identically wrong hashes; preserve artifacts for requalification. |

Measurement evidence: exact seed and input file bytes/digest; independent expected-state table, per-target build/OS/driver/browser/profile/serialization identity, tick/effect traces, queue high-water, divergent first tick, actual operation/attempt and independent observer receipts. Record performance/resource samples separately; approved thresholds and target matrix must be resolved before claiming qualification. Product tests NOT RUN.

**Illustrative oracle for fixture authors (synthetic; not a reference game's rules or G5 evidence).** Seed 42, tick 0 entity p=(0,0,0), score=7, lives=3, test rule "one normalized +X move advances one unit; marked hit adds 2; marked damaging collision removes one life". Tick 1 move -> p=(1,0,0), score=7,lives=3; tick 2 release + marked hit -> p=(1,0,0),score=9,lives=3; tick 3 marked damaging collision -> p=(1,0,0),score=9,lives=2. Synthetic duplicate damage event must not remove another life. Freeze actual serialized test bytes/version and independently calculated digest only once real field types and game-specific rules are approved; the above tuple trace only demonstrates precise expected field values, not a claim actual gameplay matched.

#### Embedded acceptance suite

| Case | Input and action | Expected output | Verification | Validation | Status |
|---|---|---|---|---|---|
| HAM-SPEC-INT-001-POS | Replay fixed seed, tick count and ordered inputs on both targets twice with different frame cadence. | Per-tick canonical hashes and effect order equal; physical timing and binaries may differ. | Independent reviewer observes exact fixture/input, target/build, raw output/state/diagnostic and compares with expected; record run identity and evidence. | Independent player or maintainer exercises the stated positive use case and confirms actual outcome, not only a log. | NOT RUN |
| HAM-SPEC-INT-001-NEG | Alter logical event or inject invalid late worker result. | Different fixture rejected, late result cannot partially commit. | Independent reviewer observes exact fixture/input, target/build, raw output/state/diagnostic and compares with expected; record run identity and evidence. | Independent intended user observes safe denial or failure, preserved state/artifact as applicable and actionable recovery. | NOT RUN |
| HAM-SPEC-INT-001-EDGE | Queue saturation at defined bound. | Typed bounded backpressure/fault and no duplicate tick/effect. | Independent reviewer observes exact fixture/input, target/build, raw output/state/diagnostic and compares with expected; record run identity and evidence. | Independent intended user exercises the named boundary and observes documented result and limitation. | NOT RUN |

#### Trace links

Primary parent: [HAM-FEAT-01](strategies/HAM-STRAT-01-PortableUniversalGameEngineAndSafeCartridgeEcosystem/motivators/HAM-MOTI-01-CommonPortableEngine/drivers/HAM-DRIV-01-FragmentedDevices/features/HAM-FEAT-01-UniversalCabinet/UniversalCabinet.feat-0.0.2.md).

Owned children:
- None.

Explicit execution prerequisites:
- None additional.

Inherited cross-references (impact only):
- None.

#### Regression and evidence

Run this node own suite and enrolled child/dependency suites; unique expected case/vector/revision/build/target/fixture leaf per qualification run counted once; shared references deduplicate, repeated/unexpected executions block and retries remain separate work evidence (SPEC-029). Required missing/failed/blocked/NOT RUN evidence prevents acceptance. Record actual output, UTC, source/build/profile/policy/tool/fixture/target hashes, run/attempt, reviewer and raw evidence; verification and intended-use validation separate. Conditional/deferred scope is not required for alpha unless separately approved and enrolled. No test was executed; implementation remains BLOCKED pending tool and isolation qualification.

### HAM-SPEC-INT-002 - Launch and play offline

Copyright 2026 Frederick Bloom. AGPL-3.0-only.

Class: spec
Version: 0.0.2
Status: active 0.0.2 design contract; qualification NOT RUN.
Scope: Alpha.

#### Contract

Admitted game, settings, help and assets MUST run on qualified native executable and installed browser export without external service or bundled browser.

Design trace seeds: REC-T05 REC-T17. Exact limits, fixture values and feature enrollment not yet approved remain explicit prerequisites, not invented results.

Reconciles existing 0.0.1 ID and its two existing case IDs. Prior title: HAM-SPEC-INT-002 - Launch and play offline. Historical path retained in Git history; 0.0.2 supersedes active revision.

#### Embedded acceptance suite

| Case | Input and action | Expected output | Verification | Validation | Status |
|---|---|---|---|---|---|
| HAM-SPEC-INT-002-POS | Disable external network; launch, play, save and resume exact admitted source on both targets. | Expected progression/replay and local help, no nonloopback request. | Independent reviewer observes exact fixture/input, target/build, raw output/state/diagnostic and compares with expected; record run identity and evidence. | Independent player or maintainer exercises the stated positive use case and confirms actual outcome, not only a log. | NOT RUN |
| HAM-SPEC-INT-002-NEG | Remove required source or asset. | Typed missing input; no remote fetch/implicit substitution. | Independent reviewer observes exact fixture/input, target/build, raw output/state/diagnostic and compares with expected; record run identity and evidence. | Independent intended user observes safe denial or failure, preserved state/artifact as applicable and actionable recovery. | NOT RUN |
| HAM-SPEC-INT-002-EDGE | Browser persistence denied. | Explicit limitation/recovery, no durable-save claim. | Independent reviewer observes exact fixture/input, target/build, raw output/state/diagnostic and compares with expected; record run identity and evidence. | Independent intended user exercises the named boundary and observes documented result and limitation. | NOT RUN |

#### Trace links

Primary parent: [HAM-FEAT-01](strategies/HAM-STRAT-01-PortableUniversalGameEngineAndSafeCartridgeEcosystem/motivators/HAM-MOTI-01-CommonPortableEngine/drivers/HAM-DRIV-01-FragmentedDevices/features/HAM-FEAT-01-UniversalCabinet/UniversalCabinet.feat-0.0.2.md).

Owned children:
- None.

Explicit execution prerequisites:
- None additional.

Inherited cross-references (impact only):
- None.

#### Regression and evidence

Run this node own suite and enrolled child/dependency suites; unique expected case/vector/revision/build/target/fixture leaf per qualification run counted once; shared references deduplicate, repeated/unexpected executions block and retries remain separate work evidence (SPEC-029). Required missing/failed/blocked/NOT RUN evidence prevents acceptance. Record actual output, UTC, source/build/profile/policy/tool/fixture/target hashes, run/attempt, reviewer and raw evidence; verification and intended-use validation separate. Conditional/deferred scope is not required for alpha unless separately approved and enrolled. No test was executed; implementation remains BLOCKED pending tool and isolation qualification.

### HAM-SPEC-INT-035 - Verified embedded host library graph

Copyright 2026 Frederick Bloom. AGPL-3.0-only.

Class: spec
Version: 0.0.2
Status: active 0.0.2 design contract; qualification NOT RUN.
Scope: Alpha.

#### Contract

Native Rust libraries preferred, justified embedded standard WASM cells with pinned source/build provenance, versioned interface and validated dependency DAG. Stage then atomically select; native replacement via whole executable update/restart.

Design trace seeds: D-11 REC-T20. Exact limits, fixture values and feature enrollment not yet approved remain explicit prerequisites, not invented results.

New scoped ownership node from Draft003 acceptance/design gaps; no additional game/release scope.


#### Embedded registry and lifecycle

One native executable per supported target contains its approved Rust host libraries and any explicitly justified standard WASM cells; the same logical cell/profile registry describes browser export. No 0.0.2 external library pack, arbitrary shared-object loader, runtime native extension or guest-cartridge dependency loader. Trusted native Rust is part of the host trust boundary and has OS API access through approved adapters; it is not falsely called a guest sandbox. WASM library cells, including first-party cells, independently pass standard validation and profile checks before initialization.

Registry manifest semantic fields: logical cell ID and version, target/profile/interface ranges, source/build/toolchain provenance, exact embedded-byte digest (or qualified native build identity), declared imports/exports, required capabilities, edges to specific compatible dependencies, init/stop and fault behavior, and trust/approval references. Freeze representation, digest/signature policy and compatibility policy at G6 after actual G5 host use. Derive deterministic topological initialization order; reject missing, duplicate, cyclic or ambiguous dependency nodes and mismatched profile/digest/ABI/capability. Verify recursively before making a candidate eligible; initialization effects stay private until commit.

State: active generation -> candidate staged/verified -> initialized -> atomic activation at a safe boundary -> prior generation retired. A candidate failure (bad bytes, policy denial, init exception, cap exhaustion) must leave the still-authorized prior generation and live state unchanged; if active authorization is revoked with no eligible replacement, stop affected execution and fail closed. Native binary replacement requires qualified whole-executable upgrade/restart, never in-process arbitrary native code replacement. Browser verification must apply to the exact exported bytes and explicitly authorized offline manifest, not merely same-origin delivery. Record candidate/active identity, ordered dependency resolution, policy, target and activation/rollback receipt. Test A depends on B -> B initializes before A; A/B cycle, missing B, mismatched version, import denial, failed B/A init, stale permission and replacement scenario; no partial publication or unqualified healthy-state claim.

#### Embedded acceptance suite

| Case | Input and action | Expected output | Verification | Validation | Status |
|---|---|---|---|---|---|
| HAM-SPEC-INT-035-POS | Load valid declared registry and comparable logical cells. | Verified graph and generation; no external library pack. | Independent reviewer observes exact fixture/input, target/build, raw output/state/diagnostic and compares with expected; record run identity and evidence. | Independent player or maintainer exercises the stated positive use case and confirms actual outcome, not only a log. | NOT RUN |
| HAM-SPEC-INT-035-NEG | Cycle, duplicate, bad digest/signature/import/ABI or revoked cell. | Reject; previous still-authorized graph or fail closed. | Independent reviewer observes exact fixture/input, target/build, raw output/state/diagnostic and compares with expected; record run identity and evidence. | Independent intended user observes safe denial or failure, preserved state/artifact as applicable and actionable recovery. | NOT RUN |
| HAM-SPEC-INT-035-EDGE | Init/resource failure after staging. | No partial activation. | Independent reviewer observes exact fixture/input, target/build, raw output/state/diagnostic and compares with expected; record run identity and evidence. | Independent intended user exercises the named boundary and observes documented result and limitation. | NOT RUN |

#### Trace links

Primary parent: [HAM-FEAT-01](strategies/HAM-STRAT-01-PortableUniversalGameEngineAndSafeCartridgeEcosystem/motivators/HAM-MOTI-01-CommonPortableEngine/drivers/HAM-DRIV-01-FragmentedDevices/features/HAM-FEAT-01-UniversalCabinet/UniversalCabinet.feat-0.0.2.md).

Owned children:
- None.

Explicit execution prerequisites:
- None additional.

Inherited cross-references (impact only):
- None.

#### Regression and evidence

Run this node own suite and enrolled child/dependency suites; unique expected case/vector/revision/build/target/fixture leaf per qualification run counted once; shared references deduplicate, repeated/unexpected executions block and retries remain separate work evidence (SPEC-029). Required missing/failed/blocked/NOT RUN evidence prevents acceptance. Record actual output, UTC, source/build/profile/policy/tool/fixture/target hashes, run/attempt, reviewer and raw evidence; verification and intended-use validation separate. Conditional/deferred scope is not required for alpha unless separately approved and enrolled. No test was executed; implementation remains BLOCKED pending tool and isolation qualification.

### HAM-MOTI-05 - Safe cartridge ecosystem

Copyright 2026 Frederick Bloom. AGPL-3.0-only.

Class: moti
Version: 0.0.2
Status: active 0.0.2 design contract; qualification NOT RUN.
Scope: Alpha.

#### Contract

Treat source/manifest/assets as untrusted; independently gate compilation and load against exact reviewed identities and bounded capabilities.

Design trace seeds: REC-T11 REC-T12 REC-T13 REC-T14. Exact limits, fixture values and feature enrollment not yet approved remain explicit prerequisites, not invented results.

Reconciles existing 0.0.1 ID and its two existing case IDs. Prior title: HAM-MOTI-05 - safe cartridge ecosystem. Historical path retained in Git history; 0.0.2 supersedes active revision.

#### Embedded acceptance suite

| Case | Input and action | Expected output | Verification | Validation | Status |
|---|---|---|---|---|---|
| HAM-MOTI-05-POS | Review and admit known source and rights, compile/load and run allowed effects. | Only declared imports and exact identities succeed. | Independent reviewer checks composed evidence and exact expected result, plus own case distinct from enrolled child/dependency runs. | Independent player or maintainer exercises the stated positive use case and confirms actual outcome, not only a log. | NOT RUN |
| HAM-MOTI-05-NEG | Alter asset, include native/compiled payload or disallowed capability. | Admission denied before execution or state mutation. | Independent reviewer checks composed evidence and exact expected result, plus own case distinct from enrolled child/dependency runs. | Independent intended user observes safe denial or failure, preserved state/artifact as applicable and actionable recovery. | NOT RUN |
| HAM-MOTI-05-EDGE | Cache entry expired. | Recompile/verify rather than trust stale cache. | Independent reviewer checks composed evidence and exact expected result, plus own case distinct from enrolled child/dependency runs. | Independent intended user exercises the named boundary and observes documented result and limitation. | NOT RUN |

#### Trace links

Primary parent: [HAM-STRAT-01](strategies/HAM-STRAT-01-PortableUniversalGameEngineAndSafeCartridgeEcosystem/PortableUniversalGameEngineAndSafeCartridgeEcosystem.strat-0.0.2.md).

Owned children:
- [HAM-DRIV-05](strategies/HAM-STRAT-01-PortableUniversalGameEngineAndSafeCartridgeEcosystem/motivators/HAM-MOTI-05-SafeCartridgeEcosystem/drivers/HAM-DRIV-05-UntrustedInputsAndPackages/UntrustedInputsAndPackages.driv-0.0.2.md)

Explicit execution prerequisites:
- None additional.

Inherited cross-references (impact only):
- None.

#### Regression and evidence

Run this node own suite and enrolled child/dependency suites; unique expected case/vector/revision/build/target/fixture leaf per qualification run counted once; shared references deduplicate, repeated/unexpected executions block and retries remain separate work evidence (SPEC-029). Required missing/failed/blocked/NOT RUN evidence prevents acceptance. Record actual output, UTC, source/build/profile/policy/tool/fixture/target hashes, run/attempt, reviewer and raw evidence; verification and intended-use validation separate. Conditional/deferred scope is not required for alpha unless separately approved and enrolled. No test was executed; implementation remains BLOCKED pending tool and isolation qualification.

### HAM-DRIV-05 - Untrusted inputs and packages

Copyright 2026 Frederick Bloom. AGPL-3.0-only.

Class: driv
Version: 0.0.2
Status: active 0.0.2 design contract; qualification NOT RUN.
Scope: Alpha.

#### Contract

Mitigate execution and rights compromise via bounded review/compile/load admission.

Design trace seeds: REC-T13 REC-T14. Exact limits, fixture values and feature enrollment not yet approved remain explicit prerequisites, not invented results.

Reconciles existing 0.0.1 ID and its two existing case IDs. Prior title: HAM-DRIV-05 - untrusted inputs and packages. Historical path retained in Git history; 0.0.2 supersedes active revision.

#### Embedded acceptance suite

| Case | Input and action | Expected output | Verification | Validation | Status |
|---|---|---|---|---|---|
| HAM-DRIV-05-POS | Admit exact reviewed source/profile. | Declared effects only. | Independent reviewer checks composed evidence and exact expected result, plus own case distinct from enrolled child/dependency runs. | Independent player or maintainer exercises the stated positive use case and confirms actual outcome, not only a log. | NOT RUN |
| HAM-DRIV-05-NEG | Tamper package/root/import or add native code. | Deny before execution. | Independent reviewer checks composed evidence and exact expected result, plus own case distinct from enrolled child/dependency runs. | Independent intended user observes safe denial or failure, preserved state/artifact as applicable and actionable recovery. | NOT RUN |
| HAM-DRIV-05-EDGE | Valid cache but revoked policy. | Deny; cache not trust override. | Independent reviewer checks composed evidence and exact expected result, plus own case distinct from enrolled child/dependency runs. | Independent intended user exercises the named boundary and observes documented result and limitation. | NOT RUN |

#### Trace links

Primary parent: [HAM-MOTI-05](strategies/HAM-STRAT-01-PortableUniversalGameEngineAndSafeCartridgeEcosystem/motivators/HAM-MOTI-05-SafeCartridgeEcosystem/SafeCartridgeEcosystem.moti-0.0.2.md).

Owned children:
- [HAM-FEAT-06](strategies/HAM-STRAT-01-PortableUniversalGameEngineAndSafeCartridgeEcosystem/motivators/HAM-MOTI-05-SafeCartridgeEcosystem/drivers/HAM-DRIV-05-UntrustedInputsAndPackages/features/HAM-FEAT-06-CartridgesAndHgl/CartridgesAndHgl.feat-0.0.2.md)
- [HAM-FEAT-07](strategies/HAM-STRAT-01-PortableUniversalGameEngineAndSafeCartridgeEcosystem/motivators/HAM-MOTI-05-SafeCartridgeEcosystem/drivers/HAM-DRIV-05-UntrustedInputsAndPackages/features/HAM-FEAT-07-ContentAndTechnicalSecurity/ContentAndTechnicalSecurity.feat-0.0.2.md)

Explicit execution prerequisites:
- None additional.

Inherited cross-references (impact only):
- [HAM-FEAT-08](strategies/HAM-STRAT-03-SelfContainedKnowledgeDistributionRebuildAndRecovery/motivators/HAM-MOTI-06-Reproducibility/drivers/HAM-DRIV-06-LostCodeContext/features/HAM-FEAT-08-UnifiedTooling/UnifiedTooling.feat-0.0.2.md)

#### Regression and evidence

Run this node own suite and enrolled child/dependency suites; unique expected case/vector/revision/build/target/fixture leaf per qualification run counted once; shared references deduplicate, repeated/unexpected executions block and retries remain separate work evidence (SPEC-029). Required missing/failed/blocked/NOT RUN evidence prevents acceptance. Record actual output, UTC, source/build/profile/policy/tool/fixture/target hashes, run/attempt, reviewer and raw evidence; verification and intended-use validation separate. Conditional/deferred scope is not required for alpha unless separately approved and enrolled. No test was executed; implementation remains BLOCKED pending tool and isolation qualification.

### HAM-FEAT-06 - Source-only cartridges and HGL

Copyright 2026 Frederick Bloom. AGPL-3.0-only.

Class: feat
Version: 0.0.2
Status: active 0.0.2 design contract; qualification NOT RUN.
Scope: Alpha.

#### Contract

HGL source/manifest/lawful nonexecutable assets, standard WASM compile at load, independent validator and bounded host-only cache; ABI after G5, no custom VM or distributed executable.

Design trace seeds: D-03 D-07 REC-T11 REC-T12 REC-T13 REC-T14 REC-T15a. Exact limits, fixture values and feature enrollment not yet approved remain explicit prerequisites, not invented results.

Reconciles existing 0.0.1 ID and its two existing case IDs. Prior title: HAM-FEAT-06 - cartridges and HGL. Historical path retained in Git history; 0.0.2 supersedes active revision.

#### Embedded acceptance suite

| Case | Input and action | Expected output | Verification | Validation | Status |
|---|---|---|---|---|---|
| HAM-FEAT-06-POS | After G5/G6 admit HGL version and replay both targets. | Exact source-only archive and canonical replay. | Independent reviewer checks composed evidence and exact expected result, plus own case distinct from enrolled child/dependency runs. | Independent player or maintainer exercises the stated positive use case and confirms actual outcome, not only a log. | NOT RUN |
| HAM-FEAT-06-NEG | Supplied native/WASM member, unknown import, stale cache policy. | Deny before execution. | Independent reviewer checks composed evidence and exact expected result, plus own case distinct from enrolled child/dependency runs. | Independent intended user observes safe denial or failure, preserved state/artifact as applicable and actionable recovery. | NOT RUN |
| HAM-FEAT-06-EDGE | Cache expiry/compiler change. | Recompile/verify; no bypass. | Independent reviewer checks composed evidence and exact expected result, plus own case distinct from enrolled child/dependency runs. | Independent intended user exercises the named boundary and observes documented result and limitation. | NOT RUN |

#### Trace links

Primary parent: [HAM-DRIV-05](strategies/HAM-STRAT-01-PortableUniversalGameEngineAndSafeCartridgeEcosystem/motivators/HAM-MOTI-05-SafeCartridgeEcosystem/drivers/HAM-DRIV-05-UntrustedInputsAndPackages/UntrustedInputsAndPackages.driv-0.0.2.md).

Owned children:
- [HAM-SPEC-INT-014](strategies/HAM-STRAT-01-PortableUniversalGameEngineAndSafeCartridgeEcosystem/motivators/HAM-MOTI-05-SafeCartridgeEcosystem/drivers/HAM-DRIV-05-UntrustedInputsAndPackages/features/HAM-FEAT-06-CartridgesAndHgl/specifications/HAM-SPEC-INT-014-HglSourceCompilesReproducibly/HglSourceCompilesReproducibly.spec-0.0.2.md)
- [HAM-SPEC-INT-015](strategies/HAM-STRAT-01-PortableUniversalGameEngineAndSafeCartridgeEcosystem/motivators/HAM-MOTI-05-SafeCartridgeEcosystem/drivers/HAM-DRIV-05-UntrustedInputsAndPackages/features/HAM-FEAT-06-CartridgesAndHgl/specifications/HAM-SPEC-INT-015-StandardWasmModuleValidationAndSandbox/StandardWasmModuleValidationAndSandbox.spec-0.0.2.md)
- [HAM-SPEC-INT-016](strategies/HAM-STRAT-01-PortableUniversalGameEngineAndSafeCartridgeEcosystem/motivators/HAM-MOTI-05-SafeCartridgeEcosystem/drivers/HAM-DRIV-05-UntrustedInputsAndPackages/features/HAM-FEAT-06-CartridgesAndHgl/specifications/HAM-SPEC-INT-016-CanonicalArchiveAndManifestRoundTrip/CanonicalArchiveAndManifestRoundTrip.spec-0.0.2.md)
- [HAM-SPEC-INT-017](strategies/HAM-STRAT-01-PortableUniversalGameEngineAndSafeCartridgeEcosystem/motivators/HAM-MOTI-05-SafeCartridgeEcosystem/drivers/HAM-DRIV-05-UntrustedInputsAndPackages/features/HAM-FEAT-06-CartridgesAndHgl/specifications/HAM-SPEC-INT-017-NativePersistentInstallAndOfflineBrowserImport/NativePersistentInstallAndOfflineBrowserImport.spec-0.0.2.md)
- [HAM-SPEC-INT-036](strategies/HAM-STRAT-01-PortableUniversalGameEngineAndSafeCartridgeEcosystem/motivators/HAM-MOTI-05-SafeCartridgeEcosystem/drivers/HAM-DRIV-05-UntrustedInputsAndPackages/features/HAM-FEAT-06-CartridgesAndHgl/specifications/HAM-SPEC-INT-036-RuntimeDerivedAbiAndCapabilityProfile/RuntimeDerivedAbiAndCapabilityProfile.spec-0.0.2.md)
- [HAM-SPEC-INT-048](strategies/HAM-STRAT-01-PortableUniversalGameEngineAndSafeCartridgeEcosystem/motivators/HAM-MOTI-05-SafeCartridgeEcosystem/drivers/HAM-DRIV-05-UntrustedInputsAndPackages/features/HAM-FEAT-06-CartridgesAndHgl/specifications/HAM-SPEC-INT-048-FirstHglCartridgeMatchesDirectHost/FirstHglCartridgeMatchesDirectHost.spec-0.0.2.md)
- [HAM-SPEC-INT-049](strategies/HAM-STRAT-01-PortableUniversalGameEngineAndSafeCartridgeEcosystem/motivators/HAM-MOTI-05-SafeCartridgeEcosystem/drivers/HAM-DRIV-05-UntrustedInputsAndPackages/features/HAM-FEAT-06-CartridgesAndHgl/specifications/HAM-SPEC-INT-049-BoundedHostDerivedWasmCache/BoundedHostDerivedWasmCache.spec-0.0.2.md)

Explicit execution prerequisites:
- None additional.

Inherited cross-references (impact only):
- None.

#### Regression and evidence

Run this node own suite and enrolled child/dependency suites; unique expected case/vector/revision/build/target/fixture leaf per qualification run counted once; shared references deduplicate, repeated/unexpected executions block and retries remain separate work evidence (SPEC-029). Required missing/failed/blocked/NOT RUN evidence prevents acceptance. Record actual output, UTC, source/build/profile/policy/tool/fixture/target hashes, run/attempt, reviewer and raw evidence; verification and intended-use validation separate. Conditional/deferred scope is not required for alpha unless separately approved and enrolled. No test was executed; implementation remains BLOCKED pending tool and isolation qualification.

### HAM-SPEC-INT-014 - HGL compiles reproducibly to standard WASM

Copyright 2026 Frederick Bloom. AGPL-3.0-only.

Class: spec
Version: 0.0.2
Status: active 0.0.2 design contract; qualification NOT RUN.
Scope: Alpha.

#### Contract

After G5/G6 approved HGL grammar/ABI, exact source/modules/compiler/profile/flags generate deterministic standard WASM and exact source-map identity; source remains authoritative.

Design trace seeds: REC-T12 D-03. Exact limits, fixture values and feature enrollment not yet approved remain explicit prerequisites, not invented results.

Reconciles existing 0.0.1 ID and its two existing case IDs. Prior title: HAM-SPEC-INT-014 - HGL source compiles reproducibly. Historical path retained in Git history; 0.0.2 supersedes active revision.


#### Authoritative source and mapping

HGL source is authoritative; only a host-derived standard WASM module can execute after approval. G6 freezes grammar, module/import resolution, type/effect rules, diagnostics and supported language version using actual G5 observations; no guessed syntax or custom VM. Compile exact selected source inventory, HGL/host compiler build, feature flags and interface/profile versions. Replay on qualified target, compare canonical module bytes/digest under the frozen deterministic compiler settings, and use an independent standard module validator. Source-map identity binds source path and exact digest, source span and emitted module/function/instruction location, compiler/flags and module digest. IDE/debugger must not accept a stale or mismatched source map. Define encoding and diagnostics schema with grammar approval; preserve source span/reason even on failure and never emit an admitted executable for malformed or incompatible input. Load-time compiling is separate from trusted native engine's possible ephemeral CPU JIT; no compiler-JIT CPU output enters the cartridge.

#### Embedded acceptance suite

| Case | Input and action | Expected output | Verification | Validation | Status |
|---|---|---|---|---|---|
| HAM-SPEC-INT-014-POS | Compile pinned valid source twice independently on qualified compiler targets. | Same module bytes/hash and source-map binding; standard independent validator accepts. | Independent reviewer observes exact fixture/input, target/build, raw output/state/diagnostic and compares with expected; record run identity and evidence. | Independent player or maintainer exercises the stated positive use case and confirms actual outcome, not only a log. | NOT RUN |
| HAM-SPEC-INT-014-NEG | Malformed HGL, import or incompatible profile. | Source-scoped typed diagnostic; no executable admission. | Independent reviewer observes exact fixture/input, target/build, raw output/state/diagnostic and compares with expected; record run identity and evidence. | Independent intended user observes safe denial or failure, preserved state/artifact as applicable and actionable recovery. | NOT RUN |
| HAM-SPEC-INT-014-EDGE | Valid source at approved resource bound. | Compile within bound, exact output or documented bounded failure. | Independent reviewer observes exact fixture/input, target/build, raw output/state/diagnostic and compares with expected; record run identity and evidence. | Independent intended user exercises the named boundary and observes documented result and limitation. | NOT RUN |

#### Trace links

Primary parent: [HAM-FEAT-06](strategies/HAM-STRAT-01-PortableUniversalGameEngineAndSafeCartridgeEcosystem/motivators/HAM-MOTI-05-SafeCartridgeEcosystem/drivers/HAM-DRIV-05-UntrustedInputsAndPackages/features/HAM-FEAT-06-CartridgesAndHgl/CartridgesAndHgl.feat-0.0.2.md).

Owned children:
- None.

Explicit execution prerequisites:
- [HAM-SPEC-INT-036](strategies/HAM-STRAT-01-PortableUniversalGameEngineAndSafeCartridgeEcosystem/motivators/HAM-MOTI-05-SafeCartridgeEcosystem/drivers/HAM-DRIV-05-UntrustedInputsAndPackages/features/HAM-FEAT-06-CartridgesAndHgl/specifications/HAM-SPEC-INT-036-RuntimeDerivedAbiAndCapabilityProfile/RuntimeDerivedAbiAndCapabilityProfile.spec-0.0.2.md)

Inherited cross-references (impact only):
- None.

#### Regression and evidence

Run this node own suite and enrolled child/dependency suites; unique expected case/vector/revision/build/target/fixture leaf per qualification run counted once; shared references deduplicate, repeated/unexpected executions block and retries remain separate work evidence (SPEC-029). Required missing/failed/blocked/NOT RUN evidence prevents acceptance. Record actual output, UTC, source/build/profile/policy/tool/fixture/target hashes, run/attempt, reviewer and raw evidence; verification and intended-use validation separate. Conditional/deferred scope is not required for alpha unless separately approved and enrolled. No test was executed; implementation remains BLOCKED pending tool and isolation qualification.

### HAM-SPEC-INT-015 - Standard WASM module validation and sandbox

Copyright 2026 Frederick Bloom. AGPL-3.0-only.

Class: spec
Version: 0.0.2
Status: active 0.0.2 design contract; qualification NOT RUN.
Scope: Alpha.

#### Contract

Independently decode/validate standard WASM derived by trusted compiler at load; enforce declared imports, memory/table/time/instruction and effects limits in native and browser host; never admit precompiled cartridge code.

Design trace seeds: REC-T12 REC-T14. Exact limits, fixture values and feature enrollment not yet approved remain explicit prerequisites, not invented results.

Reconciles existing 0.0.1 ID and its two existing case IDs. Prior title: HAM-SPEC-INT-015 - VM validates portable bytecode. Historical path retained in Git history; 0.0.2 supersedes active revision.


#### Independent execution policy

Independently decode the exact compiled standard WASM bytes; validate format, types, indexes, import/export signatures, memory/table bounds, feature set and approved profile before instantiation. Only enumerated capability-scoped host imports are permitted; deny unknown modules/imports and ambient WASI, filesystem, network, clock or raw device access. Approve native engine and browser policy separately; portable browser WebAssembly does not imply a shared native fuel counter. Qualify bounded instrumentation/cooperative accounting, hard memory/host-effect bounds and watchdog cancellation with actual target evidence. If a browser cannot enforce an approved bound, deny that capability or target; no fail-open equivalence claim.

Stage effects in a transaction until the host commits an eligible tick. Structural/typing/capability denial, malformed address/length, OOB, resource exhaustion, timeout or cancellation cannot expose neighboring state or leave partial committed tick/effects. Retain exact trap/denial category, module/profile/host and last committed state identity. Test known allowed import and bounded effects, undeclared import, malformed typed module, invalid index/offset, memory limit and limit+1, nonterminating/timeout fixture, host effect quota and no partial state/audio/save publication. Browser and native admission receipts are independent; engine selection and numeric enforcement bounds require measured qualified evidence.

#### Embedded acceptance suite

| Case | Input and action | Expected output | Verification | Validation | Status |
|---|---|---|---|---|---|
| HAM-SPEC-INT-015-POS | Trusted compiled module with allowed imports executes declared effect in both hosts. | Expected state/effect and bounded resources with separate validation evidence. | Independent reviewer observes exact fixture/input, target/build, raw output/state/diagnostic and compares with expected; record run identity and evidence. | Independent player or maintainer exercises the stated positive use case and confirms actual outcome, not only a log. | NOT RUN |
| HAM-SPEC-INT-015-NEG | Malformed module, unknown ambient import, OOB access or exhausted fuel/time. | Reject/trap/cancel with exact diagnostic; no partial commit or escape. | Independent reviewer observes exact fixture/input, target/build, raw output/state/diagnostic and compares with expected; record run identity and evidence. | Independent intended user observes safe denial or failure, preserved state/artifact as applicable and actionable recovery. | NOT RUN |
| HAM-SPEC-INT-015-EDGE | Limit just reached, next operation exceeds. | Boundary handling bounded; previously committed state retained. | Independent reviewer observes exact fixture/input, target/build, raw output/state/diagnostic and compares with expected; record run identity and evidence. | Independent intended user exercises the named boundary and observes documented result and limitation. | NOT RUN |

#### Trace links

Primary parent: [HAM-FEAT-06](strategies/HAM-STRAT-01-PortableUniversalGameEngineAndSafeCartridgeEcosystem/motivators/HAM-MOTI-05-SafeCartridgeEcosystem/drivers/HAM-DRIV-05-UntrustedInputsAndPackages/features/HAM-FEAT-06-CartridgesAndHgl/CartridgesAndHgl.feat-0.0.2.md).

Owned children:
- None.

Explicit execution prerequisites:
- [HAM-SPEC-INT-014](strategies/HAM-STRAT-01-PortableUniversalGameEngineAndSafeCartridgeEcosystem/motivators/HAM-MOTI-05-SafeCartridgeEcosystem/drivers/HAM-DRIV-05-UntrustedInputsAndPackages/features/HAM-FEAT-06-CartridgesAndHgl/specifications/HAM-SPEC-INT-014-HglSourceCompilesReproducibly/HglSourceCompilesReproducibly.spec-0.0.2.md)

Inherited cross-references (impact only):
- None.

#### Regression and evidence

Run this node own suite and enrolled child/dependency suites; unique expected case/vector/revision/build/target/fixture leaf per qualification run counted once; shared references deduplicate, repeated/unexpected executions block and retries remain separate work evidence (SPEC-029). Required missing/failed/blocked/NOT RUN evidence prevents acceptance. Record actual output, UTC, source/build/profile/policy/tool/fixture/target hashes, run/attempt, reviewer and raw evidence; verification and intended-use validation separate. Conditional/deferred scope is not required for alpha unless separately approved and enrolled. No test was executed; implementation remains BLOCKED pending tool and isolation qualification.

### HAM-SPEC-INT-016 - Canonical source-only archive round trip

Copyright 2026 Frederick Bloom. AGPL-3.0-only.

Class: spec
Version: 0.0.2
Status: active 0.0.2 design contract; qualification NOT RUN.
Scope: Alpha.

#### Contract

Archive MUST roundtrip HGL source, manifest and declared nonexecutable authorized assets deterministically; no supplied WASM/native/script executable or undeclared resources.

Design trace seeds: REC-T13. Exact limits, fixture values and feature enrollment not yet approved remain explicit prerequisites, not invented results.

Reconciles existing 0.0.1 ID and its two existing case IDs. Prior title: HAM-SPEC-INT-016 - Canonical archive and manifest round trip. Historical path retained in Git history; 0.0.2 supersedes active revision.


#### Package admission and round-trip contract

A cartridge is an inert, bounded source-and-assets archive, not a binary distribution. Canonical tar/gzip packaging is the intended format; exact format version, canonical manifest serialization and archive profile must be approved before coding. The semantic manifest must provide unique cartridge ID and version, format/schema and HGL compatibility, source entry path, enumerated source/assets with canonical relative logical paths, kinds, lengths and cryptographic digests, profile/capability request, supported local-player/render/settings policy, source/provenance/rights/rating and review references. Specify digest/signature binding and canonical encoding (member order, text normalization policy, timestamp/ownership/mode/header metadata and compression header) as a versioned profile; no implied frozen schema yet.

Open once into private bounded staging. Validate compressed input bytes, expanded bytes, member length, count, path depth, compression ratio and declared inventory before admission. Reject absolute/traversal paths, unsafe path normalization, duplicate/case-colliding names, symlinks/hardlinks, special entries, unexpected/omitted members, invalid encoding/digests and unapproved executable content (including precompiled WASM, native executable or external scripts). Never execute content while classifying. Bounds and collision policy must be tested on native and browser before freezing. Source-only is invariant even for first-party/examples; host library cells are not cartridge members. No implicit retrieval of external code or dependencies.

Fixture: one HGL entry and optional image asset with declared size and digest. Pack twice under the same approved canonical profile; unpack into separate fresh private directories; compare full member inventory, order/canonical archive digests and exact source/asset bytes independently. Mutate one byte or add an unlisted member, a symlink, a duplicate logical path, a forbidden binary, or an expanded-size cap +1 member. Each must reject with the specified reason before review/compile/load; no target promotion, no overwrite and cleanup of staging. Empty optional inventory is accepted only when the approved manifest schema allows it. Test exact-bound and limit+1 vectors for each numeric cap; actual limits remain owner-approved decisions after evidence.

#### Embedded acceptance suite

| Case | Input and action | Expected output | Verification | Validation | Status |
|---|---|---|---|---|---|
| HAM-SPEC-INT-016-POS | Pack and unpack clean exact source fixture twice. | Exact canonical manifest/inventory/rights and independent byte comparisons. | Independent reviewer observes exact fixture/input, target/build, raw output/state/diagnostic and compares with expected; record run identity and evidence. | Independent player or maintainer exercises the stated positive use case and confirms actual outcome, not only a log. | NOT RUN |
| HAM-SPEC-INT-016-NEG | Include forbidden executable, undeclared or tampered content. | Reject; original/target unchanged. | Independent reviewer observes exact fixture/input, target/build, raw output/state/diagnostic and compares with expected; record run identity and evidence. | Independent intended user observes safe denial or failure, preserved state/artifact as applicable and actionable recovery. | NOT RUN |
| HAM-SPEC-INT-016-EDGE | Empty optional resource list. | Valid only when manifest permits; canonical inventory exact. | Independent reviewer observes exact fixture/input, target/build, raw output/state/diagnostic and compares with expected; record run identity and evidence. | Independent intended user exercises the named boundary and observes documented result and limitation. | NOT RUN |

#### Trace links

Primary parent: [HAM-FEAT-06](strategies/HAM-STRAT-01-PortableUniversalGameEngineAndSafeCartridgeEcosystem/motivators/HAM-MOTI-05-SafeCartridgeEcosystem/drivers/HAM-DRIV-05-UntrustedInputsAndPackages/features/HAM-FEAT-06-CartridgesAndHgl/CartridgesAndHgl.feat-0.0.2.md).

Owned children:
- None.

Explicit execution prerequisites:
- None additional.

Inherited cross-references (impact only):
- None.

#### Regression and evidence

Run this node own suite and enrolled child/dependency suites; unique expected case/vector/revision/build/target/fixture leaf per qualification run counted once; shared references deduplicate, repeated/unexpected executions block and retries remain separate work evidence (SPEC-029). Required missing/failed/blocked/NOT RUN evidence prevents acceptance. Record actual output, UTC, source/build/profile/policy/tool/fixture/target hashes, run/attempt, reviewer and raw evidence; verification and intended-use validation separate. Conditional/deferred scope is not required for alpha unless separately approved and enrolled. No test was executed; implementation remains BLOCKED pending tool and isolation qualification.

### HAM-SPEC-INT-017 - Native persistent install and browser import

Copyright 2026 Frederick Bloom. AGPL-3.0-only.

Class: spec
Version: 0.0.2
Status: active 0.0.2 design contract; qualification NOT RUN.
Scope: Alpha.

#### Contract

Explicit native install and browser user-selected offline import MUST verify exact package and commit local registry transaction, preserve old state on failure; no browser ambient native roots.

Design trace seeds: REC-T13 REC-T21. Exact limits, fixture values and feature enrollment not yet approved remain explicit prerequisites, not invented results.

Reconciles existing 0.0.1 ID and its two existing case IDs. Prior title: HAM-SPEC-INT-017 - Native persistent install and offline browser import. Historical path retained in Git history; 0.0.2 supersedes active revision.

#### Embedded acceptance suite

| Case | Input and action | Expected output | Verification | Validation | Status |
|---|---|---|---|---|---|
| HAM-SPEC-INT-017-POS | Install approved package native and import same source in browser; restart offline. | Exact ID/version/digest and local replay available. | Independent reviewer observes exact fixture/input, target/build, raw output/state/diagnostic and compares with expected; record run identity and evidence. | Independent player or maintainer exercises the stated positive use case and confirms actual outcome, not only a log. | NOT RUN |
| HAM-SPEC-INT-017-NEG | Corrupt source or quota/permission failure. | Deny transaction retaining previous registry. | Independent reviewer observes exact fixture/input, target/build, raw output/state/diagnostic and compares with expected; record run identity and evidence. | Independent intended user observes safe denial or failure, preserved state/artifact as applicable and actionable recovery. | NOT RUN |
| HAM-SPEC-INT-017-EDGE | Dry-run install. | Reports intended change without writes. | Independent reviewer observes exact fixture/input, target/build, raw output/state/diagnostic and compares with expected; record run identity and evidence. | Independent intended user exercises the named boundary and observes documented result and limitation. | NOT RUN |

#### Trace links

Primary parent: [HAM-FEAT-06](strategies/HAM-STRAT-01-PortableUniversalGameEngineAndSafeCartridgeEcosystem/motivators/HAM-MOTI-05-SafeCartridgeEcosystem/drivers/HAM-DRIV-05-UntrustedInputsAndPackages/features/HAM-FEAT-06-CartridgesAndHgl/CartridgesAndHgl.feat-0.0.2.md).

Owned children:
- None.

Explicit execution prerequisites:
- None additional.

Inherited cross-references (impact only):
- None.

#### Regression and evidence

Run this node own suite and enrolled child/dependency suites; unique expected case/vector/revision/build/target/fixture leaf per qualification run counted once; shared references deduplicate, repeated/unexpected executions block and retries remain separate work evidence (SPEC-029). Required missing/failed/blocked/NOT RUN evidence prevents acceptance. Record actual output, UTC, source/build/profile/policy/tool/fixture/target hashes, run/attempt, reviewer and raw evidence; verification and intended-use validation separate. Conditional/deferred scope is not required for alpha unless separately approved and enrolled. No test was executed; implementation remains BLOCKED pending tool and isolation qualification.

### HAM-SPEC-INT-036 - Runtime-derived ABI and capability profile

Copyright 2026 Frederick Bloom. AGPL-3.0-only.

Class: spec
Version: 0.0.2
Status: active 0.0.2 design contract; qualification NOT RUN.
Scope: Alpha.

#### Contract

No final ABI/HGL before complete G5; then approve typed imports/lifecycle/cost/effect/failure and version profiles, independent standard WASM validation; no ambient file/network/clock/device or cross-game effects.

Design trace seeds: D-04 REC-T11. Exact limits, fixture values and feature enrollment not yet approved remain explicit prerequisites, not invented results.

New scoped ownership node from Draft003 acceptance/design gaps; no additional game/release scope.


#### G5-to-G6 capability and interface deliverable

Freeze no ABI before full direct-host reference use passes G5. Construct the G6 interface matrix from actual observed calls in game tick/update, render modes, input actions, audio, settings/save and lifecycle/error paths. Each entry must name logical library/profile and compatible version range, typed arguments/result/errors and numeric encoding, ownership/memory limits, allowed caller and capability, explicit effects (including write/save authorization), bounded cost, ordering/async semantics and cancellation. Also define lifecycle/capability negotiation and unsupported-version behavior. Runtime facilities are mediated host abstractions, not ambient filesystem/network/device/clock access. IDs, wire encodings, actual profile names, WASM features and typed import signatures are owner-reviewed after discovery, not invented here.

Use the same qualified profile and guest logical action fixture on native and browser. Independent verifier maps every actual import/export and effect to an approved matrix entry and compares canonical state/actions/results, ignoring only separately approved target representation differences. Missing/unknown import, incompatible interface, call beyond grant, malformed pointer/length or limit exceed must deny/trap/cancel with no unauthorized effect or committed partial state. Profile compatibility requires a tested range and exact resolved version; no silently selected incompatible fallback. Record compiler, ABI/profile digest, host build, policy and module identities in the load receipt.

#### Embedded acceptance suite

| Case | Input and action | Expected output | Verification | Validation | Status |
|---|---|---|---|---|---|
| HAM-SPEC-INT-036-POS | After G5 derive approved ABI from actual reference and run same profile on both targets. | Measured contract and equal logical behavior within limits. | Independent reviewer observes exact fixture/input, target/build, raw output/state/diagnostic and compares with expected; record run identity and evidence. | Independent player or maintainer exercises the stated positive use case and confirms actual outcome, not only a log. | NOT RUN |
| HAM-SPEC-INT-036-NEG | Freeze before G5 or unknown import/version. | Block freeze/admission; no unauthorized effect. | Independent reviewer observes exact fixture/input, target/build, raw output/state/diagnostic and compares with expected; record run identity and evidence. | Independent intended user observes safe denial or failure, preserved state/artifact as applicable and actionable recovery. | NOT RUN |
| HAM-SPEC-INT-036-EDGE | Requested cap above host hard limit. | Deny; no privilege expansion. | Independent reviewer observes exact fixture/input, target/build, raw output/state/diagnostic and compares with expected; record run identity and evidence. | Independent intended user exercises the named boundary and observes documented result and limitation. | NOT RUN |

#### Trace links

Primary parent: [HAM-FEAT-06](strategies/HAM-STRAT-01-PortableUniversalGameEngineAndSafeCartridgeEcosystem/motivators/HAM-MOTI-05-SafeCartridgeEcosystem/drivers/HAM-DRIV-05-UntrustedInputsAndPackages/features/HAM-FEAT-06-CartridgesAndHgl/CartridgesAndHgl.feat-0.0.2.md).

Owned children:
- None.

Explicit execution prerequisites:
- [HAM-SPEC-INT-040](strategies/HAM-STRAT-02-PlayerFreedomAdaptivePresentationAccessibilityOfflineAndLocalMult/motivators/HAM-MOTI-02-SeamlessTransitions/drivers/HAM-DRIV-02-SwitchesCorruptSessions/features/HAM-FEAT-12-OriginalCartridgePortfolio/specifications/HAM-SPEC-INT-040-CompleteDirectHostReferenceBeforeAbi/CompleteDirectHostReferenceBeforeAbi.spec-0.0.2.md)

Inherited cross-references (impact only):
- None.

#### Regression and evidence

Run this node own suite and enrolled child/dependency suites; unique expected case/vector/revision/build/target/fixture leaf per qualification run counted once; shared references deduplicate, repeated/unexpected executions block and retries remain separate work evidence (SPEC-029). Required missing/failed/blocked/NOT RUN evidence prevents acceptance. Record actual output, UTC, source/build/profile/policy/tool/fixture/target hashes, run/attempt, reviewer and raw evidence; verification and intended-use validation separate. Conditional/deferred scope is not required for alpha unless separately approved and enrolled. No test was executed; implementation remains BLOCKED pending tool and isolation qualification.

### HAM-SPEC-INT-048 - First HGL cartridge matches direct host reference

Copyright 2026 Frederick Bloom. AGPL-3.0-only.

Class: spec
Version: 0.0.2
Status: active 0.0.2 design contract; qualification NOT RUN.
Scope: Alpha.

#### Contract

After G5/G6/G7, compile original source-only HGL reference and admit it as first cartridge; compare direct and guest replay same target and cross-target canonical effect/state, no per-title shortcut or second cartridge prerequisite.

Design trace seeds: REC-T15a. Exact limits, fixture values and feature enrollment not yet approved remain explicit prerequisites, not invented results.

New scoped ownership node from Draft003 acceptance/design gaps; no additional game/release scope.

#### Embedded acceptance suite

| Case | Input and action | Expected output | Verification | Validation | Status |
|---|---|---|---|---|---|
| HAM-SPEC-INT-048-POS | Run fixed same input on direct native/browser reference and first HGL cartridge on each target. | Direct vs guest checkpoint hashes, logical effects and gameplay agree; G8 evidence independent of second title. | Independent reviewer observes exact fixture/input, target/build, raw output/state/diagnostic and compares with expected; record run identity and evidence. | Independent player or maintainer exercises the stated positive use case and confirms actual outcome, not only a log. | NOT RUN |
| HAM-SPEC-INT-048-NEG | Alter package or use per-title host bypass. | Reject and hold G8; no false parity. | Independent reviewer observes exact fixture/input, target/build, raw output/state/diagnostic and compares with expected; record run identity and evidence. | Independent intended user observes safe denial or failure, preserved state/artifact as applicable and actionable recovery. | NOT RUN |
| HAM-SPEC-INT-048-EDGE | One required target unsupported. | No G8 qualification without approved scope decision. | Independent reviewer observes exact fixture/input, target/build, raw output/state/diagnostic and compares with expected; record run identity and evidence. | Independent intended user exercises the named boundary and observes documented result and limitation. | NOT RUN |

#### Trace links

Primary parent: [HAM-FEAT-06](strategies/HAM-STRAT-01-PortableUniversalGameEngineAndSafeCartridgeEcosystem/motivators/HAM-MOTI-05-SafeCartridgeEcosystem/drivers/HAM-DRIV-05-UntrustedInputsAndPackages/features/HAM-FEAT-06-CartridgesAndHgl/CartridgesAndHgl.feat-0.0.2.md).

Owned children:
- None.

Explicit execution prerequisites:
- [HAM-SPEC-INT-040](strategies/HAM-STRAT-02-PlayerFreedomAdaptivePresentationAccessibilityOfflineAndLocalMult/motivators/HAM-MOTI-02-SeamlessTransitions/drivers/HAM-DRIV-02-SwitchesCorruptSessions/features/HAM-FEAT-12-OriginalCartridgePortfolio/specifications/HAM-SPEC-INT-040-CompleteDirectHostReferenceBeforeAbi/CompleteDirectHostReferenceBeforeAbi.spec-0.0.2.md)
- [HAM-SPEC-INT-014](strategies/HAM-STRAT-01-PortableUniversalGameEngineAndSafeCartridgeEcosystem/motivators/HAM-MOTI-05-SafeCartridgeEcosystem/drivers/HAM-DRIV-05-UntrustedInputsAndPackages/features/HAM-FEAT-06-CartridgesAndHgl/specifications/HAM-SPEC-INT-014-HglSourceCompilesReproducibly/HglSourceCompilesReproducibly.spec-0.0.2.md)
- [HAM-SPEC-INT-015](strategies/HAM-STRAT-01-PortableUniversalGameEngineAndSafeCartridgeEcosystem/motivators/HAM-MOTI-05-SafeCartridgeEcosystem/drivers/HAM-DRIV-05-UntrustedInputsAndPackages/features/HAM-FEAT-06-CartridgesAndHgl/specifications/HAM-SPEC-INT-015-StandardWasmModuleValidationAndSandbox/StandardWasmModuleValidationAndSandbox.spec-0.0.2.md)
- [HAM-SPEC-INT-018](strategies/HAM-STRAT-01-PortableUniversalGameEngineAndSafeCartridgeEcosystem/motivators/HAM-MOTI-05-SafeCartridgeEcosystem/drivers/HAM-DRIV-05-UntrustedInputsAndPackages/features/HAM-FEAT-07-ContentAndTechnicalSecurity/specifications/HAM-SPEC-INT-018-CompileAndLoadIndependentlyGateReviewedExactAssets/CompileAndLoadIndependentlyGateReviewedExactAssets.spec-0.0.2.md)
- [HAM-SPEC-INT-036](strategies/HAM-STRAT-01-PortableUniversalGameEngineAndSafeCartridgeEcosystem/motivators/HAM-MOTI-05-SafeCartridgeEcosystem/drivers/HAM-DRIV-05-UntrustedInputsAndPackages/features/HAM-FEAT-06-CartridgesAndHgl/specifications/HAM-SPEC-INT-036-RuntimeDerivedAbiAndCapabilityProfile/RuntimeDerivedAbiAndCapabilityProfile.spec-0.0.2.md)
- [HAM-SPEC-INT-049](strategies/HAM-STRAT-01-PortableUniversalGameEngineAndSafeCartridgeEcosystem/motivators/HAM-MOTI-05-SafeCartridgeEcosystem/drivers/HAM-DRIV-05-UntrustedInputsAndPackages/features/HAM-FEAT-06-CartridgesAndHgl/specifications/HAM-SPEC-INT-049-BoundedHostDerivedWasmCache/BoundedHostDerivedWasmCache.spec-0.0.2.md)

Inherited cross-references (impact only):
- None.

#### Regression and evidence

Run this node own suite and enrolled child/dependency suites; unique expected case/vector/revision/build/target/fixture leaf per qualification run counted once; shared references deduplicate, repeated/unexpected executions block and retries remain separate work evidence (SPEC-029). Required missing/failed/blocked/NOT RUN evidence prevents acceptance. Record actual output, UTC, source/build/profile/policy/tool/fixture/target hashes, run/attempt, reviewer and raw evidence; verification and intended-use validation separate. Conditional/deferred scope is not required for alpha unless separately approved and enrolled. No test was executed; implementation remains BLOCKED pending tool and isolation qualification.

### HAM-SPEC-INT-049 - Bounded host-derived WASM cache

Copyright 2026 Frederick Bloom. AGPL-3.0-only.

Class: spec
Version: 0.0.2
Status: active 0.0.2 design contract; qualification NOT RUN.
Scope: Alpha.

#### Contract

Derived WASM cache is host-owned, size/expiry bounded, keyed exact source/compiler/ABI/profile/policy/approval; never cartridge member or admission authority. Numeric thresholds measurement/owner gate.

Design trace seeds: D-07 REC-T12 REC-T14. Exact limits, fixture values and feature enrollment not yet approved remain explicit prerequisites, not invented results.

New scoped ownership node from Draft003 acceptance/design gaps; no additional game/release scope.


#### Derived cache identity and lifecycle

Cache is a private performance optimization: key binds canonical source/inventory digest, manifest/identity, HGL/compiler and flags build identity, target/profile/ABI, applicable approval and policy identities, and module/map digest. Entry records creation/last-use or expiry and bounded byte accounting under the approved deterministic eviction policy. Cache hit repeats independent current-policy and module validation; no cache member is an authoritative source, approval or cartridge artifact. Changed source/profile/compiler/policy, revocation, bad digest or expiry invalidates hit; miss/rebuild if permitted or deny. Test same exact key, semantically different input, tampered bytes, expiry boundary and byte cap+1, crash/partial write and absent cache. Numeric cap/expiration, clock semantics and eviction ordering are G6 measurable decisions; privileged host JIT internal artifacts remain non-cartridge and outside guest trust.

#### Embedded acceptance suite

| Case | Input and action | Expected output | Verification | Validation | Status |
|---|---|---|---|---|---|
| HAM-SPEC-INT-049-POS | Compile source, then access exact valid cache under reviewed policy and compare independently. | Matching module, verified identity and current policy, bounded bytes. | Independent reviewer observes exact fixture/input, target/build, raw output/state/diagnostic and compares with expected; record run identity and evidence. | Independent player or maintainer exercises the stated positive use case and confirms actual outcome, not only a log. | NOT RUN |
| HAM-SPEC-INT-049-NEG | Change source/compiler/policy or corrupt/revoke cache. | Discard/recompile and independently validate or deny; no bypass. | Independent reviewer observes exact fixture/input, target/build, raw output/state/diagnostic and compares with expected; record run identity and evidence. | Independent intended user observes safe denial or failure, preserved state/artifact as applicable and actionable recovery. | NOT RUN |
| HAM-SPEC-INT-049-EDGE | Expiry/size threshold reached. | Deterministic documented eviction or miss; no authoritative data lost. | Independent reviewer observes exact fixture/input, target/build, raw output/state/diagnostic and compares with expected; record run identity and evidence. | Independent intended user exercises the named boundary and observes documented result and limitation. | NOT RUN |

#### Trace links

Primary parent: [HAM-FEAT-06](strategies/HAM-STRAT-01-PortableUniversalGameEngineAndSafeCartridgeEcosystem/motivators/HAM-MOTI-05-SafeCartridgeEcosystem/drivers/HAM-DRIV-05-UntrustedInputsAndPackages/features/HAM-FEAT-06-CartridgesAndHgl/CartridgesAndHgl.feat-0.0.2.md).

Owned children:
- None.

Explicit execution prerequisites:
- None additional.

Inherited cross-references (impact only):
- None.

#### Regression and evidence

Run this node own suite and enrolled child/dependency suites; unique expected case/vector/revision/build/target/fixture leaf per qualification run counted once; shared references deduplicate, repeated/unexpected executions block and retries remain separate work evidence (SPEC-029). Required missing/failed/blocked/NOT RUN evidence prevents acceptance. Record actual output, UTC, source/build/profile/policy/tool/fixture/target hashes, run/attempt, reviewer and raw evidence; verification and intended-use validation separate. Conditional/deferred scope is not required for alpha unless separately approved and enrolled. No test was executed; implementation remains BLOCKED pending tool and isolation qualification.

### HAM-FEAT-07 - Content and technical security

Copyright 2026 Frederick Bloom. AGPL-3.0-only.

Class: feat
Version: 0.0.2
Status: active 0.0.2 design contract; qualification NOT RUN.
Scope: Alpha.

#### Contract

Independently gate exact assets/content/rating/rights/trust at compile/load; bounded extraction and no preview bypass.

Design trace seeds: D-05 REC-T13 REC-T14. Exact limits, fixture values and feature enrollment not yet approved remain explicit prerequisites, not invented results.

Reconciles existing 0.0.1 ID and its two existing case IDs. Prior title: HAM-FEAT-07 - content and technical security. Historical path retained in Git history; 0.0.2 supersedes active revision.

#### Embedded acceptance suite

| Case | Input and action | Expected output | Verification | Validation | Status |
|---|---|---|---|---|---|
| HAM-FEAT-07-POS | Admit lawful reviewed package. | Only approved assets/profile execute. | Independent reviewer checks composed evidence and exact expected result, plus own case distinct from enrolled child/dependency runs. | Independent player or maintainer exercises the stated positive use case and confirms actual outcome, not only a log. | NOT RUN |
| HAM-FEAT-07-NEG | Tampered content or archive escape/bomb. | Reject before execution/escape. | Independent reviewer checks composed evidence and exact expected result, plus own case distinct from enrolled child/dependency runs. | Independent intended user observes safe denial or failure, preserved state/artifact as applicable and actionable recovery. | NOT RUN |
| HAM-FEAT-07-EDGE | Unknown rights/rating or revoked trust. | Unapproved/quarantine. | Independent reviewer checks composed evidence and exact expected result, plus own case distinct from enrolled child/dependency runs. | Independent intended user exercises the named boundary and observes documented result and limitation. | NOT RUN |

#### Trace links

Primary parent: [HAM-DRIV-05](strategies/HAM-STRAT-01-PortableUniversalGameEngineAndSafeCartridgeEcosystem/motivators/HAM-MOTI-05-SafeCartridgeEcosystem/drivers/HAM-DRIV-05-UntrustedInputsAndPackages/UntrustedInputsAndPackages.driv-0.0.2.md).

Owned children:
- [HAM-SPEC-INT-018](strategies/HAM-STRAT-01-PortableUniversalGameEngineAndSafeCartridgeEcosystem/motivators/HAM-MOTI-05-SafeCartridgeEcosystem/drivers/HAM-DRIV-05-UntrustedInputsAndPackages/features/HAM-FEAT-07-ContentAndTechnicalSecurity/specifications/HAM-SPEC-INT-018-CompileAndLoadIndependentlyGateReviewedExactAssets/CompileAndLoadIndependentlyGateReviewedExactAssets.spec-0.0.2.md)
- [HAM-SPEC-INT-019](strategies/HAM-STRAT-01-PortableUniversalGameEngineAndSafeCartridgeEcosystem/motivators/HAM-MOTI-05-SafeCartridgeEcosystem/drivers/HAM-DRIV-05-UntrustedInputsAndPackages/features/HAM-FEAT-07-ContentAndTechnicalSecurity/specifications/HAM-SPEC-INT-019-RatingsProvenanceAndLicenseVisible/RatingsProvenanceAndLicenseVisible.spec-0.0.2.md)
- [HAM-SPEC-INT-020](strategies/HAM-STRAT-01-PortableUniversalGameEngineAndSafeCartridgeEcosystem/motivators/HAM-MOTI-05-SafeCartridgeEcosystem/drivers/HAM-DRIV-05-UntrustedInputsAndPackages/features/HAM-FEAT-07-ContentAndTechnicalSecurity/specifications/HAM-SPEC-INT-020-BoundedExtractionDecompression/BoundedExtractionDecompression.spec-0.0.2.md)

Explicit execution prerequisites:
- None additional.

Inherited cross-references (impact only):
- None.

#### Regression and evidence

Run this node own suite and enrolled child/dependency suites; unique expected case/vector/revision/build/target/fixture leaf per qualification run counted once; shared references deduplicate, repeated/unexpected executions block and retries remain separate work evidence (SPEC-029). Required missing/failed/blocked/NOT RUN evidence prevents acceptance. Record actual output, UTC, source/build/profile/policy/tool/fixture/target hashes, run/attempt, reviewer and raw evidence; verification and intended-use validation separate. Conditional/deferred scope is not required for alpha unless separately approved and enrolled. No test was executed; implementation remains BLOCKED pending tool and isolation qualification.

### HAM-SPEC-INT-018 - Independent compile and load approval gates

Copyright 2026 Frederick Bloom. AGPL-3.0-only.

Class: spec
Version: 0.0.2
Status: active 0.0.2 design contract; qualification NOT RUN.
Scope: Alpha.

#### Contract

Compiler and loader independently enforce exact reviewed identity, rights/rating/trust/profile and source asset set; IDE/debug/demo/cache cannot bypass.

Design trace seeds: REC-T13 REC-T14. Exact limits, fixture values and feature enrollment not yet approved remain explicit prerequisites, not invented results.

Reconciles existing 0.0.1 ID and its two existing case IDs. Prior title: HAM-SPEC-INT-018 - Compile and load independently gate reviewed exact assets. Historical path retained in Git history; 0.0.2 supersedes active revision.


#### Two authorization boundaries

Compiler admission checks exact reviewed source/asset inventory, manifest/rights/rating/provenance, trust and profile policy, binds current decision and input digests to the compile receipt, and produces host-derived output only in private staging/cache. Independently at load, verify approved source and actual derived module identity, current policy/revocation and target profile/limits, and require module validation/activation receipt. Neither successful compilation nor cache/IDE/demo mode confers execution authorization. Test revoke or replace one approved source/asset after compile but before load; load must deny despite cache hit. Test changed policy/profile incompatible target and mismatched compiler/map identity. A load success identifies both distinct checks and same reviewed source; denial leaves prior active generation intact only if it remains authorized; otherwise stop affected execution. No preview execution when review status unknown.

#### Embedded acceptance suite

| Case | Input and action | Expected output | Verification | Validation | Status |
|---|---|---|---|---|---|
| HAM-SPEC-INT-018-POS | Review exact HGL source/asset manifest then compile/load both runtimes. | Independent distinct receipts tied to same digests and policy. | Independent reviewer observes exact fixture/input, target/build, raw output/state/diagnostic and compares with expected; record run identity and evidence. | Independent player or maintainer exercises the stated positive use case and confirms actual outcome, not only a log. | NOT RUN |
| HAM-SPEC-INT-018-NEG | Alter asset or revoke trust after successful compile. | Loader denies regardless of cached executable; prior state intact. | Independent reviewer observes exact fixture/input, target/build, raw output/state/diagnostic and compares with expected; record run identity and evidence. | Independent intended user observes safe denial or failure, preserved state/artifact as applicable and actionable recovery. | NOT RUN |
| HAM-SPEC-INT-018-EDGE | Unknown review status. | Unapproved, no preview execution. | Independent reviewer observes exact fixture/input, target/build, raw output/state/diagnostic and compares with expected; record run identity and evidence. | Independent intended user exercises the named boundary and observes documented result and limitation. | NOT RUN |

#### Trace links

Primary parent: [HAM-FEAT-07](strategies/HAM-STRAT-01-PortableUniversalGameEngineAndSafeCartridgeEcosystem/motivators/HAM-MOTI-05-SafeCartridgeEcosystem/drivers/HAM-DRIV-05-UntrustedInputsAndPackages/features/HAM-FEAT-07-ContentAndTechnicalSecurity/ContentAndTechnicalSecurity.feat-0.0.2.md).

Owned children:
- None.

Explicit execution prerequisites:
- [HAM-SPEC-INT-015](strategies/HAM-STRAT-01-PortableUniversalGameEngineAndSafeCartridgeEcosystem/motivators/HAM-MOTI-05-SafeCartridgeEcosystem/drivers/HAM-DRIV-05-UntrustedInputsAndPackages/features/HAM-FEAT-06-CartridgesAndHgl/specifications/HAM-SPEC-INT-015-StandardWasmModuleValidationAndSandbox/StandardWasmModuleValidationAndSandbox.spec-0.0.2.md)
- [HAM-SPEC-INT-016](strategies/HAM-STRAT-01-PortableUniversalGameEngineAndSafeCartridgeEcosystem/motivators/HAM-MOTI-05-SafeCartridgeEcosystem/drivers/HAM-DRIV-05-UntrustedInputsAndPackages/features/HAM-FEAT-06-CartridgesAndHgl/specifications/HAM-SPEC-INT-016-CanonicalArchiveAndManifestRoundTrip/CanonicalArchiveAndManifestRoundTrip.spec-0.0.2.md)
- [HAM-SPEC-INT-020](strategies/HAM-STRAT-01-PortableUniversalGameEngineAndSafeCartridgeEcosystem/motivators/HAM-MOTI-05-SafeCartridgeEcosystem/drivers/HAM-DRIV-05-UntrustedInputsAndPackages/features/HAM-FEAT-07-ContentAndTechnicalSecurity/specifications/HAM-SPEC-INT-020-BoundedExtractionDecompression/BoundedExtractionDecompression.spec-0.0.2.md)

Inherited cross-references (impact only):
- None.

#### Regression and evidence

Run this node own suite and enrolled child/dependency suites; unique expected case/vector/revision/build/target/fixture leaf per qualification run counted once; shared references deduplicate, repeated/unexpected executions block and retries remain separate work evidence (SPEC-029). Required missing/failed/blocked/NOT RUN evidence prevents acceptance. Record actual output, UTC, source/build/profile/policy/tool/fixture/target hashes, run/attempt, reviewer and raw evidence; verification and intended-use validation separate. Conditional/deferred scope is not required for alpha unless separately approved and enrolled. No test was executed; implementation remains BLOCKED pending tool and isolation qualification.

### HAM-SPEC-INT-019 - Visible ratings provenance license

Copyright 2026 Frederick Bloom. AGPL-3.0-only.

Class: spec
Version: 0.0.2
Status: active 0.0.2 design contract; qualification NOT RUN.
Scope: Alpha.

#### Contract

Catalog/details and developer/export manifests MUST expose exact declared rating, reviewer/provenance/author and license; unknown marked unknown and not admission.

Design trace seeds: REC-T13 REC-T17. Exact limits, fixture values and feature enrollment not yet approved remain explicit prerequisites, not invented results.

Reconciles existing 0.0.1 ID and its two existing case IDs. Prior title: HAM-SPEC-INT-019 - Ratings, provenance and license visible. Historical path retained in Git history; 0.0.2 supersedes active revision.

#### Embedded acceptance suite

| Case | Input and action | Expected output | Verification | Validation | Status |
|---|---|---|---|---|---|
| HAM-SPEC-INT-019-POS | Inspect verified fixture with complete review/rights metadata. | Exact displayed values and matching manifest identity. | Independent reviewer observes exact fixture/input, target/build, raw output/state/diagnostic and compares with expected; record run identity and evidence. | Independent player or maintainer exercises the stated positive use case and confirms actual outcome, not only a log. | NOT RUN |
| HAM-SPEC-INT-019-NEG | Omit license/rating or use conflicted rights. | Display unknown/unapproved and deny release/admission per policy. | Independent reviewer observes exact fixture/input, target/build, raw output/state/diagnostic and compares with expected; record run identity and evidence. | Independent intended user observes safe denial or failure, preserved state/artifact as applicable and actionable recovery. | NOT RUN |
| HAM-SPEC-INT-019-EDGE | Rating unsupported value. | Validation diagnostic, no invented classification. | Independent reviewer observes exact fixture/input, target/build, raw output/state/diagnostic and compares with expected; record run identity and evidence. | Independent intended user exercises the named boundary and observes documented result and limitation. | NOT RUN |

#### Trace links

Primary parent: [HAM-FEAT-07](strategies/HAM-STRAT-01-PortableUniversalGameEngineAndSafeCartridgeEcosystem/motivators/HAM-MOTI-05-SafeCartridgeEcosystem/drivers/HAM-DRIV-05-UntrustedInputsAndPackages/features/HAM-FEAT-07-ContentAndTechnicalSecurity/ContentAndTechnicalSecurity.feat-0.0.2.md).

Owned children:
- None.

Explicit execution prerequisites:
- None additional.

Inherited cross-references (impact only):
- None.

#### Regression and evidence

Run this node own suite and enrolled child/dependency suites; unique expected case/vector/revision/build/target/fixture leaf per qualification run counted once; shared references deduplicate, repeated/unexpected executions block and retries remain separate work evidence (SPEC-029). Required missing/failed/blocked/NOT RUN evidence prevents acceptance. Record actual output, UTC, source/build/profile/policy/tool/fixture/target hashes, run/attempt, reviewer and raw evidence; verification and intended-use validation separate. Conditional/deferred scope is not required for alpha unless separately approved and enrolled. No test was executed; implementation remains BLOCKED pending tool and isolation qualification.

### HAM-SPEC-INT-020 - Bounded extraction and decompression

Copyright 2026 Frederick Bloom. AGPL-3.0-only.

Class: spec
Version: 0.0.2
Status: active 0.0.2 design contract; qualification NOT RUN.
Scope: Alpha.

#### Contract

Before writing, enforce approved archive path/count/depth/size/resource bounds, no traversal, links to outside or special files, exact manifest bytes and atomic extraction.

Design trace seeds: REC-T13. Exact limits, fixture values and feature enrollment not yet approved remain explicit prerequisites, not invented results.

Reconciles existing 0.0.1 ID and its two existing case IDs. Prior title: HAM-SPEC-INT-020 - Bounded extraction/decompression. Historical path retained in Git history; 0.0.2 supersedes active revision.

#### Embedded acceptance suite

| Case | Input and action | Expected output | Verification | Validation | Status |
|---|---|---|---|---|---|
| HAM-SPEC-INT-020-POS | Extract valid package within each bound into authorized clean parcel. | Expected safe paths/bytes only and verified manifest. | Independent reviewer observes exact fixture/input, target/build, raw output/state/diagnostic and compares with expected; record run identity and evidence. | Independent player or maintainer exercises the stated positive use case and confirms actual outcome, not only a log. | NOT RUN |
| HAM-SPEC-INT-020-NEG | Archive traversal, symlink escape, duplicates or decompression bomb. | Reject; no outside writes/partial published candidate. | Independent reviewer observes exact fixture/input, target/build, raw output/state/diagnostic and compares with expected; record run identity and evidence. | Independent intended user observes safe denial or failure, preserved state/artifact as applicable and actionable recovery. | NOT RUN |
| HAM-SPEC-INT-020-EDGE | Exact maximum permitted bytes and one extra. | Boundary accepted only by declared policy; excess denied. | Independent reviewer observes exact fixture/input, target/build, raw output/state/diagnostic and compares with expected; record run identity and evidence. | Independent intended user exercises the named boundary and observes documented result and limitation. | NOT RUN |

#### Trace links

Primary parent: [HAM-FEAT-07](strategies/HAM-STRAT-01-PortableUniversalGameEngineAndSafeCartridgeEcosystem/motivators/HAM-MOTI-05-SafeCartridgeEcosystem/drivers/HAM-DRIV-05-UntrustedInputsAndPackages/features/HAM-FEAT-07-ContentAndTechnicalSecurity/ContentAndTechnicalSecurity.feat-0.0.2.md).

Owned children:
- None.

Explicit execution prerequisites:
- None additional.

Inherited cross-references (impact only):
- None.

#### Regression and evidence

Run this node own suite and enrolled child/dependency suites; unique expected case/vector/revision/build/target/fixture leaf per qualification run counted once; shared references deduplicate, repeated/unexpected executions block and retries remain separate work evidence (SPEC-029). Required missing/failed/blocked/NOT RUN evidence prevents acceptance. Record actual output, UTC, source/build/profile/policy/tool/fixture/target hashes, run/attempt, reviewer and raw evidence; verification and intended-use validation separate. Conditional/deferred scope is not required for alpha unless separately approved and enrolled. No test was executed; implementation remains BLOCKED pending tool and isolation qualification.

### HAM-STRAT-02 - Player freedom, inclusion and offline gameplay

Copyright 2026 Frederick Bloom. AGPL-3.0-only.

Class: strat
Version: 0.0.2
Status: active 0.0.2 design contract; qualification NOT RUN.
Scope: Alpha.

#### Contract

Give players safe game-declared presentation, controls, skill/audio/player/lives changes, offline state and original portfolio; network multiplayer deferred.

Design trace seeds: D-06 REC-T06 REC-T07 REC-T08 REC-T09 REC-T23. Exact limits, fixture values and feature enrollment not yet approved remain explicit prerequisites, not invented results.

Reconciles existing 0.0.1 ID and its two existing case IDs. Prior title: HAM-STRAT-02 - Player freedom, adaptive presentation, accessibility, offline and local multiplayer.. Historical path retained in Git history; 0.0.2 supersedes active revision.

#### Embedded acceptance suite

| Case | Input and action | Expected output | Verification | Validation | Status |
|---|---|---|---|---|---|
| HAM-STRAT-02-POS | Play, resize, change authorized modes/settings and resume offline on both targets. | Actual play progresses without unintended reset; permitted state/score changes recorded, settings hidden until requested. | Independent reviewer checks composed evidence and exact expected result, plus own case distinct from enrolled child/dependency runs. | Independent player or maintainer exercises the stated positive use case and confirms actual outcome, not only a log. | NOT RUN |
| HAM-STRAT-02-NEG | Request prohibited setting or disconnect an active input. | No unauthorized mutation; stale input neutralized; recoverable outcome. | Independent reviewer checks composed evidence and exact expected result, plus own case distinct from enrolled child/dependency runs. | Independent intended user observes safe denial or failure, preserved state/artifact as applicable and actionable recovery. | NOT RUN |
| HAM-STRAT-02-EDGE | Game declares single seat only. | No forced multi-seat support or misleading claim. | Independent reviewer checks composed evidence and exact expected result, plus own case distinct from enrolled child/dependency runs. | Independent intended user exercises the named boundary and observes documented result and limitation. | NOT RUN |

#### Trace links

Primary parent: Constitution/charter (owner ratification pending).

Owned children:
- [HAM-MOTI-02](strategies/HAM-STRAT-02-PlayerFreedomAdaptivePresentationAccessibilityOfflineAndLocalMult/motivators/HAM-MOTI-02-SeamlessTransitions/SeamlessTransitions.moti-0.0.2.md)
- [HAM-MOTI-03](strategies/HAM-STRAT-02-PlayerFreedomAdaptivePresentationAccessibilityOfflineAndLocalMult/motivators/HAM-MOTI-03-PlayerControlAndInclusion/PlayerControlAndInclusion.moti-0.0.2.md)
- [HAM-MOTI-04](strategies/HAM-STRAT-02-PlayerFreedomAdaptivePresentationAccessibilityOfflineAndLocalMult/motivators/HAM-MOTI-04-LocalResilience/LocalResilience.moti-0.0.2.md)

Explicit execution prerequisites:
- None additional.

Inherited cross-references (impact only):
- None.

#### Regression and evidence

Run this node own suite and enrolled child/dependency suites; unique expected case/vector/revision/build/target/fixture leaf per qualification run counted once; shared references deduplicate, repeated/unexpected executions block and retries remain separate work evidence (SPEC-029). Required missing/failed/blocked/NOT RUN evidence prevents acceptance. Record actual output, UTC, source/build/profile/policy/tool/fixture/target hashes, run/attempt, reviewer and raw evidence; verification and intended-use validation separate. Conditional/deferred scope is not required for alpha unless separately approved and enrolled. No test was executed; implementation remains BLOCKED pending tool and isolation qualification.

### HAM-MOTI-02 - Seamless transitions

Copyright 2026 Frederick Bloom. AGPL-3.0-only.

Class: moti
Version: 0.0.2
Status: active 0.0.2 design contract; qualification NOT RUN.
Scope: Alpha.

#### Contract

Allow live approved visual migration without unintended gameplay reset; distinguish true three-axis behavior.

Design trace seeds: REC-T06 REC-T23. Exact limits, fixture values and feature enrollment not yet approved remain explicit prerequisites, not invented results.

Reconciles existing 0.0.1 ID and its two existing case IDs. Prior title: HAM-MOTI-02 - seamless transitions. Historical path retained in Git history; 0.0.2 supersedes active revision.

#### Embedded acceptance suite

| Case | Input and action | Expected output | Verification | Validation | Status |
|---|---|---|---|---|---|
| HAM-MOTI-02-POS | At named tick switch all approved modes and continue play. | Game-declared migration and canonical score/state preserved; true 3D independently varied. | Independent reviewer checks composed evidence and exact expected result, plus own case distinct from enrolled child/dependency runs. | Independent player or maintainer exercises the stated positive use case and confirms actual outcome, not only a log. | NOT RUN |
| HAM-MOTI-02-NEG | Request unsupported migration. | Explicit denial, prior view/state intact. | Independent reviewer checks composed evidence and exact expected result, plus own case distinct from enrolled child/dependency runs. | Independent intended user observes safe denial or failure, preserved state/artifact as applicable and actionable recovery. | NOT RUN |
| HAM-MOTI-02-EDGE | Resize in transition with no effect change. | No duplicate commit or score reset. | Independent reviewer checks composed evidence and exact expected result, plus own case distinct from enrolled child/dependency runs. | Independent intended user exercises the named boundary and observes documented result and limitation. | NOT RUN |

#### Trace links

Primary parent: [HAM-STRAT-02](strategies/HAM-STRAT-02-PlayerFreedomAdaptivePresentationAccessibilityOfflineAndLocalMult/PlayerFreedomAdaptivePresentationAccessibilityOfflineAndLocalMult.strat-0.0.2.md).

Owned children:
- [HAM-DRIV-02](strategies/HAM-STRAT-02-PlayerFreedomAdaptivePresentationAccessibilityOfflineAndLocalMult/motivators/HAM-MOTI-02-SeamlessTransitions/drivers/HAM-DRIV-02-SwitchesCorruptSessions/SwitchesCorruptSessions.driv-0.0.2.md)

Explicit execution prerequisites:
- None additional.

Inherited cross-references (impact only):
- None.

#### Regression and evidence

Run this node own suite and enrolled child/dependency suites; unique expected case/vector/revision/build/target/fixture leaf per qualification run counted once; shared references deduplicate, repeated/unexpected executions block and retries remain separate work evidence (SPEC-029). Required missing/failed/blocked/NOT RUN evidence prevents acceptance. Record actual output, UTC, source/build/profile/policy/tool/fixture/target hashes, run/attempt, reviewer and raw evidence; verification and intended-use validation separate. Conditional/deferred scope is not required for alpha unless separately approved and enrolled. No test was executed; implementation remains BLOCKED pending tool and isolation qualification.

### HAM-DRIV-02 - Switches corrupt sessions

Copyright 2026 Frederick Bloom. AGPL-3.0-only.

Class: driv
Version: 0.0.2
Status: active 0.0.2 design contract; qualification NOT RUN.
Scope: Alpha.

#### Contract

Prevent state corruption through game-declared migration and safe-tick update.

Design trace seeds: REC-T06. Exact limits, fixture values and feature enrollment not yet approved remain explicit prerequisites, not invented results.

Reconciles existing 0.0.1 ID and its two existing case IDs. Prior title: HAM-DRIV-02 - switches corrupt sessions. Historical path retained in Git history; 0.0.2 supersedes active revision.

#### Embedded acceptance suite

| Case | Input and action | Expected output | Verification | Validation | Status |
|---|---|---|---|---|---|
| HAM-DRIV-02-POS | Switch modes mid-reference session. | Migration preserves score/progress. | Independent reviewer checks composed evidence and exact expected result, plus own case distinct from enrolled child/dependency runs. | Independent player or maintainer exercises the stated positive use case and confirms actual outcome, not only a log. | NOT RUN |
| HAM-DRIV-02-NEG | Propose invalid migration. | Reject; old mode/state remains. | Independent reviewer checks composed evidence and exact expected result, plus own case distinct from enrolled child/dependency runs. | Independent intended user observes safe denial or failure, preserved state/artifact as applicable and actionable recovery. | NOT RUN |
| HAM-DRIV-02-EDGE | Switch while queue active. | Stable order and one commit. | Independent reviewer checks composed evidence and exact expected result, plus own case distinct from enrolled child/dependency runs. | Independent intended user exercises the named boundary and observes documented result and limitation. | NOT RUN |

#### Trace links

Primary parent: [HAM-MOTI-02](strategies/HAM-STRAT-02-PlayerFreedomAdaptivePresentationAccessibilityOfflineAndLocalMult/motivators/HAM-MOTI-02-SeamlessTransitions/SeamlessTransitions.moti-0.0.2.md).

Owned children:
- [HAM-FEAT-02](strategies/HAM-STRAT-02-PlayerFreedomAdaptivePresentationAccessibilityOfflineAndLocalMult/motivators/HAM-MOTI-02-SeamlessTransitions/drivers/HAM-DRIV-02-SwitchesCorruptSessions/features/HAM-FEAT-02-Graphics/Graphics.feat-0.0.2.md)
- [HAM-FEAT-12](strategies/HAM-STRAT-02-PlayerFreedomAdaptivePresentationAccessibilityOfflineAndLocalMult/motivators/HAM-MOTI-02-SeamlessTransitions/drivers/HAM-DRIV-02-SwitchesCorruptSessions/features/HAM-FEAT-12-OriginalCartridgePortfolio/OriginalCartridgePortfolio.feat-0.0.2.md)

Explicit execution prerequisites:
- None additional.

Inherited cross-references (impact only):
- None.

#### Regression and evidence

Run this node own suite and enrolled child/dependency suites; unique expected case/vector/revision/build/target/fixture leaf per qualification run counted once; shared references deduplicate, repeated/unexpected executions block and retries remain separate work evidence (SPEC-029). Required missing/failed/blocked/NOT RUN evidence prevents acceptance. Record actual output, UTC, source/build/profile/policy/tool/fixture/target hashes, run/attempt, reviewer and raw evidence; verification and intended-use validation separate. Conditional/deferred scope is not required for alpha unless separately approved and enrolled. No test was executed; implementation remains BLOCKED pending tool and isolation qualification.

### HAM-FEAT-02 - Graphics

Copyright 2026 Frederick Bloom. AGPL-3.0-only.

Class: feat
Version: 0.0.2
Status: active 0.0.2 design contract; qualification NOT RUN.
Scope: Alpha.

#### Contract

Flat 2D, projected 2.5D, true 3D, camera/collision, independent palette and valid live migration.

Design trace seeds: REC-T06 REC-T23. Exact limits, fixture values and feature enrollment not yet approved remain explicit prerequisites, not invented results.

Reconciles existing 0.0.1 ID and its two existing case IDs. Prior title: HAM-FEAT-02 - graphics. Historical path retained in Git history; 0.0.2 supersedes active revision.

#### Embedded acceptance suite

| Case | Input and action | Expected output | Verification | Validation | Status |
|---|---|---|---|---|---|
| HAM-FEAT-02-POS | Play all modes and switch at named ticks. | True third-axis movement/collision; progress preserved. | Independent reviewer checks composed evidence and exact expected result, plus own case distinct from enrolled child/dependency runs. | Independent player or maintainer exercises the stated positive use case and confirms actual outcome, not only a log. | NOT RUN |
| HAM-FEAT-02-NEG | Unsupported mode/migration. | Reject preserving old state. | Independent reviewer checks composed evidence and exact expected result, plus own case distinct from enrolled child/dependency runs. | Independent intended user observes safe denial or failure, preserved state/artifact as applicable and actionable recovery. | NOT RUN |
| HAM-FEAT-02-EDGE | Resize mid-tick. | Safe layout, no simulation drift. | Independent reviewer checks composed evidence and exact expected result, plus own case distinct from enrolled child/dependency runs. | Independent intended user exercises the named boundary and observes documented result and limitation. | NOT RUN |

#### Trace links

Primary parent: [HAM-DRIV-02](strategies/HAM-STRAT-02-PlayerFreedomAdaptivePresentationAccessibilityOfflineAndLocalMult/motivators/HAM-MOTI-02-SeamlessTransitions/drivers/HAM-DRIV-02-SwitchesCorruptSessions/SwitchesCorruptSessions.driv-0.0.2.md).

Owned children:
- [HAM-SPEC-INT-003](strategies/HAM-STRAT-02-PlayerFreedomAdaptivePresentationAccessibilityOfflineAndLocalMult/motivators/HAM-MOTI-02-SeamlessTransitions/drivers/HAM-DRIV-02-SwitchesCorruptSessions/features/HAM-FEAT-02-Graphics/specifications/HAM-SPEC-INT-003-2d25dLiveSwitchPreservesState/2d25dLiveSwitchPreservesState.spec-0.0.2.md)
- [HAM-SPEC-INT-004](strategies/HAM-STRAT-02-PlayerFreedomAdaptivePresentationAccessibilityOfflineAndLocalMult/motivators/HAM-MOTI-02-SeamlessTransitions/drivers/HAM-DRIV-02-SwitchesCorruptSessions/features/HAM-FEAT-02-Graphics/specifications/HAM-SPEC-INT-004-True3dEntityMovesInAllDeclaredAxes/True3dEntityMovesInAllDeclaredAxes.spec-0.0.2.md)
- [HAM-SPEC-INT-005](strategies/HAM-STRAT-02-PlayerFreedomAdaptivePresentationAccessibilityOfflineAndLocalMult/motivators/HAM-MOTI-02-SeamlessTransitions/drivers/HAM-DRIV-02-SwitchesCorruptSessions/features/HAM-FEAT-02-Graphics/specifications/HAM-SPEC-INT-005-GrayscaleMediumHighPaletteSwitch/GrayscaleMediumHighPaletteSwitch.spec-0.0.2.md)

Explicit execution prerequisites:
- None additional.

Inherited cross-references (impact only):
- None.

#### Regression and evidence

Run this node own suite and enrolled child/dependency suites; unique expected case/vector/revision/build/target/fixture leaf per qualification run counted once; shared references deduplicate, repeated/unexpected executions block and retries remain separate work evidence (SPEC-029). Required missing/failed/blocked/NOT RUN evidence prevents acceptance. Record actual output, UTC, source/build/profile/policy/tool/fixture/target hashes, run/attempt, reviewer and raw evidence; verification and intended-use validation separate. Conditional/deferred scope is not required for alpha unless separately approved and enrolled. No test was executed; implementation remains BLOCKED pending tool and isolation qualification.

### HAM-SPEC-INT-003 - Live render transitions preserve state

Copyright 2026 Frederick Bloom. AGPL-3.0-only.

Class: spec
Version: 0.0.2
Status: active 0.0.2 design contract; qualification NOT RUN.
Scope: Alpha.

#### Contract

All six directed 2D/2.5D/3D transitions if game-declared valid MUST occur at safe tick with approved migration, recorded result and preserved progress; visual-only 2D/2.5D preserves canonical simulation.

Design trace seeds: REC-T06 REC-T23. Exact limits, fixture values and feature enrollment not yet approved remain explicit prerequisites, not invented results.

Reconciles existing 0.0.1 ID and its two existing case IDs. Prior title: HAM-SPEC-INT-003 - 2D/2.5D live switch preserves state. Historical path retained in Git history; 0.0.2 supersedes active revision.

#### Engineering contract and directed transition matrix

Request includes current mode, requested mode, game and session identity, expected revision and declared safe tick. Host checks game-declared allowed transition/migration and adapter capability. Stage resources and state mapping privately. At the accepted boundary publish effective mode and one result revision/receipt together; reject stale revision/capability violation/failed migration without exposing partial state. If policy permits a restart rather than live migration, report it explicitly and do not count that as a live pass. Incoming normalized controls maintain declared order; never silently reset score, lives, seed or progress. The full directed matrix belongs to G5.

| From | To | Required observable result if declared valid |
|---|---|---|
| flat 2D | projected 2.5D | visual-only; XY physics, canonical state and score unchanged |
| projected 2.5D | flat 2D | visual-only; same preserved state and replay |
| flat 2D | true 3D | declared migration to actual spatial state, preserved score/lives/progress; witnessed independent z motion/collision |
| true 3D | flat 2D | approved mapping/constraint of spatial state, preserved progress; no invented z flattening rule |
| projected 2.5D | true 3D | declared migration and true third-axis behavior |
| true 3D | projected 2.5D | declared spatial-to-projected mapping with progress preserved |

For each direction run fixed replay from equivalent start checkpoint, submit at just-before/at/just-after the declared safe boundary, include duplicate/stale request, unsupported adapter and forced allocation/migration failure. An allowed request commits no more than once at the valid boundary; an impossible/invalid request leaves previous mode/revision/state/effects intact and gives typed reason. Capture state before and after, actual render view, input focus/replay, migration-specific expected state from game rules and adapter identity. Unsupported required mode/case leaves G5 unqualified pending scoped owner decision, not a silent pass. This table does not prescribe game physics, mapping formulas, timing thresholds or graphics implementation before approved discovery.

#### Embedded acceptance suite

| Case | Input and action | Expected output | Verification | Validation | Status |
|---|---|---|---|---|---|
| HAM-SPEC-INT-003-POS | For each declared transition replay same fixed input before/after at boundary. | Expected mode and migration, equal score/progress; visual-only state hash unchanged. | Independent reviewer observes exact fixture/input, target/build, raw output/state/diagnostic and compares with expected; record run identity and evidence. | Independent player or maintainer exercises the stated positive use case and confirms actual outcome, not only a log. | NOT RUN |
| HAM-SPEC-INT-003-NEG | Request unapproved transition. | Reject with old mode/state/revision. | Independent reviewer observes exact fixture/input, target/build, raw output/state/diagnostic and compares with expected; record run identity and evidence. | Independent intended user observes safe denial or failure, preserved state/artifact as applicable and actionable recovery. | NOT RUN |
| HAM-SPEC-INT-003-EDGE | Request immediately before/after safe tick. | No premature/duplicate commit, exact policy timing. | Independent reviewer observes exact fixture/input, target/build, raw output/state/diagnostic and compares with expected; record run identity and evidence. | Independent intended user exercises the named boundary and observes documented result and limitation. | NOT RUN |

#### Trace links

Primary parent: [HAM-FEAT-02](strategies/HAM-STRAT-02-PlayerFreedomAdaptivePresentationAccessibilityOfflineAndLocalMult/motivators/HAM-MOTI-02-SeamlessTransitions/drivers/HAM-DRIV-02-SwitchesCorruptSessions/features/HAM-FEAT-02-Graphics/Graphics.feat-0.0.2.md).

Owned children:
- None.

Explicit execution prerequisites:
- None additional.

Inherited cross-references (impact only):
- None.

#### Regression and evidence

Run this node own suite and enrolled child/dependency suites; unique expected case/vector/revision/build/target/fixture leaf per qualification run counted once; shared references deduplicate, repeated/unexpected executions block and retries remain separate work evidence (SPEC-029). Required missing/failed/blocked/NOT RUN evidence prevents acceptance. Record actual output, UTC, source/build/profile/policy/tool/fixture/target hashes, run/attempt, reviewer and raw evidence; verification and intended-use validation separate. Conditional/deferred scope is not required for alpha unless separately approved and enrolled. No test was executed; implementation remains BLOCKED pending tool and isolation qualification.

### HAM-SPEC-INT-004 - True 3D movement and collision

Copyright 2026 Frederick Bloom. AGPL-3.0-only.

Class: spec
Version: 0.0.2
Status: active 0.0.2 design contract; qualification NOT RUN.
Scope: Alpha.

#### Contract

3D mode MUST exhibit independently varied x,y,z entity movement, camera and collision in declared axes, not merely projected graphics.

Design trace seeds: REC-T06. Exact limits, fixture values and feature enrollment not yet approved remain explicit prerequisites, not invented results.

Reconciles existing 0.0.1 ID and its two existing case IDs. Prior title: HAM-SPEC-INT-004 - True 3D entity moves in all declared axes. Historical path retained in Git history; 0.0.2 supersedes active revision.

#### Embedded acceptance suite

| Case | Input and action | Expected output | Verification | Validation | Status |
|---|---|---|---|---|---|
| HAM-SPEC-INT-004-POS | Move entity separately along each axis and place collision target at differing z. | Trace shows declared three-axis movement and collision only at matching spatial geometry. | Independent reviewer observes exact fixture/input, target/build, raw output/state/diagnostic and compares with expected; record run identity and evidence. | Independent player or maintainer exercises the stated positive use case and confirms actual outcome, not only a log. | NOT RUN |
| HAM-SPEC-INT-004-NEG | Use overlapping projection but separated z. | No false collision; actual spatial test. | Independent reviewer observes exact fixture/input, target/build, raw output/state/diagnostic and compares with expected; record run identity and evidence. | Independent intended user observes safe denial or failure, preserved state/artifact as applicable and actionable recovery. | NOT RUN |
| HAM-SPEC-INT-004-EDGE | Reach game-declared movement bound. | Clamp or deny per declared rule, no escape. | Independent reviewer observes exact fixture/input, target/build, raw output/state/diagnostic and compares with expected; record run identity and evidence. | Independent intended user exercises the named boundary and observes documented result and limitation. | NOT RUN |

#### Trace links

Primary parent: [HAM-FEAT-02](strategies/HAM-STRAT-02-PlayerFreedomAdaptivePresentationAccessibilityOfflineAndLocalMult/motivators/HAM-MOTI-02-SeamlessTransitions/drivers/HAM-DRIV-02-SwitchesCorruptSessions/features/HAM-FEAT-02-Graphics/Graphics.feat-0.0.2.md).

Owned children:
- None.

Explicit execution prerequisites:
- None additional.

Inherited cross-references (impact only):
- None.

#### Regression and evidence

Run this node own suite and enrolled child/dependency suites; unique expected case/vector/revision/build/target/fixture leaf per qualification run counted once; shared references deduplicate, repeated/unexpected executions block and retries remain separate work evidence (SPEC-029). Required missing/failed/blocked/NOT RUN evidence prevents acceptance. Record actual output, UTC, source/build/profile/policy/tool/fixture/target hashes, run/attempt, reviewer and raw evidence; verification and intended-use validation separate. Conditional/deferred scope is not required for alpha unless separately approved and enrolled. No test was executed; implementation remains BLOCKED pending tool and isolation qualification.

### HAM-SPEC-INT-005 - Independent grayscale medium high palette

Copyright 2026 Frederick Bloom. AGPL-3.0-only.

Class: spec
Version: 0.0.2
Status: active 0.0.2 design contract; qualification NOT RUN.
Scope: Alpha.

#### Contract

Change defined palette/quality independently of physics, state and render mode where supported.

Design trace seeds: REC-T06. Exact limits, fixture values and feature enrollment not yet approved remain explicit prerequisites, not invented results.

Reconciles existing 0.0.1 ID and its two existing case IDs. Prior title: HAM-SPEC-INT-005 - Grayscale/medium/high palette switch. Historical path retained in Git history; 0.0.2 supersedes active revision.

#### Embedded acceptance suite

| Case | Input and action | Expected output | Verification | Validation | Status |
|---|---|---|---|---|---|
| HAM-SPEC-INT-005-POS | Switch grayscale/medium/high during same replay. | Actual visual distinction and identical canonical state/score. | Independent reviewer observes exact fixture/input, target/build, raw output/state/diagnostic and compares with expected; record run identity and evidence. | Independent player or maintainer exercises the stated positive use case and confirms actual outcome, not only a log. | NOT RUN |
| HAM-SPEC-INT-005-NEG | Select invalid/unsupported quality. | Explicit reject/fallback without rule change. | Independent reviewer observes exact fixture/input, target/build, raw output/state/diagnostic and compares with expected; record run identity and evidence. | Independent intended user observes safe denial or failure, preserved state/artifact as applicable and actionable recovery. | NOT RUN |
| HAM-SPEC-INT-005-EDGE | Change palette during transition. | No extra tick or score reset. | Independent reviewer observes exact fixture/input, target/build, raw output/state/diagnostic and compares with expected; record run identity and evidence. | Independent intended user exercises the named boundary and observes documented result and limitation. | NOT RUN |

#### Trace links

Primary parent: [HAM-FEAT-02](strategies/HAM-STRAT-02-PlayerFreedomAdaptivePresentationAccessibilityOfflineAndLocalMult/motivators/HAM-MOTI-02-SeamlessTransitions/drivers/HAM-DRIV-02-SwitchesCorruptSessions/features/HAM-FEAT-02-Graphics/Graphics.feat-0.0.2.md).

Owned children:
- None.

Explicit execution prerequisites:
- None additional.

Inherited cross-references (impact only):
- None.

#### Regression and evidence

Run this node own suite and enrolled child/dependency suites; unique expected case/vector/revision/build/target/fixture leaf per qualification run counted once; shared references deduplicate, repeated/unexpected executions block and retries remain separate work evidence (SPEC-029). Required missing/failed/blocked/NOT RUN evidence prevents acceptance. Record actual output, UTC, source/build/profile/policy/tool/fixture/target hashes, run/attempt, reviewer and raw evidence; verification and intended-use validation separate. Conditional/deferred scope is not required for alpha unless separately approved and enrolled. No test was executed; implementation remains BLOCKED pending tool and isolation qualification.

### HAM-FEAT-12 - Original cartridge portfolio

Copyright 2026 Frederick Bloom. AGPL-3.0-only.

Class: feat
Version: 0.0.2
Status: active 0.0.2 design contract; qualification NOT RUN.
Scope: Alpha.

#### Contract

Complete original asteroid direct-host before ABI/HGL; first equivalent source cartridge and second distinct original game without host changes; further genres gated.

Design trace seeds: REC-T05 REC-T15a REC-T15b REC-T19. Exact limits, fixture values and feature enrollment not yet approved remain explicit prerequisites, not invented results.

Reconciles existing 0.0.1 ID and its two existing case IDs. Prior title: HAM-FEAT-12 - original cartridge portfolio. Historical path retained in Git history; 0.0.2 supersedes active revision.

#### Embedded acceptance suite

| Case | Input and action | Expected output | Verification | Validation | Status |
|---|---|---|---|---|---|
| HAM-FEAT-12-POS | Play complete direct reference, first cartridge and second original on unchanged host. | Replay and rights evidence; no per-title host branches. | Independent reviewer checks composed evidence and exact expected result, plus own case distinct from enrolled child/dependency runs. | Independent player or maintainer exercises the stated positive use case and confirms actual outcome, not only a log. | NOT RUN |
| HAM-FEAT-12-NEG | Game-specific host bypass or unapproved asset. | Block claim and review profile. | Independent reviewer checks composed evidence and exact expected result, plus own case distinct from enrolled child/dependency runs. | Independent intended user observes safe denial or failure, preserved state/artifact as applicable and actionable recovery. | NOT RUN |
| HAM-FEAT-12-EDGE | Chess not approved. | No extra game scope. | Independent reviewer checks composed evidence and exact expected result, plus own case distinct from enrolled child/dependency runs. | Independent intended user exercises the named boundary and observes documented result and limitation. | NOT RUN |

#### Trace links

Primary parent: [HAM-DRIV-02](strategies/HAM-STRAT-02-PlayerFreedomAdaptivePresentationAccessibilityOfflineAndLocalMult/motivators/HAM-MOTI-02-SeamlessTransitions/drivers/HAM-DRIV-02-SwitchesCorruptSessions/SwitchesCorruptSessions.driv-0.0.2.md).

Owned children:
- [HAM-SPEC-INT-033](strategies/HAM-STRAT-02-PlayerFreedomAdaptivePresentationAccessibilityOfflineAndLocalMult/motivators/HAM-MOTI-02-SeamlessTransitions/drivers/HAM-DRIV-02-SwitchesCorruptSessions/features/HAM-FEAT-12-OriginalCartridgePortfolio/specifications/HAM-SPEC-INT-033-NewOriginalCartridgeRunsWithoutChangingCabinetCode/NewOriginalCartridgeRunsWithoutChangingCabinetCode.spec-0.0.2.md)
- [HAM-SPEC-INT-034](strategies/HAM-STRAT-02-PlayerFreedomAdaptivePresentationAccessibilityOfflineAndLocalMult/motivators/HAM-MOTI-02-SeamlessTransitions/drivers/HAM-DRIV-02-SwitchesCorruptSessions/features/HAM-FEAT-12-OriginalCartridgePortfolio/specifications/HAM-SPEC-INT-034-LocalChessOpponentMakesLegalMoves/LocalChessOpponentMakesLegalMoves.spec-0.0.2.md)
- [HAM-SPEC-INT-040](strategies/HAM-STRAT-02-PlayerFreedomAdaptivePresentationAccessibilityOfflineAndLocalMult/motivators/HAM-MOTI-02-SeamlessTransitions/drivers/HAM-DRIV-02-SwitchesCorruptSessions/features/HAM-FEAT-12-OriginalCartridgePortfolio/specifications/HAM-SPEC-INT-040-CompleteDirectHostReferenceBeforeAbi/CompleteDirectHostReferenceBeforeAbi.spec-0.0.2.md)

Explicit execution prerequisites:
- None additional.

Inherited cross-references (impact only):
- None.

#### Regression and evidence

Run this node own suite and enrolled child/dependency suites; unique expected case/vector/revision/build/target/fixture leaf per qualification run counted once; shared references deduplicate, repeated/unexpected executions block and retries remain separate work evidence (SPEC-029). Required missing/failed/blocked/NOT RUN evidence prevents acceptance. Record actual output, UTC, source/build/profile/policy/tool/fixture/target hashes, run/attempt, reviewer and raw evidence; verification and intended-use validation separate. Conditional/deferred scope is not required for alpha unless separately approved and enrolled. No test was executed; implementation remains BLOCKED pending tool and isolation qualification.

### HAM-SPEC-INT-033 - Distinct cartridge on unchanged host

Copyright 2026 Frederick Bloom. AGPL-3.0-only.

Class: spec
Version: 0.0.2
Status: active 0.0.2 design contract; qualification NOT RUN.
Scope: Alpha.

#### Contract

After G8 first cartridge, distinct second original source game MUST install/load and replay on same exact host without per-title code branch; each own admission and rollback evidence.

Design trace seeds: REC-T15b REC-T17. Exact limits, fixture values and feature enrollment not yet approved remain explicit prerequisites, not invented results.

Reconciles existing 0.0.1 ID and its two existing case IDs. Prior title: HAM-SPEC-INT-033 - New original cartridge runs without changing cabinet code. Historical path retained in Git history; 0.0.2 supersedes active revision.

#### Embedded acceptance suite

| Case | Input and action | Expected output | Verification | Validation | Status |
|---|---|---|---|---|---|
| HAM-SPEC-INT-033-POS | Admit first and second distinct source cartridges on exact host binary. | Both independent replays and install/update/rollback; host digest unchanged. | Independent reviewer observes exact fixture/input, target/build, raw output/state/diagnostic and compares with expected; record run identity and evidence. | Independent player or maintainer exercises the stated positive use case and confirms actual outcome, not only a log. | NOT RUN |
| HAM-SPEC-INT-033-NEG | Game requires new host branch or altered package. | Block claim pending approved profile/ABI change. | Independent reviewer observes exact fixture/input, target/build, raw output/state/diagnostic and compares with expected; record run identity and evidence. | Independent intended user observes safe denial or failure, preserved state/artifact as applicable and actionable recovery. | NOT RUN |
| HAM-SPEC-INT-033-EDGE | One cartridge revoked. | Other admitted title remains independent. | Independent reviewer observes exact fixture/input, target/build, raw output/state/diagnostic and compares with expected; record run identity and evidence. | Independent intended user exercises the named boundary and observes documented result and limitation. | NOT RUN |

#### Trace links

Primary parent: [HAM-FEAT-12](strategies/HAM-STRAT-02-PlayerFreedomAdaptivePresentationAccessibilityOfflineAndLocalMult/motivators/HAM-MOTI-02-SeamlessTransitions/drivers/HAM-DRIV-02-SwitchesCorruptSessions/features/HAM-FEAT-12-OriginalCartridgePortfolio/OriginalCartridgePortfolio.feat-0.0.2.md).

Owned children:
- None.

Explicit execution prerequisites:
- [HAM-SPEC-INT-048](strategies/HAM-STRAT-01-PortableUniversalGameEngineAndSafeCartridgeEcosystem/motivators/HAM-MOTI-05-SafeCartridgeEcosystem/drivers/HAM-DRIV-05-UntrustedInputsAndPackages/features/HAM-FEAT-06-CartridgesAndHgl/specifications/HAM-SPEC-INT-048-FirstHglCartridgeMatchesDirectHost/FirstHglCartridgeMatchesDirectHost.spec-0.0.2.md)

Inherited cross-references (impact only):
- None.

#### Regression and evidence

Run this node own suite and enrolled child/dependency suites; unique expected case/vector/revision/build/target/fixture leaf per qualification run counted once; shared references deduplicate, repeated/unexpected executions block and retries remain separate work evidence (SPEC-029). Required missing/failed/blocked/NOT RUN evidence prevents acceptance. Record actual output, UTC, source/build/profile/policy/tool/fixture/target hashes, run/attempt, reviewer and raw evidence; verification and intended-use validation separate. Conditional/deferred scope is not required for alpha unless separately approved and enrolled. No test was executed; implementation remains BLOCKED pending tool and isolation qualification.

### HAM-SPEC-INT-034 - Conditional local chess legal opponent

Copyright 2026 Frederick Bloom. AGPL-3.0-only.

Class: spec
Version: 0.0.2
Status: active 0.0.2 design contract; qualification NOT RUN.
Scope: Conditional.

#### Contract

Only if approved portfolio scope includes original chess, local non-LLM bounded legal-action opponent MUST respect turns, checks, mate/stalemate and budget; no network dependency.

Design trace seeds: REC-T19. Exact limits, fixture values and feature enrollment not yet approved remain explicit prerequisites, not invented results.

Not a mandatory alpha release gate unless explicitly enrolled by owner. No feature execution or unsupported claim before authorization; negative unavailability applies where specified.

Reconciles existing 0.0.1 ID and its two existing case IDs. Prior title: HAM-SPEC-INT-034 - Local chess opponent makes legal moves. Historical path retained in Git history; 0.0.2 supersedes active revision.

#### Embedded acceptance suite

| Case | Input and action | Expected output | Verification | Validation | Status |
|---|---|---|---|---|---|
| HAM-SPEC-INT-034-POS | Known board fixtures exercise exact legal set and opponent selection. | All selected moves legal; expected checkmate/stalemate outcomes. | Independent reviewer observes exact fixture/input, target/build, raw output/state/diagnostic and compares with expected; record run identity and evidence. | Independent player or maintainer exercises the stated positive use case and confirms actual outcome, not only a log. | NOT RUN |
| HAM-SPEC-INT-034-NEG | Illegal/self-check/out-of-turn input. | Reject with state unchanged. | Independent reviewer observes exact fixture/input, target/build, raw output/state/diagnostic and compares with expected; record run identity and evidence. | Independent intended user observes safe denial or failure, preserved state/artifact as applicable and actionable recovery. | NOT RUN |
| HAM-SPEC-INT-034-EDGE | Search budget exhausted. | Safe bounded valid result or explicit no move; no illegal action. | Independent reviewer observes exact fixture/input, target/build, raw output/state/diagnostic and compares with expected; record run identity and evidence. | Independent intended user exercises the named boundary and observes documented result and limitation. | NOT RUN |

#### Trace links

Primary parent: [HAM-FEAT-12](strategies/HAM-STRAT-02-PlayerFreedomAdaptivePresentationAccessibilityOfflineAndLocalMult/motivators/HAM-MOTI-02-SeamlessTransitions/drivers/HAM-DRIV-02-SwitchesCorruptSessions/features/HAM-FEAT-12-OriginalCartridgePortfolio/OriginalCartridgePortfolio.feat-0.0.2.md).

Owned children:
- None.

Explicit execution prerequisites:
- None additional.

Inherited cross-references (impact only):
- None.

#### Regression and evidence

Run this node own suite and enrolled child/dependency suites; unique expected case/vector/revision/build/target/fixture leaf per qualification run counted once; shared references deduplicate, repeated/unexpected executions block and retries remain separate work evidence (SPEC-029). Required missing/failed/blocked/NOT RUN evidence prevents acceptance. Record actual output, UTC, source/build/profile/policy/tool/fixture/target hashes, run/attempt, reviewer and raw evidence; verification and intended-use validation separate. Conditional/deferred scope is not required for alpha unless separately approved and enrolled. No test was executed; implementation remains BLOCKED pending tool and isolation qualification.

### HAM-SPEC-INT-040 - Complete original direct-host reference before ABI

Copyright 2026 Frederick Bloom. AGPL-3.0-only.

Class: spec
Version: 0.0.2
Status: active 0.0.2 design contract; qualification NOT RUN.
Scope: Alpha.

#### Contract

Before G5 and formal ABI/HGL freeze, complete original asteroid reference using common host libraries directly native/browser: launch/move/action/collision/score/end/restart/save, three render modes, controls/audio/live settings.

Design trace seeds: D-04 REC-T05 REC-T06. Exact limits, fixture values and feature enrollment not yet approved remain explicit prerequisites, not invented results.

New scoped ownership node from Draft003 acceptance/design gaps; no additional game/release scope.

#### G5 discovery acceptance and handoff

Use the original authorized asteroid reference directly against common host libraries; no HGL/game-bytecode dependency or game-specific host shortcut. Prerequisites: W03 execution qualification and scoped assignment, verified exact source/assets and rights, native/Linux hardware and approved browser capability, common tick/state interface and instrumentation, reviewed game-rule oracle. Plan independent observation and composition test before coding. No formal HGL/ABI freeze before G5.

| Scenario, same pinned seed/input fixture per target | Observation and acceptance |
|---|---|
| Boot, start, movement/action and life/score scenario | Declare starting positions, velocities, entities, score and lives, seed and tick sequence in fixture. Inject normalized movement/fire/release and a known hit/collision at selected ticks. Independently derive exact score/life/entity outcomes from approved rules and compare each canonical serialization checkpoint/effect. Repeat to end and restart; expected start state/revision returns, no stale controls. |
| 2D, 2.5D and true 3D play | Actual camera/geometry and physical movement; all six directed transitions in SPEC-003, including invalid migration rollback. Demonstrate z-axis movement and collision where projected views overlap but geometry differs. |
| Controls, layout, sound and accessibility | Actual required keyboard, touch, joystick/gamepad and trackball where enrolled; verify normalized actions and remapped sensitivity/handedness, release on focus loss/disconnect. Resize/rotate safe viewport while playing; open on-demand settings then close. Capture audible authorized cues, permitted volume/mute and actual device/recovery; software fallback not native hardware acceleration. |
| Settings and durable state | Apply game-declared valid skill/player/lives and presentation/audio changes at safe tick using revision receipt; record assistance classification if required, reject invalid capacity/stale/quota/crash, save and restart offline. |
| Target and fault evidence | Native GPU/backend/driver + actual input/audio, browser engine/capability and per-target build identity; canonical replay compared across targets. Late/duplicate messages, cancellation and queue bounds do not partially commit state; hardware missing or unsupported path remains explicit unqualified. |

Acceptance is a reviewed matrix of actual independent native and browser results (not mock, screenshots alone, synthetic guessed pass or static docs). Record exact source/fixture/build/tool/target identities, expected and observed tick states, effects, GPU/audio witnesses, input transformations, normalized log IDs, performance samples and independent receipts. Target/device matrix, game rule constants, benchmark loads and numeric budgets are unresolved approval/measurement gates, not invented values. Failure or missing case holds G5; repair and regress affected dependencies. G6 specialist receives only G5 accepted evidence, actual required host calls/costs/data/errors and a trace of deferred needs, then derives typed ABI/HGL decisions. G8 first source-only equivalent cartridge follows G6/G7; distinct second title only later.

For the fixture structure and concrete synthetic seed/tick/position/score/life illustration, see owned prerequisite HAM-SPEC-INT-001. Its sample constants are not actual asteroid rules. G5 requires a game-specific independently derived exact expected table, not acceptance based solely on that synthetic microvector.

#### Embedded acceptance suite

| Case | Input and action | Expected output | Verification | Validation | Status |
|---|---|---|---|---|---|
| HAM-SPEC-INT-040-POS | Run declared full direct reference scenarios independently both targets. | Actual progression and canonical effects, hardware and transition witnesses; G5 evidence. | Independent reviewer observes exact fixture/input, target/build, raw output/state/diagnostic and compares with expected; record run identity and evidence. | Independent player or maintainer exercises the stated positive use case and confirms actual outcome, not only a log. | NOT RUN |
| HAM-SPEC-INT-040-NEG | Missing authorized source, per-title bypass or corrupt state. | Hold G5; no formal freeze. | Independent reviewer observes exact fixture/input, target/build, raw output/state/diagnostic and compares with expected; record run identity and evidence. | Independent intended user observes safe denial or failure, preserved state/artifact as applicable and actionable recovery. | NOT RUN |
| HAM-SPEC-INT-040-EDGE | Required mode/target unavailable. | Block pending scoped owner decision. | Independent reviewer observes exact fixture/input, target/build, raw output/state/diagnostic and compares with expected; record run identity and evidence. | Independent intended user exercises the named boundary and observes documented result and limitation. | NOT RUN |

#### Trace links

Primary parent: [HAM-FEAT-12](strategies/HAM-STRAT-02-PlayerFreedomAdaptivePresentationAccessibilityOfflineAndLocalMult/motivators/HAM-MOTI-02-SeamlessTransitions/drivers/HAM-DRIV-02-SwitchesCorruptSessions/features/HAM-FEAT-12-OriginalCartridgePortfolio/OriginalCartridgePortfolio.feat-0.0.2.md).

Owned children:
- None.

Explicit execution prerequisites:
- [HAM-SPEC-INT-001](strategies/HAM-STRAT-01-PortableUniversalGameEngineAndSafeCartridgeEcosystem/motivators/HAM-MOTI-01-CommonPortableEngine/drivers/HAM-DRIV-01-FragmentedDevices/features/HAM-FEAT-01-UniversalCabinet/specifications/HAM-SPEC-INT-001-SameReplayMatchesNativeWasmCanonicalHashes/SameReplayMatchesNativeWasmCanonicalHashes.spec-0.0.2.md)
- [HAM-SPEC-INT-002](strategies/HAM-STRAT-01-PortableUniversalGameEngineAndSafeCartridgeEcosystem/motivators/HAM-MOTI-01-CommonPortableEngine/drivers/HAM-DRIV-01-FragmentedDevices/features/HAM-FEAT-01-UniversalCabinet/specifications/HAM-SPEC-INT-002-LaunchAndPlayOffline/LaunchAndPlayOffline.spec-0.0.2.md)
- [HAM-SPEC-INT-003](strategies/HAM-STRAT-02-PlayerFreedomAdaptivePresentationAccessibilityOfflineAndLocalMult/motivators/HAM-MOTI-02-SeamlessTransitions/drivers/HAM-DRIV-02-SwitchesCorruptSessions/features/HAM-FEAT-02-Graphics/specifications/HAM-SPEC-INT-003-2d25dLiveSwitchPreservesState/2d25dLiveSwitchPreservesState.spec-0.0.2.md)
- [HAM-SPEC-INT-004](strategies/HAM-STRAT-02-PlayerFreedomAdaptivePresentationAccessibilityOfflineAndLocalMult/motivators/HAM-MOTI-02-SeamlessTransitions/drivers/HAM-DRIV-02-SwitchesCorruptSessions/features/HAM-FEAT-02-Graphics/specifications/HAM-SPEC-INT-004-True3dEntityMovesInAllDeclaredAxes/True3dEntityMovesInAllDeclaredAxes.spec-0.0.2.md)
- [HAM-SPEC-INT-005](strategies/HAM-STRAT-02-PlayerFreedomAdaptivePresentationAccessibilityOfflineAndLocalMult/motivators/HAM-MOTI-02-SeamlessTransitions/drivers/HAM-DRIV-02-SwitchesCorruptSessions/features/HAM-FEAT-02-Graphics/specifications/HAM-SPEC-INT-005-GrayscaleMediumHighPaletteSwitch/GrayscaleMediumHighPaletteSwitch.spec-0.0.2.md)
- [HAM-SPEC-INT-006](strategies/HAM-STRAT-02-PlayerFreedomAdaptivePresentationAccessibilityOfflineAndLocalMult/motivators/HAM-MOTI-03-PlayerControlAndInclusion/drivers/HAM-DRIV-03-DiversePlayersScreens/features/HAM-FEAT-03-InputAudio/specifications/HAM-SPEC-INT-006-PortraitLandscapeUsesFullAvailableSafeArea/PortraitLandscapeUsesFullAvailableSafeArea.spec-0.0.2.md)
- [HAM-SPEC-INT-007](strategies/HAM-STRAT-02-PlayerFreedomAdaptivePresentationAccessibilityOfflineAndLocalMult/motivators/HAM-MOTI-03-PlayerControlAndInclusion/drivers/HAM-DRIV-03-DiversePlayersScreens/features/HAM-FEAT-03-InputAudio/specifications/HAM-SPEC-INT-007-KeyboardTouchGamepadEquivalentLogicalActions/KeyboardTouchGamepadEquivalentLogicalActions.spec-0.0.2.md)
- [HAM-SPEC-INT-008](strategies/HAM-STRAT-02-PlayerFreedomAdaptivePresentationAccessibilityOfflineAndLocalMult/motivators/HAM-MOTI-03-PlayerControlAndInclusion/drivers/HAM-DRIV-03-DiversePlayersScreens/features/HAM-FEAT-03-InputAudio/specifications/HAM-SPEC-INT-008-ActualHardwareTestToneAndGameSoundsAudible/ActualHardwareTestToneAndGameSoundsAudible.spec-0.0.2.md)
- [HAM-SPEC-INT-009](strategies/HAM-STRAT-02-PlayerFreedomAdaptivePresentationAccessibilityOfflineAndLocalMult/motivators/HAM-MOTI-04-LocalResilience/drivers/HAM-DRIV-04-ServiceNetworkLoss/features/HAM-FEAT-04-CabinetSession/specifications/HAM-SPEC-INT-009-LiveDifficultyChangesAtValidBoundary/LiveDifficultyChangesAtValidBoundary.spec-0.0.2.md)
- [HAM-SPEC-INT-010](strategies/HAM-STRAT-02-PlayerFreedomAdaptivePresentationAccessibilityOfflineAndLocalMult/motivators/HAM-MOTI-04-LocalResilience/drivers/HAM-DRIV-04-ServiceNetworkLoss/features/HAM-FEAT-04-CabinetSession/specifications/HAM-SPEC-INT-010-UserAddsLivesAndAssistedScoreIsDistinguished/UserAddsLivesAndAssistedScoreIsDistinguished.spec-0.0.2.md)
- [HAM-SPEC-INT-032](strategies/HAM-STRAT-05-ContentRightsSoftwareAndGameStateIntegrity/motivators/HAM-MOTI-10-DistributionCompatibility/drivers/HAM-DRIV-10-PlatformRestrictions/features/HAM-FEAT-11-PlatformDistributionAndReleasePolicy/specifications/HAM-SPEC-INT-032-OfflineEligibleNativeAndBrowserModes/OfflineEligibleNativeAndBrowserModes.spec-0.0.2.md)
- [HAM-SPEC-INT-035](strategies/HAM-STRAT-01-PortableUniversalGameEngineAndSafeCartridgeEcosystem/motivators/HAM-MOTI-01-CommonPortableEngine/drivers/HAM-DRIV-01-FragmentedDevices/features/HAM-FEAT-01-UniversalCabinet/specifications/HAM-SPEC-INT-035-VerifiedEmbeddedHostLibraryGraph/VerifiedEmbeddedHostLibraryGraph.spec-0.0.2.md)
- [HAM-SPEC-INT-037](strategies/HAM-STRAT-02-PlayerFreedomAdaptivePresentationAccessibilityOfflineAndLocalMult/motivators/HAM-MOTI-04-LocalResilience/drivers/HAM-DRIV-04-ServiceNetworkLoss/features/HAM-FEAT-04-CabinetSession/specifications/HAM-SPEC-INT-037-DurableScopedSettings/DurableScopedSettings.spec-0.0.2.md)
- [HAM-SPEC-INT-038](strategies/HAM-STRAT-02-PlayerFreedomAdaptivePresentationAccessibilityOfflineAndLocalMult/motivators/HAM-MOTI-04-LocalResilience/drivers/HAM-DRIV-04-ServiceNetworkLoss/features/HAM-FEAT-04-CabinetSession/specifications/HAM-SPEC-INT-038-GameplayFirstOnDemandSettings/GameplayFirstOnDemandSettings.spec-0.0.2.md)

Inherited cross-references (impact only):
- None.

#### Regression and evidence

Run this node own suite and enrolled child/dependency suites; unique expected case/vector/revision/build/target/fixture leaf per qualification run counted once; shared references deduplicate, repeated/unexpected executions block and retries remain separate work evidence (SPEC-029). Required missing/failed/blocked/NOT RUN evidence prevents acceptance. Record actual output, UTC, source/build/profile/policy/tool/fixture/target hashes, run/attempt, reviewer and raw evidence; verification and intended-use validation separate. Conditional/deferred scope is not required for alpha unless separately approved and enrolled. No test was executed; implementation remains BLOCKED pending tool and isolation qualification.

### HAM-MOTI-03 - Player control and inclusion

Copyright 2026 Frederick Bloom. AGPL-3.0-only.

Class: moti
Version: 0.0.2
Status: active 0.0.2 design contract; qualification NOT RUN.
Scope: Alpha.

#### Contract

Expose accessible equivalent logical input and actual audible feedback with adaptable safe workspace.

Design trace seeds: REC-T07 REC-T08 REC-T21. Exact limits, fixture values and feature enrollment not yet approved remain explicit prerequisites, not invented results.

Reconciles existing 0.0.1 ID and its two existing case IDs. Prior title: HAM-MOTI-03 - player control and inclusion. Historical path retained in Git history; 0.0.2 supersedes active revision.

#### Embedded acceptance suite

| Case | Input and action | Expected output | Verification | Validation | Status |
|---|---|---|---|---|---|
| HAM-MOTI-03-POS | Exercise keyboard/gamepad/touch and available trackball, remapped handedness, resize and sound. | Normalized action/effect and accessible focus equivalent on approved device matrix. | Independent reviewer checks composed evidence and exact expected result, plus own case distinct from enrolled child/dependency runs. | Independent player or maintainer exercises the stated positive use case and confirms actual outcome, not only a log. | NOT RUN |
| HAM-MOTI-03-NEG | Unplug device or deny audio permission. | Neutral input and visible actionable diagnostic; no hidden fallback. | Independent reviewer checks composed evidence and exact expected result, plus own case distinct from enrolled child/dependency runs. | Independent intended user observes safe denial or failure, preserved state/artifact as applicable and actionable recovery. | NOT RUN |
| HAM-MOTI-03-EDGE | Tiny viewport or unavailable hardware. | Explicit safe layout/fallback not qualified as hardware. | Independent reviewer checks composed evidence and exact expected result, plus own case distinct from enrolled child/dependency runs. | Independent intended user exercises the named boundary and observes documented result and limitation. | NOT RUN |

#### Trace links

Primary parent: [HAM-STRAT-02](strategies/HAM-STRAT-02-PlayerFreedomAdaptivePresentationAccessibilityOfflineAndLocalMult/PlayerFreedomAdaptivePresentationAccessibilityOfflineAndLocalMult.strat-0.0.2.md).

Owned children:
- [HAM-DRIV-03](strategies/HAM-STRAT-02-PlayerFreedomAdaptivePresentationAccessibilityOfflineAndLocalMult/motivators/HAM-MOTI-03-PlayerControlAndInclusion/drivers/HAM-DRIV-03-DiversePlayersScreens/DiversePlayersScreens.driv-0.0.2.md)

Explicit execution prerequisites:
- None additional.

Inherited cross-references (impact only):
- None.

#### Regression and evidence

Run this node own suite and enrolled child/dependency suites; unique expected case/vector/revision/build/target/fixture leaf per qualification run counted once; shared references deduplicate, repeated/unexpected executions block and retries remain separate work evidence (SPEC-029). Required missing/failed/blocked/NOT RUN evidence prevents acceptance. Record actual output, UTC, source/build/profile/policy/tool/fixture/target hashes, run/attempt, reviewer and raw evidence; verification and intended-use validation separate. Conditional/deferred scope is not required for alpha unless separately approved and enrolled. No test was executed; implementation remains BLOCKED pending tool and isolation qualification.

### HAM-DRIV-03 - Diverse players and screens

Copyright 2026 Frederick Bloom. AGPL-3.0-only.

Class: driv
Version: 0.0.2
Status: active 0.0.2 design contract; qualification NOT RUN.
Scope: Alpha.

#### Contract

Mitigate inaccessible controls, clipping and inaudible feedback with normalized actions and adaptive layout.

Design trace seeds: REC-T07 REC-T08. Exact limits, fixture values and feature enrollment not yet approved remain explicit prerequisites, not invented results.

Reconciles existing 0.0.1 ID and its two existing case IDs. Prior title: HAM-DRIV-03 - diverse players/screens. Historical path retained in Git history; 0.0.2 supersedes active revision.

#### Embedded acceptance suite

| Case | Input and action | Expected output | Verification | Validation | Status |
|---|---|---|---|---|---|
| HAM-DRIV-03-POS | Operate required devices and resize while playing. | Actions/audio witnessed; HUD legible. | Independent reviewer checks composed evidence and exact expected result, plus own case distinct from enrolled child/dependency runs. | Independent player or maintainer exercises the stated positive use case and confirms actual outcome, not only a log. | NOT RUN |
| HAM-DRIV-03-NEG | Disconnect device or invalidate remap. | Neutral stale action and recovery. | Independent reviewer checks composed evidence and exact expected result, plus own case distinct from enrolled child/dependency runs. | Independent intended user observes safe denial or failure, preserved state/artifact as applicable and actionable recovery. | NOT RUN |
| HAM-DRIV-03-EDGE | Small display. | Safe accessible fallback. | Independent reviewer checks composed evidence and exact expected result, plus own case distinct from enrolled child/dependency runs. | Independent intended user exercises the named boundary and observes documented result and limitation. | NOT RUN |

#### Trace links

Primary parent: [HAM-MOTI-03](strategies/HAM-STRAT-02-PlayerFreedomAdaptivePresentationAccessibilityOfflineAndLocalMult/motivators/HAM-MOTI-03-PlayerControlAndInclusion/PlayerControlAndInclusion.moti-0.0.2.md).

Owned children:
- [HAM-FEAT-03](strategies/HAM-STRAT-02-PlayerFreedomAdaptivePresentationAccessibilityOfflineAndLocalMult/motivators/HAM-MOTI-03-PlayerControlAndInclusion/drivers/HAM-DRIV-03-DiversePlayersScreens/features/HAM-FEAT-03-InputAudio/InputAudio.feat-0.0.2.md)

Explicit execution prerequisites:
- None additional.

Inherited cross-references (impact only):
- [HAM-FEAT-04](strategies/HAM-STRAT-02-PlayerFreedomAdaptivePresentationAccessibilityOfflineAndLocalMult/motivators/HAM-MOTI-04-LocalResilience/drivers/HAM-DRIV-04-ServiceNetworkLoss/features/HAM-FEAT-04-CabinetSession/CabinetSession.feat-0.0.2.md)

#### Regression and evidence

Run this node own suite and enrolled child/dependency suites; unique expected case/vector/revision/build/target/fixture leaf per qualification run counted once; shared references deduplicate, repeated/unexpected executions block and retries remain separate work evidence (SPEC-029). Required missing/failed/blocked/NOT RUN evidence prevents acceptance. Record actual output, UTC, source/build/profile/policy/tool/fixture/target hashes, run/attempt, reviewer and raw evidence; verification and intended-use validation separate. Conditional/deferred scope is not required for alpha unless separately approved and enrolled. No test was executed; implementation remains BLOCKED pending tool and isolation qualification.

### HAM-FEAT-03 - Input and audio

Copyright 2026 Frederick Bloom. AGPL-3.0-only.

Class: feat
Version: 0.0.2
Status: active 0.0.2 design contract; qualification NOT RUN.
Scope: Alpha.

#### Contract

Normalize physical and accessible controls, handedness/sensitivity remaps, safe viewport/audio; bounded nonblocking real-time audio callback.

Design trace seeds: REC-T07 REC-T08 REC-T21. Exact limits, fixture values and feature enrollment not yet approved remain explicit prerequisites, not invented results.

Reconciles existing 0.0.1 ID and its two existing case IDs. Prior title: HAM-FEAT-03 - input/audio. Historical path retained in Git history; 0.0.2 supersedes active revision.

#### Embedded acceptance suite

| Case | Input and action | Expected output | Verification | Validation | Status |
|---|---|---|---|---|---|
| HAM-FEAT-03-POS | Operate approved physical devices, remap and hear original sound. | Equivalent logical action/audio witness and safe area. | Independent reviewer checks composed evidence and exact expected result, plus own case distinct from enrolled child/dependency runs. | Independent player or maintainer exercises the stated positive use case and confirms actual outcome, not only a log. | NOT RUN |
| HAM-FEAT-03-NEG | Unplug/focus loss or autoplay denial. | Neutral held actions, actionable audio recovery. | Independent reviewer checks composed evidence and exact expected result, plus own case distinct from enrolled child/dependency runs. | Independent intended user observes safe denial or failure, preserved state/artifact as applicable and actionable recovery. | NOT RUN |
| HAM-FEAT-03-EDGE | Tiny display/unsupported device. | Explicit fallback, no false qualification. | Independent reviewer checks composed evidence and exact expected result, plus own case distinct from enrolled child/dependency runs. | Independent intended user exercises the named boundary and observes documented result and limitation. | NOT RUN |

#### Trace links

Primary parent: [HAM-DRIV-03](strategies/HAM-STRAT-02-PlayerFreedomAdaptivePresentationAccessibilityOfflineAndLocalMult/motivators/HAM-MOTI-03-PlayerControlAndInclusion/drivers/HAM-DRIV-03-DiversePlayersScreens/DiversePlayersScreens.driv-0.0.2.md).

Owned children:
- [HAM-SPEC-INT-006](strategies/HAM-STRAT-02-PlayerFreedomAdaptivePresentationAccessibilityOfflineAndLocalMult/motivators/HAM-MOTI-03-PlayerControlAndInclusion/drivers/HAM-DRIV-03-DiversePlayersScreens/features/HAM-FEAT-03-InputAudio/specifications/HAM-SPEC-INT-006-PortraitLandscapeUsesFullAvailableSafeArea/PortraitLandscapeUsesFullAvailableSafeArea.spec-0.0.2.md)
- [HAM-SPEC-INT-007](strategies/HAM-STRAT-02-PlayerFreedomAdaptivePresentationAccessibilityOfflineAndLocalMult/motivators/HAM-MOTI-03-PlayerControlAndInclusion/drivers/HAM-DRIV-03-DiversePlayersScreens/features/HAM-FEAT-03-InputAudio/specifications/HAM-SPEC-INT-007-KeyboardTouchGamepadEquivalentLogicalActions/KeyboardTouchGamepadEquivalentLogicalActions.spec-0.0.2.md)
- [HAM-SPEC-INT-008](strategies/HAM-STRAT-02-PlayerFreedomAdaptivePresentationAccessibilityOfflineAndLocalMult/motivators/HAM-MOTI-03-PlayerControlAndInclusion/drivers/HAM-DRIV-03-DiversePlayersScreens/features/HAM-FEAT-03-InputAudio/specifications/HAM-SPEC-INT-008-ActualHardwareTestToneAndGameSoundsAudible/ActualHardwareTestToneAndGameSoundsAudible.spec-0.0.2.md)

Explicit execution prerequisites:
- None additional.

Inherited cross-references (impact only):
- None.

#### Regression and evidence

Run this node own suite and enrolled child/dependency suites; unique expected case/vector/revision/build/target/fixture leaf per qualification run counted once; shared references deduplicate, repeated/unexpected executions block and retries remain separate work evidence (SPEC-029). Required missing/failed/blocked/NOT RUN evidence prevents acceptance. Record actual output, UTC, source/build/profile/policy/tool/fixture/target hashes, run/attempt, reviewer and raw evidence; verification and intended-use validation separate. Conditional/deferred scope is not required for alpha unless separately approved and enrolled. No test was executed; implementation remains BLOCKED pending tool and isolation qualification.

### HAM-SPEC-INT-006 - Safe available viewport across orientations

Copyright 2026 Frederick Bloom. AGPL-3.0-only.

Class: spec
Version: 0.0.2
Status: active 0.0.2 design contract; qualification NOT RUN.
Scope: Alpha.

#### Contract

Native and browser layouts MUST adapt to safe viewport with landscape priority and accessible controls; no simulation dependence on resize/orientation.

Design trace seeds: REC-T07 REC-T08. Exact limits, fixture values and feature enrollment not yet approved remain explicit prerequisites, not invented results.

Reconciles existing 0.0.1 ID and its two existing case IDs. Prior title: HAM-SPEC-INT-006 - Portrait/landscape uses full available safe area. Historical path retained in Git history; 0.0.2 supersedes active revision.

#### Embedded acceptance suite

| Case | Input and action | Expected output | Verification | Validation | Status |
|---|---|---|---|---|---|
| HAM-SPEC-INT-006-POS | Resize/rotate supported test devices while playing. | Usable safe area, visible/focusable controls, replay unchanged. | Independent reviewer observes exact fixture/input, target/build, raw output/state/diagnostic and compares with expected; record run identity and evidence. | Independent player or maintainer exercises the stated positive use case and confirms actual outcome, not only a log. | NOT RUN |
| HAM-SPEC-INT-006-NEG | Give unusable viewport or unsupported orientation. | Clear accessible safe fallback; no clipped required controls. | Independent reviewer observes exact fixture/input, target/build, raw output/state/diagnostic and compares with expected; record run identity and evidence. | Independent intended user observes safe denial or failure, preserved state/artifact as applicable and actionable recovery. | NOT RUN |
| HAM-SPEC-INT-006-EDGE | Minimum permitted size. | Measured visible/focusable layout per approved bounds. | Independent reviewer observes exact fixture/input, target/build, raw output/state/diagnostic and compares with expected; record run identity and evidence. | Independent intended user exercises the named boundary and observes documented result and limitation. | NOT RUN |

#### Trace links

Primary parent: [HAM-FEAT-03](strategies/HAM-STRAT-02-PlayerFreedomAdaptivePresentationAccessibilityOfflineAndLocalMult/motivators/HAM-MOTI-03-PlayerControlAndInclusion/drivers/HAM-DRIV-03-DiversePlayersScreens/features/HAM-FEAT-03-InputAudio/InputAudio.feat-0.0.2.md).

Owned children:
- None.

Explicit execution prerequisites:
- None additional.

Inherited cross-references (impact only):
- None.

#### Regression and evidence

Run this node own suite and enrolled child/dependency suites; unique expected case/vector/revision/build/target/fixture leaf per qualification run counted once; shared references deduplicate, repeated/unexpected executions block and retries remain separate work evidence (SPEC-029). Required missing/failed/blocked/NOT RUN evidence prevents acceptance. Record actual output, UTC, source/build/profile/policy/tool/fixture/target hashes, run/attempt, reviewer and raw evidence; verification and intended-use validation separate. Conditional/deferred scope is not required for alpha unless separately approved and enrolled. No test was executed; implementation remains BLOCKED pending tool and isolation qualification.

### HAM-SPEC-INT-007 - Equivalent normalized physical inputs

Copyright 2026 Frederick Bloom. AGPL-3.0-only.

Class: spec
Version: 0.0.2
Status: active 0.0.2 design contract; qualification NOT RUN.
Scope: Alpha.

#### Contract

Required keyboard IJKM/cursor, gamepad/joystick, touch and trackball per qualified matrix, handedness/sensitivity/button/key remaps MUST produce same declared logical action.

Design trace seeds: REC-T07 REC-T21. Exact limits, fixture values and feature enrollment not yet approved remain explicit prerequisites, not invented results.

Reconciles existing 0.0.1 ID and its two existing case IDs. Prior title: HAM-SPEC-INT-007 - Keyboard/touch/gamepad equivalent logical actions. Historical path retained in Git history; 0.0.2 supersedes active revision.

#### Embedded acceptance suite

| Case | Input and action | Expected output | Verification | Validation | Status |
|---|---|---|---|---|---|
| HAM-SPEC-INT-007-POS | Map each actual approved device to movement/action fixture and replay. | Normalized action and state traces equal for equivalent input. | Independent reviewer observes exact fixture/input, target/build, raw output/state/diagnostic and compares with expected; record run identity and evidence. | Independent player or maintainer exercises the stated positive use case and confirms actual outcome, not only a log. | NOT RUN |
| HAM-SPEC-INT-007-NEG | Unplug/focus loss or unauthorized remap. | Clear held action and deny invalid mapping. | Independent reviewer observes exact fixture/input, target/build, raw output/state/diagnostic and compares with expected; record run identity and evidence. | Independent intended user observes safe denial or failure, preserved state/artifact as applicable and actionable recovery. | NOT RUN |
| HAM-SPEC-INT-007-EDGE | Sensitivity minimum/maximum authorized. | Precisely documented valid transform or denial outside bounds. | Independent reviewer observes exact fixture/input, target/build, raw output/state/diagnostic and compares with expected; record run identity and evidence. | Independent intended user exercises the named boundary and observes documented result and limitation. | NOT RUN |

#### Trace links

Primary parent: [HAM-FEAT-03](strategies/HAM-STRAT-02-PlayerFreedomAdaptivePresentationAccessibilityOfflineAndLocalMult/motivators/HAM-MOTI-03-PlayerControlAndInclusion/drivers/HAM-DRIV-03-DiversePlayersScreens/features/HAM-FEAT-03-InputAudio/InputAudio.feat-0.0.2.md).

Owned children:
- None.

Explicit execution prerequisites:
- None additional.

Inherited cross-references (impact only):
- None.

#### Regression and evidence

Run this node own suite and enrolled child/dependency suites; unique expected case/vector/revision/build/target/fixture leaf per qualification run counted once; shared references deduplicate, repeated/unexpected executions block and retries remain separate work evidence (SPEC-029). Required missing/failed/blocked/NOT RUN evidence prevents acceptance. Record actual output, UTC, source/build/profile/policy/tool/fixture/target hashes, run/attempt, reviewer and raw evidence; verification and intended-use validation separate. Conditional/deferred scope is not required for alpha unless separately approved and enrolled. No test was executed; implementation remains BLOCKED pending tool and isolation qualification.

### HAM-SPEC-INT-008 - Actual hardware audio and recovery

Copyright 2026 Frederick Bloom. AGPL-3.0-only.

Class: spec
Version: 0.0.2
Status: active 0.0.2 design contract; qualification NOT RUN.
Scope: Alpha.

#### Contract

Actual original/lawful tone/cues MUST be audible on approved native/browser devices; mute/volume transaction and recovery explicit; native callback no lock/block/alloc/log.

Design trace seeds: REC-T08. Exact limits, fixture values and feature enrollment not yet approved remain explicit prerequisites, not invented results.

Reconciles existing 0.0.1 ID and its two existing case IDs. Prior title: HAM-SPEC-INT-008 - Actual hardware test tone and game sounds audible. Historical path retained in Git history; 0.0.2 supersedes active revision.

#### Embedded acceptance suite

| Case | Input and action | Expected output | Verification | Validation | Status |
|---|---|---|---|---|---|
| HAM-SPEC-INT-008-POS | Witness tone and gameplay cue, change permitted volume and mute. | Audible output/level or silence as requested; score/replay unchanged; callback bounded. | Independent reviewer observes exact fixture/input, target/build, raw output/state/diagnostic and compares with expected; record run identity and evidence. | Independent player or maintainer exercises the stated positive use case and confirms actual outcome, not only a log. | NOT RUN |
| HAM-SPEC-INT-008-NEG | Deny browser autoplay/unplug audio. | Actionable diagnostic, no phantom playback claim or sim mutation. | Independent reviewer observes exact fixture/input, target/build, raw output/state/diagnostic and compares with expected; record run identity and evidence. | Independent intended user observes safe denial or failure, preserved state/artifact as applicable and actionable recovery. | NOT RUN |
| HAM-SPEC-INT-008-EDGE | Request volume extrema and mute. | Observed permitted level/silence and no audio-state coupling. | Independent reviewer observes exact fixture/input, target/build, raw output/state/diagnostic and compares with expected; record run identity and evidence. | Independent intended user exercises the named boundary and observes documented result and limitation. | NOT RUN |

#### Trace links

Primary parent: [HAM-FEAT-03](strategies/HAM-STRAT-02-PlayerFreedomAdaptivePresentationAccessibilityOfflineAndLocalMult/motivators/HAM-MOTI-03-PlayerControlAndInclusion/drivers/HAM-DRIV-03-DiversePlayersScreens/features/HAM-FEAT-03-InputAudio/InputAudio.feat-0.0.2.md).

Owned children:
- None.

Explicit execution prerequisites:
- None additional.

Inherited cross-references (impact only):
- None.

#### Regression and evidence

Run this node own suite and enrolled child/dependency suites; unique expected case/vector/revision/build/target/fixture leaf per qualification run counted once; shared references deduplicate, repeated/unexpected executions block and retries remain separate work evidence (SPEC-029). Required missing/failed/blocked/NOT RUN evidence prevents acceptance. Record actual output, UTC, source/build/profile/policy/tool/fixture/target hashes, run/attempt, reviewer and raw evidence; verification and intended-use validation separate. Conditional/deferred scope is not required for alpha unless separately approved and enrolled. No test was executed; implementation remains BLOCKED pending tool and isolation qualification.

### HAM-MOTI-04 - Local resilience

Copyright 2026 Frederick Bloom. AGPL-3.0-only.

Class: moti
Version: 0.0.2
Status: active 0.0.2 design contract; qualification NOT RUN.
Scope: Alpha.

#### Contract

Support offline sources, transactional settings, save/replay/help and authorized local seats without service dependence.

Design trace seeds: REC-T09 REC-T09a REC-T09b REC-T21. Exact limits, fixture values and feature enrollment not yet approved remain explicit prerequisites, not invented results.

Reconciles existing 0.0.1 ID and its two existing case IDs. Prior title: HAM-MOTI-04 - local resilience. Historical path retained in Git history; 0.0.2 supersedes active revision.

#### Embedded acceptance suite

| Case | Input and action | Expected output | Verification | Validation | Status |
|---|---|---|---|---|---|
| HAM-MOTI-04-POS | Disable network after admitted install; alter setting, save and resume offline. | State/revision and replay recovered, catalog/help accessible. | Independent reviewer checks composed evidence and exact expected result, plus own case distinct from enrolled child/dependency runs. | Independent player or maintainer exercises the stated positive use case and confirms actual outcome, not only a log. | NOT RUN |
| HAM-MOTI-04-NEG | Quota/write failure or stale request. | Prior durable revision intact, explicit error. | Independent reviewer checks composed evidence and exact expected result, plus own case distinct from enrolled child/dependency runs. | Independent intended user observes safe denial or failure, preserved state/artifact as applicable and actionable recovery. | NOT RUN |
| HAM-MOTI-04-EDGE | Offline catalog contains no matches. | Empty result, no external fetch or implicit execution. | Independent reviewer checks composed evidence and exact expected result, plus own case distinct from enrolled child/dependency runs. | Independent intended user exercises the named boundary and observes documented result and limitation. | NOT RUN |

#### Trace links

Primary parent: [HAM-STRAT-02](strategies/HAM-STRAT-02-PlayerFreedomAdaptivePresentationAccessibilityOfflineAndLocalMult/PlayerFreedomAdaptivePresentationAccessibilityOfflineAndLocalMult.strat-0.0.2.md).

Owned children:
- [HAM-DRIV-04](strategies/HAM-STRAT-02-PlayerFreedomAdaptivePresentationAccessibilityOfflineAndLocalMult/motivators/HAM-MOTI-04-LocalResilience/drivers/HAM-DRIV-04-ServiceNetworkLoss/ServiceNetworkLoss.driv-0.0.2.md)

Explicit execution prerequisites:
- None additional.

Inherited cross-references (impact only):
- None.

#### Regression and evidence

Run this node own suite and enrolled child/dependency suites; unique expected case/vector/revision/build/target/fixture leaf per qualification run counted once; shared references deduplicate, repeated/unexpected executions block and retries remain separate work evidence (SPEC-029). Required missing/failed/blocked/NOT RUN evidence prevents acceptance. Record actual output, UTC, source/build/profile/policy/tool/fixture/target hashes, run/attempt, reviewer and raw evidence; verification and intended-use validation separate. Conditional/deferred scope is not required for alpha unless separately approved and enrolled. No test was executed; implementation remains BLOCKED pending tool and isolation qualification.

### HAM-DRIV-04 - Service and network loss

Copyright 2026 Frederick Bloom. AGPL-3.0-only.

Class: driv
Version: 0.0.2
Status: active 0.0.2 design contract; qualification NOT RUN.
Scope: Alpha.

#### Contract

Avoid external service dependency through local registry, durable state and offline play.

Design trace seeds: REC-T09 REC-T21 REC-T25. Exact limits, fixture values and feature enrollment not yet approved remain explicit prerequisites, not invented results.

Reconciles existing 0.0.1 ID and its two existing case IDs. Prior title: HAM-DRIV-04 - service/network loss. Historical path retained in Git history; 0.0.2 supersedes active revision.

#### Embedded acceptance suite

| Case | Input and action | Expected output | Verification | Validation | Status |
|---|---|---|---|---|---|
| HAM-DRIV-04-POS | Disconnect network during play/save/help. | Resume exact revision. | Independent reviewer checks composed evidence and exact expected result, plus own case distinct from enrolled child/dependency runs. | Independent player or maintainer exercises the stated positive use case and confirms actual outcome, not only a log. | NOT RUN |
| HAM-DRIV-04-NEG | Simulate failed save or revoked package. | No partial commit/revoked execution. | Independent reviewer checks composed evidence and exact expected result, plus own case distinct from enrolled child/dependency runs. | Independent intended user observes safe denial or failure, preserved state/artifact as applicable and actionable recovery. | NOT RUN |
| HAM-DRIV-04-EDGE | Missing optional root. | Diagnose unavailable; remaining trusted sources visible. | Independent reviewer checks composed evidence and exact expected result, plus own case distinct from enrolled child/dependency runs. | Independent intended user exercises the named boundary and observes documented result and limitation. | NOT RUN |

#### Trace links

Primary parent: [HAM-MOTI-04](strategies/HAM-STRAT-02-PlayerFreedomAdaptivePresentationAccessibilityOfflineAndLocalMult/motivators/HAM-MOTI-04-LocalResilience/LocalResilience.moti-0.0.2.md).

Owned children:
- [HAM-FEAT-04](strategies/HAM-STRAT-02-PlayerFreedomAdaptivePresentationAccessibilityOfflineAndLocalMult/motivators/HAM-MOTI-04-LocalResilience/drivers/HAM-DRIV-04-ServiceNetworkLoss/features/HAM-FEAT-04-CabinetSession/CabinetSession.feat-0.0.2.md)
- [HAM-FEAT-05](strategies/HAM-STRAT-02-PlayerFreedomAdaptivePresentationAccessibilityOfflineAndLocalMult/motivators/HAM-MOTI-04-LocalResilience/drivers/HAM-DRIV-04-ServiceNetworkLoss/features/HAM-FEAT-05-Multiplayer/Multiplayer.feat-0.0.2.md)

Explicit execution prerequisites:
- None additional.

Inherited cross-references (impact only):
- [HAM-FEAT-01](strategies/HAM-STRAT-01-PortableUniversalGameEngineAndSafeCartridgeEcosystem/motivators/HAM-MOTI-01-CommonPortableEngine/drivers/HAM-DRIV-01-FragmentedDevices/features/HAM-FEAT-01-UniversalCabinet/UniversalCabinet.feat-0.0.2.md)
- [HAM-FEAT-09](strategies/HAM-STRAT-03-SelfContainedKnowledgeDistributionRebuildAndRecovery/motivators/HAM-MOTI-06-Reproducibility/drivers/HAM-DRIV-06-LostCodeContext/features/HAM-FEAT-09-SelfExport/SelfExport.feat-0.0.2.md)
- [HAM-FEAT-11](strategies/HAM-STRAT-05-ContentRightsSoftwareAndGameStateIntegrity/motivators/HAM-MOTI-10-DistributionCompatibility/drivers/HAM-DRIV-10-PlatformRestrictions/features/HAM-FEAT-11-PlatformDistributionAndReleasePolicy/PlatformDistributionAndReleasePolicy.feat-0.0.2.md)

#### Regression and evidence

Run this node own suite and enrolled child/dependency suites; unique expected case/vector/revision/build/target/fixture leaf per qualification run counted once; shared references deduplicate, repeated/unexpected executions block and retries remain separate work evidence (SPEC-029). Required missing/failed/blocked/NOT RUN evidence prevents acceptance. Record actual output, UTC, source/build/profile/policy/tool/fixture/target hashes, run/attempt, reviewer and raw evidence; verification and intended-use validation separate. Conditional/deferred scope is not required for alpha unless separately approved and enrolled. No test was executed; implementation remains BLOCKED pending tool and isolation qualification.

### HAM-FEAT-04 - Cabinet session

Copyright 2026 Frederick Bloom. AGPL-3.0-only.

Class: feat
Version: 0.0.2
Status: active 0.0.2 design contract; qualification NOT RUN.
Scope: Alpha.

#### Contract

Gameplay-first HUD, on-demand settings, catalog and ordered search, transactional scores/settings/save/replay, idle demo and offline help.

Design trace seeds: REC-T09 REC-T09a REC-T09b REC-T21 REC-T23 REC-T25. Exact limits, fixture values and feature enrollment not yet approved remain explicit prerequisites, not invented results.

Reconciles existing 0.0.1 ID and its two existing case IDs. Prior title: HAM-FEAT-04 - cabinet/session. Historical path retained in Git history; 0.0.2 supersedes active revision.

#### Embedded acceptance suite

| Case | Input and action | Expected output | Verification | Validation | Status |
|---|---|---|---|---|---|
| HAM-FEAT-04-POS | Select admitted game, alter permitted setting, offline resume/help. | Correct catalog/revision/replay; settings initially hidden. | Independent reviewer checks composed evidence and exact expected result, plus own case distinct from enrolled child/dependency runs. | Independent player or maintainer exercises the stated positive use case and confirms actual outcome, not only a log. | NOT RUN |
| HAM-FEAT-04-NEG | Conflicting identity, denied option or failed write. | No implicit execution/install; old state intact. | Independent reviewer checks composed evidence and exact expected result, plus own case distinct from enrolled child/dependency runs. | Independent intended user observes safe denial or failure, preserved state/artifact as applicable and actionable recovery. | NOT RUN |
| HAM-FEAT-04-EDGE | Invalid player/lives combination or empty result. | Explicit denial/empty, no mutation. | Independent reviewer checks composed evidence and exact expected result, plus own case distinct from enrolled child/dependency runs. | Independent intended user exercises the named boundary and observes documented result and limitation. | NOT RUN |

#### Trace links

Primary parent: [HAM-DRIV-04](strategies/HAM-STRAT-02-PlayerFreedomAdaptivePresentationAccessibilityOfflineAndLocalMult/motivators/HAM-MOTI-04-LocalResilience/drivers/HAM-DRIV-04-ServiceNetworkLoss/ServiceNetworkLoss.driv-0.0.2.md).

Owned children:
- [HAM-SPEC-INT-009](strategies/HAM-STRAT-02-PlayerFreedomAdaptivePresentationAccessibilityOfflineAndLocalMult/motivators/HAM-MOTI-04-LocalResilience/drivers/HAM-DRIV-04-ServiceNetworkLoss/features/HAM-FEAT-04-CabinetSession/specifications/HAM-SPEC-INT-009-LiveDifficultyChangesAtValidBoundary/LiveDifficultyChangesAtValidBoundary.spec-0.0.2.md)
- [HAM-SPEC-INT-010](strategies/HAM-STRAT-02-PlayerFreedomAdaptivePresentationAccessibilityOfflineAndLocalMult/motivators/HAM-MOTI-04-LocalResilience/drivers/HAM-DRIV-04-ServiceNetworkLoss/features/HAM-FEAT-04-CabinetSession/specifications/HAM-SPEC-INT-010-UserAddsLivesAndAssistedScoreIsDistinguished/UserAddsLivesAndAssistedScoreIsDistinguished.spec-0.0.2.md)
- [HAM-SPEC-INT-011](strategies/HAM-STRAT-02-PlayerFreedomAdaptivePresentationAccessibilityOfflineAndLocalMult/motivators/HAM-MOTI-04-LocalResilience/drivers/HAM-DRIV-04-ServiceNetworkLoss/features/HAM-FEAT-04-CabinetSession/specifications/HAM-SPEC-INT-011-CatalogFiltersByDateSemverTypeRating/CatalogFiltersByDateSemverTypeRating.spec-0.0.2.md)
- [HAM-SPEC-INT-012](strategies/HAM-STRAT-02-PlayerFreedomAdaptivePresentationAccessibilityOfflineAndLocalMult/motivators/HAM-MOTI-04-LocalResilience/drivers/HAM-DRIV-04-ServiceNetworkLoss/features/HAM-FEAT-04-CabinetSession/specifications/HAM-SPEC-INT-012-IdleDemoAndContextualHelp/IdleDemoAndContextualHelp.spec-0.0.2.md)
- [HAM-SPEC-INT-037](strategies/HAM-STRAT-02-PlayerFreedomAdaptivePresentationAccessibilityOfflineAndLocalMult/motivators/HAM-MOTI-04-LocalResilience/drivers/HAM-DRIV-04-ServiceNetworkLoss/features/HAM-FEAT-04-CabinetSession/specifications/HAM-SPEC-INT-037-DurableScopedSettings/DurableScopedSettings.spec-0.0.2.md)
- [HAM-SPEC-INT-038](strategies/HAM-STRAT-02-PlayerFreedomAdaptivePresentationAccessibilityOfflineAndLocalMult/motivators/HAM-MOTI-04-LocalResilience/drivers/HAM-DRIV-04-ServiceNetworkLoss/features/HAM-FEAT-04-CabinetSession/specifications/HAM-SPEC-INT-038-GameplayFirstOnDemandSettings/GameplayFirstOnDemandSettings.spec-0.0.2.md)
- [HAM-SPEC-INT-039](strategies/HAM-STRAT-02-PlayerFreedomAdaptivePresentationAccessibilityOfflineAndLocalMult/motivators/HAM-MOTI-04-LocalResilience/drivers/HAM-DRIV-04-ServiceNetworkLoss/features/HAM-FEAT-04-CabinetSession/specifications/HAM-SPEC-INT-039-OrderedConfigurableCartridgeRoots/OrderedConfigurableCartridgeRoots.spec-0.0.2.md)

Explicit execution prerequisites:
- None additional.

Inherited cross-references (impact only):
- None.

#### Regression and evidence

Run this node own suite and enrolled child/dependency suites; unique expected case/vector/revision/build/target/fixture leaf per qualification run counted once; shared references deduplicate, repeated/unexpected executions block and retries remain separate work evidence (SPEC-029). Required missing/failed/blocked/NOT RUN evidence prevents acceptance. Record actual output, UTC, source/build/profile/policy/tool/fixture/target hashes, run/attempt, reviewer and raw evidence; verification and intended-use validation separate. Conditional/deferred scope is not required for alpha unless separately approved and enrolled. No test was executed; implementation remains BLOCKED pending tool and isolation qualification.

### HAM-SPEC-INT-009 - Live difficulty and skill transaction

Copyright 2026 Frederick Bloom. AGPL-3.0-only.

Class: spec
Version: 0.0.2
Status: active 0.0.2 design contract; qualification NOT RUN.
Scope: Alpha.

#### Contract

Authorized game-declared skill setting MUST apply at safe tick, with exact recorded revision/effect, not corrupt save/score or silently reset.

Design trace seeds: REC-T09 REC-T21. Exact limits, fixture values and feature enrollment not yet approved remain explicit prerequisites, not invented results.

Reconciles existing 0.0.1 ID and its two existing case IDs. Prior title: HAM-SPEC-INT-009 - Live difficulty changes at valid boundary. Historical path retained in Git history; 0.0.2 supersedes active revision.

#### Embedded acceptance suite

| Case | Input and action | Expected output | Verification | Validation | Status |
|---|---|---|---|---|---|
| HAM-SPEC-INT-009-POS | Start revision r1 and permitted skill change at named safe tick. | r2 effective value and one commit receipt; declared score policy and progress retained. | Independent reviewer observes exact fixture/input, target/build, raw output/state/diagnostic and compares with expected; record run identity and evidence. | Independent player or maintainer exercises the stated positive use case and confirms actual outcome, not only a log. | NOT RUN |
| HAM-SPEC-INT-009-NEG | Request out-of-range or stale revision. | Reject preserving r1 and replay. | Independent reviewer observes exact fixture/input, target/build, raw output/state/diagnostic and compares with expected; record run identity and evidence. | Independent intended user observes safe denial or failure, preserved state/artifact as applicable and actionable recovery. | NOT RUN |
| HAM-SPEC-INT-009-EDGE | Request bound value. | Accept exactly if game permits; adjacent out-of-range rejected. | Independent reviewer observes exact fixture/input, target/build, raw output/state/diagnostic and compares with expected; record run identity and evidence. | Independent intended user exercises the named boundary and observes documented result and limitation. | NOT RUN |

#### Trace links

Primary parent: [HAM-FEAT-04](strategies/HAM-STRAT-02-PlayerFreedomAdaptivePresentationAccessibilityOfflineAndLocalMult/motivators/HAM-MOTI-04-LocalResilience/drivers/HAM-DRIV-04-ServiceNetworkLoss/features/HAM-FEAT-04-CabinetSession/CabinetSession.feat-0.0.2.md).

Owned children:
- None.

Explicit execution prerequisites:
- None additional.

Inherited cross-references (impact only):
- None.

#### Regression and evidence

Run this node own suite and enrolled child/dependency suites; unique expected case/vector/revision/build/target/fixture leaf per qualification run counted once; shared references deduplicate, repeated/unexpected executions block and retries remain separate work evidence (SPEC-029). Required missing/failed/blocked/NOT RUN evidence prevents acceptance. Record actual output, UTC, source/build/profile/policy/tool/fixture/target hashes, run/attempt, reviewer and raw evidence; verification and intended-use validation separate. Conditional/deferred scope is not required for alpha unless separately approved and enrolled. No test was executed; implementation remains BLOCKED pending tool and isolation qualification.

### HAM-SPEC-INT-010 - Player count lives and assisted score

Copyright 2026 Frederick Bloom. AGPL-3.0-only.

Class: spec
Version: 0.0.2
Status: active 0.0.2 design contract; qualification NOT RUN.
Scope: Alpha.

#### Contract

Players and lives MUST be separately adjustable only within game/host bounds and seat policy, with explicit assisted-score class where rules require.

Design trace seeds: D-06 REC-T09 REC-T21. Exact limits, fixture values and feature enrollment not yet approved remain explicit prerequisites, not invented results.

Reconciles existing 0.0.1 ID and its two existing case IDs. Prior title: HAM-SPEC-INT-010 - User adds lives and assisted score is distinguished. Historical path retained in Git history; 0.0.2 supersedes active revision.

#### Embedded acceptance suite

| Case | Input and action | Expected output | Verification | Validation | Status |
|---|---|---|---|---|---|
| HAM-SPEC-INT-010-POS | Start declared player/lives tuple, add permitted life or player at safe tick. | Expected separate counts/seat mapping and assistance classification; no unauthorized reset. | Independent reviewer observes exact fixture/input, target/build, raw output/state/diagnostic and compares with expected; record run identity and evidence. | Independent player or maintainer exercises the stated positive use case and confirms actual outcome, not only a log. | NOT RUN |
| HAM-SPEC-INT-010-NEG | Request incompatible player capacity or unapproved extra life. | Reject with identical old counts/state. | Independent reviewer observes exact fixture/input, target/build, raw output/state/diagnostic and compares with expected; record run identity and evidence. | Independent intended user observes safe denial or failure, preserved state/artifact as applicable and actionable recovery. | NOT RUN |
| HAM-SPEC-INT-010-EDGE | At declared max counts. | Permitted only at valid bound; subsequent increment denied. | Independent reviewer observes exact fixture/input, target/build, raw output/state/diagnostic and compares with expected; record run identity and evidence. | Independent intended user exercises the named boundary and observes documented result and limitation. | NOT RUN |

#### Trace links

Primary parent: [HAM-FEAT-04](strategies/HAM-STRAT-02-PlayerFreedomAdaptivePresentationAccessibilityOfflineAndLocalMult/motivators/HAM-MOTI-04-LocalResilience/drivers/HAM-DRIV-04-ServiceNetworkLoss/features/HAM-FEAT-04-CabinetSession/CabinetSession.feat-0.0.2.md).

Owned children:
- None.

Explicit execution prerequisites:
- None additional.

Inherited cross-references (impact only):
- None.

#### Regression and evidence

Run this node own suite and enrolled child/dependency suites; unique expected case/vector/revision/build/target/fixture leaf per qualification run counted once; shared references deduplicate, repeated/unexpected executions block and retries remain separate work evidence (SPEC-029). Required missing/failed/blocked/NOT RUN evidence prevents acceptance. Record actual output, UTC, source/build/profile/policy/tool/fixture/target hashes, run/attempt, reviewer and raw evidence; verification and intended-use validation separate. Conditional/deferred scope is not required for alpha unless separately approved and enrolled. No test was executed; implementation remains BLOCKED pending tool and isolation qualification.

### HAM-SPEC-INT-011 - Catalog filter and SemVer

Copyright 2026 Frederick Bloom. AGPL-3.0-only.

Class: spec
Version: 0.0.2
Status: active 0.0.2 design contract; qualification NOT RUN.
Scope: Alpha.

#### Contract

Local catalog MUST filter known date/type/rating/version intersections deterministically; unknown rating is not admission and SemVer compares numeric components.

Design trace seeds: REC-T09a. Exact limits, fixture values and feature enrollment not yet approved remain explicit prerequisites, not invented results.

Reconciles existing 0.0.1 ID and its two existing case IDs. Prior title: HAM-SPEC-INT-011 - Catalog filters by date, SemVer, type, rating. Historical path retained in Git history; 0.0.2 supersedes active revision.

#### Embedded acceptance suite

| Case | Input and action | Expected output | Verification | Validation | Status |
|---|---|---|---|---|---|
| HAM-SPEC-INT-011-POS | Fixture A 0.9.0 and 0.10.0, B other rating/date/type; select known filter sets. | Exact expected IDs/intersections; 0.10.0 after 0.9.0. | Independent reviewer observes exact fixture/input, target/build, raw output/state/diagnostic and compares with expected; record run identity and evidence. | Independent player or maintainer exercises the stated positive use case and confirms actual outcome, not only a log. | NOT RUN |
| HAM-SPEC-INT-011-NEG | Submit malformed filter or conflicting identity. | Typed error, no hidden shadow or activation. | Independent reviewer observes exact fixture/input, target/build, raw output/state/diagnostic and compares with expected; record run identity and evidence. | Independent intended user observes safe denial or failure, preserved state/artifact as applicable and actionable recovery. | NOT RUN |
| HAM-SPEC-INT-011-EDGE | No matching fixture. | Empty list, no implicit network or run. | Independent reviewer observes exact fixture/input, target/build, raw output/state/diagnostic and compares with expected; record run identity and evidence. | Independent intended user exercises the named boundary and observes documented result and limitation. | NOT RUN |

#### Trace links

Primary parent: [HAM-FEAT-04](strategies/HAM-STRAT-02-PlayerFreedomAdaptivePresentationAccessibilityOfflineAndLocalMult/motivators/HAM-MOTI-04-LocalResilience/drivers/HAM-DRIV-04-ServiceNetworkLoss/features/HAM-FEAT-04-CabinetSession/CabinetSession.feat-0.0.2.md).

Owned children:
- None.

Explicit execution prerequisites:
- None additional.

Inherited cross-references (impact only):
- None.

#### Regression and evidence

Run this node own suite and enrolled child/dependency suites; unique expected case/vector/revision/build/target/fixture leaf per qualification run counted once; shared references deduplicate, repeated/unexpected executions block and retries remain separate work evidence (SPEC-029). Required missing/failed/blocked/NOT RUN evidence prevents acceptance. Record actual output, UTC, source/build/profile/policy/tool/fixture/target hashes, run/attempt, reviewer and raw evidence; verification and intended-use validation separate. Conditional/deferred scope is not required for alpha unless separately approved and enrolled. No test was executed; implementation remains BLOCKED pending tool and isolation qualification.

### HAM-SPEC-INT-012 - Idle demo and contextual offline help

Copyright 2026 Frederick Bloom. AGPL-3.0-only.

Class: spec
Version: 0.0.2
Status: active 0.0.2 design contract; qualification NOT RUN.
Scope: Alpha.

#### Contract

Only admitted game may enter demo at approved idle threshold; input exits without score/save mutation and relevant help remains offline.

Design trace seeds: REC-T09b. Exact limits, fixture values and feature enrollment not yet approved remain explicit prerequisites, not invented results.

Reconciles existing 0.0.1 ID and its two existing case IDs. Prior title: HAM-SPEC-INT-012 - Idle demo and contextual help. Historical path retained in Git history; 0.0.2 supersedes active revision.

#### Embedded acceptance suite

| Case | Input and action | Expected output | Verification | Validation | Status |
|---|---|---|---|---|---|
| HAM-SPEC-INT-012-POS | At threshold T idle on approved game, open help, then input. | Demo starts at T, exact prior score/save and contextual help; exit on input. | Independent reviewer observes exact fixture/input, target/build, raw output/state/diagnostic and compares with expected; record run identity and evidence. | Independent player or maintainer exercises the stated positive use case and confirms actual outcome, not only a log. | NOT RUN |
| HAM-SPEC-INT-012-NEG | Unreviewed game or missing help asset. | No unauthorized demo; explicit unavailable help. | Independent reviewer observes exact fixture/input, target/build, raw output/state/diagnostic and compares with expected; record run identity and evidence. | Independent intended user observes safe denial or failure, preserved state/artifact as applicable and actionable recovery. | NOT RUN |
| HAM-SPEC-INT-012-EDGE | T-1 with repeated interruptions. | No premature demo or lost progress. | Independent reviewer observes exact fixture/input, target/build, raw output/state/diagnostic and compares with expected; record run identity and evidence. | Independent intended user exercises the named boundary and observes documented result and limitation. | NOT RUN |

#### Trace links

Primary parent: [HAM-FEAT-04](strategies/HAM-STRAT-02-PlayerFreedomAdaptivePresentationAccessibilityOfflineAndLocalMult/motivators/HAM-MOTI-04-LocalResilience/drivers/HAM-DRIV-04-ServiceNetworkLoss/features/HAM-FEAT-04-CabinetSession/CabinetSession.feat-0.0.2.md).

Owned children:
- None.

Explicit execution prerequisites:
- None additional.

Inherited cross-references (impact only):
- None.

#### Regression and evidence

Run this node own suite and enrolled child/dependency suites; unique expected case/vector/revision/build/target/fixture leaf per qualification run counted once; shared references deduplicate, repeated/unexpected executions block and retries remain separate work evidence (SPEC-029). Required missing/failed/blocked/NOT RUN evidence prevents acceptance. Record actual output, UTC, source/build/profile/policy/tool/fixture/target hashes, run/attempt, reviewer and raw evidence; verification and intended-use validation separate. Conditional/deferred scope is not required for alpha unless separately approved and enrolled. No test was executed; implementation remains BLOCKED pending tool and isolation qualification.

### HAM-SPEC-INT-037 - Durable scoped settings

Copyright 2026 Frederick Bloom. AGPL-3.0-only.

Class: spec
Version: 0.0.2
Status: active 0.0.2 design contract; qualification NOT RUN.
Scope: Alpha.

#### Contract

Machine/game/player/device/session authorized precedence, durable CAS at safe tick, XDG native and IndexedDB browser; no cookies/authoritative localStorage. Preserve replay and exact prior revision on denied or crashed write.

Design trace seeds: REC-T21. Exact limits, fixture values and feature enrollment not yet approved remain explicit prerequisites, not invented results.

New scoped ownership node from Draft003 acceptance/design gaps; no additional game/release scope.


#### Settings model and transaction

Settings are host-scoped records with declared schema version, machine/game/player/device/session scope and identity, revision, field identity/type/value, source scope, admissibility policy, and persistence status. Determine effective settings only for authorized matching scopes: host defaults, persisted machine, game, matching player/device overrides, then explicit session override, with field-level applicability and hard safety limits checked on the final candidate. If player/device overlaps are applicable to one field, a documented deterministic precedence must be approved. Game-declared policy may restrict values or live mutability, never expand host capability. Report effective value/provenance and denial reasons. No hidden implicit reset, unauthorized global propagation or write to another user's scope.

Request includes expected revision and scope; stage candidate against approved schema and game bounds. At a safe simulation tick, atomically publish the effective settings and durable commit receipt only after successful persistence, with correlation to tick/state and old/new revision. Concurrent/stale request, unsupported change, permission/quota/write failure or migration error must retain previous committed revision, logical state and applicable effective settings, and emit typed denial. Session-only overlay is explicitly nondurable. Native XDG config and browser IndexedDB are authoritative per target; cookies or authoritative localStorage are not. No false saved state; restart recovers last confirmed revision, with incompatible version explicit rather than silent discard. Migration must preserve previous readable revision on failed change.

Fixture for one allowed field: machine default V0, game V1, matching player/device V2 and session V3. Effective=V3 while overlay active, underlying persistent value V2; session exit exposes V2. Persist change V2 -> V4 from revision r1, safe tick t, returns r2 with durable receipt, restart offline resolves V4. Another request using r1 is rejected without effects. Inject failure before durable commit, restart and compare old record/identity; verify no candidate leakage, false ack or cross-profile changes. Test invalid value, unknown field, absent device, exact approved bound and next value beyond boundary; numeric and player/device tie-break policies require G5/G6 decisions.

#### Embedded acceptance suite

| Case | Input and action | Expected output | Verification | Validation | Status |
|---|---|---|---|---|---|
| HAM-SPEC-INT-037-POS | Apply r1 to r2 and restart offline with machine/game/player/device/session fixtures. | Exact effective settings/replay and one durable receipt. | Independent reviewer observes exact fixture/input, target/build, raw output/state/diagnostic and compares with expected; record run identity and evidence. | Independent player or maintainer exercises the stated positive use case and confirms actual outcome, not only a log. | NOT RUN |
| HAM-SPEC-INT-037-NEG | Stale revision, quota/write/crash failure or incompatible save. | Old durable state retained; typed diagnostic. | Independent reviewer observes exact fixture/input, target/build, raw output/state/diagnostic and compares with expected; record run identity and evidence. | Independent intended user observes safe denial or failure, preserved state/artifact as applicable and actionable recovery. | NOT RUN |
| HAM-SPEC-INT-037-EDGE | Approved storage bound or permission denial. | Explicit error and no false durable-save claim. | Independent reviewer observes exact fixture/input, target/build, raw output/state/diagnostic and compares with expected; record run identity and evidence. | Independent intended user exercises the named boundary and observes documented result and limitation. | NOT RUN |

#### Trace links

Primary parent: [HAM-FEAT-04](strategies/HAM-STRAT-02-PlayerFreedomAdaptivePresentationAccessibilityOfflineAndLocalMult/motivators/HAM-MOTI-04-LocalResilience/drivers/HAM-DRIV-04-ServiceNetworkLoss/features/HAM-FEAT-04-CabinetSession/CabinetSession.feat-0.0.2.md).

Owned children:
- None.

Explicit execution prerequisites:
- None additional.

Inherited cross-references (impact only):
- None.

#### Regression and evidence

Run this node own suite and enrolled child/dependency suites; unique expected case/vector/revision/build/target/fixture leaf per qualification run counted once; shared references deduplicate, repeated/unexpected executions block and retries remain separate work evidence (SPEC-029). Required missing/failed/blocked/NOT RUN evidence prevents acceptance. Record actual output, UTC, source/build/profile/policy/tool/fixture/target hashes, run/attempt, reviewer and raw evidence; verification and intended-use validation separate. Conditional/deferred scope is not required for alpha unless separately approved and enrolled. No test was executed; implementation remains BLOCKED pending tool and isolation qualification.

### HAM-SPEC-INT-038 - Gameplay-first on-demand settings

Copyright 2026 Frederick Bloom. AGPL-3.0-only.

Class: spec
Version: 0.0.2
Status: active 0.0.2 design contract; qualification NOT RUN.
Scope: Alpha.

#### Contract

Main game viewport with compact score/lives/player/settings affordance only; settings explicitly invoked, accessible focus/close/cancel, valid safe-tick apply; no persistent panel or state reset.

Design trace seeds: REC-T23. Exact limits, fixture values and feature enrollment not yet approved remain explicit prerequisites, not invented results.

New scoped ownership node from Draft003 acceptance/design gaps; no additional game/release scope.

#### Embedded acceptance suite

| Case | Input and action | Expected output | Verification | Validation | Status |
|---|---|---|---|---|---|
| HAM-SPEC-INT-038-POS | Observe ordinary play; open settings each required accessible input, change permitted value, close. | No unsolicited panel, valid receipt and unchanged canonical score/progress. | Independent reviewer observes exact fixture/input, target/build, raw output/state/diagnostic and compares with expected; record run identity and evidence. | Independent player or maintainer exercises the stated positive use case and confirms actual outcome, not only a log. | NOT RUN |
| HAM-SPEC-INT-038-NEG | Spontaneous overlay, stale/invalid change or cancel. | No unintended mutation; deny invalid operation. | Independent reviewer observes exact fixture/input, target/build, raw output/state/diagnostic and compares with expected; record run identity and evidence. | Independent intended user observes safe denial or failure, preserved state/artifact as applicable and actionable recovery. | NOT RUN |
| HAM-SPEC-INT-038-EDGE | Resize/rotate with settings open. | Safe focus/layout and declared pause policy conserved. | Independent reviewer observes exact fixture/input, target/build, raw output/state/diagnostic and compares with expected; record run identity and evidence. | Independent intended user exercises the named boundary and observes documented result and limitation. | NOT RUN |

#### Trace links

Primary parent: [HAM-FEAT-04](strategies/HAM-STRAT-02-PlayerFreedomAdaptivePresentationAccessibilityOfflineAndLocalMult/motivators/HAM-MOTI-04-LocalResilience/drivers/HAM-DRIV-04-ServiceNetworkLoss/features/HAM-FEAT-04-CabinetSession/CabinetSession.feat-0.0.2.md).

Owned children:
- None.

Explicit execution prerequisites:
- [HAM-SPEC-INT-003](strategies/HAM-STRAT-02-PlayerFreedomAdaptivePresentationAccessibilityOfflineAndLocalMult/motivators/HAM-MOTI-02-SeamlessTransitions/drivers/HAM-DRIV-02-SwitchesCorruptSessions/features/HAM-FEAT-02-Graphics/specifications/HAM-SPEC-INT-003-2d25dLiveSwitchPreservesState/2d25dLiveSwitchPreservesState.spec-0.0.2.md)
- [HAM-SPEC-INT-006](strategies/HAM-STRAT-02-PlayerFreedomAdaptivePresentationAccessibilityOfflineAndLocalMult/motivators/HAM-MOTI-03-PlayerControlAndInclusion/drivers/HAM-DRIV-03-DiversePlayersScreens/features/HAM-FEAT-03-InputAudio/specifications/HAM-SPEC-INT-006-PortraitLandscapeUsesFullAvailableSafeArea/PortraitLandscapeUsesFullAvailableSafeArea.spec-0.0.2.md)
- [HAM-SPEC-INT-007](strategies/HAM-STRAT-02-PlayerFreedomAdaptivePresentationAccessibilityOfflineAndLocalMult/motivators/HAM-MOTI-03-PlayerControlAndInclusion/drivers/HAM-DRIV-03-DiversePlayersScreens/features/HAM-FEAT-03-InputAudio/specifications/HAM-SPEC-INT-007-KeyboardTouchGamepadEquivalentLogicalActions/KeyboardTouchGamepadEquivalentLogicalActions.spec-0.0.2.md)
- [HAM-SPEC-INT-009](strategies/HAM-STRAT-02-PlayerFreedomAdaptivePresentationAccessibilityOfflineAndLocalMult/motivators/HAM-MOTI-04-LocalResilience/drivers/HAM-DRIV-04-ServiceNetworkLoss/features/HAM-FEAT-04-CabinetSession/specifications/HAM-SPEC-INT-009-LiveDifficultyChangesAtValidBoundary/LiveDifficultyChangesAtValidBoundary.spec-0.0.2.md)
- [HAM-SPEC-INT-010](strategies/HAM-STRAT-02-PlayerFreedomAdaptivePresentationAccessibilityOfflineAndLocalMult/motivators/HAM-MOTI-04-LocalResilience/drivers/HAM-DRIV-04-ServiceNetworkLoss/features/HAM-FEAT-04-CabinetSession/specifications/HAM-SPEC-INT-010-UserAddsLivesAndAssistedScoreIsDistinguished/UserAddsLivesAndAssistedScoreIsDistinguished.spec-0.0.2.md)
- [HAM-SPEC-INT-037](strategies/HAM-STRAT-02-PlayerFreedomAdaptivePresentationAccessibilityOfflineAndLocalMult/motivators/HAM-MOTI-04-LocalResilience/drivers/HAM-DRIV-04-ServiceNetworkLoss/features/HAM-FEAT-04-CabinetSession/specifications/HAM-SPEC-INT-037-DurableScopedSettings/DurableScopedSettings.spec-0.0.2.md)

Inherited cross-references (impact only):
- None.

#### Regression and evidence

Run this node own suite and enrolled child/dependency suites; unique expected case/vector/revision/build/target/fixture leaf per qualification run counted once; shared references deduplicate, repeated/unexpected executions block and retries remain separate work evidence (SPEC-029). Required missing/failed/blocked/NOT RUN evidence prevents acceptance. Record actual output, UTC, source/build/profile/policy/tool/fixture/target hashes, run/attempt, reviewer and raw evidence; verification and intended-use validation separate. Conditional/deferred scope is not required for alpha unless separately approved and enrolled. No test was executed; implementation remains BLOCKED pending tool and isolation qualification.

### HAM-SPEC-INT-039 - Ordered configurable cartridge roots

Copyright 2026 Frederick Bloom. AGPL-3.0-only.

Class: spec
Version: 0.0.2
Status: active 0.0.2 design contract; qualification NOT RUN.
Scope: Alpha.

#### Contract

Repeatable --cartridge-dir invocation override then persisted ordered authorized roots then defaults; protected embedded/installed visible, explicit pinned selection precedence, provenance reported, same identity/different digest conflict; no implicit CWD/network/run/install.

Design trace seeds: REC-T25 REC-T09a. Exact limits, fixture values and feature enrollment not yet approved remain explicit prerequisites, not invented results.

New scoped ownership node from Draft003 acceptance/design gaps; no additional game/release scope.


#### Discovery, identity and precedence

Explicit exact authorized cartridge pin takes precedence over normal candidate resolution, not over trust validation. For native discovery, repeatable `--cartridge-dir` replaces the persisted ordered user search-root list for this invocation; absent override, use persisted order, then documented defaults. Embedded/installed entries are protected categories, still enumerated with provenance and not shadowed by filesystem search order. No implicit current-directory or network search. Browser cannot invent host paths; accept explicitly selected authorized import through its constrained storage boundary. Discovery/listing is not installation, loading or running.

Normalize the authorized root configuration, enforce count/size/depth and scan policy, and deterministically enumerate candidates with canonical root qualifier, cartridge ID/version, digest, source category and eligibility result. Open or stage exact bytes for verification and selection; reject changes between discovery identity and later staging/approval. Deny traversal, unauthorized links and root escapes. No directory priority can silently prefer conflicting bytes for the same ID/version. An exact duplicate (same ID/version/digest) may be deduplicated with all provenance retained; conflicting digests must be reported and not auto-resolved. Explicit authorized digest/root-qualified selection still requires complete admission. Preserve prior installed and active state on scan/selection failure.

Illustrative vector: persisted [R1,R2]; R1 holds A@1 digest D1, R2 holds A@1 D1 and B@1 D2. Show one selectable A with both provenance edges and B; override [R2,R1] reverses configured discovery order but not identity; exact approved A/D1 selection is identical. Change R2 A to D3 -> conflict for A, no automatic load; B and protected entries remain reported. Explicit pinned A/D1 is accepted only with authorization and matching actual bytes. Remove/deny R1 or replace its file between verified selection and read -> typed missing/denied/changed result, never fallback execution. Freeze default root paths and bounded partial-result behavior with platform and policy decisions; test exact cap and cap+1, inaccessible/missing roots and offline browser import.

#### Embedded acceptance suite

| Case | Input and action | Expected output | Verification | Validation | Status |
|---|---|---|---|---|---|
| HAM-SPEC-INT-039-POS | Roots A/B + embedded/installed, identical digest, exact pin/override and persisted restart; browser explicit import. | Exact effective order/provenance, dedup identical, protected embedded and deterministic selection. | Independent reviewer observes exact fixture/input, target/build, raw output/state/diagnostic and compares with expected; record run identity and evidence. | Independent player or maintainer exercises the stated positive use case and confirms actual outcome, not only a log. | NOT RUN |
| HAM-SPEC-INT-039-NEG | Conflicting digest, denied/traversal/symlink root or swapped bytes. | Fail closed; no implicit install/execute, old revision intact. | Independent reviewer observes exact fixture/input, target/build, raw output/state/diagnostic and compares with expected; record run identity and evidence. | Independent intended user observes safe denial or failure, preserved state/artifact as applicable and actionable recovery. | NOT RUN |
| HAM-SPEC-INT-039-EDGE | Missing root or scan bound. | Typed diagnostic with safe permitted results, no ambient browser paths. | Independent reviewer observes exact fixture/input, target/build, raw output/state/diagnostic and compares with expected; record run identity and evidence. | Independent intended user exercises the named boundary and observes documented result and limitation. | NOT RUN |

#### Trace links

Primary parent: [HAM-FEAT-04](strategies/HAM-STRAT-02-PlayerFreedomAdaptivePresentationAccessibilityOfflineAndLocalMult/motivators/HAM-MOTI-04-LocalResilience/drivers/HAM-DRIV-04-ServiceNetworkLoss/features/HAM-FEAT-04-CabinetSession/CabinetSession.feat-0.0.2.md).

Owned children:
- None.

Explicit execution prerequisites:
- [HAM-SPEC-INT-011](strategies/HAM-STRAT-02-PlayerFreedomAdaptivePresentationAccessibilityOfflineAndLocalMult/motivators/HAM-MOTI-04-LocalResilience/drivers/HAM-DRIV-04-ServiceNetworkLoss/features/HAM-FEAT-04-CabinetSession/specifications/HAM-SPEC-INT-011-CatalogFiltersByDateSemverTypeRating/CatalogFiltersByDateSemverTypeRating.spec-0.0.2.md)
- [HAM-SPEC-INT-017](strategies/HAM-STRAT-01-PortableUniversalGameEngineAndSafeCartridgeEcosystem/motivators/HAM-MOTI-05-SafeCartridgeEcosystem/drivers/HAM-DRIV-05-UntrustedInputsAndPackages/features/HAM-FEAT-06-CartridgesAndHgl/specifications/HAM-SPEC-INT-017-NativePersistentInstallAndOfflineBrowserImport/NativePersistentInstallAndOfflineBrowserImport.spec-0.0.2.md)
- [HAM-SPEC-INT-018](strategies/HAM-STRAT-01-PortableUniversalGameEngineAndSafeCartridgeEcosystem/motivators/HAM-MOTI-05-SafeCartridgeEcosystem/drivers/HAM-DRIV-05-UntrustedInputsAndPackages/features/HAM-FEAT-07-ContentAndTechnicalSecurity/specifications/HAM-SPEC-INT-018-CompileAndLoadIndependentlyGateReviewedExactAssets/CompileAndLoadIndependentlyGateReviewedExactAssets.spec-0.0.2.md)
- [HAM-SPEC-INT-020](strategies/HAM-STRAT-01-PortableUniversalGameEngineAndSafeCartridgeEcosystem/motivators/HAM-MOTI-05-SafeCartridgeEcosystem/drivers/HAM-DRIV-05-UntrustedInputsAndPackages/features/HAM-FEAT-07-ContentAndTechnicalSecurity/specifications/HAM-SPEC-INT-020-BoundedExtractionDecompression/BoundedExtractionDecompression.spec-0.0.2.md)

Inherited cross-references (impact only):
- None.

#### Regression and evidence

Run this node own suite and enrolled child/dependency suites; unique expected case/vector/revision/build/target/fixture leaf per qualification run counted once; shared references deduplicate, repeated/unexpected executions block and retries remain separate work evidence (SPEC-029). Required missing/failed/blocked/NOT RUN evidence prevents acceptance. Record actual output, UTC, source/build/profile/policy/tool/fixture/target hashes, run/attempt, reviewer and raw evidence; verification and intended-use validation separate. Conditional/deferred scope is not required for alpha unless separately approved and enrolled. No test was executed; implementation remains BLOCKED pending tool and isolation qualification.

### HAM-FEAT-05 - Local multiplayer

Copyright 2026 Frederick Bloom. AGPL-3.0-only.

Class: feat
Version: 0.0.2
Status: active 0.0.2 design contract; qualification NOT RUN.
Scope: Conditional.

#### Contract

Game-declared same-device seats only after explicit scope and independent tests; network multiplayer deferred.

Design trace seeds: REC-T18 D-06. Exact limits, fixture values and feature enrollment not yet approved remain explicit prerequisites, not invented results.

Not a mandatory alpha release gate unless explicitly enrolled by owner. No feature execution or unsupported claim before authorization; negative unavailability applies where specified.

Reconciles existing 0.0.1 ID and its two existing case IDs. Prior title: HAM-FEAT-05 - multiplayer. Historical path retained in Git history; 0.0.2 supersedes active revision.

#### Embedded acceptance suite

| Case | Input and action | Expected output | Verification | Validation | Status |
|---|---|---|---|---|---|
| HAM-FEAT-05-POS | Approved two-seat fixture maps separate devices and concurrent actions. | Declared deterministic per-player effects, no leakage. | Independent reviewer checks composed evidence and exact expected result, plus own case distinct from enrolled child/dependency runs. | Independent player or maintainer exercises the stated positive use case and confirms actual outcome, not only a log. | NOT RUN |
| HAM-FEAT-05-NEG | Unapproved/disconnected seat acts. | Deny or neutralize. | Independent reviewer checks composed evidence and exact expected result, plus own case distinct from enrolled child/dependency runs. | Independent intended user observes safe denial or failure, preserved state/artifact as applicable and actionable recovery. | NOT RUN |
| HAM-FEAT-05-EDGE | Single-seat game. | No forced extra seat or unsupported claim. | Independent reviewer checks composed evidence and exact expected result, plus own case distinct from enrolled child/dependency runs. | Independent intended user exercises the named boundary and observes documented result and limitation. | NOT RUN |

#### Trace links

Primary parent: [HAM-DRIV-04](strategies/HAM-STRAT-02-PlayerFreedomAdaptivePresentationAccessibilityOfflineAndLocalMult/motivators/HAM-MOTI-04-LocalResilience/drivers/HAM-DRIV-04-ServiceNetworkLoss/ServiceNetworkLoss.driv-0.0.2.md).

Owned children:
- [HAM-SPEC-INT-013](strategies/HAM-STRAT-02-PlayerFreedomAdaptivePresentationAccessibilityOfflineAndLocalMult/motivators/HAM-MOTI-04-LocalResilience/drivers/HAM-DRIV-04-ServiceNetworkLoss/features/HAM-FEAT-05-Multiplayer/specifications/HAM-SPEC-INT-013-SameDeviceMultiplayerAndChessLocally/SameDeviceMultiplayerAndChessLocally.spec-0.0.2.md)

Explicit execution prerequisites:
- None additional.

Inherited cross-references (impact only):
- None.

#### Regression and evidence

Run this node own suite and enrolled child/dependency suites; unique expected case/vector/revision/build/target/fixture leaf per qualification run counted once; shared references deduplicate, repeated/unexpected executions block and retries remain separate work evidence (SPEC-029). Required missing/failed/blocked/NOT RUN evidence prevents acceptance. Record actual output, UTC, source/build/profile/policy/tool/fixture/target hashes, run/attempt, reviewer and raw evidence; verification and intended-use validation separate. Conditional/deferred scope is not required for alpha unless separately approved and enrolled. No test was executed; implementation remains BLOCKED pending tool and isolation qualification.

### HAM-SPEC-INT-013 - Conditional same-device multiplayer

Copyright 2026 Frederick Bloom. AGPL-3.0-only.

Class: spec
Version: 0.0.2
Status: active 0.0.2 design contract; qualification NOT RUN.
Scope: Conditional.

#### Contract

If separately approved game declares local same-device seats, map independent controls and deterministic simultaneous inputs; network multiplayer excluded. Chess-specific rules owned in SPEC-INT-034.

Design trace seeds: REC-T18. Exact limits, fixture values and feature enrollment not yet approved remain explicit prerequisites, not invented results.

Not a mandatory alpha release gate unless explicitly enrolled by owner. No feature execution or unsupported claim before authorization; negative unavailability applies where specified.

Reconciles existing 0.0.1 ID and its two existing case IDs. Prior title: HAM-SPEC-INT-013 - Same-device multiplayer and chess locally. Historical path retained in Git history; 0.0.2 supersedes active revision.

#### Embedded acceptance suite

| Case | Input and action | Expected output | Verification | Validation | Status |
|---|---|---|---|---|---|
| HAM-SPEC-INT-013-POS | Approved two seats A/B send same-tick actions. | Declared order and independent expected per-seat effects. | Independent reviewer observes exact fixture/input, target/build, raw output/state/diagnostic and compares with expected; record run identity and evidence. | Independent player or maintainer exercises the stated positive use case and confirms actual outcome, not only a log. | NOT RUN |
| HAM-SPEC-INT-013-NEG | Disconnected/unapproved seat acts. | Neutral/reject and no cross-seat effect. | Independent reviewer observes exact fixture/input, target/build, raw output/state/diagnostic and compares with expected; record run identity and evidence. | Independent intended user observes safe denial or failure, preserved state/artifact as applicable and actionable recovery. | NOT RUN |
| HAM-SPEC-INT-013-EDGE | Game declares single seat. | Extra seat unavailable; no multiplayer claim. | Independent reviewer observes exact fixture/input, target/build, raw output/state/diagnostic and compares with expected; record run identity and evidence. | Independent intended user exercises the named boundary and observes documented result and limitation. | NOT RUN |

#### Trace links

Primary parent: [HAM-FEAT-05](strategies/HAM-STRAT-02-PlayerFreedomAdaptivePresentationAccessibilityOfflineAndLocalMult/motivators/HAM-MOTI-04-LocalResilience/drivers/HAM-DRIV-04-ServiceNetworkLoss/features/HAM-FEAT-05-Multiplayer/Multiplayer.feat-0.0.2.md).

Owned children:
- None.

Explicit execution prerequisites:
- None additional.

Inherited cross-references (impact only):
- None.

#### Regression and evidence

Run this node own suite and enrolled child/dependency suites; unique expected case/vector/revision/build/target/fixture leaf per qualification run counted once; shared references deduplicate, repeated/unexpected executions block and retries remain separate work evidence (SPEC-029). Required missing/failed/blocked/NOT RUN evidence prevents acceptance. Record actual output, UTC, source/build/profile/policy/tool/fixture/target hashes, run/attempt, reviewer and raw evidence; verification and intended-use validation separate. Conditional/deferred scope is not required for alpha unless separately approved and enrolled. No test was executed; implementation remains BLOCKED pending tool and isolation qualification.

### HAM-STRAT-03 - Self-contained knowledge, distribution, rebuild and recovery

Copyright 2026 Frederick Bloom. AGPL-3.0-only.

Class: strat
Version: 0.0.2
Status: active 0.0.2 design contract; qualification NOT RUN.
Scope: Alpha.

#### Contract

Provide one qualified native distribution, source-only examples, offline developer tools/export, reproducible documentation and continuity evidence.

Design trace seeds: D-02 REC-T01 REC-T16 REC-T17. Exact limits, fixture values and feature enrollment not yet approved remain explicit prerequisites, not invented results.

Reconciles existing 0.0.1 ID and its two existing case IDs. Prior title: HAM-STRAT-03 - Self-contained knowledge, distribution, rebuild and recovery.. Historical path retained in Git history; 0.0.2 supersedes active revision.

#### Embedded acceptance suite

| Case | Input and action | Expected output | Verification | Validation | Status |
|---|---|---|---|---|---|
| HAM-STRAT-03-POS | Fresh recipient independently extracts reference source/docs/VSIX, modifies a copy and reproduces admitted offline replay. | Verified manifest, source/provenance and exact rebuild witness; original artifacts unaltered. | Independent reviewer checks composed evidence and exact expected result, plus own case distinct from enrolled child/dependency runs. | Independent player or maintainer exercises the stated positive use case and confirms actual outcome, not only a log. | NOT RUN |
| HAM-STRAT-03-NEG | Tamper distribution or remove prerequisite receipt. | Reject candidate, disclose missing evidence and preserve original. | Independent reviewer checks composed evidence and exact expected result, plus own case distinct from enrolled child/dependency runs. | Independent intended user observes safe denial or failure, preserved state/artifact as applicable and actionable recovery. | NOT RUN |
| HAM-STRAT-03-EDGE | Historical release URL cannot be substantiated. | Version history marks UNKNOWN, not invented link. | Independent reviewer checks composed evidence and exact expected result, plus own case distinct from enrolled child/dependency runs. | Independent intended user exercises the named boundary and observes documented result and limitation. | NOT RUN |

#### Trace links

Primary parent: Constitution/charter (owner ratification pending).

Owned children:
- [HAM-MOTI-06](strategies/HAM-STRAT-03-SelfContainedKnowledgeDistributionRebuildAndRecovery/motivators/HAM-MOTI-06-Reproducibility/Reproducibility.moti-0.0.2.md)

Explicit execution prerequisites:
- None additional.

Inherited cross-references (impact only):
- None.

#### Regression and evidence

Run this node own suite and enrolled child/dependency suites; unique expected case/vector/revision/build/target/fixture leaf per qualification run counted once; shared references deduplicate, repeated/unexpected executions block and retries remain separate work evidence (SPEC-029). Required missing/failed/blocked/NOT RUN evidence prevents acceptance. Record actual output, UTC, source/build/profile/policy/tool/fixture/target hashes, run/attempt, reviewer and raw evidence; verification and intended-use validation separate. Conditional/deferred scope is not required for alpha unless separately approved and enrolled. No test was executed; implementation remains BLOCKED pending tool and isolation qualification.

### HAM-MOTI-06 - Reproducibility

Copyright 2026 Frederick Bloom. AGPL-3.0-only.

Class: moti
Version: 0.0.2
Status: active 0.0.2 design contract; qualification NOT RUN.
Scope: Alpha.

#### Contract

Developer can restore exact distribution/reference sources, offline help, tooling and evidence with independent reconstruction.

Design trace seeds: REC-T16 REC-T17. Exact limits, fixture values and feature enrollment not yet approved remain explicit prerequisites, not invented results.

Reconciles existing 0.0.1 ID and its two existing case IDs. Prior title: HAM-MOTI-06 - reproducibility. Historical path retained in Git history; 0.0.2 supersedes active revision.

#### Embedded acceptance suite

| Case | Input and action | Expected output | Verification | Validation | Status |
|---|---|---|---|---|---|
| HAM-MOTI-06-POS | Extract clean installation and reconstruct from pinned input/target. | Independent digest/bytes agree; offline editor/play workflow actual. | Independent reviewer checks composed evidence and exact expected result, plus own case distinct from enrolled child/dependency runs. | Independent player or maintainer exercises the stated positive use case and confirms actual outcome, not only a log. | NOT RUN |
| HAM-MOTI-06-NEG | Missing source or different binary digest. | Block qualification; report unavailable material. | Independent reviewer checks composed evidence and exact expected result, plus own case distinct from enrolled child/dependency runs. | Independent intended user observes safe denial or failure, preserved state/artifact as applicable and actionable recovery. | NOT RUN |
| HAM-MOTI-06-EDGE | Requested unsupported IDE. | Unavailable capability, no marketplace download. | Independent reviewer checks composed evidence and exact expected result, plus own case distinct from enrolled child/dependency runs. | Independent intended user exercises the named boundary and observes documented result and limitation. | NOT RUN |

#### Trace links

Primary parent: [HAM-STRAT-03](strategies/HAM-STRAT-03-SelfContainedKnowledgeDistributionRebuildAndRecovery/SelfContainedKnowledgeDistributionRebuildAndRecovery.strat-0.0.2.md).

Owned children:
- [HAM-DRIV-06](strategies/HAM-STRAT-03-SelfContainedKnowledgeDistributionRebuildAndRecovery/motivators/HAM-MOTI-06-Reproducibility/drivers/HAM-DRIV-06-LostCodeContext/LostCodeContext.driv-0.0.2.md)

Explicit execution prerequisites:
- None additional.

Inherited cross-references (impact only):
- None.

#### Regression and evidence

Run this node own suite and enrolled child/dependency suites; unique expected case/vector/revision/build/target/fixture leaf per qualification run counted once; shared references deduplicate, repeated/unexpected executions block and retries remain separate work evidence (SPEC-029). Required missing/failed/blocked/NOT RUN evidence prevents acceptance. Record actual output, UTC, source/build/profile/policy/tool/fixture/target hashes, run/attempt, reviewer and raw evidence; verification and intended-use validation separate. Conditional/deferred scope is not required for alpha unless separately approved and enrolled. No test was executed; implementation remains BLOCKED pending tool and isolation qualification.

### HAM-DRIV-06 - Lost code and context

Copyright 2026 Frederick Bloom. AGPL-3.0-only.

Class: driv
Version: 0.0.2
Status: active 0.0.2 design contract; qualification NOT RUN.
Scope: Alpha.

#### Contract

Mitigate context and source loss through exact reconstructable artifacts and verified offline copies.

Design trace seeds: REC-T01 REC-T16. Exact limits, fixture values and feature enrollment not yet approved remain explicit prerequisites, not invented results.

Reconciles existing 0.0.1 ID and its two existing case IDs. Prior title: HAM-DRIV-06 - lost code/context. Historical path retained in Git history; 0.0.2 supersedes active revision.

#### Embedded acceptance suite

| Case | Input and action | Expected output | Verification | Validation | Status |
|---|---|---|---|---|---|
| HAM-DRIV-06-POS | Restore project/docs from pinned export. | Exact identity and replay/tool workflow. | Independent reviewer checks composed evidence and exact expected result, plus own case distinct from enrolled child/dependency runs. | Independent player or maintainer exercises the stated positive use case and confirms actual outcome, not only a log. | NOT RUN |
| HAM-DRIV-06-NEG | Remove payload/manifest link. | Detect missing ref and hold. | Independent reviewer checks composed evidence and exact expected result, plus own case distinct from enrolled child/dependency runs. | Independent intended user observes safe denial or failure, preserved state/artifact as applicable and actionable recovery. | NOT RUN |
| HAM-DRIV-06-EDGE | PDF encoding differs. | Report mismatch vs measured text/pixels. | Independent reviewer checks composed evidence and exact expected result, plus own case distinct from enrolled child/dependency runs. | Independent intended user exercises the named boundary and observes documented result and limitation. | NOT RUN |

#### Trace links

Primary parent: [HAM-MOTI-06](strategies/HAM-STRAT-03-SelfContainedKnowledgeDistributionRebuildAndRecovery/motivators/HAM-MOTI-06-Reproducibility/Reproducibility.moti-0.0.2.md).

Owned children:
- [HAM-FEAT-08](strategies/HAM-STRAT-03-SelfContainedKnowledgeDistributionRebuildAndRecovery/motivators/HAM-MOTI-06-Reproducibility/drivers/HAM-DRIV-06-LostCodeContext/features/HAM-FEAT-08-UnifiedTooling/UnifiedTooling.feat-0.0.2.md)
- [HAM-FEAT-09](strategies/HAM-STRAT-03-SelfContainedKnowledgeDistributionRebuildAndRecovery/motivators/HAM-MOTI-06-Reproducibility/drivers/HAM-DRIV-06-LostCodeContext/features/HAM-FEAT-09-SelfExport/SelfExport.feat-0.0.2.md)

Explicit execution prerequisites:
- None additional.

Inherited cross-references (impact only):
- None.

#### Regression and evidence

Run this node own suite and enrolled child/dependency suites; unique expected case/vector/revision/build/target/fixture leaf per qualification run counted once; shared references deduplicate, repeated/unexpected executions block and retries remain separate work evidence (SPEC-029). Required missing/failed/blocked/NOT RUN evidence prevents acceptance. Record actual output, UTC, source/build/profile/policy/tool/fixture/target hashes, run/attempt, reviewer and raw evidence; verification and intended-use validation separate. Conditional/deferred scope is not required for alpha unless separately approved and enrolled. No test was executed; implementation remains BLOCKED pending tool and isolation qualification.

### HAM-FEAT-08 - Unified CLI and editor tooling

Copyright 2026 Frederick Bloom. AGPL-3.0-only.

Class: feat
Version: 0.0.2
Status: active 0.0.2 design contract; qualification NOT RUN.
Scope: Alpha.

#### Contract

One typed rich CLI graph, full explicit help/status, actual runtime LSP/DAP, embedded offline thin VSIX, inspection and read-only fsck/repair; standalone deferred.

Design trace seeds: REC-T16 REC-T24 D-02. Exact limits, fixture values and feature enrollment not yet approved remain explicit prerequisites, not invented results.

Reconciles existing 0.0.1 ID and its two existing case IDs. Prior title: HAM-FEAT-08 - unified tooling. Historical path retained in Git history; 0.0.2 supersedes active revision.

#### Embedded acceptance suite

| Case | Input and action | Expected output | Verification | Validation | Status |
|---|---|---|---|---|---|
| HAM-FEAT-08-POS | Extract VSIX, edit example copy, compile/play/debug offline. | Exact diagnostics/source map/step and unchanged original, help parity. | Independent reviewer checks composed evidence and exact expected result, plus own case distinct from enrolled child/dependency runs. | Independent player or maintainer exercises the stated positive use case and confirms actual outcome, not only a log. | NOT RUN |
| HAM-FEAT-08-NEG | Invalid arguments, incompatible editor or unauthorized attach. | Typed denial without mutation. | Independent reviewer checks composed evidence and exact expected result, plus own case distinct from enrolled child/dependency runs. | Independent intended user observes safe denial or failure, preserved state/artifact as applicable and actionable recovery. | NOT RUN |
| HAM-FEAT-08-EDGE | Request deferred standalone variant. | Unavailable without separate approval. | Independent reviewer checks composed evidence and exact expected result, plus own case distinct from enrolled child/dependency runs. | Independent intended user exercises the named boundary and observes documented result and limitation. | NOT RUN |

#### Trace links

Primary parent: [HAM-DRIV-06](strategies/HAM-STRAT-03-SelfContainedKnowledgeDistributionRebuildAndRecovery/motivators/HAM-MOTI-06-Reproducibility/drivers/HAM-DRIV-06-LostCodeContext/LostCodeContext.driv-0.0.2.md).

Owned children:
- [HAM-SPEC-INT-021](strategies/HAM-STRAT-03-SelfContainedKnowledgeDistributionRebuildAndRecovery/motivators/HAM-MOTI-06-Reproducibility/drivers/HAM-DRIV-06-LostCodeContext/features/HAM-FEAT-08-UnifiedTooling/specifications/HAM-SPEC-INT-021-EveryCliCommandProvidesFullHelpAndSchema/EveryCliCommandProvidesFullHelpAndSchema.spec-0.0.2.md)
- [HAM-SPEC-INT-022](strategies/HAM-STRAT-03-SelfContainedKnowledgeDistributionRebuildAndRecovery/motivators/HAM-MOTI-06-Reproducibility/drivers/HAM-DRIV-06-LostCodeContext/features/HAM-FEAT-08-UnifiedTooling/specifications/HAM-SPEC-INT-022-DebugCurrentActualRuntimeAcrossTargets/DebugCurrentActualRuntimeAcrossTargets.spec-0.0.2.md)
- [HAM-SPEC-INT-023](strategies/HAM-STRAT-03-SelfContainedKnowledgeDistributionRebuildAndRecovery/motivators/HAM-MOTI-06-Reproducibility/drivers/HAM-DRIV-06-LostCodeContext/features/HAM-FEAT-08-UnifiedTooling/specifications/HAM-SPEC-INT-023-FsckIsReadOnlyAndRepairWritesSeparateCandidate/FsckIsReadOnlyAndRepairWritesSeparateCandidate.spec-0.0.2.md)
- [HAM-SPEC-INT-024](strategies/HAM-STRAT-03-SelfContainedKnowledgeDistributionRebuildAndRecovery/motivators/HAM-MOTI-06-Reproducibility/drivers/HAM-DRIV-06-LostCodeContext/features/HAM-FEAT-08-UnifiedTooling/specifications/HAM-SPEC-INT-024-ThinIdePackageAndCompatibleCliStart/ThinIdePackageAndCompatibleCliStart.spec-0.0.2.md)
- [HAM-SPEC-INT-025](strategies/HAM-STRAT-03-SelfContainedKnowledgeDistributionRebuildAndRecovery/motivators/HAM-MOTI-06-Reproducibility/drivers/HAM-DRIV-06-LostCodeContext/features/HAM-FEAT-08-UnifiedTooling/specifications/HAM-SPEC-INT-025-StandaloneTargetVsixIfApprovedBootsOffline/StandaloneTargetVsixIfApprovedBootsOffline.spec-0.0.2.md)
- [HAM-SPEC-INT-041](strategies/HAM-STRAT-03-SelfContainedKnowledgeDistributionRebuildAndRecovery/motivators/HAM-MOTI-06-Reproducibility/drivers/HAM-DRIV-06-LostCodeContext/features/HAM-FEAT-08-UnifiedTooling/specifications/HAM-SPEC-INT-041-EmbeddedReferenceDeveloperOnboarding/EmbeddedReferenceDeveloperOnboarding.spec-0.0.2.md)

Explicit execution prerequisites:
- None additional.

Inherited cross-references (impact only):
- None.

#### Regression and evidence

Run this node own suite and enrolled child/dependency suites; unique expected case/vector/revision/build/target/fixture leaf per qualification run counted once; shared references deduplicate, repeated/unexpected executions block and retries remain separate work evidence (SPEC-029). Required missing/failed/blocked/NOT RUN evidence prevents acceptance. Record actual output, UTC, source/build/profile/policy/tool/fixture/target hashes, run/attempt, reviewer and raw evidence; verification and intended-use validation separate. Conditional/deferred scope is not required for alpha unless separately approved and enrolled. No test was executed; implementation remains BLOCKED pending tool and isolation qualification.

### HAM-SPEC-INT-021 - CLI command graph full help schema and status

Copyright 2026 Frederick Bloom. AGPL-3.0-only.

Class: spec
Version: 0.0.2
Status: active 0.0.2 design contract; qualification NOT RUN.
Scope: Alpha.

#### Contract

One typed versioned command graph MUST generate root/leaf help, optional man/Markdown/JSON, explicit flags/status/schema and stdout/stderr separation; empty invocation/help/version side-effect free; no implicit run.

Design trace seeds: REC-T24 REC-T16. Exact limits, fixture values and feature enrollment not yet approved remain explicit prerequisites, not invented results.

Reconciles existing 0.0.1 ID and its two existing case IDs. Prior title: HAM-SPEC-INT-021 - Every exposed browser Studio action provides parameter help and schema; historical CLI surface remains deferred. Historical path retained in Git history; 0.0.2 supersedes active revision.


#### CLI graph and diagnostics contract

One command definition graph is the authority for parser, versioned machine schema, root/leaf help, verbose all-command help and optional man/Markdown rendering. For each command specify path, typed operands/flags/repetition and mutual exclusions, defaults/config precedence, allowed targets/availability, resource requirements, authorization, mutation classification, expected status, structured result and diagnostic fields. Coverage is graph enumeration, not a few hand-written guide examples. Existing Draft003 section 9 defines the proposed graph, not verified parser behavior; final command table remains a reviewed deliverable. Canonical directory flag is repeatable `--cartridge-dir`, not an undocumented abbreviation.

| Scenario | Expected result |
|---|---|
| No arguments, root/leaf --help, --version, help -a, help -f text/man/markdown/json (supported formats) | Correct documented help/version; status 0; no execution, write, install, network or IDE launch. |
| Unknown command/flag, missing operand, conflicting mutually exclusive flags | Usage diagnostic, status 2, no operation. |
| Explicit denied policy or trust check | Diagnostic status 3, no unauthorized effect. |
| Authorized operation with I/O failure | Typed I/O, packaging or install failure diagnostic, status 4; no false success or partial promotion. |
| Detected internal invariant/implementation failure | Status 5; preserve prior committed state and correlation evidence. |
| Documented capability unavailable on current target | Status 6, no silent emulation, download or fallback execution. |
| Completed valid explicit operation | Status 0 only if documented effect and receipt succeed; status 1 for validation, verification or test failure. |

Machine formats JSON/NDJSON where defined are schema-versioned and produced on stdout alone; no decorative banner, progress/log text or human-readable extras on that stream. Diagnostic schema must carry stable error category/code, command/operation correlation ID and affected operand or field where safe, message and documented reason. Human diagnostics on stderr; sensitive paths/secrets are not exposed. Test quoted/literal operands, explicit separator, repeated valid roots, empty input, invalid encoding/unknown option, conflicting arguments, unauthorized path, unavailable native/browser feature and parse of every emitted schema. Compare help-derived command/flag list against parser graph; independent negative witness confirms help/no-args does not create files, start game/editor or access network.

#### Embedded acceptance suite

| Case | Input and action | Expected output | Verification | Validation | Status |
|---|---|---|---|---|---|
| HAM-SPEC-INT-021-POS | Enumerate every declared command, invoke help formats, valid fixture and no-args. | Graph coverage exact, documented status and output schema, no writes/network/launch for help. | Independent reviewer observes exact fixture/input, target/build, raw output/state/diagnostic and compares with expected; record run identity and evidence. | Independent player or maintainer exercises the stated positive use case and confirms actual outcome, not only a log. | NOT RUN |
| HAM-SPEC-INT-021-NEG | Unknown flag/conflicting alternatives/forbidden capability. | Usage status 2 or policy denial 3, no operation; declared missing capability 6. | Independent reviewer observes exact fixture/input, target/build, raw output/state/diagnostic and compares with expected; record run identity and evidence. | Independent intended user observes safe denial or failure, preserved state/artifact as applicable and actionable recovery. | NOT RUN |
| HAM-SPEC-INT-021-EDGE | Explicit separator, empty and machine-output variants. | Documented parse and clean structured output/no banner. | Independent reviewer observes exact fixture/input, target/build, raw output/state/diagnostic and compares with expected; record run identity and evidence. | Independent intended user exercises the named boundary and observes documented result and limitation. | NOT RUN |

#### Trace links

Primary parent: [HAM-FEAT-08](strategies/HAM-STRAT-03-SelfContainedKnowledgeDistributionRebuildAndRecovery/motivators/HAM-MOTI-06-Reproducibility/drivers/HAM-DRIV-06-LostCodeContext/features/HAM-FEAT-08-UnifiedTooling/UnifiedTooling.feat-0.0.2.md).

Owned children:
- None.

Explicit execution prerequisites:
- None additional.

Inherited cross-references (impact only):
- None.

#### Regression and evidence

Run this node own suite and enrolled child/dependency suites; unique expected case/vector/revision/build/target/fixture leaf per qualification run counted once; shared references deduplicate, repeated/unexpected executions block and retries remain separate work evidence (SPEC-029). Required missing/failed/blocked/NOT RUN evidence prevents acceptance. Record actual output, UTC, source/build/profile/policy/tool/fixture/target hashes, run/attempt, reviewer and raw evidence; verification and intended-use validation separate. Conditional/deferred scope is not required for alpha unless separately approved and enrolled. No test was executed; implementation remains BLOCKED pending tool and isolation qualification.

### HAM-SPEC-INT-022 - Actual runtime debug across targets

Copyright 2026 Frederick Bloom. AGPL-3.0-only.

Class: spec
Version: 0.0.2
Status: active 0.0.2 design contract; qualification NOT RUN.
Scope: Alpha.

#### Contract

Authorized LSP/DAP and debugger MUST use same actual target runtime and exact derived module/source map; assisted debugging isolated from normal score/save.

Design trace seeds: REC-T16. Exact limits, fixture values and feature enrollment not yet approved remain explicit prerequisites, not invented results.

Reconciles existing 0.0.1 ID and its two existing case IDs. Prior title: HAM-SPEC-INT-022 - Debug current actual runtime across targets. Historical path retained in Git history; 0.0.2 supersedes active revision.

#### Embedded acceptance suite

| Case | Input and action | Expected output | Verification | Validation | Status |
|---|---|---|---|---|---|
| HAM-SPEC-INT-022-POS | Open authorized untouched source copy, diagnostics/completion and breakpoint/step/inspect native and browser. | Exact statement/offset/PC mapping, real state transition and correctly assisted session. | Independent reviewer observes exact fixture/input, target/build, raw output/state/diagnostic and compares with expected; record run identity and evidence. | Independent player or maintainer exercises the stated positive use case and confirms actual outcome, not only a log. | NOT RUN |
| HAM-SPEC-INT-022-NEG | Bad map, unauthorized attach or unsupported runtime. | Typed error, no substitute mock or game state leak. | Independent reviewer observes exact fixture/input, target/build, raw output/state/diagnostic and compares with expected; record run identity and evidence. | Independent intended user observes safe denial or failure, preserved state/artifact as applicable and actionable recovery. | NOT RUN |
| HAM-SPEC-INT-022-EDGE | Pause at valid final statement/target stop. | Actual termination or breakpoint, no stale state. | Independent reviewer observes exact fixture/input, target/build, raw output/state/diagnostic and compares with expected; record run identity and evidence. | Independent intended user exercises the named boundary and observes documented result and limitation. | NOT RUN |

#### Trace links

Primary parent: [HAM-FEAT-08](strategies/HAM-STRAT-03-SelfContainedKnowledgeDistributionRebuildAndRecovery/motivators/HAM-MOTI-06-Reproducibility/drivers/HAM-DRIV-06-LostCodeContext/features/HAM-FEAT-08-UnifiedTooling/UnifiedTooling.feat-0.0.2.md).

Owned children:
- None.

Explicit execution prerequisites:
- [HAM-SPEC-INT-014](strategies/HAM-STRAT-01-PortableUniversalGameEngineAndSafeCartridgeEcosystem/motivators/HAM-MOTI-05-SafeCartridgeEcosystem/drivers/HAM-DRIV-05-UntrustedInputsAndPackages/features/HAM-FEAT-06-CartridgesAndHgl/specifications/HAM-SPEC-INT-014-HglSourceCompilesReproducibly/HglSourceCompilesReproducibly.spec-0.0.2.md)
- [HAM-SPEC-INT-036](strategies/HAM-STRAT-01-PortableUniversalGameEngineAndSafeCartridgeEcosystem/motivators/HAM-MOTI-05-SafeCartridgeEcosystem/drivers/HAM-DRIV-05-UntrustedInputsAndPackages/features/HAM-FEAT-06-CartridgesAndHgl/specifications/HAM-SPEC-INT-036-RuntimeDerivedAbiAndCapabilityProfile/RuntimeDerivedAbiAndCapabilityProfile.spec-0.0.2.md)

Inherited cross-references (impact only):
- None.

#### Regression and evidence

Run this node own suite and enrolled child/dependency suites; unique expected case/vector/revision/build/target/fixture leaf per qualification run counted once; shared references deduplicate, repeated/unexpected executions block and retries remain separate work evidence (SPEC-029). Required missing/failed/blocked/NOT RUN evidence prevents acceptance. Record actual output, UTC, source/build/profile/policy/tool/fixture/target hashes, run/attempt, reviewer and raw evidence; verification and intended-use validation separate. Conditional/deferred scope is not required for alpha unless separately approved and enrolled. No test was executed; implementation remains BLOCKED pending tool and isolation qualification.

### HAM-SPEC-INT-023 - Read-only fsck and separate repair candidate

Copyright 2026 Frederick Bloom. AGPL-3.0-only.

Class: spec
Version: 0.0.2
Status: active 0.0.2 design contract; qualification NOT RUN.
Scope: Alpha.

#### Contract

fsck MUST be read-only for package/registry, report discrepancies; repair writes only explicit separate candidate never auto-admitted.

Design trace seeds: REC-T16 REC-T24. Exact limits, fixture values and feature enrollment not yet approved remain explicit prerequisites, not invented results.

Reconciles existing 0.0.1 ID and its two existing case IDs. Prior title: HAM-SPEC-INT-023 - fsck is read-only and repair writes separate candidate. Historical path retained in Git history; 0.0.2 supersedes active revision.

#### Embedded acceptance suite

| Case | Input and action | Expected output | Verification | Validation | Status |
|---|---|---|---|---|---|
| HAM-SPEC-INT-023-POS | Inspect controlled damaged package then repair to fresh destination. | Input unchanged, exact reported defects and candidate output unadmitted. | Independent reviewer observes exact fixture/input, target/build, raw output/state/diagnostic and compares with expected; record run identity and evidence. | Independent player or maintainer exercises the stated positive use case and confirms actual outcome, not only a log. | NOT RUN |
| HAM-SPEC-INT-023-NEG | Destination equals source/unauthorized path. | Deny before write; source bytes identical. | Independent reviewer observes exact fixture/input, target/build, raw output/state/diagnostic and compares with expected; record run identity and evidence. | Independent intended user observes safe denial or failure, preserved state/artifact as applicable and actionable recovery. | NOT RUN |
| HAM-SPEC-INT-023-EDGE | Clean input. | Read-only success or explicit no repair needed. | Independent reviewer observes exact fixture/input, target/build, raw output/state/diagnostic and compares with expected; record run identity and evidence. | Independent intended user exercises the named boundary and observes documented result and limitation. | NOT RUN |

#### Trace links

Primary parent: [HAM-FEAT-08](strategies/HAM-STRAT-03-SelfContainedKnowledgeDistributionRebuildAndRecovery/motivators/HAM-MOTI-06-Reproducibility/drivers/HAM-DRIV-06-LostCodeContext/features/HAM-FEAT-08-UnifiedTooling/UnifiedTooling.feat-0.0.2.md).

Owned children:
- None.

Explicit execution prerequisites:
- None additional.

Inherited cross-references (impact only):
- None.

#### Regression and evidence

Run this node own suite and enrolled child/dependency suites; unique expected case/vector/revision/build/target/fixture leaf per qualification run counted once; shared references deduplicate, repeated/unexpected executions block and retries remain separate work evidence (SPEC-029). Required missing/failed/blocked/NOT RUN evidence prevents acceptance. Record actual output, UTC, source/build/profile/policy/tool/fixture/target hashes, run/attempt, reviewer and raw evidence; verification and intended-use validation separate. Conditional/deferred scope is not required for alpha unless separately approved and enrolled. No test was executed; implementation remains BLOCKED pending tool and isolation qualification.

### HAM-SPEC-INT-024 - Embedded thin VSIX and compatible CLI

Copyright 2026 Frederick Bloom. AGPL-3.0-only.

Class: spec
Version: 0.0.2
Status: active 0.0.2 design contract; qualification NOT RUN.
Scope: Alpha.

#### Contract

Single native artifact embeds exact verified thin VSIX; explicit offline self-extraction/install uses same durable compatible CLI, no bundled browser or duplicate runtime.

Design trace seeds: REC-T16. Exact limits, fixture values and feature enrollment not yet approved remain explicit prerequisites, not invented results.

Reconciles existing 0.0.1 ID and its two existing case IDs. Prior title: HAM-SPEC-INT-024 - Thin IDE package and compatible CLI start. Historical path retained in Git history; 0.0.2 supersedes active revision.

#### Embedded acceptance suite

| Case | Input and action | Expected output | Verification | Validation | Status |
|---|---|---|---|---|---|
| HAM-SPEC-INT-024-POS | Extract, verify and install embedded VSIX into approved installed editor offline. | Exact VSIX hash, extension finds same compatible CLI, LSP/DAP real workflow. | Independent reviewer observes exact fixture/input, target/build, raw output/state/diagnostic and compares with expected; record run identity and evidence. | Independent player or maintainer exercises the stated positive use case and confirms actual outcome, not only a log. | NOT RUN |
| HAM-SPEC-INT-024-NEG | Wrong target/editor or tampered VSIX/CLI. | Reject with actionable status; no partial install. | Independent reviewer observes exact fixture/input, target/build, raw output/state/diagnostic and compares with expected; record run identity and evidence. | Independent intended user observes safe denial or failure, preserved state/artifact as applicable and actionable recovery. | NOT RUN |
| HAM-SPEC-INT-024-EDGE | Dry-run/offline with IDE absent. | No write, unavailable capability documented. | Independent reviewer observes exact fixture/input, target/build, raw output/state/diagnostic and compares with expected; record run identity and evidence. | Independent intended user exercises the named boundary and observes documented result and limitation. | NOT RUN |

#### Trace links

Primary parent: [HAM-FEAT-08](strategies/HAM-STRAT-03-SelfContainedKnowledgeDistributionRebuildAndRecovery/motivators/HAM-MOTI-06-Reproducibility/drivers/HAM-DRIV-06-LostCodeContext/features/HAM-FEAT-08-UnifiedTooling/UnifiedTooling.feat-0.0.2.md).

Owned children:
- None.

Explicit execution prerequisites:
- None additional.

Inherited cross-references (impact only):
- None.

#### Regression and evidence

Run this node own suite and enrolled child/dependency suites; unique expected case/vector/revision/build/target/fixture leaf per qualification run counted once; shared references deduplicate, repeated/unexpected executions block and retries remain separate work evidence (SPEC-029). Required missing/failed/blocked/NOT RUN evidence prevents acceptance. Record actual output, UTC, source/build/profile/policy/tool/fixture/target hashes, run/attempt, reviewer and raw evidence; verification and intended-use validation separate. Conditional/deferred scope is not required for alpha unless separately approved and enrolled. No test was executed; implementation remains BLOCKED pending tool and isolation qualification.

### HAM-SPEC-INT-025 - Deferred standalone VSIX target variant

Copyright 2026 Frederick Bloom. AGPL-3.0-only.

Class: spec
Version: 0.0.2
Status: active 0.0.2 design contract; qualification NOT RUN.
Scope: Deferred.

#### Contract

Separate standalone VSIX duplicating runtime is not in 0.0.2 alpha; preserve historical identity for later separately approved target/packaging ADR and independent offline qualification.

Design trace seeds: D-02 REC-T16. Exact limits, fixture values and feature enrollment not yet approved remain explicit prerequisites, not invented results.

Not a mandatory alpha release gate unless explicitly enrolled by owner. No feature execution or unsupported claim before authorization; negative unavailability applies where specified.

Reconciles existing 0.0.1 ID and its two existing case IDs. Prior title: HAM-SPEC-INT-025 - Standalone target VSIX (if approved) boots offline. Historical path retained in Git history; 0.0.2 supersedes active revision.

#### Embedded acceptance suite

| Case | Input and action | Expected output | Verification | Validation | Status |
|---|---|---|---|---|---|
| HAM-SPEC-INT-025-POS | After separate approval, inspect exact standalone target variant and start approved runtime offline. | Declared target identity and complete verified offline actual workflow; no recursive runtime embedding. | Independent reviewer observes exact fixture/input, target/build, raw output/state/diagnostic and compares with expected; record run identity and evidence. | Independent player or maintainer exercises the stated positive use case and confirms actual outcome, not only a log. | NOT RUN |
| HAM-SPEC-INT-025-NEG | In alpha request unapproved standalone variant. | Unavailable; no hidden second runtime or unauthorized install. | Independent reviewer observes exact fixture/input, target/build, raw output/state/diagnostic and compares with expected; record run identity and evidence. | Independent intended user observes safe denial or failure, preserved state/artifact as applicable and actionable recovery. | NOT RUN |
| HAM-SPEC-INT-025-EDGE | Wrong target even after approval. | Typed denial and no partial install. | Independent reviewer observes exact fixture/input, target/build, raw output/state/diagnostic and compares with expected; record run identity and evidence. | Independent intended user exercises the named boundary and observes documented result and limitation. | NOT RUN |

#### Trace links

Primary parent: [HAM-FEAT-08](strategies/HAM-STRAT-03-SelfContainedKnowledgeDistributionRebuildAndRecovery/motivators/HAM-MOTI-06-Reproducibility/drivers/HAM-DRIV-06-LostCodeContext/features/HAM-FEAT-08-UnifiedTooling/UnifiedTooling.feat-0.0.2.md).

Owned children:
- None.

Explicit execution prerequisites:
- None additional.

Inherited cross-references (impact only):
- None.

#### Regression and evidence

Run this node own suite and enrolled child/dependency suites; unique expected case/vector/revision/build/target/fixture leaf per qualification run counted once; shared references deduplicate, repeated/unexpected executions block and retries remain separate work evidence (SPEC-029). Required missing/failed/blocked/NOT RUN evidence prevents acceptance. Record actual output, UTC, source/build/profile/policy/tool/fixture/target hashes, run/attempt, reviewer and raw evidence; verification and intended-use validation separate. Conditional/deferred scope is not required for alpha unless separately approved and enrolled. No test was executed; implementation remains BLOCKED pending tool and isolation qualification.

### HAM-SPEC-INT-041 - Embedded reference developer onboarding

Copyright 2026 Frederick Bloom. AGPL-3.0-only.

Class: spec
Version: 0.0.2
Status: active 0.0.2 design contract; qualification NOT RUN.
Scope: Alpha.

#### Contract

Executable embeds source-only starter references, docs/licenses/tests/replays, exact VSIX/browser export; independently modify a copy, compile/play/debug offline unchanged host; measure first-run/change time.

Design trace seeds: REC-T16 REC-T17 D-02. Exact limits, fixture values and feature enrollment not yet approved remain explicit prerequisites, not invented results.

New scoped ownership node from Draft003 acceptance/design gaps; no additional game/release scope.

#### Embedded acceptance suite

| Case | Input and action | Expected output | Verification | Validation | Status |
|---|---|---|---|---|---|
| HAM-SPEC-INT-041-POS | Fresh developer extracts starter, installs VSIX and edits approved copy; offline actual run/debug. | Exact identities, source map/replay, unchanged host/original and measured time. | Independent reviewer observes exact fixture/input, target/build, raw output/state/diagnostic and compares with expected; record run identity and evidence. | Independent player or maintainer exercises the stated positive use case and confirms actual outcome, not only a log. | NOT RUN |
| HAM-SPEC-INT-041-NEG | Tampered payload, missing rights/docs or incompatible editor. | Fail safely without overwrite. | Independent reviewer observes exact fixture/input, target/build, raw output/state/diagnostic and compares with expected; record run identity and evidence. | Independent intended user observes safe denial or failure, preserved state/artifact as applicable and actionable recovery. | NOT RUN |
| HAM-SPEC-INT-041-EDGE | IDE absent. | Explicit prerequisite unavailable; no marketplace download. | Independent reviewer observes exact fixture/input, target/build, raw output/state/diagnostic and compares with expected; record run identity and evidence. | Independent intended user exercises the named boundary and observes documented result and limitation. | NOT RUN |

#### Trace links

Primary parent: [HAM-FEAT-08](strategies/HAM-STRAT-03-SelfContainedKnowledgeDistributionRebuildAndRecovery/motivators/HAM-MOTI-06-Reproducibility/drivers/HAM-DRIV-06-LostCodeContext/features/HAM-FEAT-08-UnifiedTooling/UnifiedTooling.feat-0.0.2.md).

Owned children:
- None.

Explicit execution prerequisites:
- [HAM-SPEC-INT-022](strategies/HAM-STRAT-03-SelfContainedKnowledgeDistributionRebuildAndRecovery/motivators/HAM-MOTI-06-Reproducibility/drivers/HAM-DRIV-06-LostCodeContext/features/HAM-FEAT-08-UnifiedTooling/specifications/HAM-SPEC-INT-022-DebugCurrentActualRuntimeAcrossTargets/DebugCurrentActualRuntimeAcrossTargets.spec-0.0.2.md)
- [HAM-SPEC-INT-024](strategies/HAM-STRAT-03-SelfContainedKnowledgeDistributionRebuildAndRecovery/motivators/HAM-MOTI-06-Reproducibility/drivers/HAM-DRIV-06-LostCodeContext/features/HAM-FEAT-08-UnifiedTooling/specifications/HAM-SPEC-INT-024-ThinIdePackageAndCompatibleCliStart/ThinIdePackageAndCompatibleCliStart.spec-0.0.2.md)
- [HAM-SPEC-INT-048](strategies/HAM-STRAT-01-PortableUniversalGameEngineAndSafeCartridgeEcosystem/motivators/HAM-MOTI-05-SafeCartridgeEcosystem/drivers/HAM-DRIV-05-UntrustedInputsAndPackages/features/HAM-FEAT-06-CartridgesAndHgl/specifications/HAM-SPEC-INT-048-FirstHglCartridgeMatchesDirectHost/FirstHglCartridgeMatchesDirectHost.spec-0.0.2.md)

Inherited cross-references (impact only):
- None.

#### Regression and evidence

Run this node own suite and enrolled child/dependency suites; unique expected case/vector/revision/build/target/fixture leaf per qualification run counted once; shared references deduplicate, repeated/unexpected executions block and retries remain separate work evidence (SPEC-029). Required missing/failed/blocked/NOT RUN evidence prevents acceptance. Record actual output, UTC, source/build/profile/policy/tool/fixture/target hashes, run/attempt, reviewer and raw evidence; verification and intended-use validation separate. Conditional/deferred scope is not required for alpha unless separately approved and enrolled. No test was executed; implementation remains BLOCKED pending tool and isolation qualification.

### HAM-FEAT-09 - Self-export and rebuild

Copyright 2026 Frederick Bloom. AGPL-3.0-only.

Class: feat
Version: 0.0.2
Status: active 0.0.2 design contract; qualification NOT RUN.
Scope: Alpha.

#### Contract

One native artifact embeds source examples/docs/VSIX/browser export; safe explicit extraction and independently reproducible offline docs/distribution.

Design trace seeds: REC-T16 REC-T17. Exact limits, fixture values and feature enrollment not yet approved remain explicit prerequisites, not invented results.

Reconciles existing 0.0.1 ID and its two existing case IDs. Prior title: HAM-FEAT-09 - self-export. Historical path retained in Git history; 0.0.2 supersedes active revision.

#### Embedded acceptance suite

| Case | Input and action | Expected output | Verification | Validation | Status |
|---|---|---|---|---|---|
| HAM-FEAT-09-POS | Extract website/docs/system into clean target and independently compare inventory/bytes. | Exact manifest, no private data/bundled browser. | Independent reviewer checks composed evidence and exact expected result, plus own case distinct from enrolled child/dependency runs. | Independent player or maintainer exercises the stated positive use case and confirms actual outcome, not only a log. | NOT RUN |
| HAM-FEAT-09-NEG | Path escape, overwrite or corrupted output. | Fail with original intact. | Independent reviewer checks composed evidence and exact expected result, plus own case distinct from enrolled child/dependency runs. | Independent intended user observes safe denial or failure, preserved state/artifact as applicable and actionable recovery. | NOT RUN |
| HAM-FEAT-09-EDGE | Destination exists. | Denial or specifically authorized atomic transaction. | Independent reviewer checks composed evidence and exact expected result, plus own case distinct from enrolled child/dependency runs. | Independent intended user exercises the named boundary and observes documented result and limitation. | NOT RUN |

#### Trace links

Primary parent: [HAM-DRIV-06](strategies/HAM-STRAT-03-SelfContainedKnowledgeDistributionRebuildAndRecovery/motivators/HAM-MOTI-06-Reproducibility/drivers/HAM-DRIV-06-LostCodeContext/LostCodeContext.driv-0.0.2.md).

Owned children:
- [HAM-SPEC-INT-026](strategies/HAM-STRAT-03-SelfContainedKnowledgeDistributionRebuildAndRecovery/motivators/HAM-MOTI-06-Reproducibility/drivers/HAM-DRIV-06-LostCodeContext/features/HAM-FEAT-09-SelfExport/specifications/HAM-SPEC-INT-026-WebsiteDocsAndFullDistributionExtractExactly/WebsiteDocsAndFullDistributionExtractExactly.spec-0.0.2.md)
- [HAM-SPEC-INT-027](strategies/HAM-STRAT-03-SelfContainedKnowledgeDistributionRebuildAndRecovery/motivators/HAM-MOTI-06-Reproducibility/drivers/HAM-DRIV-06-LostCodeContext/features/HAM-FEAT-09-SelfExport/specifications/HAM-SPEC-INT-027-SelfContainedDocumentationRebuildsOffline/SelfContainedDocumentationRebuildsOffline.spec-0.0.2.md)

Explicit execution prerequisites:
- None additional.

Inherited cross-references (impact only):
- None.

#### Regression and evidence

Run this node own suite and enrolled child/dependency suites; unique expected case/vector/revision/build/target/fixture leaf per qualification run counted once; shared references deduplicate, repeated/unexpected executions block and retries remain separate work evidence (SPEC-029). Required missing/failed/blocked/NOT RUN evidence prevents acceptance. Record actual output, UTC, source/build/profile/policy/tool/fixture/target hashes, run/attempt, reviewer and raw evidence; verification and intended-use validation separate. Conditional/deferred scope is not required for alpha unless separately approved and enrolled. No test was executed; implementation remains BLOCKED pending tool and isolation qualification.

### HAM-SPEC-INT-026 - Exact website docs and system extraction

Copyright 2026 Frederick Bloom. AGPL-3.0-only.

Class: spec
Version: 0.0.2
Status: active 0.0.2 design contract; qualification NOT RUN.
Scope: Alpha.

#### Contract

Explicit export commands MUST extract exact embedded website/docs/source examples and declared distribution inventory into authorized targets without unapproved private content; no bundled browser.

Design trace seeds: REC-T16 REC-T17. Exact limits, fixture values and feature enrollment not yet approved remain explicit prerequisites, not invented results.

Reconciles existing 0.0.1 ID and its two existing case IDs. Prior title: HAM-SPEC-INT-026 - Website, docs and full distribution extract exactly. Historical path retained in Git history; 0.0.2 supersedes active revision.

#### Embedded acceptance suite

| Case | Input and action | Expected output | Verification | Validation | Status |
|---|---|---|---|---|---|
| HAM-SPEC-INT-026-POS | Compare clean website archive/directory, docs and system export against qualified manifest. | Exact declared member bytes/rights/target metadata and accessible offline output. | Independent reviewer observes exact fixture/input, target/build, raw output/state/diagnostic and compares with expected; record run identity and evidence. | Independent player or maintainer exercises the stated positive use case and confirms actual outcome, not only a log. | NOT RUN |
| HAM-SPEC-INT-026-NEG | Escape/overwrite, wrong digest or missing required payload. | Fail safely, preserve old output/source. | Independent reviewer observes exact fixture/input, target/build, raw output/state/diagnostic and compares with expected; record run identity and evidence. | Independent intended user observes safe denial or failure, preserved state/artifact as applicable and actionable recovery. | NOT RUN |
| HAM-SPEC-INT-026-EDGE | Destination existing or partial write injected. | Deny or documented authorized atomic failure rollback. | Independent reviewer observes exact fixture/input, target/build, raw output/state/diagnostic and compares with expected; record run identity and evidence. | Independent intended user exercises the named boundary and observes documented result and limitation. | NOT RUN |

#### Trace links

Primary parent: [HAM-FEAT-09](strategies/HAM-STRAT-03-SelfContainedKnowledgeDistributionRebuildAndRecovery/motivators/HAM-MOTI-06-Reproducibility/drivers/HAM-DRIV-06-LostCodeContext/features/HAM-FEAT-09-SelfExport/SelfExport.feat-0.0.2.md).

Owned children:
- None.

Explicit execution prerequisites:
- None additional.

Inherited cross-references (impact only):
- None.

#### Regression and evidence

Run this node own suite and enrolled child/dependency suites; unique expected case/vector/revision/build/target/fixture leaf per qualification run counted once; shared references deduplicate, repeated/unexpected executions block and retries remain separate work evidence (SPEC-029). Required missing/failed/blocked/NOT RUN evidence prevents acceptance. Record actual output, UTC, source/build/profile/policy/tool/fixture/target hashes, run/attempt, reviewer and raw evidence; verification and intended-use validation separate. Conditional/deferred scope is not required for alpha unless separately approved and enrolled. No test was executed; implementation remains BLOCKED pending tool and isolation qualification.

### HAM-SPEC-INT-027 - Offline documentation and reproducible view

Copyright 2026 Frederick Bloom. AGPL-3.0-only.

Class: spec
Version: 0.0.2
Status: active 0.0.2 design contract; qualification NOT RUN.
Scope: Alpha.

#### Contract

Docs export and generated requirements view MUST rebuild from pinned canonical source, links, diagrams and assets locally, with independent content/byte evidence appropriate to artifact.

Design trace seeds: REC-T17 REC-T01. Exact limits, fixture values and feature enrollment not yet approved remain explicit prerequisites, not invented results.

Reconciles existing 0.0.1 ID and its two existing case IDs. Prior title: HAM-SPEC-INT-027 - Self-contained documentation rebuilds offline. Historical path retained in Git history; 0.0.2 supersedes active revision.

#### Embedded acceptance suite

| Case | Input and action | Expected output | Verification | Validation | Status |
|---|---|---|---|---|---|
| HAM-SPEC-INT-027-POS | Reconstruct approved docs in clean offline fixture using exact dependencies. | Exact declared sources/assets, independently compared output and usable links; note semantic vs binary comparison. | Independent reviewer observes exact fixture/input, target/build, raw output/state/diagnostic and compares with expected; record run identity and evidence. | Independent player or maintainer exercises the stated positive use case and confirms actual outcome, not only a log. | NOT RUN |
| HAM-SPEC-INT-027-NEG | Remove an image, source or required tool. | Report missing input; no qualification or fabricated graphic. | Independent reviewer observes exact fixture/input, target/build, raw output/state/diagnostic and compares with expected; record run identity and evidence. | Independent intended user observes safe denial or failure, preserved state/artifact as applicable and actionable recovery. | NOT RUN |
| HAM-SPEC-INT-027-EDGE | PDF content matches but encoded bytes differ. | Report binary fail and separate text/pixel evidence. | Independent reviewer observes exact fixture/input, target/build, raw output/state/diagnostic and compares with expected; record run identity and evidence. | Independent intended user exercises the named boundary and observes documented result and limitation. | NOT RUN |

#### Trace links

Primary parent: [HAM-FEAT-09](strategies/HAM-STRAT-03-SelfContainedKnowledgeDistributionRebuildAndRecovery/motivators/HAM-MOTI-06-Reproducibility/drivers/HAM-DRIV-06-LostCodeContext/features/HAM-FEAT-09-SelfExport/SelfExport.feat-0.0.2.md).

Owned children:
- None.

Explicit execution prerequisites:
- None additional.

Inherited cross-references (impact only):
- None.

#### Regression and evidence

Run this node own suite and enrolled child/dependency suites; unique expected case/vector/revision/build/target/fixture leaf per qualification run counted once; shared references deduplicate, repeated/unexpected executions block and retries remain separate work evidence (SPEC-029). Required missing/failed/blocked/NOT RUN evidence prevents acceptance. Record actual output, UTC, source/build/profile/policy/tool/fixture/target hashes, run/attempt, reviewer and raw evidence; verification and intended-use validation separate. Conditional/deferred scope is not required for alpha unless separately approved and enrolled. No test was executed; implementation remains BLOCKED pending tool and isolation qualification.

### HAM-STRAT-04 - Continuously verified game engineering

Copyright 2026 Frederick Bloom. AGPL-3.0-only.

Class: strat
Version: 0.0.2
Status: active 0.0.2 design contract; qualification NOT RUN.
Scope: Alpha.

#### Contract

Require recursive owned suites, actual independent verification and validation, fixed-point impact, qualified isolation, parent composition and authorized promotion.

Design trace seeds: REC-T01 REC-T02 REC-T22. Exact limits, fixture values and feature enrollment not yet approved remain explicit prerequisites, not invented results.

Reconciles existing 0.0.1 ID and its two existing case IDs. Prior title: HAM-STRAT-04 - Continuously verified game engineering. Historical path retained in Git history; 0.0.2 supersedes active revision.

#### Embedded acceptance suite

| Case | Input and action | Expected output | Verification | Validation | Status |
|---|---|---|---|---|---|
| HAM-STRAT-04-POS | Run scoped child delivery and parent reconstruction/own integration from exact base. | Independent exact receipts and parent suite qualify; each execution counted once. | Independent reviewer checks composed evidence and exact expected result, plus own case distinct from enrolled child/dependency runs. | Independent maintainer exercises the governed workflow and observes expected outcome, limitations and audit; no product qualification inferred. | NOT RUN |
| HAM-STRAT-04-NEG | Use self-review, stale base or missing mandatory test. | Unqualified; no promotion or fabricated pass. | Independent reviewer checks composed evidence and exact expected result, plus own case distinct from enrolled child/dependency runs. | Independent maintainer exercises the governed workflow and observes expected outcome, limitations and audit; no product qualification inferred. | NOT RUN |
| HAM-STRAT-04-EDGE | Cancel leaf before terminal. | Partial evidence retained with incomplete/cancelled status. | Independent reviewer checks composed evidence and exact expected result, plus own case distinct from enrolled child/dependency runs. | Independent maintainer exercises the governed workflow and observes expected outcome, limitations and audit; no product qualification inferred. | NOT RUN |

#### Trace links

Primary parent: Constitution/charter (owner ratification pending).

Owned children:
- [HAM-MOTI-07](strategies/HAM-STRAT-04-ContinuouslyVerifiedGameEngineering/motivators/HAM-MOTI-07-VerifyComposition/VerifyComposition.moti-0.0.2.md)
- [HAM-MOTI-08](strategies/HAM-STRAT-04-ContinuouslyVerifiedGameEngineering/motivators/HAM-MOTI-08-GovernedWorkforce/GovernedWorkforce.moti-0.0.2.md)

Explicit execution prerequisites:
- None additional.

Inherited cross-references (impact only):
- None.

#### Regression and evidence

Run this node own suite and enrolled child/dependency suites; unique expected case/vector/revision/build/target/fixture leaf per qualification run counted once; shared references deduplicate, repeated/unexpected executions block and retries remain separate work evidence (SPEC-029). Required missing/failed/blocked/NOT RUN evidence prevents acceptance. Record actual output, UTC, source/build/profile/policy/tool/fixture/target hashes, run/attempt, reviewer and raw evidence; verification and intended-use validation separate. Conditional/deferred scope is not required for alpha unless separately approved and enrolled. No test was executed; implementation remains BLOCKED pending tool and isolation qualification.

### HAM-MOTI-07 - Verify composition

Copyright 2026 Frederick Bloom. AGPL-3.0-only.

Class: moti
Version: 0.0.2
Status: active 0.0.2 design contract; qualification NOT RUN.
Scope: Alpha.

#### Contract

Qualify component contracts plus parent real use-case and impact regression without double-counting.

Design trace seeds: REC-T02. Exact limits, fixture values and feature enrollment not yet approved remain explicit prerequisites, not invented results.

Reconciles existing 0.0.1 ID and its two existing case IDs. Prior title: HAM-MOTI-07 - verify composition. Historical path retained in Git history; 0.0.2 supersedes active revision.

#### Embedded acceptance suite

| Case | Input and action | Expected output | Verification | Validation | Status |
|---|---|---|---|---|---|
| HAM-MOTI-07-POS | Supply independently accepted leaf receipts and execute parent suite. | Own result plus all enrolled child/dependency outcomes accepted once. | Independent reviewer checks composed evidence and exact expected result, plus own case distinct from enrolled child/dependency runs. | Independent maintainer exercises the governed workflow and observes expected outcome, limitations and audit; no product qualification inferred. | NOT RUN |
| HAM-MOTI-07-NEG | Missing parent suite or failed required child. | Parent unqualified even if other tests green. | Independent reviewer checks composed evidence and exact expected result, plus own case distinct from enrolled child/dependency runs. | Independent maintainer exercises the governed workflow and observes expected outcome, limitations and audit; no product qualification inferred. | NOT RUN |
| HAM-MOTI-07-EDGE | Same leaf receipt referenced twice. | One physical execution in rollup. | Independent reviewer checks composed evidence and exact expected result, plus own case distinct from enrolled child/dependency runs. | Independent maintainer exercises the governed workflow and observes expected outcome, limitations and audit; no product qualification inferred. | NOT RUN |

#### Trace links

Primary parent: [HAM-STRAT-04](strategies/HAM-STRAT-04-ContinuouslyVerifiedGameEngineering/ContinuouslyVerifiedGameEngineering.strat-0.0.2.md).

Owned children:
- [HAM-DRIV-07](strategies/HAM-STRAT-04-ContinuouslyVerifiedGameEngineering/motivators/HAM-MOTI-07-VerifyComposition/drivers/HAM-DRIV-07-PassingPartsMayFailTogether/PassingPartsMayFailTogether.driv-0.0.2.md)

Explicit execution prerequisites:
- None additional.

Inherited cross-references (impact only):
- None.

#### Regression and evidence

Run this node own suite and enrolled child/dependency suites; unique expected case/vector/revision/build/target/fixture leaf per qualification run counted once; shared references deduplicate, repeated/unexpected executions block and retries remain separate work evidence (SPEC-029). Required missing/failed/blocked/NOT RUN evidence prevents acceptance. Record actual output, UTC, source/build/profile/policy/tool/fixture/target hashes, run/attempt, reviewer and raw evidence; verification and intended-use validation separate. Conditional/deferred scope is not required for alpha unless separately approved and enrolled. No test was executed; implementation remains BLOCKED pending tool and isolation qualification.

### HAM-DRIV-07 - Passing parts may fail together

Copyright 2026 Frederick Bloom. AGPL-3.0-only.

Class: driv
Version: 0.0.2
Status: active 0.0.2 design contract; qualification NOT RUN.
Scope: Alpha.

#### Contract

Require parent use case and integration regression beyond passing leaves.

Design trace seeds: REC-T02. Exact limits, fixture values and feature enrollment not yet approved remain explicit prerequisites, not invented results.

Reconciles existing 0.0.1 ID and its two existing case IDs. Prior title: HAM-DRIV-07 - passing parts may fail together. Historical path retained in Git history; 0.0.2 supersedes active revision.

#### Embedded acceptance suite

| Case | Input and action | Expected output | Verification | Validation | Status |
|---|---|---|---|---|---|
| HAM-DRIV-07-POS | Accept leaf receipts and execute parent suite. | Own composed result passes. | Independent reviewer checks composed evidence and exact expected result, plus own case distinct from enrolled child/dependency runs. | Independent maintainer exercises the governed workflow and observes expected outcome, limitations and audit; no product qualification inferred. | NOT RUN |
| HAM-DRIV-07-NEG | Force parent regression fail. | Parent unqualified. | Independent reviewer checks composed evidence and exact expected result, plus own case distinct from enrolled child/dependency runs. | Independent maintainer exercises the governed workflow and observes expected outcome, limitations and audit; no product qualification inferred. | NOT RUN |
| HAM-DRIV-07-EDGE | Same leaf reference twice. | Dedup exact execution. | Independent reviewer checks composed evidence and exact expected result, plus own case distinct from enrolled child/dependency runs. | Independent maintainer exercises the governed workflow and observes expected outcome, limitations and audit; no product qualification inferred. | NOT RUN |

#### Trace links

Primary parent: [HAM-MOTI-07](strategies/HAM-STRAT-04-ContinuouslyVerifiedGameEngineering/motivators/HAM-MOTI-07-VerifyComposition/VerifyComposition.moti-0.0.2.md).

Owned children:
- [HAM-FEAT-10](strategies/HAM-STRAT-04-ContinuouslyVerifiedGameEngineering/motivators/HAM-MOTI-07-VerifyComposition/drivers/HAM-DRIV-07-PassingPartsMayFailTogether/features/HAM-FEAT-10-EngineeringProcess/EngineeringProcess.feat-0.0.2.md)

Explicit execution prerequisites:
- None additional.

Inherited cross-references (impact only):
- [HAM-FEAT-01](strategies/HAM-STRAT-01-PortableUniversalGameEngineAndSafeCartridgeEcosystem/motivators/HAM-MOTI-01-CommonPortableEngine/drivers/HAM-DRIV-01-FragmentedDevices/features/HAM-FEAT-01-UniversalCabinet/UniversalCabinet.feat-0.0.2.md)
- [HAM-FEAT-06](strategies/HAM-STRAT-01-PortableUniversalGameEngineAndSafeCartridgeEcosystem/motivators/HAM-MOTI-05-SafeCartridgeEcosystem/drivers/HAM-DRIV-05-UntrustedInputsAndPackages/features/HAM-FEAT-06-CartridgesAndHgl/CartridgesAndHgl.feat-0.0.2.md)
- [HAM-FEAT-08](strategies/HAM-STRAT-03-SelfContainedKnowledgeDistributionRebuildAndRecovery/motivators/HAM-MOTI-06-Reproducibility/drivers/HAM-DRIV-06-LostCodeContext/features/HAM-FEAT-08-UnifiedTooling/UnifiedTooling.feat-0.0.2.md)
- [HAM-FEAT-12](strategies/HAM-STRAT-02-PlayerFreedomAdaptivePresentationAccessibilityOfflineAndLocalMult/motivators/HAM-MOTI-02-SeamlessTransitions/drivers/HAM-DRIV-02-SwitchesCorruptSessions/features/HAM-FEAT-12-OriginalCartridgePortfolio/OriginalCartridgePortfolio.feat-0.0.2.md)

#### Regression and evidence

Run this node own suite and enrolled child/dependency suites; unique expected case/vector/revision/build/target/fixture leaf per qualification run counted once; shared references deduplicate, repeated/unexpected executions block and retries remain separate work evidence (SPEC-029). Required missing/failed/blocked/NOT RUN evidence prevents acceptance. Record actual output, UTC, source/build/profile/policy/tool/fixture/target hashes, run/attempt, reviewer and raw evidence; verification and intended-use validation separate. Conditional/deferred scope is not required for alpha unless separately approved and enrolled. No test was executed; implementation remains BLOCKED pending tool and isolation qualification.

### HAM-FEAT-10 - Engineering composition

Copyright 2026 Frederick Bloom. AGPL-3.0-only.

Class: feat
Version: 0.0.2
Status: active 0.0.2 design contract; qualification NOT RUN.
Scope: Alpha.

#### Contract

Contract-first micro-TDD after approval, nested suites, independent reconstruction and parent own regression; workforce FEAT-13 crosslink. Historical Python doc generator/validator are legacy unapproved for current work; no execution. Future approved Bash or Rust/ZScript tooling generates and verifies canonical views and mirrored suites.

Design trace seeds: REC-T02. Exact limits, fixture values and feature enrollment not yet approved remain explicit prerequisites, not invented results.

Reconciles existing 0.0.1 ID and its two existing case IDs. Prior title: HAM-FEAT-10 - engineering process. Historical path retained in Git history; 0.0.2 supersedes active revision.

#### Embedded acceptance suite

| Case | Input and action | Expected output | Verification | Validation | Status |
|---|---|---|---|---|---|
| HAM-FEAT-10-POS | Rebuild exact tested child and compose parent. | Artifact bytes/evidence match and own suite passes. | Independent reviewer checks composed evidence and exact expected result, plus own case distinct from enrolled child/dependency runs. | Independent maintainer exercises the governed workflow and observes expected outcome, limitations and audit; no product qualification inferred. | NOT RUN |
| HAM-FEAT-10-NEG | Missing receipt or divergent bytes. | Hold/rework affected scope. | Independent reviewer checks composed evidence and exact expected result, plus own case distinct from enrolled child/dependency runs. | Independent maintainer exercises the governed workflow and observes expected outcome, limitations and audit; no product qualification inferred. | NOT RUN |
| HAM-FEAT-10-EDGE | Same case on two targets. | Two distinct executions. | Independent reviewer checks composed evidence and exact expected result, plus own case distinct from enrolled child/dependency runs. | Independent maintainer exercises the governed workflow and observes expected outcome, limitations and audit; no product qualification inferred. | NOT RUN |

#### Trace links

Primary parent: [HAM-DRIV-07](strategies/HAM-STRAT-04-ContinuouslyVerifiedGameEngineering/motivators/HAM-MOTI-07-VerifyComposition/drivers/HAM-DRIV-07-PassingPartsMayFailTogether/PassingPartsMayFailTogether.driv-0.0.2.md).

Owned children:
- [HAM-SPEC-INT-028](strategies/HAM-STRAT-04-ContinuouslyVerifiedGameEngineering/motivators/HAM-MOTI-07-VerifyComposition/drivers/HAM-DRIV-07-PassingPartsMayFailTogether/features/HAM-FEAT-10-EngineeringProcess/specifications/HAM-SPEC-INT-028-ScopedChildCanReconstructCandidateFromExactBase/ScopedChildCanReconstructCandidateFromExactBase.spec-0.0.2.md)
- [HAM-SPEC-INT-029](strategies/HAM-STRAT-04-ContinuouslyVerifiedGameEngineering/motivators/HAM-MOTI-07-VerifyComposition/drivers/HAM-DRIV-07-PassingPartsMayFailTogether/features/HAM-FEAT-10-EngineeringProcess/specifications/HAM-SPEC-INT-029-NestedSuitesDeduplicateLeafIdsAndEvidence/NestedSuitesDeduplicateLeafIdsAndEvidence.spec-0.0.2.md)
- [HAM-SPEC-INT-030](strategies/HAM-STRAT-04-ContinuouslyVerifiedGameEngineering/motivators/HAM-MOTI-07-VerifyComposition/drivers/HAM-DRIV-07-PassingPartsMayFailTogether/features/HAM-FEAT-10-EngineeringProcess/specifications/HAM-SPEC-INT-030-BothIndependentDigestsAndByteComparisonMatch/BothIndependentDigestsAndByteComparisonMatch.spec-0.0.2.md)

Explicit execution prerequisites:
- None additional.

Inherited cross-references (impact only):
- None.

#### Regression and evidence

Run this node own suite and enrolled child/dependency suites; unique expected case/vector/revision/build/target/fixture leaf per qualification run counted once; shared references deduplicate, repeated/unexpected executions block and retries remain separate work evidence (SPEC-029). Required missing/failed/blocked/NOT RUN evidence prevents acceptance. Record actual output, UTC, source/build/profile/policy/tool/fixture/target hashes, run/attempt, reviewer and raw evidence; verification and intended-use validation separate. Conditional/deferred scope is not required for alpha unless separately approved and enrolled. No test was executed; implementation remains BLOCKED pending tool and isolation qualification.

### HAM-SPEC-INT-028 - Scoped reconstruction from exact base

Copyright 2026 Frederick Bloom. AGPL-3.0-only.

Class: spec
Version: 0.0.2
Status: active 0.0.2 design contract; qualification NOT RUN.
Scope: Alpha.

#### Contract

Trusted parent MUST reconstruct an accepted candidate from exact immutable base/instructions; producer cannot Git-promote or self-qualify.

Design trace seeds: REC-T02. Exact limits, fixture values and feature enrollment not yet approved remain explicit prerequisites, not invented results.

Reconciles existing 0.0.1 ID and its two existing case IDs. Prior title: HAM-SPEC-INT-028 - Scoped child can reconstruct candidate from exact base. Historical path retained in Git history; 0.0.2 supersedes active revision.

#### Embedded acceptance suite

| Case | Input and action | Expected output | Verification | Validation | Status |
|---|---|---|---|---|---|
| HAM-SPEC-INT-028-POS | Receive sealed scoped candidate and independently reconstruct on clean exact base. | Expected artifact bytes and independent reviewer receipt. | Independent reviewer observes exact fixture/input, target/build, raw output/state/diagnostic and compares with expected; record run identity and evidence. | Independent maintainer exercises the governed workflow and observes expected outcome, limitations and audit; no product qualification inferred. | NOT RUN |
| HAM-SPEC-INT-028-NEG | Changed base, out-of-scope file or missing reconstruct step. | Hold/reseal/replan; no promotion. | Independent reviewer observes exact fixture/input, target/build, raw output/state/diagnostic and compares with expected; record run identity and evidence. | Independent maintainer exercises the governed workflow and observes expected outcome, limitations and audit; no product qualification inferred. | NOT RUN |
| HAM-SPEC-INT-028-EDGE | Cancellation after partial candidate. | Preserve partial report; no accepted status. | Independent reviewer observes exact fixture/input, target/build, raw output/state/diagnostic and compares with expected; record run identity and evidence. | Independent maintainer exercises the governed workflow and observes expected outcome, limitations and audit; no product qualification inferred. | NOT RUN |

#### Trace links

Primary parent: [HAM-FEAT-10](strategies/HAM-STRAT-04-ContinuouslyVerifiedGameEngineering/motivators/HAM-MOTI-07-VerifyComposition/drivers/HAM-DRIV-07-PassingPartsMayFailTogether/features/HAM-FEAT-10-EngineeringProcess/EngineeringProcess.feat-0.0.2.md).

Owned children:
- None.

Explicit execution prerequisites:
- [HAM-SPEC-INT-042](strategies/HAM-STRAT-04-ContinuouslyVerifiedGameEngineering/motivators/HAM-MOTI-08-GovernedWorkforce/drivers/HAM-DRIV-08-UnmanagedDelegation/features/HAM-FEAT-13-GovernedWorkforceAndContinuity/specifications/HAM-SPEC-INT-042-QualifiedRecursiveWorkerIsolation/QualifiedRecursiveWorkerIsolation.spec-0.0.2.md)
- [HAM-SPEC-INT-043](strategies/HAM-STRAT-04-ContinuouslyVerifiedGameEngineering/motivators/HAM-MOTI-08-GovernedWorkforce/drivers/HAM-DRIV-08-UnmanagedDelegation/features/HAM-FEAT-13-GovernedWorkforceAndContinuity/specifications/HAM-SPEC-INT-043-RecursiveImpactAndHitlDecisions/RecursiveImpactAndHitlDecisions.spec-0.0.2.md)

Inherited cross-references (impact only):
- None.

#### Regression and evidence

Run this node own suite and enrolled child/dependency suites; unique expected case/vector/revision/build/target/fixture leaf per qualification run counted once; shared references deduplicate, repeated/unexpected executions block and retries remain separate work evidence (SPEC-029). Required missing/failed/blocked/NOT RUN evidence prevents acceptance. Record actual output, UTC, source/build/profile/policy/tool/fixture/target hashes, run/attempt, reviewer and raw evidence; verification and intended-use validation separate. Conditional/deferred scope is not required for alpha unless separately approved and enrolled. No test was executed; implementation remains BLOCKED pending tool and isolation qualification.

### HAM-SPEC-INT-029 - Recursive suites count distinct executions

Copyright 2026 Frederick Bloom. AGPL-3.0-only.

Class: spec
Version: 0.0.2
Status: active 0.0.2 design contract; qualification NOT RUN.
Scope: Alpha.

#### Contract

Parent owns own suite, includes enrolled descendants and cross-dependency regressions, freezes unique expected leaves by case/vector/revision/build/target/fixture per qualification run; shared references deduplicate, repeated or unexpected executions block, attempts retained as work.

Design trace seeds: REC-T02. Exact limits, fixture values and feature enrollment not yet approved remain explicit prerequisites, not invented results.

Reconciles existing 0.0.1 ID and its two existing case IDs. Prior title: HAM-SPEC-INT-029 - Nested suites deduplicate leaf IDs and evidence. Historical path retained in Git history; 0.0.2 supersedes active revision.


#### Qualification identity and aggregation

Adopt the pinned UTCRS qualification and RUN/TEST lifecycle contracts without creating a competing event format. See the exact originals under `docs/references/utcrs/main-0.0.1/engineering/qualification.md`, `engineering/architecture.md` and `projects/schema/impl/contract.md` beneath that root, and their pin and applicability register at `docs/references/EngineeringReferenceApplicability-0.0.2.md`. SDLC source suites and TDD lifecycle remain the authority for independent qualification.

Before execution freeze the expected leaf set for the qualified root: stable test-case/vector ID, exact spec revision/digest, product build, target and fixture digest. Each distinct expected leaf must have one conforming execution outcome in that logical qualification run. A shared reference to one actual execution is not another execution; a repeat execution must not masquerade as a second expected leaf. Preserve repeated or unexpected executions in the raw ledger, deny overlapping or malformed lifecycle and fail qualification even if each reported outcome is PASS. Retries are separately identified work/attempt records linked to the original leaf; a new qualified run has its own identity and complete evidence, not a cherry-picked final retry. Missing, SKIP, timeout, infrastructure failure, failed and passed are separate dispositions. Only qualified PASS counts toward release; none of the others is equivalent to PASS.

Illustrative audit fixture (labels symbolic): expected leaves A = vector V on native target, B = V on browser target, same frozen build/profile/fixture. A is referenced from two containing suites; A and B each execute once. Denominator=2; unique actual executions=2. If A executes twice in the same qualification run and both report PASS, denominator remains 2, unexpected multiplicity=1, root NOT QUALIFIED. If B never executes, denominator remains 2, missing=1; even one successful retry of A cannot supply B. Record actual run wall elapsed, e.g. 20 ms, separately from total worker work, e.g. A=12 ms plus B=16 ms =28 ms; no claim that sum is elapsed or that retry work disappears. Times illustrative, not measured.

Coverage report uses the union of distinct covered element identities for the same measured source revision and instrument definition, over the frozen denominator. No sum/average of child percentages, pooling builds or denominator reduction. Review the complete raw trace, build/config identity, independent verifier result and failed/blocked/omitted leaves before parent acceptance. Archive rejected attempts and evidence references without counting them as successful qualification.

#### Embedded acceptance suite

| Case | Input and action | Expected output | Verification | Validation | Status |
|---|---|---|---|---|---|
| HAM-SPEC-INT-029-POS | Two nested references to same leaf execution, a different-target leaf and parent own suite. | Exact expected denominator and unique observations, complete evidence and qualified parent disposition. | Independent reviewer observes exact fixture/input, target/build, raw output/state/diagnostic and compares with expected; record run identity and evidence. | Independent maintainer exercises the governed workflow and observes expected outcome, limitations and audit; no product qualification inferred. | NOT RUN |
| HAM-SPEC-INT-029-NEG | Repeat a leaf, include unexpected ID, omit or block a required child, or conflict its result. | Root not qualified even if repeated execution passes; exact disposition and work ledger retained. | Independent reviewer observes exact fixture/input, target/build, raw output/state/diagnostic and compares with expected; record run identity and evidence. | Independent maintainer exercises the governed workflow and observes expected outcome, limitations and audit; no product qualification inferred. | NOT RUN |
| HAM-SPEC-INT-029-EDGE | Retry after failure or shared leaf reference under distinct parents. | Never inflate denominator or cherry-pick PASS; shared evidence once; retry separately tracked and new qualified run complete. | Independent reviewer observes exact fixture/input, target/build, raw output/state/diagnostic and compares with expected; record run identity and evidence. | Independent maintainer exercises the governed workflow and observes expected outcome, limitations and audit; no product qualification inferred. | NOT RUN |

#### Trace links

Primary parent: [HAM-FEAT-10](strategies/HAM-STRAT-04-ContinuouslyVerifiedGameEngineering/motivators/HAM-MOTI-07-VerifyComposition/drivers/HAM-DRIV-07-PassingPartsMayFailTogether/features/HAM-FEAT-10-EngineeringProcess/EngineeringProcess.feat-0.0.2.md).

Owned children:
- None.

Explicit execution prerequisites:
- None additional.

Inherited cross-references (impact only):
- None.

#### Regression and evidence

Run this node own suite and enrolled child/dependency suites; unique expected case/vector/revision/build/target/fixture leaf per qualification run counted once; shared references deduplicate, repeated/unexpected executions block and retries remain separate work evidence (SPEC-029). Required missing/failed/blocked/NOT RUN evidence prevents acceptance. Record actual output, UTC, source/build/profile/policy/tool/fixture/target hashes, run/attempt, reviewer and raw evidence; verification and intended-use validation separate. Conditional/deferred scope is not required for alpha unless separately approved and enrolled. No test was executed; implementation remains BLOCKED pending tool and isolation qualification.

### HAM-SPEC-INT-030 - Independent dual digests and direct comparison

Copyright 2026 Frederick Bloom. AGPL-3.0-only.

Class: spec
Version: 0.0.2
Status: active 0.0.2 design contract; qualification NOT RUN.
Scope: Alpha.

#### Contract

Separate reconstruction MUST compare actual bytes and SHA-256 plus a separately approved second strong hash for same target builds; cross-target logical equivalence separate.

Design trace seeds: REC-T02 REC-T12. Exact limits, fixture values and feature enrollment not yet approved remain explicit prerequisites, not invented results.

Reconciles existing 0.0.1 ID and its two existing case IDs. Prior title: HAM-SPEC-INT-030 - Both independent digests and byte comparison match. Historical path retained in Git history; 0.0.2 supersedes active revision.

#### Embedded acceptance suite

| Case | Input and action | Expected output | Verification | Validation | Status |
|---|---|---|---|---|---|
| HAM-SPEC-INT-030-POS | Two independent clean exact-input builds for same target. | Both digest pairs and byte-by-byte equality; provenance/reviewer identities recorded. | Independent reviewer observes exact fixture/input, target/build, raw output/state/diagnostic and compares with expected; record run identity and evidence. | Independent maintainer exercises the governed workflow and observes expected outcome, limitations and audit; no product qualification inferred. | NOT RUN |
| HAM-SPEC-INT-030-NEG | Change one byte or simply copy first artifact twice. | Reject mismatch or nonindependent reconstruction. | Independent reviewer observes exact fixture/input, target/build, raw output/state/diagnostic and compares with expected; record run identity and evidence. | Independent maintainer exercises the governed workflow and observes expected outcome, limitations and audit; no product qualification inferred. | NOT RUN |
| HAM-SPEC-INT-030-EDGE | Different native/browser artifacts. | Compare canonical replay/effects not unequal binary format. | Independent reviewer observes exact fixture/input, target/build, raw output/state/diagnostic and compares with expected; record run identity and evidence. | Independent maintainer exercises the governed workflow and observes expected outcome, limitations and audit; no product qualification inferred. | NOT RUN |

#### Trace links

Primary parent: [HAM-FEAT-10](strategies/HAM-STRAT-04-ContinuouslyVerifiedGameEngineering/motivators/HAM-MOTI-07-VerifyComposition/drivers/HAM-DRIV-07-PassingPartsMayFailTogether/features/HAM-FEAT-10-EngineeringProcess/EngineeringProcess.feat-0.0.2.md).

Owned children:
- None.

Explicit execution prerequisites:
- None additional.

Inherited cross-references (impact only):
- None.

#### Regression and evidence

Run this node own suite and enrolled child/dependency suites; unique expected case/vector/revision/build/target/fixture leaf per qualification run counted once; shared references deduplicate, repeated/unexpected executions block and retries remain separate work evidence (SPEC-029). Required missing/failed/blocked/NOT RUN evidence prevents acceptance. Record actual output, UTC, source/build/profile/policy/tool/fixture/target hashes, run/attempt, reviewer and raw evidence; verification and intended-use validation separate. Conditional/deferred scope is not required for alpha unless separately approved and enrolled. No test was executed; implementation remains BLOCKED pending tool and isolation qualification.

### HAM-MOTI-08 - Governed workforce

Copyright 2026 Frederick Bloom. AGPL-3.0-only.

Class: moti
Version: 0.0.2
Status: active 0.0.2 design contract; qualification NOT RUN.
Scope: Alpha.

#### Contract

Delegate only scoped dependency-ready work with acknowledged grant, qualified containment and independent reviewer.

Design trace seeds: REC-T02 REC-T01. Exact limits, fixture values and feature enrollment not yet approved remain explicit prerequisites, not invented results.

Reconciles existing 0.0.1 ID and its two existing case IDs. Prior title: HAM-MOTI-08 - governed workforce. Historical path retained in Git history; 0.0.2 supersedes active revision.

#### Embedded acceptance suite

| Case | Input and action | Expected output | Verification | Validation | Status |
|---|---|---|---|---|---|
| HAM-MOTI-08-POS | Issue bounded assignment, receive exact candidate and separate review. | Authorized output admitted only after reconstruction and parent composition. | Independent reviewer checks composed evidence and exact expected result, plus own case distinct from enrolled child/dependency runs. | Independent maintainer exercises the governed workflow and observes expected outcome, limitations and audit; no product qualification inferred. | NOT RUN |
| HAM-MOTI-08-NEG | Attempt escaped write, hidden scope expansion or self-acceptance. | Block and retain incident evidence; no Git promotion. | Independent reviewer checks composed evidence and exact expected result, plus own case distinct from enrolled child/dependency runs. | Independent maintainer exercises the governed workflow and observes expected outcome, limitations and audit; no product qualification inferred. | NOT RUN |
| HAM-MOTI-08-EDGE | Authority expires midway. | Stop and capture incomplete attempt. | Independent reviewer checks composed evidence and exact expected result, plus own case distinct from enrolled child/dependency runs. | Independent maintainer exercises the governed workflow and observes expected outcome, limitations and audit; no product qualification inferred. | NOT RUN |

#### Trace links

Primary parent: [HAM-STRAT-04](strategies/HAM-STRAT-04-ContinuouslyVerifiedGameEngineering/ContinuouslyVerifiedGameEngineering.strat-0.0.2.md).

Owned children:
- [HAM-DRIV-08](strategies/HAM-STRAT-04-ContinuouslyVerifiedGameEngineering/motivators/HAM-MOTI-08-GovernedWorkforce/drivers/HAM-DRIV-08-UnmanagedDelegation/UnmanagedDelegation.driv-0.0.2.md)

Explicit execution prerequisites:
- None additional.

Inherited cross-references (impact only):
- None.

#### Regression and evidence

Run this node own suite and enrolled child/dependency suites; unique expected case/vector/revision/build/target/fixture leaf per qualification run counted once; shared references deduplicate, repeated/unexpected executions block and retries remain separate work evidence (SPEC-029). Required missing/failed/blocked/NOT RUN evidence prevents acceptance. Record actual output, UTC, source/build/profile/policy/tool/fixture/target hashes, run/attempt, reviewer and raw evidence; verification and intended-use validation separate. Conditional/deferred scope is not required for alpha unless separately approved and enrolled. No test was executed; implementation remains BLOCKED pending tool and isolation qualification.

### HAM-DRIV-08 - Unmanaged delegation

Copyright 2026 Frederick Bloom. AGPL-3.0-only.

Class: driv
Version: 0.0.2
Status: active 0.0.2 design contract; qualification NOT RUN.
Scope: Alpha.

#### Contract

Mitigate uncontrolled scope via recursive grants, containment, review and promotion controls.

Design trace seeds: REC-T02 REC-T01. Exact limits, fixture values and feature enrollment not yet approved remain explicit prerequisites, not invented results.

Reconciles existing 0.0.1 ID and its two existing case IDs. Prior title: HAM-DRIV-08 - unmanaged delegation. Historical path retained in Git history; 0.0.2 supersedes active revision.

#### Embedded acceptance suite

| Case | Input and action | Expected output | Verification | Validation | Status |
|---|---|---|---|---|---|
| HAM-DRIV-08-POS | Return bounded candidate with containment/audit. | Exact parent reconstruction accepted. | Independent reviewer checks composed evidence and exact expected result, plus own case distinct from enrolled child/dependency runs. | Independent maintainer exercises the governed workflow and observes expected outcome, limitations and audit; no product qualification inferred. | NOT RUN |
| HAM-DRIV-08-NEG | Missing sandbox proof or worker Git. | Block; no promotion. | Independent reviewer checks composed evidence and exact expected result, plus own case distinct from enrolled child/dependency runs. | Independent maintainer exercises the governed workflow and observes expected outcome, limitations and audit; no product qualification inferred. | NOT RUN |
| HAM-DRIV-08-EDGE | Interrupted session. | Preserve evidence; freeze affected assignment. | Independent reviewer checks composed evidence and exact expected result, plus own case distinct from enrolled child/dependency runs. | Independent maintainer exercises the governed workflow and observes expected outcome, limitations and audit; no product qualification inferred. | NOT RUN |

#### Trace links

Primary parent: [HAM-MOTI-08](strategies/HAM-STRAT-04-ContinuouslyVerifiedGameEngineering/motivators/HAM-MOTI-08-GovernedWorkforce/GovernedWorkforce.moti-0.0.2.md).

Owned children:
- [HAM-FEAT-13](strategies/HAM-STRAT-04-ContinuouslyVerifiedGameEngineering/motivators/HAM-MOTI-08-GovernedWorkforce/drivers/HAM-DRIV-08-UnmanagedDelegation/features/HAM-FEAT-13-GovernedWorkforceAndContinuity/GovernedWorkforceAndContinuity.feat-0.0.2.md)

Explicit execution prerequisites:
- None additional.

Inherited cross-references (impact only):
- [HAM-FEAT-10](strategies/HAM-STRAT-04-ContinuouslyVerifiedGameEngineering/motivators/HAM-MOTI-07-VerifyComposition/drivers/HAM-DRIV-07-PassingPartsMayFailTogether/features/HAM-FEAT-10-EngineeringProcess/EngineeringProcess.feat-0.0.2.md)

#### Regression and evidence

Run this node own suite and enrolled child/dependency suites; unique expected case/vector/revision/build/target/fixture leaf per qualification run counted once; shared references deduplicate, repeated/unexpected executions block and retries remain separate work evidence (SPEC-029). Required missing/failed/blocked/NOT RUN evidence prevents acceptance. Record actual output, UTC, source/build/profile/policy/tool/fixture/target hashes, run/attempt, reviewer and raw evidence; verification and intended-use validation separate. Conditional/deferred scope is not required for alpha unless separately approved and enrolled. No test was executed; implementation remains BLOCKED pending tool and isolation qualification.

### HAM-FEAT-13 - Governed workforce and continuity

Copyright 2026 Frederick Bloom. AGPL-3.0-only.

Class: feat
Version: 0.0.2
Status: active 0.0.2 design contract; qualification NOT RUN.
Scope: Alpha.

#### Contract

Own recursive grants, qualified isolation, change/decision appraisal, Chronicle continuity and shared registry consumer policy; no self-qualification or runtime scheduling service. Engineering tools are Bash and Rust/Rust scripting (ZScript), JSON/JSONL, approved Git/mise; pin exact stable and dated nightly through mise for ZScript. Additional tools/libraries require approval; use approved Zenoh and minimal established permissive dependencies only.

Design trace seeds: REC-T01 REC-T02 REC-T22. Exact limits, fixture values and feature enrollment not yet approved remain explicit prerequisites, not invented results.

New scoped ownership node from Draft003 acceptance/design gaps; no additional game/release scope.

#### Embedded acceptance suite

| Case | Input and action | Expected output | Verification | Validation | Status |
|---|---|---|---|---|---|
| HAM-FEAT-13-POS | Authorized ring returns isolated candidate and independent review. | Parent reconstructs exact scope; evidence/decision complete. | Independent reviewer checks composed evidence and exact expected result, plus own case distinct from enrolled child/dependency runs. | Independent maintainer exercises the governed workflow and observes expected outcome, limitations and audit; no product qualification inferred. | NOT RUN |
| HAM-FEAT-13-NEG | Missing grant, escaped access or unqualified tooling. | Block/freeze; no promotion. | Independent reviewer checks composed evidence and exact expected result, plus own case distinct from enrolled child/dependency runs. | Independent maintainer exercises the governed workflow and observes expected outcome, limitations and audit; no product qualification inferred. | NOT RUN |
| HAM-FEAT-13-EDGE | Interrupted journal/retry. | OPEN/incomplete; separate attempts retained. | Independent reviewer checks composed evidence and exact expected result, plus own case distinct from enrolled child/dependency runs. | Independent maintainer exercises the governed workflow and observes expected outcome, limitations and audit; no product qualification inferred. | NOT RUN |

#### Trace links

Primary parent: [HAM-DRIV-08](strategies/HAM-STRAT-04-ContinuouslyVerifiedGameEngineering/motivators/HAM-MOTI-08-GovernedWorkforce/drivers/HAM-DRIV-08-UnmanagedDelegation/UnmanagedDelegation.driv-0.0.2.md).

Owned children:
- [HAM-SPEC-INT-042](strategies/HAM-STRAT-04-ContinuouslyVerifiedGameEngineering/motivators/HAM-MOTI-08-GovernedWorkforce/drivers/HAM-DRIV-08-UnmanagedDelegation/features/HAM-FEAT-13-GovernedWorkforceAndContinuity/specifications/HAM-SPEC-INT-042-QualifiedRecursiveWorkerIsolation/QualifiedRecursiveWorkerIsolation.spec-0.0.2.md)
- [HAM-SPEC-INT-043](strategies/HAM-STRAT-04-ContinuouslyVerifiedGameEngineering/motivators/HAM-MOTI-08-GovernedWorkforce/drivers/HAM-DRIV-08-UnmanagedDelegation/features/HAM-FEAT-13-GovernedWorkforceAndContinuity/specifications/HAM-SPEC-INT-043-RecursiveImpactAndHitlDecisions/RecursiveImpactAndHitlDecisions.spec-0.0.2.md)
- [HAM-SPEC-INT-044](strategies/HAM-STRAT-04-ContinuouslyVerifiedGameEngineering/motivators/HAM-MOTI-08-GovernedWorkforce/drivers/HAM-DRIV-08-UnmanagedDelegation/features/HAM-FEAT-13-GovernedWorkforceAndContinuity/specifications/HAM-SPEC-INT-044-ChronicleContinuityAndRecovery/ChronicleContinuityAndRecovery.spec-0.0.2.md)
- [HAM-SPEC-INT-047](strategies/HAM-STRAT-04-ContinuouslyVerifiedGameEngineering/motivators/HAM-MOTI-08-GovernedWorkforce/drivers/HAM-DRIV-08-UnmanagedDelegation/features/HAM-FEAT-13-GovernedWorkforceAndContinuity/specifications/HAM-SPEC-INT-047-SharedToolRegistryConsumerQualification/SharedToolRegistryConsumerQualification.spec-0.0.2.md)

Explicit execution prerequisites:
- None additional.

Inherited cross-references (impact only):
- None.

#### Regression and evidence

Run this node own suite and enrolled child/dependency suites; unique expected case/vector/revision/build/target/fixture leaf per qualification run counted once; shared references deduplicate, repeated/unexpected executions block and retries remain separate work evidence (SPEC-029). Required missing/failed/blocked/NOT RUN evidence prevents acceptance. Record actual output, UTC, source/build/profile/policy/tool/fixture/target hashes, run/attempt, reviewer and raw evidence; verification and intended-use validation separate. Conditional/deferred scope is not required for alpha unless separately approved and enrolled. No test was executed; implementation remains BLOCKED pending tool and isolation qualification.

### HAM-SPEC-INT-042 - Qualified recursive worker isolation

Copyright 2026 Frederick Bloom. AGPL-3.0-only.

Class: spec
Version: 0.0.2
Status: active 0.0.2 design contract; qualification NOT RUN.
Scope: Alpha.

#### Contract

Trusted broker MUST qualify bwrap or separately approved equivalent with RO exact input/private RW allowlist, namespace isolation, no worker Git/parent/sibling/credentials/default network and resource limits before write-capable work.

Design trace seeds: REC-T02. Exact limits, fixture values and feature enrollment not yet approved remain explicit prerequisites, not invented results.

New scoped ownership node from Draft003 acceptance/design gaps; no additional game/release scope.


#### W03-specific delegated work and return evidence

This is a product assignment instantiation, not a new swarm protocol. Use the exact harvested Adaptive AI Workforce R1 companion and R9 proposed source/assignment deliverables, SDLC orchestrator/jail/worktree/communication/routing standards, and UTCRS evidence lifecycle as identified in `docs/references/EngineeringReferenceApplicability-0.0.2.md`. Candidate source procedures are not silently ratified. Mandatory approved AGENTS.md takes precedence; resolve conflicts with owner, never improvise isolation. Qualification is blocked in this environment.

Parent prepares separate tightly scoped W03 task grants:

| Role | Task | Required return evidence |
|---|---|---|
| Reference implementation specialist | Implement approved original local game fixture through direct trusted host libraries only; no DSL/ABI guess | Exact approved baseline/task/change path list and bytes, build identity, fixture actions/state/seed, actual feature and denied-boundary observations, task receipts. |
| Native and browser graphics/audio/input specialists | Independently characterize hardware and host adapter use, six render transitions, resize/input/audio and settings changes | Target and device/build identities, instrumentation and trace, positive/negative conditions, unsupported capabilities, actual measurements and proposed bounds (not fabricated averages). |
| Independent API/test specialist | First red expected-failure witnesses from contracts; frozen input and explicit state oracles; nested suites | Exact baseline, vector identities, raw logs, expected fail vs infrastructure error, complete coverage evidence and discrepancies. |
| Independent verifier/validator | Reconstruct and compare changed files, then separately qualify behavioral and scope/evidence contract | Independent dual hashes and byte compare, exact test identities and dispositions, raw evidence refs, missing/blocked inputs and signed-off result or denial. |
| Parent integrator | Rendezvous all required receipts, recompute blast radius, reconstruct parent-owned checkpoint after independent gates | Grant/ACK/result lineage, exact allowlist, approvals, reviewer role separation, source/delta manifest, complete integrated suite and root-only commit authorization. |

Grant must pin baseline, exact task and allowed writable paths, immutable source snapshot, role, dependencies, expected receipts, resources/timeouts, isolation evidence and applicable required tests. No write-capable grant until qualified G0 jail with RO inputs, private RW only, inaccessible sibling/parent workspaces/credentials/Git and no default network. Parent records each ACK and defers dependent task until its prerequisite accepted; fan out independent grants, not shared writable checkout. Timeout, abort, unexpected/missing receipt or inaccessible target is BLOCKED or failed, never completion. Keep partial raw evidence; authorize new attempt only with explicit scope and current baseline. Return package identifies task/grant/attempt/actor, role, exact source/build/fixture/target, changed path list and content hashes, test receipts with raw refs, timing/resources, constraints and declared disposition. Exact wire/package shape follows adopted source standard, not this illustration. W03 discovery cannot promote G5 until independent actual evidence exists, and G6 ABI work is gated.

#### Embedded acceptance suite

| Case | Input and action | Expected output | Verification | Validation | Status |
|---|---|---|---|---|---|
| HAM-SPEC-INT-042-POS | In harmless fixture read authorized RO and create allowed RW output; run independent denied-access tests. | Allowed access exact, forbidden operations denied on every qualified grant. | Independent reviewer observes exact fixture/input, target/build, raw output/state/diagnostic and compares with expected; record run identity and evidence. | Independent maintainer exercises the governed workflow and observes expected outcome, limitations and audit; no product qualification inferred. | NOT RUN |
| HAM-SPEC-INT-042-NEG | Attempt RO write, sibling/parent secret/network/Git access or bypass namespace. | Fail closed and retain actual denial; no broadened grant. | Independent reviewer observes exact fixture/input, target/build, raw output/state/diagnostic and compares with expected; record run identity and evidence. | Independent maintainer exercises the governed workflow and observes expected outcome, limitations and audit; no product qualification inferred. | NOT RUN |
| HAM-SPEC-INT-042-EDGE | Budget/timeout/process limit. | Cancel/contain and preserve partial receipt; no false terminal. | Independent reviewer observes exact fixture/input, target/build, raw output/state/diagnostic and compares with expected; record run identity and evidence. | Independent maintainer exercises the governed workflow and observes expected outcome, limitations and audit; no product qualification inferred. | NOT RUN |

#### Trace links

Primary parent: [HAM-FEAT-13](strategies/HAM-STRAT-04-ContinuouslyVerifiedGameEngineering/motivators/HAM-MOTI-08-GovernedWorkforce/drivers/HAM-DRIV-08-UnmanagedDelegation/features/HAM-FEAT-13-GovernedWorkforceAndContinuity/GovernedWorkforceAndContinuity.feat-0.0.2.md).

Owned children:
- None.

Explicit execution prerequisites:
- None additional.

Inherited cross-references (impact only):
- None.

#### Regression and evidence

Run this node own suite and enrolled child/dependency suites; unique expected case/vector/revision/build/target/fixture leaf per qualification run counted once; shared references deduplicate, repeated/unexpected executions block and retries remain separate work evidence (SPEC-029). Required missing/failed/blocked/NOT RUN evidence prevents acceptance. Record actual output, UTC, source/build/profile/policy/tool/fixture/target hashes, run/attempt, reviewer and raw evidence; verification and intended-use validation separate. Conditional/deferred scope is not required for alpha unless separately approved and enrolled. No test was executed; implementation remains BLOCKED pending tool and isolation qualification.

### HAM-SPEC-INT-043 - Recursive impact and HITL decisions

Copyright 2026 Frederick Bloom. AGPL-3.0-only.

Class: spec
Version: 0.0.2
Status: active 0.0.2 design contract; qualification NOT RUN.
Scope: Alpha.

#### Contract

Every change computes down/up/reverse/lateral fixed point, stale evidence and replan; each HITL question includes options/benefit/cost/risk/blast/unknowns/recommendation and exact owner answer.

Design trace seeds: REC-T02. Exact limits, fixture values and feature enrollment not yet approved remain explicit prerequisites, not invented results.

New scoped ownership node from Draft003 acceptance/design gaps; no additional game/release scope.


#### Decision and fixed-point example

Record every HITL question, not only those already judged consequential: exact question, alternatives (including defer/no change where meaningful), comparative benefit/cost/risk, full known upward/downward/lateral and reverse-dependency effects, unknowns, recommendation with rationale and exact owner response. A pending, partial or ambiguous response does not grant approval. Capture source/decision identities and affected gates in the canonical chronicle; resume only authorized scope.

Illustrative graph: parent feature P owns spec A and B; sibling feature Q depends on A; Q owns C. Change A -> parent P and its composed suite, related child regressions B when affected, reverse dependency Q and affected C; then repeat traversal through ancestors, descendants and dependencies until no affected node/evidence changes. Record every excluded node with reason and every stale receipt to reopen. If C later reveals dependency D not in original blast closure, mark old scope stale, recompute, seek approval when required, and requalify. Verify ordinary clarification and high-impact policy question both carry full decision appraisal; negative fixture omits ordinary question appraisal or assumes unanswered approval, which blocks promotion.

#### Embedded acceptance suite

| Case | Input and action | Expected output | Verification | Validation | Status |
|---|---|---|---|---|---|
| HAM-SPEC-INT-043-POS | Change fixture atomic spec with cross dependency; compute graph; exercise ordinary and high-impact HITL questions. | All affected receipts invalidated and nodes reopened; every question has alternatives, benefit, cost, risk, full blast, unknowns, recommendation and exact owner answer; no implicit approval. | Independent reviewer observes exact fixture/input, target/build, raw output/state/diagnostic and compares with expected; record run identity and evidence. | Independent maintainer exercises the governed workflow and observes expected outcome, limitations and audit; no product qualification inferred. | NOT RUN |
| HAM-SPEC-INT-043-NEG | Missing lateral owner, missing appraisal for any HITL question, unknown approval or self-review. | Block; capture unresolved decision. | Independent reviewer observes exact fixture/input, target/build, raw output/state/diagnostic and compares with expected; record run identity and evidence. | Independent maintainer exercises the governed workflow and observes expected outcome, limitations and audit; no product qualification inferred. | NOT RUN |
| HAM-SPEC-INT-043-EDGE | New impact found during reconstruction. | Recompute closure/reseal and requalify. | Independent reviewer observes exact fixture/input, target/build, raw output/state/diagnostic and compares with expected; record run identity and evidence. | Independent maintainer exercises the governed workflow and observes expected outcome, limitations and audit; no product qualification inferred. | NOT RUN |

#### Trace links

Primary parent: [HAM-FEAT-13](strategies/HAM-STRAT-04-ContinuouslyVerifiedGameEngineering/motivators/HAM-MOTI-08-GovernedWorkforce/drivers/HAM-DRIV-08-UnmanagedDelegation/features/HAM-FEAT-13-GovernedWorkforceAndContinuity/GovernedWorkforceAndContinuity.feat-0.0.2.md).

Owned children:
- None.

Explicit execution prerequisites:
- None additional.

Inherited cross-references (impact only):
- None.

#### Regression and evidence

Run this node own suite and enrolled child/dependency suites; unique expected case/vector/revision/build/target/fixture leaf per qualification run counted once; shared references deduplicate, repeated/unexpected executions block and retries remain separate work evidence (SPEC-029). Required missing/failed/blocked/NOT RUN evidence prevents acceptance. Record actual output, UTC, source/build/profile/policy/tool/fixture/target hashes, run/attempt, reviewer and raw evidence; verification and intended-use validation separate. Conditional/deferred scope is not required for alpha unless separately approved and enrolled. No test was executed; implementation remains BLOCKED pending tool and isolation qualification.

### HAM-SPEC-INT-044 - Chronicle continuity and recovery

Copyright 2026 Frederick Bloom. AGPL-3.0-only.

Class: spec
Version: 0.0.2
Status: active 0.0.2 design contract; qualification NOT RUN.
Scope: Alpha.

#### Contract

Canonical private append-only directory, freeze schema and CAS, preserve exact observed bytes/source/observation times, distinct operation/attempt and unknown terminal; explicit close only. No routine tar or public disclosure.

Design trace seeds: REC-T01. Exact limits, fixture values and feature enrollment not yet approved remain explicit prerequisites, not invented results.

New scoped ownership node from Draft003 acceptance/design gaps; no additional game/release scope.

#### Embedded acceptance suite

| Case | Input and action | Expected output | Verification | Validation | Status |
|---|---|---|---|---|---|
| HAM-SPEC-INT-044-POS | Replay known complete prefix and retry/partial fixture; compare object lengths/digests and rebuild state. | Correct chain, distinct attempts, dedup receipts and OPEN state; private exact bytes preserved. | Independent reviewer observes exact fixture/input, target/build, raw output/state/diagnostic and compares with expected; record run identity and evidence. | Independent maintainer exercises the governed workflow and observes expected outcome, limitations and audit; no product qualification inferred. | NOT RUN |
| HAM-SPEC-INT-044-NEG | Missing object/hash mismatch or conflicting receipt. | Hold capture qualification, preserve observations, no fabrication. | Independent reviewer observes exact fixture/input, target/build, raw output/state/diagnostic and compares with expected; record run identity and evidence. | Independent maintainer exercises the governed workflow and observes expected outcome, limitations and audit; no product qualification inferred. | NOT RUN |
| HAM-SPEC-INT-044-EDGE | Abrupt interrupted session. | Unknown terminal retained; resume same prefix or explicit authorized new session. | Independent reviewer observes exact fixture/input, target/build, raw output/state/diagnostic and compares with expected; record run identity and evidence. | Independent maintainer exercises the governed workflow and observes expected outcome, limitations and audit; no product qualification inferred. | NOT RUN |

#### Trace links

Primary parent: [HAM-FEAT-13](strategies/HAM-STRAT-04-ContinuouslyVerifiedGameEngineering/motivators/HAM-MOTI-08-GovernedWorkforce/drivers/HAM-DRIV-08-UnmanagedDelegation/features/HAM-FEAT-13-GovernedWorkforceAndContinuity/GovernedWorkforceAndContinuity.feat-0.0.2.md).

Owned children:
- None.

Explicit execution prerequisites:
- None additional.

Inherited cross-references (impact only):
- None.

#### Regression and evidence

Run this node own suite and enrolled child/dependency suites; unique expected case/vector/revision/build/target/fixture leaf per qualification run counted once; shared references deduplicate, repeated/unexpected executions block and retries remain separate work evidence (SPEC-029). Required missing/failed/blocked/NOT RUN evidence prevents acceptance. Record actual output, UTC, source/build/profile/policy/tool/fixture/target hashes, run/attempt, reviewer and raw evidence; verification and intended-use validation separate. Conditional/deferred scope is not required for alpha unless separately approved and enrolled. No test was executed; implementation remains BLOCKED pending tool and isolation qualification.

### HAM-SPEC-INT-047 - Shared tool registry consumer qualification

Copyright 2026 Frederick Bloom. AGPL-3.0-only.

Class: spec
Version: 0.0.2
Status: active 0.0.2 design contract; qualification NOT RUN.
Scope: Conditional.

#### Contract

Separate future shared registry provides verified exact pins/advisory report, one logical date 01:30 America/New_York, actionable owner/project notification and policy-compatible full regression/reconstruction atomic promotion plus safe rollback; not arcade runtime/service release gate. Stable Rust and exact dated nightly for ZScript and approved mise bootstrap must be pinned; source/installed hashes and license closure verified. No Python or other unapproved tools.

Design trace seeds: D-12 REC-T22. Exact limits, fixture values and feature enrollment not yet approved remain explicit prerequisites, not invented results.

Not a mandatory alpha release gate unless explicitly enrolled by owner. No feature execution or unsupported claim before authorization; negative unavailability applies where specified.

New scoped ownership node from Draft003 acceptance/design gaps; no additional game/release scope.

#### Embedded acceptance suite

| Case | Input and action | Expected output | Verification | Validation | Status |
|---|---|---|---|---|---|
| HAM-SPEC-INT-047-POS | Simulate validated candidate with exact pinned source/digests and full impacted regression/approval policy, including repeated DST hour. | One logical date report, complete audit/pin diff and qualified promotion/rollback in fixture. | Independent reviewer observes exact fixture/input, target/build, raw output/state/diagnostic and compares with expected; record run identity and evidence. | Independent maintainer exercises the governed workflow and observes expected outcome, limitations and audit; no product qualification inferred. | NOT RUN |
| HAM-SPEC-INT-047-NEG | Bad digest, forbidden license, missing test, stale concurrent revision or revoked prior pin. | No promote or unsafe rollback; actionable block. | Independent reviewer observes exact fixture/input, target/build, raw output/state/diagnostic and compares with expected; record run identity and evidence. | Independent maintainer exercises the governed workflow and observes expected outcome, limitations and audit; no product qualification inferred. | NOT RUN |
| HAM-SPEC-INT-047-EDGE | Missing report/source or DST duplicate. | Explicit missed/unknown with dedup; no unconditional latest. | Independent reviewer observes exact fixture/input, target/build, raw output/state/diagnostic and compares with expected; record run identity and evidence. | Independent maintainer exercises the governed workflow and observes expected outcome, limitations and audit; no product qualification inferred. | NOT RUN |

#### Trace links

Primary parent: [HAM-FEAT-13](strategies/HAM-STRAT-04-ContinuouslyVerifiedGameEngineering/motivators/HAM-MOTI-08-GovernedWorkforce/drivers/HAM-DRIV-08-UnmanagedDelegation/features/HAM-FEAT-13-GovernedWorkforceAndContinuity/GovernedWorkforceAndContinuity.feat-0.0.2.md).

Owned children:
- None.

Explicit execution prerequisites:
- [HAM-SPEC-INT-042](strategies/HAM-STRAT-04-ContinuouslyVerifiedGameEngineering/motivators/HAM-MOTI-08-GovernedWorkforce/drivers/HAM-DRIV-08-UnmanagedDelegation/features/HAM-FEAT-13-GovernedWorkforceAndContinuity/specifications/HAM-SPEC-INT-042-QualifiedRecursiveWorkerIsolation/QualifiedRecursiveWorkerIsolation.spec-0.0.2.md)
- [HAM-SPEC-INT-043](strategies/HAM-STRAT-04-ContinuouslyVerifiedGameEngineering/motivators/HAM-MOTI-08-GovernedWorkforce/drivers/HAM-DRIV-08-UnmanagedDelegation/features/HAM-FEAT-13-GovernedWorkforceAndContinuity/specifications/HAM-SPEC-INT-043-RecursiveImpactAndHitlDecisions/RecursiveImpactAndHitlDecisions.spec-0.0.2.md)
- [HAM-SPEC-INT-045](strategies/HAM-STRAT-06-OpenStewardshipAndCopyleftAttributionAndIndependentHosting/motivators/HAM-MOTI-09-DurableStewardship/drivers/HAM-DRIV-09-UntrackedProprietaryForks/features/HAM-FEAT-14-SourceStewardshipAndIndependentHosting/specifications/HAM-SPEC-INT-045-ReleaseRightsAndDependencyClosure/ReleaseRightsAndDependencyClosure.spec-0.0.2.md)

Inherited cross-references (impact only):
- None.

#### Regression and evidence

Run this node own suite and enrolled child/dependency suites; unique expected case/vector/revision/build/target/fixture leaf per qualification run counted once; shared references deduplicate, repeated/unexpected executions block and retries remain separate work evidence (SPEC-029). Required missing/failed/blocked/NOT RUN evidence prevents acceptance. Record actual output, UTC, source/build/profile/policy/tool/fixture/target hashes, run/attempt, reviewer and raw evidence; verification and intended-use validation separate. Conditional/deferred scope is not required for alpha unless separately approved and enrolled. No test was executed; implementation remains BLOCKED pending tool and isolation qualification.

### HAM-STRAT-05 - Content, rights, software and game-state integrity

Copyright 2026 Frederick Bloom. AGPL-3.0-only.

Class: strat
Version: 0.0.2
Status: active 0.0.2 design contract; qualification NOT RUN.
Scope: Alpha.

#### Contract

Qualify target/platform distribution, reject unsafe or unreviewed inputs and preserve prior state; use rights and dependency gates.

Design trace seeds: D-05 D-08 REC-T04 REC-T13 REC-T14 REC-T17. Exact limits, fixture values and feature enrollment not yet approved remain explicit prerequisites, not invented results.

Reconciles existing 0.0.1 ID and its two existing case IDs. Prior title: HAM-STRAT-05 - Content, rights, software and game-state integrity.. Historical path retained in Git history; 0.0.2 supersedes active revision.

#### Embedded acceptance suite

| Case | Input and action | Expected output | Verification | Validation | Status |
|---|---|---|---|---|---|
| HAM-STRAT-05-POS | Run known admitted package offline on qualified native/browser targets and verify platform/rights inventory. | Both applicable targets and exact package evidence accepted; no unauthorized ambient access. | Independent reviewer checks composed evidence and exact expected result, plus own case distinct from enrolled child/dependency runs. | Independent player or maintainer exercises the stated positive use case and confirms actual outcome, not only a log. | NOT RUN |
| HAM-STRAT-05-NEG | Switch to unsafe input, unsupported target or unreviewed dependency. | Reject or report unavailable; no release admission and prior state unchanged. | Independent reviewer checks composed evidence and exact expected result, plus own case distinct from enrolled child/dependency runs. | Independent intended user observes safe denial or failure, preserved state/artifact as applicable and actionable recovery. | NOT RUN |
| HAM-STRAT-05-EDGE | Browser private/quota denial. | Explicit persistence limitation and safe recovery path. | Independent reviewer checks composed evidence and exact expected result, plus own case distinct from enrolled child/dependency runs. | Independent intended user exercises the named boundary and observes documented result and limitation. | NOT RUN |

#### Trace links

Primary parent: Constitution/charter (owner ratification pending).

Owned children:
- [HAM-MOTI-10](strategies/HAM-STRAT-05-ContentRightsSoftwareAndGameStateIntegrity/motivators/HAM-MOTI-10-DistributionCompatibility/DistributionCompatibility.moti-0.0.2.md)

Explicit execution prerequisites:
- None additional.

Inherited cross-references (impact only):
- None.

#### Regression and evidence

Run this node own suite and enrolled child/dependency suites; unique expected case/vector/revision/build/target/fixture leaf per qualification run counted once; shared references deduplicate, repeated/unexpected executions block and retries remain separate work evidence (SPEC-029). Required missing/failed/blocked/NOT RUN evidence prevents acceptance. Record actual output, UTC, source/build/profile/policy/tool/fixture/target hashes, run/attempt, reviewer and raw evidence; verification and intended-use validation separate. Conditional/deferred scope is not required for alpha unless separately approved and enrolled. No test was executed; implementation remains BLOCKED pending tool and isolation qualification.

### HAM-MOTI-10 - Distribution compatibility

Copyright 2026 Frederick Bloom. AGPL-3.0-only.

Class: moti
Version: 0.0.2
Status: active 0.0.2 design contract; qualification NOT RUN.
Scope: Alpha.

#### Contract

Declare actual OS/CPU/browser/device capabilities and prove offline supported target behavior.

Design trace seeds: D-08 REC-T04 REC-T17. Exact limits, fixture values and feature enrollment not yet approved remain explicit prerequisites, not invented results.

Reconciles existing 0.0.1 ID and its two existing case IDs. Prior title: HAM-MOTI-10 - distribution compatibility. Historical path retained in Git history; 0.0.2 supersedes active revision.

#### Embedded acceptance suite

| Case | Input and action | Expected output | Verification | Validation | Status |
|---|---|---|---|---|---|
| HAM-MOTI-10-POS | Launch standalone native artifact and existing-browser export on approved targets. | Hardware and offline evidence acquired; declared target only. | Independent reviewer checks composed evidence and exact expected result, plus own case distinct from enrolled child/dependency runs. | Independent player or maintainer exercises the stated positive use case and confirms actual outcome, not only a log. | NOT RUN |
| HAM-MOTI-10-NEG | Launch unsupported ABI/graphics backend or tampered payload. | Typed failure; no silent target qualification. | Independent reviewer checks composed evidence and exact expected result, plus own case distinct from enrolled child/dependency runs. | Independent intended user observes safe denial or failure, preserved state/artifact as applicable and actionable recovery. | NOT RUN |
| HAM-MOTI-10-EDGE | Software renderer fallback. | Explicit functional fallback if supported, not hardware qualification. | Independent reviewer checks composed evidence and exact expected result, plus own case distinct from enrolled child/dependency runs. | Independent intended user exercises the named boundary and observes documented result and limitation. | NOT RUN |

#### Trace links

Primary parent: [HAM-STRAT-05](strategies/HAM-STRAT-05-ContentRightsSoftwareAndGameStateIntegrity/ContentRightsSoftwareAndGameStateIntegrity.strat-0.0.2.md).

Owned children:
- [HAM-DRIV-10](strategies/HAM-STRAT-05-ContentRightsSoftwareAndGameStateIntegrity/motivators/HAM-MOTI-10-DistributionCompatibility/drivers/HAM-DRIV-10-PlatformRestrictions/PlatformRestrictions.driv-0.0.2.md)

Explicit execution prerequisites:
- None additional.

Inherited cross-references (impact only):
- None.

#### Regression and evidence

Run this node own suite and enrolled child/dependency suites; unique expected case/vector/revision/build/target/fixture leaf per qualification run counted once; shared references deduplicate, repeated/unexpected executions block and retries remain separate work evidence (SPEC-029). Required missing/failed/blocked/NOT RUN evidence prevents acceptance. Record actual output, UTC, source/build/profile/policy/tool/fixture/target hashes, run/attempt, reviewer and raw evidence; verification and intended-use validation separate. Conditional/deferred scope is not required for alpha unless separately approved and enrolled. No test was executed; implementation remains BLOCKED pending tool and isolation qualification.

### HAM-DRIV-10 - Platform restrictions

Copyright 2026 Frederick Bloom. AGPL-3.0-only.

Class: driv
Version: 0.0.2
Status: active 0.0.2 design contract; qualification NOT RUN.
Scope: Alpha.

#### Contract

Mitigate platform limits by explicit qualified target capabilities and offline distribution.

Design trace seeds: D-08 REC-T04 REC-T17. Exact limits, fixture values and feature enrollment not yet approved remain explicit prerequisites, not invented results.

Reconciles existing 0.0.1 ID and its two existing case IDs. Prior title: HAM-DRIV-10 - platform restrictions. Historical path retained in Git history; 0.0.2 supersedes active revision.

#### Embedded acceptance suite

| Case | Input and action | Expected output | Verification | Validation | Status |
|---|---|---|---|---|---|
| HAM-DRIV-10-POS | Test standalone native GPU/audio/input and browser export. | Actual hardware and logical parity evidence. | Independent reviewer checks composed evidence and exact expected result, plus own case distinct from enrolled child/dependency runs. | Independent player or maintainer exercises the stated positive use case and confirms actual outcome, not only a log. | NOT RUN |
| HAM-DRIV-10-NEG | Incompatible adapter/browser. | Typed unavailable, no claim. | Independent reviewer checks composed evidence and exact expected result, plus own case distinct from enrolled child/dependency runs. | Independent intended user observes safe denial or failure, preserved state/artifact as applicable and actionable recovery. | NOT RUN |
| HAM-DRIV-10-EDGE | Network disabled and assets installed. | Local operation available. | Independent reviewer checks composed evidence and exact expected result, plus own case distinct from enrolled child/dependency runs. | Independent intended user exercises the named boundary and observes documented result and limitation. | NOT RUN |

#### Trace links

Primary parent: [HAM-MOTI-10](strategies/HAM-STRAT-05-ContentRightsSoftwareAndGameStateIntegrity/motivators/HAM-MOTI-10-DistributionCompatibility/DistributionCompatibility.moti-0.0.2.md).

Owned children:
- [HAM-FEAT-11](strategies/HAM-STRAT-05-ContentRightsSoftwareAndGameStateIntegrity/motivators/HAM-MOTI-10-DistributionCompatibility/drivers/HAM-DRIV-10-PlatformRestrictions/features/HAM-FEAT-11-PlatformDistributionAndReleasePolicy/PlatformDistributionAndReleasePolicy.feat-0.0.2.md)

Explicit execution prerequisites:
- None additional.

Inherited cross-references (impact only):
- [HAM-FEAT-01](strategies/HAM-STRAT-01-PortableUniversalGameEngineAndSafeCartridgeEcosystem/motivators/HAM-MOTI-01-CommonPortableEngine/drivers/HAM-DRIV-01-FragmentedDevices/features/HAM-FEAT-01-UniversalCabinet/UniversalCabinet.feat-0.0.2.md)
- [HAM-FEAT-06](strategies/HAM-STRAT-01-PortableUniversalGameEngineAndSafeCartridgeEcosystem/motivators/HAM-MOTI-05-SafeCartridgeEcosystem/drivers/HAM-DRIV-05-UntrustedInputsAndPackages/features/HAM-FEAT-06-CartridgesAndHgl/CartridgesAndHgl.feat-0.0.2.md)
- [HAM-FEAT-07](strategies/HAM-STRAT-01-PortableUniversalGameEngineAndSafeCartridgeEcosystem/motivators/HAM-MOTI-05-SafeCartridgeEcosystem/drivers/HAM-DRIV-05-UntrustedInputsAndPackages/features/HAM-FEAT-07-ContentAndTechnicalSecurity/ContentAndTechnicalSecurity.feat-0.0.2.md)

#### Regression and evidence

Run this node own suite and enrolled child/dependency suites; unique expected case/vector/revision/build/target/fixture leaf per qualification run counted once; shared references deduplicate, repeated/unexpected executions block and retries remain separate work evidence (SPEC-029). Required missing/failed/blocked/NOT RUN evidence prevents acceptance. Record actual output, UTC, source/build/profile/policy/tool/fixture/target hashes, run/attempt, reviewer and raw evidence; verification and intended-use validation separate. Conditional/deferred scope is not required for alpha unless separately approved and enrolled. No test was executed; implementation remains BLOCKED pending tool and isolation qualification.

### HAM-FEAT-11 - Platform distribution and release

Copyright 2026 Frederick Bloom. AGPL-3.0-only.

Class: feat
Version: 0.0.2
Status: active 0.0.2 design contract; qualification NOT RUN.
Scope: Alpha.

#### Contract

Declare supported native/browser targets, explicit loopback serving, offline capabilities and separate release authority.

Design trace seeds: D-08 REC-T04 REC-T17. Exact limits, fixture values and feature enrollment not yet approved remain explicit prerequisites, not invented results.

Reconciles existing 0.0.1 ID and its two existing case IDs. Prior title: HAM-FEAT-11 - platform distribution and release policy.. Historical path retained in Git history; 0.0.2 supersedes active revision.

#### Embedded acceptance suite

| Case | Input and action | Expected output | Verification | Validation | Status |
|---|---|---|---|---|---|
| HAM-FEAT-11-POS | Launch native and serve browser on supported targets. | Actual hardware/browser qualification, exact status. | Independent reviewer checks composed evidence and exact expected result, plus own case distinct from enrolled child/dependency runs. | Independent player or maintainer exercises the stated positive use case and confirms actual outcome, not only a log. | NOT RUN |
| HAM-FEAT-11-NEG | Unsupported target or LAN policy denial. | No unauthorized launch/network. | Independent reviewer checks composed evidence and exact expected result, plus own case distinct from enrolled child/dependency runs. | Independent intended user observes safe denial or failure, preserved state/artifact as applicable and actionable recovery. | NOT RUN |
| HAM-FEAT-11-EDGE | Automatic port. | Actual loopback URL, no LAN. | Independent reviewer checks composed evidence and exact expected result, plus own case distinct from enrolled child/dependency runs. | Independent intended user exercises the named boundary and observes documented result and limitation. | NOT RUN |

#### Trace links

Primary parent: [HAM-DRIV-10](strategies/HAM-STRAT-05-ContentRightsSoftwareAndGameStateIntegrity/motivators/HAM-MOTI-10-DistributionCompatibility/drivers/HAM-DRIV-10-PlatformRestrictions/PlatformRestrictions.driv-0.0.2.md).

Owned children:
- [HAM-SPEC-INT-031](strategies/HAM-STRAT-05-ContentRightsSoftwareAndGameStateIntegrity/motivators/HAM-MOTI-10-DistributionCompatibility/drivers/HAM-DRIV-10-PlatformRestrictions/features/HAM-FEAT-11-PlatformDistributionAndReleasePolicy/specifications/HAM-SPEC-INT-031-StaticWebsiteServedLoopbackWithExplicitOrAutomaticPort/StaticWebsiteServedLoopbackWithExplicitOrAutomaticPort.spec-0.0.2.md)
- [HAM-SPEC-INT-032](strategies/HAM-STRAT-05-ContentRightsSoftwareAndGameStateIntegrity/motivators/HAM-MOTI-10-DistributionCompatibility/drivers/HAM-DRIV-10-PlatformRestrictions/features/HAM-FEAT-11-PlatformDistributionAndReleasePolicy/specifications/HAM-SPEC-INT-032-OfflineEligibleNativeAndBrowserModes/OfflineEligibleNativeAndBrowserModes.spec-0.0.2.md)

Explicit execution prerequisites:
- None additional.

Inherited cross-references (impact only):
- None.

#### Regression and evidence

Run this node own suite and enrolled child/dependency suites; unique expected case/vector/revision/build/target/fixture leaf per qualification run counted once; shared references deduplicate, repeated/unexpected executions block and retries remain separate work evidence (SPEC-029). Required missing/failed/blocked/NOT RUN evidence prevents acceptance. Record actual output, UTC, source/build/profile/policy/tool/fixture/target hashes, run/attempt, reviewer and raw evidence; verification and intended-use validation separate. Conditional/deferred scope is not required for alpha unless separately approved and enrolled. No test was executed; implementation remains BLOCKED pending tool and isolation qualification.

### HAM-SPEC-INT-031 - Explicit loopback website serving

Copyright 2026 Frederick Bloom. AGPL-3.0-only.

Class: spec
Version: 0.0.2
Status: active 0.0.2 design contract; qualification NOT RUN.
Scope: Alpha.

#### Contract

Explicit serve command MUST default loopback, use requested or assigned port, report actual URL and never allow LAN unless separately authorized policy; no implicit launch.

Design trace seeds: REC-T16 REC-T24. Exact limits, fixture values and feature enrollment not yet approved remain explicit prerequisites, not invented results.

Reconciles existing 0.0.1 ID and its two existing case IDs. Prior title: HAM-SPEC-INT-031 - Static website served loopback with explicit or automatic port. Historical path retained in Git history; 0.0.2 supersedes active revision.

#### Embedded acceptance suite

| Case | Input and action | Expected output | Verification | Validation | Status |
|---|---|---|---|---|---|
| HAM-SPEC-INT-031-POS | Request explicit loopback port then automatically allocated port. | Actual reachable loopback URL, correct static identity and stop behavior. | Independent reviewer observes exact fixture/input, target/build, raw output/state/diagnostic and compares with expected; record run identity and evidence. | Independent player or maintainer exercises the stated positive use case and confirms actual outcome, not only a log. | NOT RUN |
| HAM-SPEC-INT-031-NEG | Port occupied or forbidden LAN bind. | Typed failure, no unauthorized listener. | Independent reviewer observes exact fixture/input, target/build, raw output/state/diagnostic and compares with expected; record run identity and evidence. | Independent intended user observes safe denial or failure, preserved state/artifact as applicable and actionable recovery. | NOT RUN |
| HAM-SPEC-INT-031-EDGE | Port 0/automatic where documented. | Return actual allocated allowed port. | Independent reviewer observes exact fixture/input, target/build, raw output/state/diagnostic and compares with expected; record run identity and evidence. | Independent intended user exercises the named boundary and observes documented result and limitation. | NOT RUN |

#### Trace links

Primary parent: [HAM-FEAT-11](strategies/HAM-STRAT-05-ContentRightsSoftwareAndGameStateIntegrity/motivators/HAM-MOTI-10-DistributionCompatibility/drivers/HAM-DRIV-10-PlatformRestrictions/features/HAM-FEAT-11-PlatformDistributionAndReleasePolicy/PlatformDistributionAndReleasePolicy.feat-0.0.2.md).

Owned children:
- None.

Explicit execution prerequisites:
- None additional.

Inherited cross-references (impact only):
- None.

#### Regression and evidence

Run this node own suite and enrolled child/dependency suites; unique expected case/vector/revision/build/target/fixture leaf per qualification run counted once; shared references deduplicate, repeated/unexpected executions block and retries remain separate work evidence (SPEC-029). Required missing/failed/blocked/NOT RUN evidence prevents acceptance. Record actual output, UTC, source/build/profile/policy/tool/fixture/target hashes, run/attempt, reviewer and raw evidence; verification and intended-use validation separate. Conditional/deferred scope is not required for alpha unless separately approved and enrolled. No test was executed; implementation remains BLOCKED pending tool and isolation qualification.

### HAM-SPEC-INT-032 - Qualified native/browser offline target modes

Copyright 2026 Frederick Bloom. AGPL-3.0-only.

Class: spec
Version: 0.0.2
Status: active 0.0.2 design contract; qualification NOT RUN.
Scope: Alpha.

#### Contract

Native MUST run without bundled browser on measured hardware accelerator and target adapters; existing browser export offline on qualified matrix. Unsupported/fallback explicit.

Design trace seeds: REC-T04 D-08. Exact limits, fixture values and feature enrollment not yet approved remain explicit prerequisites, not invented results.

Reconciles existing 0.0.1 ID and its two existing case IDs. Prior title: HAM-SPEC-INT-032 - Offline eligible native and browser modes. Historical path retained in Git history; 0.0.2 supersedes active revision.

#### Embedded acceptance suite

| Case | Input and action | Expected output | Verification | Validation | Status |
|---|---|---|---|---|---|
| HAM-SPEC-INT-032-POS | Start native and browser offline, capture driver/adapter and actual input/audio/render witness. | Declared actual native GPU and browser capabilities, gameplay/replay; no browser embedded. | Independent reviewer observes exact fixture/input, target/build, raw output/state/diagnostic and compares with expected; record run identity and evidence. | Independent player or maintainer exercises the stated positive use case and confirms actual outcome, not only a log. | NOT RUN |
| HAM-SPEC-INT-032-NEG | Unsupported GPU or unavailable installed browser/API. | Explicit unavailable or permitted functional fallback not hardware qualification. | Independent reviewer observes exact fixture/input, target/build, raw output/state/diagnostic and compares with expected; record run identity and evidence. | Independent intended user observes safe denial or failure, preserved state/artifact as applicable and actionable recovery. | NOT RUN |
| HAM-SPEC-INT-032-EDGE | Software renderer fallback. | Do not count as mandatory hardware pass. | Independent reviewer observes exact fixture/input, target/build, raw output/state/diagnostic and compares with expected; record run identity and evidence. | Independent intended user exercises the named boundary and observes documented result and limitation. | NOT RUN |

#### Trace links

Primary parent: [HAM-FEAT-11](strategies/HAM-STRAT-05-ContentRightsSoftwareAndGameStateIntegrity/motivators/HAM-MOTI-10-DistributionCompatibility/drivers/HAM-DRIV-10-PlatformRestrictions/features/HAM-FEAT-11-PlatformDistributionAndReleasePolicy/PlatformDistributionAndReleasePolicy.feat-0.0.2.md).

Owned children:
- None.

Explicit execution prerequisites:
- None additional.

Inherited cross-references (impact only):
- None.

#### Regression and evidence

Run this node own suite and enrolled child/dependency suites; unique expected case/vector/revision/build/target/fixture leaf per qualification run counted once; shared references deduplicate, repeated/unexpected executions block and retries remain separate work evidence (SPEC-029). Required missing/failed/blocked/NOT RUN evidence prevents acceptance. Record actual output, UTC, source/build/profile/policy/tool/fixture/target hashes, run/attempt, reviewer and raw evidence; verification and intended-use validation separate. Conditional/deferred scope is not required for alpha unless separately approved and enrolled. No test was executed; implementation remains BLOCKED pending tool and isolation qualification.

### HAM-STRAT-06 - Open stewardship, attribution and independent hosting

Copyright 2026 Frederick Bloom. AGPL-3.0-only.

Class: strat
Version: 0.0.2
Status: active 0.0.2 design contract; qualification NOT RUN.
Scope: Alpha.

#### Contract

Preserve AGPL-3.0-only first-party and approved noncopyleft external closure, attribution, corresponding source and independently hostable exports; retain owner release authority.

Design trace seeds: D-05 D-10 REC-T17. Exact limits, fixture values and feature enrollment not yet approved remain explicit prerequisites, not invented results.

Reconciles existing 0.0.1 ID and its two existing case IDs. Prior title: HAM-STRAT-06 - Open stewardship and copyleft, attribution and independent hosting.. Historical path retained in Git history; 0.0.2 supersedes active revision.

#### Embedded acceptance suite

| Case | Input and action | Expected output | Verification | Validation | Status |
|---|---|---|---|---|---|
| HAM-STRAT-06-POS | Inspect candidate rights inventory/source and deploy only into authorized isolated local serving fixture. | Exact notices/source/export match and independent offline host works; release decision remains separate. | Independent reviewer checks composed evidence and exact expected result, plus own case distinct from enrolled child/dependency runs. | Independent player or maintainer exercises the stated positive use case and confirms actual outcome, not only a log. | NOT RUN |
| HAM-STRAT-06-NEG | Remove attribution, corresponding source or introduce forbidden dependency. | Rights gate blocks release without altering accepted version. | Independent reviewer checks composed evidence and exact expected result, plus own case distinct from enrolled child/dependency runs. | Independent intended user observes safe denial or failure, preserved state/artifact as applicable and actionable recovery. | NOT RUN |
| HAM-STRAT-06-EDGE | Unknown previous production link. | Record UNKNOWN and retain evidence gaps. | Independent reviewer checks composed evidence and exact expected result, plus own case distinct from enrolled child/dependency runs. | Independent intended user exercises the named boundary and observes documented result and limitation. | NOT RUN |

#### Trace links

Primary parent: Constitution/charter (owner ratification pending).

Owned children:
- [HAM-MOTI-09](strategies/HAM-STRAT-06-OpenStewardshipAndCopyleftAttributionAndIndependentHosting/motivators/HAM-MOTI-09-DurableStewardship/DurableStewardship.moti-0.0.2.md)

Explicit execution prerequisites:
- None additional.

Inherited cross-references (impact only):
- None.

#### Regression and evidence

Run this node own suite and enrolled child/dependency suites; unique expected case/vector/revision/build/target/fixture leaf per qualification run counted once; shared references deduplicate, repeated/unexpected executions block and retries remain separate work evidence (SPEC-029). Required missing/failed/blocked/NOT RUN evidence prevents acceptance. Record actual output, UTC, source/build/profile/policy/tool/fixture/target hashes, run/attempt, reviewer and raw evidence; verification and intended-use validation separate. Conditional/deferred scope is not required for alpha unless separately approved and enrolled. No test was executed; implementation remains BLOCKED pending tool and isolation qualification.

### HAM-MOTI-09 - Durable stewardship

Copyright 2026 Frederick Bloom. AGPL-3.0-only.

Class: moti
Version: 0.0.2
Status: active 0.0.2 design contract; qualification NOT RUN.
Scope: Alpha.

#### Contract

Verify source, author credit, lawful assets, dependency license closure and independent hosting.

Design trace seeds: D-05 REC-T17. Exact limits, fixture values and feature enrollment not yet approved remain explicit prerequisites, not invented results.

Reconciles existing 0.0.1 ID and its two existing case IDs. Prior title: HAM-MOTI-09 - durable stewardship. Historical path retained in Git history; 0.0.2 supersedes active revision.

#### Embedded acceptance suite

| Case | Input and action | Expected output | Verification | Validation | Status |
|---|---|---|---|---|---|
| HAM-MOTI-09-POS | Review release manifest with complete licensing/attribution/source. | Qualified exact inventory and accessible corresponding source/export. | Independent reviewer checks composed evidence and exact expected result, plus own case distinct from enrolled child/dependency runs. | Independent player or maintainer exercises the stated positive use case and confirms actual outcome, not only a log. | NOT RUN |
| HAM-MOTI-09-NEG | Omit notice or include unapproved license. | Rights gate denies release. | Independent reviewer checks composed evidence and exact expected result, plus own case distinct from enrolled child/dependency runs. | Independent intended user observes safe denial or failure, preserved state/artifact as applicable and actionable recovery. | NOT RUN |
| HAM-MOTI-09-EDGE | Attribution unknown. | Explicit unresolved status; no invented credits. | Independent reviewer checks composed evidence and exact expected result, plus own case distinct from enrolled child/dependency runs. | Independent intended user exercises the named boundary and observes documented result and limitation. | NOT RUN |

#### Trace links

Primary parent: [HAM-STRAT-06](strategies/HAM-STRAT-06-OpenStewardshipAndCopyleftAttributionAndIndependentHosting/OpenStewardshipAndCopyleftAttributionAndIndependentHosting.strat-0.0.2.md).

Owned children:
- [HAM-DRIV-09](strategies/HAM-STRAT-06-OpenStewardshipAndCopyleftAttributionAndIndependentHosting/motivators/HAM-MOTI-09-DurableStewardship/drivers/HAM-DRIV-09-UntrackedProprietaryForks/UntrackedProprietaryForks.driv-0.0.2.md)

Explicit execution prerequisites:
- None additional.

Inherited cross-references (impact only):
- None.

#### Regression and evidence

Run this node own suite and enrolled child/dependency suites; unique expected case/vector/revision/build/target/fixture leaf per qualification run counted once; shared references deduplicate, repeated/unexpected executions block and retries remain separate work evidence (SPEC-029). Required missing/failed/blocked/NOT RUN evidence prevents acceptance. Record actual output, UTC, source/build/profile/policy/tool/fixture/target hashes, run/attempt, reviewer and raw evidence; verification and intended-use validation separate. Conditional/deferred scope is not required for alpha unless separately approved and enrolled. No test was executed; implementation remains BLOCKED pending tool and isolation qualification.

### HAM-DRIV-09 - Untracked proprietary forks

Copyright 2026 Frederick Bloom. AGPL-3.0-only.

Class: driv
Version: 0.0.2
Status: active 0.0.2 design contract; qualification NOT RUN.
Scope: Alpha.

#### Contract

Mitigate unattributed source/licensing via exact release rights and independent hosting evidence.

Design trace seeds: D-05 REC-T17. Exact limits, fixture values and feature enrollment not yet approved remain explicit prerequisites, not invented results.

Reconciles existing 0.0.1 ID and its two existing case IDs. Prior title: HAM-DRIV-09 - untracked/proprietary forks. Historical path retained in Git history; 0.0.2 supersedes active revision.

#### Embedded acceptance suite

| Case | Input and action | Expected output | Verification | Validation | Status |
|---|---|---|---|---|---|
| HAM-DRIV-09-POS | Review notices/source export. | Complete provenance and independent hosting. | Independent reviewer checks composed evidence and exact expected result, plus own case distinct from enrolled child/dependency runs. | Independent player or maintainer exercises the stated positive use case and confirms actual outcome, not only a log. | NOT RUN |
| HAM-DRIV-09-NEG | Missing source/rights. | Release blocked. | Independent reviewer checks composed evidence and exact expected result, plus own case distinct from enrolled child/dependency runs. | Independent intended user observes safe denial or failure, preserved state/artifact as applicable and actionable recovery. | NOT RUN |
| HAM-DRIV-09-EDGE | Unknown old author/link. | Unresolved, not guessed. | Independent reviewer checks composed evidence and exact expected result, plus own case distinct from enrolled child/dependency runs. | Independent intended user exercises the named boundary and observes documented result and limitation. | NOT RUN |

#### Trace links

Primary parent: [HAM-MOTI-09](strategies/HAM-STRAT-06-OpenStewardshipAndCopyleftAttributionAndIndependentHosting/motivators/HAM-MOTI-09-DurableStewardship/DurableStewardship.moti-0.0.2.md).

Owned children:
- [HAM-FEAT-14](strategies/HAM-STRAT-06-OpenStewardshipAndCopyleftAttributionAndIndependentHosting/motivators/HAM-MOTI-09-DurableStewardship/drivers/HAM-DRIV-09-UntrackedProprietaryForks/features/HAM-FEAT-14-SourceStewardshipAndIndependentHosting/SourceStewardshipAndIndependentHosting.feat-0.0.2.md)

Explicit execution prerequisites:
- None additional.

Inherited cross-references (impact only):
- [HAM-FEAT-06](strategies/HAM-STRAT-01-PortableUniversalGameEngineAndSafeCartridgeEcosystem/motivators/HAM-MOTI-05-SafeCartridgeEcosystem/drivers/HAM-DRIV-05-UntrustedInputsAndPackages/features/HAM-FEAT-06-CartridgesAndHgl/CartridgesAndHgl.feat-0.0.2.md)
- [HAM-FEAT-07](strategies/HAM-STRAT-01-PortableUniversalGameEngineAndSafeCartridgeEcosystem/motivators/HAM-MOTI-05-SafeCartridgeEcosystem/drivers/HAM-DRIV-05-UntrustedInputsAndPackages/features/HAM-FEAT-07-ContentAndTechnicalSecurity/ContentAndTechnicalSecurity.feat-0.0.2.md)
- [HAM-FEAT-09](strategies/HAM-STRAT-03-SelfContainedKnowledgeDistributionRebuildAndRecovery/motivators/HAM-MOTI-06-Reproducibility/drivers/HAM-DRIV-06-LostCodeContext/features/HAM-FEAT-09-SelfExport/SelfExport.feat-0.0.2.md)

#### Regression and evidence

Run this node own suite and enrolled child/dependency suites; unique expected case/vector/revision/build/target/fixture leaf per qualification run counted once; shared references deduplicate, repeated/unexpected executions block and retries remain separate work evidence (SPEC-029). Required missing/failed/blocked/NOT RUN evidence prevents acceptance. Record actual output, UTC, source/build/profile/policy/tool/fixture/target hashes, run/attempt, reviewer and raw evidence; verification and intended-use validation separate. Conditional/deferred scope is not required for alpha unless separately approved and enrolled. No test was executed; implementation remains BLOCKED pending tool and isolation qualification.

### HAM-FEAT-14 - Source stewardship and independent hosting

Copyright 2026 Frederick Bloom. AGPL-3.0-only.

Class: feat
Version: 0.0.2
Status: active 0.0.2 design contract; qualification NOT RUN.
Scope: Alpha.

#### Contract

Own exact first-party AGPL source/notices, permissive/noncopyleft dependency/asset rights closure and independent hosting inventory; human publication gate.

Design trace seeds: D-05 D-10 REC-T17. Exact limits, fixture values and feature enrollment not yet approved remain explicit prerequisites, not invented results.

New scoped ownership node from Draft003 acceptance/design gaps; no additional game/release scope.

#### Embedded acceptance suite

| Case | Input and action | Expected output | Verification | Validation | Status |
|---|---|---|---|---|---|
| HAM-FEAT-14-POS | Review candidate rights and independently host export. | Complete exact evidence; publication separately governed. | Independent reviewer checks composed evidence and exact expected result, plus own case distinct from enrolled child/dependency runs. | Independent player or maintainer exercises the stated positive use case and confirms actual outcome, not only a log. | NOT RUN |
| HAM-FEAT-14-NEG | Omit attribution/source or forbidden dependency. | Release blocked. | Independent reviewer checks composed evidence and exact expected result, plus own case distinct from enrolled child/dependency runs. | Independent intended user observes safe denial or failure, preserved state/artifact as applicable and actionable recovery. | NOT RUN |
| HAM-FEAT-14-EDGE | Unknown historical URL. | UNKNOWN, no invented link. | Independent reviewer checks composed evidence and exact expected result, plus own case distinct from enrolled child/dependency runs. | Independent intended user exercises the named boundary and observes documented result and limitation. | NOT RUN |

#### Trace links

Primary parent: [HAM-DRIV-09](strategies/HAM-STRAT-06-OpenStewardshipAndCopyleftAttributionAndIndependentHosting/motivators/HAM-MOTI-09-DurableStewardship/drivers/HAM-DRIV-09-UntrackedProprietaryForks/UntrackedProprietaryForks.driv-0.0.2.md).

Owned children:
- [HAM-SPEC-INT-045](strategies/HAM-STRAT-06-OpenStewardshipAndCopyleftAttributionAndIndependentHosting/motivators/HAM-MOTI-09-DurableStewardship/drivers/HAM-DRIV-09-UntrackedProprietaryForks/features/HAM-FEAT-14-SourceStewardshipAndIndependentHosting/specifications/HAM-SPEC-INT-045-ReleaseRightsAndDependencyClosure/ReleaseRightsAndDependencyClosure.spec-0.0.2.md)
- [HAM-SPEC-INT-046](strategies/HAM-STRAT-06-OpenStewardshipAndCopyleftAttributionAndIndependentHosting/motivators/HAM-MOTI-09-DurableStewardship/drivers/HAM-DRIV-09-UntrackedProprietaryForks/features/HAM-FEAT-14-SourceStewardshipAndIndependentHosting/specifications/HAM-SPEC-INT-046-AttributionCorrespondingSourceAndHosting/AttributionCorrespondingSourceAndHosting.spec-0.0.2.md)

Explicit execution prerequisites:
- None additional.

Inherited cross-references (impact only):
- None.

#### Regression and evidence

Run this node own suite and enrolled child/dependency suites; unique expected case/vector/revision/build/target/fixture leaf per qualification run counted once; shared references deduplicate, repeated/unexpected executions block and retries remain separate work evidence (SPEC-029). Required missing/failed/blocked/NOT RUN evidence prevents acceptance. Record actual output, UTC, source/build/profile/policy/tool/fixture/target hashes, run/attempt, reviewer and raw evidence; verification and intended-use validation separate. Conditional/deferred scope is not required for alpha unless separately approved and enrolled. No test was executed; implementation remains BLOCKED pending tool and isolation qualification.

### HAM-SPEC-INT-045 - Release rights and dependency closure

Copyright 2026 Frederick Bloom. AGPL-3.0-only.

Class: spec
Version: 0.0.2
Status: active 0.0.2 design contract; qualification NOT RUN.
Scope: Alpha.

#### Contract

Gate exact per-target direct/transitive build/runtime dependency features and native OS/driver inventory; first-party AGPL-3.0-only, dependencies approved permissive/noncopyleft, complete asset rights and reviewer evidence.

Design trace seeds: D-05 REC-T17. Exact limits, fixture values and feature enrollment not yet approved remain explicit prerequisites, not invented results.

New scoped ownership node from Draft003 acceptance/design gaps; no additional game/release scope.

#### Embedded acceptance suite

| Case | Input and action | Expected output | Verification | Validation | Status |
|---|---|---|---|---|---|
| HAM-SPEC-INT-045-POS | Review candidate resolved graph, source/licenses/asset approvals and target inventory independently. | Complete exact lawful closure and notices; no unapproved exception. | Independent reviewer observes exact fixture/input, target/build, raw output/state/diagnostic and compares with expected; record run identity and evidence. | Independent player or maintainer exercises the stated positive use case and confirms actual outcome, not only a log. | NOT RUN |
| HAM-SPEC-INT-045-NEG | Missing rights, forbidden license or wrong target resolution. | Release blocked; prior version unchanged. | Independent reviewer observes exact fixture/input, target/build, raw output/state/diagnostic and compares with expected; record run identity and evidence. | Independent intended user observes safe denial or failure, preserved state/artifact as applicable and actionable recovery. | NOT RUN |
| HAM-SPEC-INT-045-EDGE | Unknown license or ambiguity. | Pending owner and qualified rights review; no invented clearance. | Independent reviewer observes exact fixture/input, target/build, raw output/state/diagnostic and compares with expected; record run identity and evidence. | Independent intended user exercises the named boundary and observes documented result and limitation. | NOT RUN |

#### Trace links

Primary parent: [HAM-FEAT-14](strategies/HAM-STRAT-06-OpenStewardshipAndCopyleftAttributionAndIndependentHosting/motivators/HAM-MOTI-09-DurableStewardship/drivers/HAM-DRIV-09-UntrackedProprietaryForks/features/HAM-FEAT-14-SourceStewardshipAndIndependentHosting/SourceStewardshipAndIndependentHosting.feat-0.0.2.md).

Owned children:
- None.

Explicit execution prerequisites:
- None additional.

Inherited cross-references (impact only):
- None.

#### Regression and evidence

Run this node own suite and enrolled child/dependency suites; unique expected case/vector/revision/build/target/fixture leaf per qualification run counted once; shared references deduplicate, repeated/unexpected executions block and retries remain separate work evidence (SPEC-029). Required missing/failed/blocked/NOT RUN evidence prevents acceptance. Record actual output, UTC, source/build/profile/policy/tool/fixture/target hashes, run/attempt, reviewer and raw evidence; verification and intended-use validation separate. Conditional/deferred scope is not required for alpha unless separately approved and enrolled. No test was executed; implementation remains BLOCKED pending tool and isolation qualification.

### HAM-SPEC-INT-046 - Attribution corresponding source and hosting

Copyright 2026 Frederick Bloom. AGPL-3.0-only.

Class: spec
Version: 0.0.2
Status: active 0.0.2 design contract; qualification NOT RUN.
Scope: Alpha.

#### Contract

Exact first-party attribution/notice/corresponding source and independent offline hosting export MUST be verifiable, exclude private Chronicle; release/publication separate explicit human decision.

Design trace seeds: D-05 D-10 REC-T17. Exact limits, fixture values and feature enrollment not yet approved remain explicit prerequisites, not invented results.

New scoped ownership node from Draft003 acceptance/design gaps; no additional game/release scope.

#### Embedded acceptance suite

| Case | Input and action | Expected output | Verification | Validation | Status |
|---|---|---|---|---|---|
| HAM-SPEC-INT-046-POS | Compare licensed source/notices against installed/exported inventory; independently host offline. | Exact author/source/notice and local website workflow; no private content. | Independent reviewer observes exact fixture/input, target/build, raw output/state/diagnostic and compares with expected; record run identity and evidence. | Independent player or maintainer exercises the stated positive use case and confirms actual outcome, not only a log. | NOT RUN |
| HAM-SPEC-INT-046-NEG | Missing source or private payload exported. | Block release, preserve evidence. | Independent reviewer observes exact fixture/input, target/build, raw output/state/diagnostic and compares with expected; record run identity and evidence. | Independent intended user observes safe denial or failure, preserved state/artifact as applicable and actionable recovery. | NOT RUN |
| HAM-SPEC-INT-046-EDGE | Historical URL unverified. | Document UNKNOWN, no fabricated link or publish. | Independent reviewer observes exact fixture/input, target/build, raw output/state/diagnostic and compares with expected; record run identity and evidence. | Independent intended user exercises the named boundary and observes documented result and limitation. | NOT RUN |

#### Trace links

Primary parent: [HAM-FEAT-14](strategies/HAM-STRAT-06-OpenStewardshipAndCopyleftAttributionAndIndependentHosting/motivators/HAM-MOTI-09-DurableStewardship/drivers/HAM-DRIV-09-UntrackedProprietaryForks/features/HAM-FEAT-14-SourceStewardshipAndIndependentHosting/SourceStewardshipAndIndependentHosting.feat-0.0.2.md).

Owned children:
- None.

Explicit execution prerequisites:
- [HAM-SPEC-INT-045](strategies/HAM-STRAT-06-OpenStewardshipAndCopyleftAttributionAndIndependentHosting/motivators/HAM-MOTI-09-DurableStewardship/drivers/HAM-DRIV-09-UntrackedProprietaryForks/features/HAM-FEAT-14-SourceStewardshipAndIndependentHosting/specifications/HAM-SPEC-INT-045-ReleaseRightsAndDependencyClosure/ReleaseRightsAndDependencyClosure.spec-0.0.2.md)
- [HAM-SPEC-INT-026](strategies/HAM-STRAT-03-SelfContainedKnowledgeDistributionRebuildAndRecovery/motivators/HAM-MOTI-06-Reproducibility/drivers/HAM-DRIV-06-LostCodeContext/features/HAM-FEAT-09-SelfExport/specifications/HAM-SPEC-INT-026-WebsiteDocsAndFullDistributionExtractExactly/WebsiteDocsAndFullDistributionExtractExactly.spec-0.0.2.md)

Inherited cross-references (impact only):
- None.

#### Regression and evidence

Run this node own suite and enrolled child/dependency suites; unique expected case/vector/revision/build/target/fixture leaf per qualification run counted once; shared references deduplicate, repeated/unexpected executions block and retries remain separate work evidence (SPEC-029). Required missing/failed/blocked/NOT RUN evidence prevents acceptance. Record actual output, UTC, source/build/profile/policy/tool/fixture/target hashes, run/attempt, reviewer and raw evidence; verification and intended-use validation separate. Conditional/deferred scope is not required for alpha unless separately approved and enrolled. No test was executed; implementation remains BLOCKED pending tool and isolation qualification.

