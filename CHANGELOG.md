# Changelog

All notable changes to this project are documented in this file.
The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/).

## [0.4.0] - 2026-12-28

### Added

- Panel view: the card fits the screen's height instead of growing with its width.
- `details`: further values beside or below the scene, such as efficiency, heat produced, operating hours
  and pressures. Found automatically with the Luxtronik integration, or your own list of entities.
  Shown by default in a panel view only.

## [0.3.0] - 2026-12-28

### Added

- `low_power` option for older tablets and wall displays: the animation runs at about 12 frames a second.

### Changed

- The animation needs much less graphics power: pulses and fan now move in layers of their own, so the
  building and its soft shadows are no longer drawn again for every frame.

## [0.2.0] - 2026-12-28

### Changed

- `buffer` now defaults to `parallel` (buffer tank as a separator). Set `buffer: series` if your buffer
  tank sits in the heating return.

## [0.1.0] - 2026-12-28

### Added

- Isometric scene of an air/water heat pump's hydraulic scheme: outdoor unit, indoor unit with pump
  and heating rod, diverter valve, buffer tank, underfloor heating circuit and hot water tank.
- Live flows for heating, hot water, defrost, cooling and pump-only circulation.
- Buffer tank in series (in the heating return) or in parallel (as a separator).
- Automatic discovery of the entities of the Luxtronik integration (`luxtronik2`).
- Visual editor, light and dark theme, English and German.
