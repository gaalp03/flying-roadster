# Flying Roadster

A free-play 3D flying-car sandbox for the browser. Floor a sleek white electric roadster down the runway, hit the launch
ramp, watch the wheels fold and the thrusters light, then fly anywhere over a sunset island, land anywhere and drive again.

**Play:** https://gaalp03.github.io/flying-roadster/

The car is electric, so it sounds like one: tyres, wind and a faint motor whine on the road, and loud cold-gas thrusters in the air.

Built with three.js for [CrazyGames](https://www.crazygames.com) (SDK v3). No levels, no traffic, no logins, no ads — just the car,
the island and a pile of stunt points.

## How to play

| | Keyboard | Touch | Gamepad |
| --- | --- | --- | --- |
| Drive | `W` `A` `S` `D` / arrows | left stick: steer, push up for gas, pull down to brake | left stick, RT / LT |
| Boost (ground) · Climb (flight) | `Space` | **BOOST / UP** | A |
| Drift (ground) · Descend and land (flight) | `Shift` | **DRIFT / DOWN** | B |
| Take off anywhere · cut thrusters | `F` | **FLY** | X |
| Flips and spins off a ramp | `W`/`S` flip, `A`/`D` spin, `Q`/`E` roll | stick | stick, bumpers |
| Start flying in mid-air | `Space` | **BOOST** | A |
| Barrel roll in flight | `Q` / `E` | **ROLL** | bumpers |
| Look around · zoom | drag the mouse · wheel | drag on the right side | right stick |
| Look back · reset car | `C` · `R` | | Y · L3 |
| Photo mode · pause | `P` · `Esc` | camera and pause buttons | View · Start |
| Menus | arrows + `Enter`, `Esc` back | tap | D-pad / stick + A, B back |

Keys can be remapped in **Settings**. Controllers are detected automatically and the on-screen prompts switch to
controller buttons as soon as one is used (and back to keys or touch when those are used). Rumble on supported pads.

Every day there is a login streak bonus (bigger for each day in a row, up to a week) and one rotating **daily goal**
shown in the main menu and at the top of Challenges.

### Races and power cores

Seven time trials (Runway Sprint, Downtown Slalom, Bridge Dash, Coast Run, Summit Climb, Hangar Weave, Cloud Nine) start from the
**RACES** menu or by driving into a gold beacon. Fly the gates against the rival ACE, race the ghost of your best run,
and earn bronze, silver or gold. 24 power cores are hidden around the island; every 6 unlock a thruster upgrade
(flight speed, climb, boost recharge) and all 24 unlock an exclusive paint.

### Courier shifts, stunt zones and the weekly featured race

Drive into the blue beam on the airfield (or pick **Courier Shift** in RACES) to start a delivery shift: land on the
glowing rooftop pad before the clock runs out, and each delivery raises the multiplier for the next. The orange circles
are stunt zones: 40 seconds of double points with one to three stars and a record per zone. Each week one race is
featured with double rewards. New players get a short, non-blocking list of starter goals in the HUD.

### Interceptor chase, sky rush, pilot level and weather

Drive into the flashing red/blue beam in the east plaza (or pick it in RACES) and police drones hunt you: stay out of
their 10 m lock-on for 75 seconds while more of them join and they speed up. In free roam, golden **sky rush** rings
pop up every minute or two with a short timer. Lifetime stunt points raise your **pilot level** (Rookie to Legend),
which unlocks thruster colours in the garage. Weather (clear, rain, fog) changes every few hours in Auto mode or can be
set in Settings and photo mode.

### Things to do

- **The launch ramp** — hit it at full speed for the slow-motion take-off (there are more on the mountain summit and the pier).
- **Rings** — seven chains: over the bay, through downtown, between the bridge towers, under the deck, up the mountain,
  along the coast, through the hangar and above the clouds. Finish a chain for a bonus.
- **Stunts** — flips, spins and rolls off the kicker ramps, drifts, near misses, flying under the bridge, skimming the water.
- **Landing pads** — eleven bullseyes, from the tower helipad to the barge in the bay.
- **Combos** — every stunt fills a pot and raises the multiplier; drive or fly cleanly for a moment to bank it, crash and it is lost.
- **Garage** — stunt points unlock 13 more paint colours (progress is saved).
- **Photo mode** — orbit, zoom, tilt, switch between golden hour, clear day and night, then save the picture.

## Development

```bash
npm install
```

```bash
npm run build
```

```bash
npm run serve
```

`npm run build` bundles `src/main.js` into `js/game.js` (committed, so the repository root can be served as-is);
`npm run dev` rebuilds on change; `npm run serve` starts a static server on http://localhost:8080.

```
index.html          page shell and HUD markup
css/style.css       UI styles
js/game.js          built bundle (three.js + game)
assets/             fonts, icon and CC0 audio
src/main.js         game loop and state machine
src/vehicle.js      driving / ballistic / flight physics and collisions
src/camera.js       chase camera, cinematic take-off shot, orbit modes
src/car/model.js    procedural roadster model and paints
src/world/          terrain, roads and bridges, city, props, sky, water
src/stunts.js       combo scoring          src/fx.js      particles, plumes, trails
src/audio.js        sample-based audio     src/gfx.js     renderer, bloom, quality scaling
src/sdk.js          CrazyGames SDK wrapper src/save.js    progress and settings
tools/              build, dev server, audio preparation, zip packaging
```

Everything visual is generated in code at start-up (no model or texture downloads), so the whole game is about 3 MB.

### CrazyGames build

```bash
npm run zip
```

creates `flying-roadster.zip` with `index.html` at the archive root, ready to upload. The SDK v3 script is loaded from
`index.html` `<head>`; on CrazyGames the game waits for (and retries) the SDK instead of disabling it. The integration covers
`loadingStart/Stop`, `gameplayStart` only while driving or flying and `gameplayStop` on pause, menus and photo mode (a hidden
tab never pauses the game or stops gameplay; it only saves), `happytime` on unlocks, the data module for saves (with a
`localStorage` fallback off-platform), the device type from the SDK system info for the touch controls, and the site-wide
`muteAudio` setting, which always overrides the in-game mute button and volume sliders.

### GitHub Pages

The repository root is the site: **Settings → Pages → Deploy from a branch → `main` / `(root)`**.

## Credits and licences

Audio, fonts and libraries are listed in [CREDITS.md](CREDITS.md). All audio is CC0.
The car is an original model; the game is not affiliated with or endorsed by any car manufacturer.
