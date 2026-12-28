# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## 0.2.2 - 2026-12-27

### Fixed

- Improved contrast for muted Desktop text with CSS scoped to Glass, the dark user message border, and cyan text in the light terminal.
- Made banner details, status warnings, and syntax colours easier to read in the `glass-light` CLI skin.
- Updated skin installation instructions to respect `HERMES_HOME` and paths containing spaces.
- Fixed the Agent entrypoint test for paths containing spaces or other URL-encoded characters.
- Updated contrast tests to use Hermes Desktop's surface mixes and Glass text opacities. Added coverage for focus rings, input and message borders, and CLI text on its intended backgrounds.

### Removed

- Removed unused `terminal` and `darkTerminal` blocks from both Agent skins. Desktop still provides both ANSI palettes.

## [0.2.1] - 2026-11-06

### Fixed

- `glass-light` hero emblem retoned with the theme's own darker teal ramp; its bright core rows rendered at ~1.4-2.6:1 over the light background and were nearly invisible. Every row now clears 3:1.

### Added

- Registration test coverage for the theme `label` required by the host's `isValidTheme`, which silently drops unlabelled contributions.

## [0.2.0] - 2026-10-28

### Added

- CLI/TUI skins `glass-light` and `glass-dark` with the theme's banner emblem and wordmark for the Hermes Agent terminal.
- Plugin manifest version 2, declaring `requires_hermes: >=0.21.3`.

### Fixed

- Stale tests that could leave the contrast gate unexecuted; the suite now covers the CLI skins' structure, banner geometry, and contrast thresholds.

### Changed

- Minimum supported Hermes Agent version raised to `>=0.21.3`, as declared by the manifest.

## [0.1.3] - 2026-10-06

- Routine version bump only; no user-facing changes.

[0.2.1]: https://github.com/mykeura/glass-theme-for-hermes/compare/v0.2.0...v0.2.1
[0.2.0]: https://github.com/mykeura/glass-theme-for-hermes/compare/v0.1.3...v0.2.0
[0.1.3]: https://github.com/mykeura/glass-theme-for-hermes/compare/v0.1.2...v0.1.3
