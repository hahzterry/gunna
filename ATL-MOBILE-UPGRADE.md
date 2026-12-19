# INKSHOT.FUN — ATL After Hours

Atlanta-inspired adaptation of the user-supplied **Last Shot** source. The original
gameplay, map indices, campaign, mechanics, art style, README and third-party
notices are retained. InkShot.fun is an independent fictional game brand; it
does not claim affiliation with any Atlanta business or venue.

## Run and deploy

Use Node.js 22.12+ (or a current supported Node.js release).

```bash
npm ci
npm run dev
```

Open the URL printed by Vite. To test production: `npm run build` and
`npm run preview`. For Vercel, import the extracted project into your GitHub
repository, then import that repository into Vercel. The included
`vercel.json` sets the Vite framework, install, build and output directory.
Add inkshot.fun under Project → Settings → Domains if you control the domain.
No API keys or backend are required for the current game. Progress and scores
are stored on the player's device, not in a global leaderboard.

`npm run package` additionally produces `dist/InkShot.html`
(standalone offline HTML) and `dist/pages/`. The
regular Vercel build uses `dist/`. Modern browser hardware acceleration
(WebGPU or WebGL2) is required.

## Nine fictional ATL-inspired maps

The original map geometries and 27 campaign levels remain; district names,
selected original in-world sign text and skyline art have been localized.
The environments are fictional, not replicas of real buildings or transit
systems.

| Original arena | Atlanta-inspired arena |
| --- | --- |
| Rooftop | Midtown Rooftops |
| High Line | BeltLine Skywalk |
| The Works | Westside Works |
| Headquarters | Downtown Tower |
| Northbank | Buckhead Exchange |
| Canal Street | Five Points Hub |
| Night Mail | Southside Night Rail |
| Steam House | Old Fourth Ward |
| Backstage | East Atlanta Soundstage |

Training: ATL Training Studio.

## Mobile controls and accessibility

- Touch-phone detection including compact touchscreen devices.
- Responsive portrait and landscape menus, safe-area insets, scrollable
  location/settings panels and 44 CSS-pixel minimum primary tap targets.
- Independent movement, aiming and action pointer ownership; a stick dead
  zone, swipe-to-look, hold-to-crouch, and hold-fire. Drag the Fire button
  to aim as you fire. Move with the left stick and use the right action pad.
- Cancellation, pause and reset release held controls.
- Automatic graphics selects Low on touch devices with a mobile pixel budget;
  users can choose Medium or High in Settings.
- Keyboard/mouse controls, difficulty, events, tutorial, campaign, shuffle,
  endless mode, local scores and original art direction retained.
- New title wordmark, branded favicon and page metadata.

## Verification

`npm run build`, `npm run package`, and `npm test` are provided.
The mobile controls include regression tests for simultaneous inputs,
stick movement/dead zone and map index preservation. Mobile performance
depends on hardware; test on real iOS/Android devices before a wide launch.
Vite may warn about the original-size game bundle; it is a warning, not a
build failure.

## Attribution and permission

The original source documentation and third-party notices are included.
No new permissions to redistribute upstream assets or music are implied.
Confirm applicable source, art, music and brand-name rights before
commercial/public distribution.
