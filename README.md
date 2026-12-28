# Isometric Heat Pump Card

A Home Assistant dashboard card that draws a heat pump's hydraulic scheme as a small isometric
scene, in the style of the [Home Flow Card](https://github.com/flixlix/flixlix-cards).

<p>
  <img width="400" alt="Heating, light theme" src="https://raw.githubusercontent.com/Firetribe/isometric-heatpump-card/main/assets/heating.png">
  <img width="400" alt="Hot water, dark theme" src="https://raw.githubusercontent.com/Firetribe/isometric-heatpump-card/main/assets/hot-water-dark.png">
</p>

## What it shows

The scene follows the scheme of an alpha innotec LWD split into an outdoor and an indoor unit:

- **Outdoor unit** with electrical power, operating status and outdoor temperature. The fan turns
  while the real one does; during a defrost it becomes a snowflake.
- **Indoor unit** with pump and heating rod, and the **diverter valve** behind it.
- **Hot water tank** with its heat exchanger, **buffer tank** and **underfloor heating circuit**.
- **Flows**: only pipes with moving water are coloured. Flow and return swap colours during a
  defrost or while cooling. If only the pump runs, the pulses get shorter and slower.

Click a value to open the entity's details.

## Installation

**HACS:** open *⋮ → Custom repositories*, add
`https://github.com/Firetribe/isometric-heatpump-card` with type **Dashboard**, then download
"Isometric Heat Pump Card" and reload the browser.

**Manual:** copy `dist/isometric-heatpump-card.js` to `/config/www/` and add
`/local/isometric-heatpump-card.js` as a dashboard resource of type *JavaScript module*.

## Configuration

With the [Luxtronik integration](https://github.com/BenPru/luxtronik) (`luxtronik2`) the card finds
most entities by itself, whatever their entity IDs are. Usually only the power meter is missing:

```yaml
type: custom:isometric-heatpump-card
entities:
  power: sensor.heat_pump_power
```

| Option | Default | Description |
|--------|---------|-------------|
| `title` | – | Card title |
| `buffer` | `parallel` | `parallel`: buffer tank as a separator between heat pump and heating circuit. `series`: buffer tank in the heating return |
| `animate` | `true` | `false` stops the pulses and the fan |
| `low_power` | `false` | `true` draws about 12 frames a second instead of every one, for older tablets and wall displays |
| `details` | in a panel view | Further values beside or below the scene: `true`, `false` or a list, see below |
| `names` | – | Own label names: `unit`, `flow`, `return`, `buffer`, `heating`, `dhw` |
| `entities` | – | See below |

### Panel view and further values

In a view of type *Panel (single card)* the card fills the screen without scrolling. Beside the scene,
or below it on an upright screen, it lists what the Luxtronik integration offers: efficiency, heat
produced, operation and further readings. On a phone the list follows below the scene.

![Panel view](https://raw.githubusercontent.com/Firetribe/isometric-heatpump-card/main/assets/panel.png)

`details: true` shows the values in every view, `details: false` nowhere. With a list you choose them
yourself; `auto` stands for the values found automatically:

```yaml
type: custom:isometric-heatpump-card
entities:
  power: sensor.heat_pump_power
details:
  - title: Today
    entities:
      - sensor.heat_pump_energy_today
      - entity: sensor.compressor_starts_today
        name: Starts
  - auto
```

### Entities

Every entity can be set by hand, for other heat pumps too. An empty value (`""`) hides an entity
that was found automatically.

| Entity | Found automatically | Meaning |
|--------|:---:|---------|
| `power` | | Electrical power |
| `status` | ✓ | Operating status (`heating`, `hot_water`, `defrost`, `cooling`, …) |
| `outdoor` | ✓ | Outdoor temperature |
| `flow`, `return` | ✓ | The heat pump's flow and return temperature |
| `buffer`, `buffer_target` | ✓ | External return sensor and return target |
| `heating_flow` | | Flow temperature of the heating circuit, e.g. the sensor of mixing circuit 1 |
| `room` | | Room temperature |
| `dhw`, `dhw_target` | ✓ | Hot water temperature and target |
| `compressor`, `fan`, `defrost` | ✓ | Compressor, fan and defrost valve |
| `primary_pump` | ✓ | The heat pump's own pump (ZUP) |
| `heating_pump` | ✓ | Heating circuit pump (HUP) |
| `dhw_pump` | ✓ | Hot water pump or valve (BUP) |
| `heating_rod` | ✓ | Heating rod in the indoor unit (ZWE 1) |
| `dhw_rod` | | Heating rod in the hot water tank |

Pumps that are not reported are derived from the status.

The pipe colours can be changed in a theme with `hp-color-flow` and `hp-color-return`.

## Development

There is no build step: `dist/isometric-heatpump-card.js` is the source. `demo/` shows the card
without Home Assistant:

```bash
python3 -m http.server
```

Then open `http://localhost:8000/demo/?scenario=heating`. The parameters are listed in the page's
source.

## Credits

Drawing style after the [Home Flow Card](https://github.com/flixlix/flixlix-cards) by flixlix (MIT).
Icons from Material Design Icons. See [NOTICE.md](NOTICE.md).
