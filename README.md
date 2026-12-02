# Tesla Drive Tracker for Home Assistant

A Home Assistant integration with a bundled Lovelace card that shows a Tesla's
drive live on a map: the car pointing the way it's going, the real route line, the
destination, ETA, distance left and battery at arrival. Its entities give
automations hooks for trips and arrivals.

## Installation

### HACS

1. Open HACS in Home Assistant and search for **Tesla Drive Tracker**.
2. Download it, then restart Home Assistant.
3. Go to **Settings → Devices & services → Add integration** and choose
   **Tesla Drive Tracker**. Pick the car to follow.

If it doesn't show up in the search yet, add
`https://github.com/johnbr/ha-tesla-drive-tracker` as a custom repository of type
**Integration** in HACS first.

### Manual

Copy `custom_components/tesla_drive_tracker` from the
[latest release](https://github.com/johnbr/ha-tesla-drive-tracker/releases/latest)
into the `custom_components` folder of your Home Assistant configuration, then
restart and add the integration as above. The release already contains the built
card.

## What it adds

For each car, using entities your Tesla integrations already provide:

| Entity | What it shows |
|---|---|
| Drive state | `parked`, `driving`, `navigating`, `arriving`, `charging` or `offline` |
| Driving, Heading home | Whether the car is on a drive, and whether that drive is going home |
| Destination (sensor and tracker) | The name, and a position only when it belongs to that name |
| ETA, Time remaining, Distance remaining | For the current route |
| Arrival battery, Traffic delay | When your car reports them |
| Trip distance, Trip duration | The current trip, held after it ends |
| Hide destination | See below |

A destination, its ETA and the other route figures appear only during a drive. The
car can set navigation home by itself while parked, which isn't a trip.

Every source can be replaced in the integration's options, for example pointing
the arrival time at a travel time sensor.

## The card

The integration registers `custom:tesla-drive-tracker-card` itself, so there is no
resource to add. With one car it needs no options at all:

```yaml
type: custom:tesla-drive-tracker-card
```

It draws on Home Assistant's own map, so it needs no API key and follows your theme.
Between fixes it predicts where the car is, along its heading and then, once a fix is
5 seconds overdue, along the route when there is one, for up to 15 seconds. After 30
seconds with no fix it says how old the last one is.

| Group | Options |
|---|---|
| Car | `model`, `color` (a Tesla paint name or hex), `roof`, `marker_style` (`car`, `arrow`, `dot`), `marker_size`, `image` and `image_nose` for your own picture |
| Map | `follow` (`auto`, `car`, `fit`, `off`), `recenter_after`, `speed_zoom`, `height`, `aspect_ratio`, `show_zones`, `when_parked` (`map`, `compact`, `hide`), `smooth_motion` |
| Google Maps | `map_provider` (`home_assistant`, `google`), `google_api_key`, `google_map_type` (`roadmap`, `satellite`, `hybrid`, `terrain`), `show_traffic` |
| Lines | `show_route`, `route_color`, `show_trail`, `trail_color`, `trail_minutes` |
| Info panel | `hud` (`full`, `compact`, `off`), `hud_fields`, `hud_position` (`below`, `above`, or over the map: `top`, `bottom`), `units` |
| Other | `entry_id`, to choose a car when you have more than one |

The map is Home Assistant's own unless `map_provider: google` is set. Google Maps
needs your own [Maps JavaScript API](https://developers.google.com/maps/documentation/javascript/get-api-key)
key, restricted to your Home Assistant's address, and each time the map is shown counts
as a map load on that key. If another card on the dashboard has already loaded Google
Maps, this card uses that copy and its key.

```yaml
type: custom:tesla-drive-tracker-card
map_provider: google
google_api_key: YOUR_KEY
google_map_type: hybrid
show_traffic: true
```

With `follow: auto`, the map stays close to a car that has nowhere set, and frames the
car, route and destination when it does. A hidden destination is never framed.

The map is `height` pixels tall, 400 by default. To keep it the same shape at any
width instead, the way Home Assistant's own cards and Google Map Card size theirs,
set `aspect_ratio` (`16:9`, `1.2:1`, a bare ratio like `1.78`, or `50%` for a map
half as tall as it is wide). It replaces `height`.

The model and paint come from the car when it reports them. `ExteriorColor`,
`RoofColor` and `CarType` can be added from the Tesla Fleet Telemetry signal catalog,
and the integration's options can set both by hand. A picture must be a path on this
Home Assistant or an https URL.

## Privacy

**Hide destination starts off**, so a new install shows the destination. Turn it on
to hide it, and it stays on across restarts.

While hidden, the integration publishes no destination, distance, route line or
heading home, so the card never receives them. Arrival time stays, because when isn't where.

This is display privacy, not access control. Anyone logged in to Home Assistant can
still read the source entities.

## Recording drives

To look into how the card moves the car, turn on **Record drives for debugging** in
the integration's options. Everything the card is sent is then saved, one gzipped
file a day, under `tesla_drive_tracker/recordings/<entry id>/` in the configuration
folder. That includes where the car goes, though a hidden destination is never
saved. Files older than **Days to keep recordings**, 7 by default, are deleted even
after recording is turned off, and removing the car deletes them all. Backups
include whatever is there.

From a checkout of this repository, replay recordings through the card's motion to
see how far off its predictions were and how much it drew the car moving sideways:

```sh
npm run replay -- 2026-11-16.jsonl.gz
```

`--src <folder>` replays with another copy of the card's `src`, such as a worktree
of `main`, to compare a change with it.

## Requirements

* Home Assistant 2026.10.0 or later
* [Tesla Fleet Telemetry](https://github.com/johnbr/ha-tesla-fleet-telemetry) or the
  core [Tesla Fleet](https://www.home-assistant.io/integrations/tesla_fleet/)
  integration, or both
* For the route line: Tesla Fleet Telemetry 0.15.0 or later, with `RouteLine` added
  from its signal catalog

## License

MIT. This project is not affiliated with or endorsed by Tesla, Inc.
