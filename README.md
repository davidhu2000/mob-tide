# Mob Tide

[**Play Mob Tide**](https://davidhu.io/mob-tide/) · [Deployments](https://github.com/davidhu2000/mob-tide/actions/workflows/deploy.yml)

For offline play, open [index.html](index.html) directly in a browser. No installation, build step or network connection required.

Defend the blue line for as long as you can. You start with three hearts, three soldiers, 100% fire rate and a level-zero weapon. Each breach costs one heart. Defeat a King to recover one, up to three. Play Again and Restart give you a different starting weapon, coast and enemy formation. They clear all upgrades and items. Your browser keeps your best time, sound preference and leaderboard identity when local storage is available.

| Action | Controls |
| --- | --- |
| Start or retry | Play, Play Again, or Enter |
| Move the squad | Slide the Move pad, drag on the field, move the mouse, press A/D, or use the arrow keys |
| Collect a mystery item | Steer any soldier into a winged ? pod |
| Use a saved item | Tap its slot or press Q for left or E for right |
| Launch a charged Titan | Tap Launch in the middle or press Space |
| Preview a power | Hold its button, Q, E or Space. Steer to aim and release to use. Slide off the button or press Escape to cancel. |
| Pause or resume | Pause button, Escape, or P |
| Toggle fullscreen | Tap the expand icon beside Play or Fullscreen in the pause menu |
| Toggle sound | Speaker button or M |
| View global scores online | Tap the trophy beside Play or the leaderboard after a run |

On a phone, slide your left thumb across **Move** to cover the whole bridge. Keep it down and tap or hold powers with your other thumb. You can also steer directly on the field. Swiping across a button won't spend a power.

If Safari on iPhone keeps the address bar visible, open [Mob Tide](https://davidhu.io/mob-tide/) and choose **Share → Add to Home Screen**. Turn on **Open as Web App** if shown, tap **Add**, then launch the game from its icon. [Apple's instructions](https://support.apple.com/guide/iphone/bookmark-a-website-iph42ab2f3a7/ios)

A second row forms at five soldiers and a third at eleven. Everyone fires straight up automatically. Moving the squad changes where the next shots start. Rounds already in flight stay in their original lanes.

The skull counts enemies defeated by the squad, powers and Titan during this run. Enemies that breach the line or disappear during recovery give no kills. Pause or finish to see your total. Each new run starts at zero.

## Global leaderboard

Completed online runs submit automatically. The leaderboard shows the ten longest survival times and your own rank. Each browser gets a random player ID and a public callsign. Only its best time counts. Earlier submissions win exact ties. Clearing site data or changing browsers starts a new identity.

The server checks each time against a single-use start recorded before play. This is a casual leaderboard. The browser still runs the simulation. Offline runs and failed submissions stay local.

The hosted page uses the shared [Google Analytics script](https://davidhu.io/analytics.js). The `mob_tide_run_end` event records the reason (breach, restart or page exit), survival time, wave, breaching enemy, squad size, fire rate, permanent weapon and level, total kills, Kings defeated, and whether a boss fight or steel crate was active. Page exits are best effort. The event omits leaderboard identifiers. Offline and local development builds omit analytics.

## Mystery items

Each run starts with two empty slots. Catch the first winged **?** pod in the middle of the bridge. The first two pickups give you one fire power and one water power in either order. More pods arrive about every six seconds while you have room. Each set of ten pickups gives you all ten items.

You can save a power or use both slots together. Each power has its own timer and frees its slot when it ends. Try Gatling with Flamer for rapid bursts of flame, or Split with Lance for two piercing columns.

**Timing bonuses** — Hold a power to see its target zone and live progress. Release while the zone is gold or tap when the button shows a gold **+** for the bonus. You can still use the base effect at any time. The five-second King countdown helps you decide when to save a power.

**Steam combo** — Hit the same enemy with fire and water within two seconds, in either order. The second hit and all follow-up attacks deal **double damage** to that enemy for 1.5 seconds. A steam burst also hits nearby enemies. Look for the flame and droplet icons on your powers and weapon.

- **Fire** comes from Flamer, Overdrive, Airstrike, Mines, Rockets and Nova.
- **Water** comes from Freeze, Vortex, Sentry and Frost.

Try pulling a crowd into a Vortex before firing Flamer down that lane. Against a King, use Freeze and Airstrike together, then keep your squad aimed at the **2×** marker.

| Item | Duration | Effect | Bonus on release |
| --- | --- | --- | --- |
| Sentry | 7s | Drop a turret in your current lane. It keeps firing at enemies and crates while you move away. | Line up 8 enemies for +1s. |
| Vortex | 4s | Pull nearby enemies toward your lane and slow them down. Kings resist the pull. | Catch 16 in the circle for +1s. |
| Mines | Up to 6s | Lay five traps across the bridge. Each explodes once when an enemy steps on it. | Wait for 8 near the traps for +50% damage. |
| Flamer | 4s | Burn through crowds on the near half of the bridge. Your permanent weapon returns when the flames stop. | Line up 8 at close range for +1s. |
| Gatling | 4s | Swap to rapid-fire guns. Your current weapon returns afterward, including any upgrades collected during the burst. | Aim at a steel crate for +1s. |
| Freeze | 3s | Stop enemies in place while the squad keeps firing. Gates and crates keep moving. | Let an enemy approach the blue line for +1s. |
| Airstrike | One pass | Bomb the bridge in five rows from the blue line outward. Bombs hit enemies only. | Wait for 75 enemies on the bridge for +50% damage. |
| Split | 8s | Cover both flanks and fire 35% faster. Enemies can slip through the gap. | Line up 5 enemies on each side for +1s. |
| Lance | 8s | Each round pierces for two extra damage in a tight column. Aim precisely to cover both sides. | Line up 2 guards for +1s. |
| Overdrive | 8s | Fire three two-second bursts at triple speed with a one-second jam between bursts. | Aim at a King or steel crate to skip the first jam. |

A red marker flags the next enemy within a second of crossing. Watch for a tight shield column followed by a wide line and a rush down both rails.

## Upgrades

Supplies arrive at the start and after every King fight. An extra weapon gate comes five seconds before the first King and every other fight after that. Break the crate first, then slide into the gate to collect both rewards.

- **Gate** — Touch any part of the gate with any soldier to collect its reward once. The PASS sign turns yellow when a soldier is lined up. You can still catch the gate with the back row after it passes the blue line. Bullets pass straight through.
- **Gold crate** — Shoot it for troops or fire rate. Higher damage breaks it faster.
- **Steel crate** — Land 150 shots for levels 1–2, 300 for levels 3–5, and 600 for level 6 and beyond. Each projectile counts once, regardless of damage. These pairs take about 12 seconds to reach the blue line. Breaking the crate upgrades the whole squad and pushes enemies back. Save Gatling or Overdrive for the crate and use Titan to defend the other side.
- **Red DODGE gate** — These can appear between supplies after the second King fight. If any soldier touches one, lose one soldier or ten percentage points of fire rate, as marked. You always keep at least three soldiers and 100% fire rate.

Crates expire at the blue line. If you miss a steel crate, the next weapon offer is still for the same upgrade.

The opening pair offers troops and fire rate. Which reward you shoot for and which side it appears on can change each run. Steel crates arrive in the breaks after the first, third and subsequent odd-numbered King fights. The other breaks offer troops and fire rate.

Troop pickups add two soldiers when you have three, then one each up to 15. Each fire rate pickup raises both firing frequency and projectile speed by 10% of base, up to 160%. Once a bonus is maxed out, it stops appearing. When both are maxed out, each drop is a single weapon gate.

Each weapon pickup replaces the whole squad's gun, including for future recruits. Shots already in flight keep their original effects. All three starters have the same base damage per second. Levels 2 and 4 each have two possible weapons. The game picks one for each level when the run starts. Pause to see the next upgrade.

| Level | Weapon | Effect |
| --- | --- | --- |
| 0 | Rifle | Each soldier fires one round straight ahead |
| 0 | Burst | Fire three rounds in quick succession, then reload |
| 0 | Bolt | Fire slower bolts that pierce up to two points of enemy health |
| 1 | Twin | Fire two parallel rounds per shot |
| 2 | Saw | Cut a wide path through up to three points of enemy health |
| 2 | Frost | Pierce for three damage and slow nearby enemies by half for 1.2 seconds on the first hit |
| 3 | Rockets | Deal four damage on impact and one to nearby enemies |
| 4 | Laser | Fire fast beams that pierce up to four points of enemy health |
| 4 | Sonic | Fire a wave that widens as it travels and pierces for five damage |
| 5 | Tesla | Deal six damage and arc to up to three more enemies for two each |
| 6 | Nova | Fire piercing plasma for eight damage and blast nearby enemies for two each |
| 7+ | Quake | Pierce for ten damage. Once every 1.2 seconds, a hit sends a shockwave across the bridge for four more damage. Further upgrades add one piercing damage each |

## Survival

Hitting enemies charges your Titan. Aim at a King or charging guard for **50% more Titan health**. You can launch during a jam. Only one Titan fights at a time, and the next can charge while it fights.

After a breach, a shockwave pushes enemies back and a shield protects the line for two seconds. The cyan bar shows the time remaining.

The opening rush sends 60 enemies in two packs, a wide front or a center column with flanking squads. Reinforcements start after 3.5 seconds in groups of 20. The attacks shuffle, with a rush down both rails every fifth group. Waves last ten seconds. Enemy growth slows from 0:40 to 2:00, then accelerates.

Kings arrive at 0:15 and every 20 seconds after that. Reinforcements stop during the fight. Once the last King falls or crosses the line, the crowd clears and a 4.5-second **REST** countdown begins. Use the break to grab supplies. Reinforcements return gradually over the next five seconds. Each Twin King can restore a heart, but a King that gets past you gives no heal.

- **Wave 2** — Purple Weavers zigzag across firing lanes. Aim ahead of them.
- **Wave 3** — Green Splitters release two orange sprinters when killed. Sweep both sides after the split.
- **Wave 9** — Captains carry gold flags. Take them out near the top of the bridge before they speed up nearby enemies by 40%. They join rail rushes from wave 11.

Shields block rocket and plasma splash damage, so aim directly at guards. Regular guards and kings charge at half health. Sprinters flank the kings. The four coasts appear in a shuffled order and change every 20 seconds. Boss difficulty follows the clock, so escorts and twin kings still arrive later in the run.

The game uses Canvas 2D and Web Audio. The embedded Lilita One typeface is distributed under the [SIL Open Font License](FONT-LICENSE.txt).

## Development and deployment

To play against a local leaderboard with Node.js 24, run the following from the project root and open the local address printed by Wrangler.

```sh
mkdir -p dist
cp index.html manifest.webmanifest icon-192.png icon-512.png dist/
npx --yes wrangler@4.173.1 dev --local --assets dist
```

[Deploy Mob Tide](.github/workflows/deploy.yml) runs on pushes to `main` or by manual dispatch on `main`. It deploys the Cloudflare Worker at `mob-tide.davidhu.workers.dev` using the repository secrets `CLOUDFLARE_ACCOUNT_ID` and `CLOUDFLARE_API_TOKEN`. A SQLite-backed Durable Object keeps the global standings. Once the Worker deploys, GitHub Pages publishes the game, web app manifest, icons and font license.

### Start a fresh leaderboard

In [worker.js](worker.js), change `env.SCORES.getByName('global')` to an unused name such as `env.SCORES.getByName('season-2')` and push to `main`. The new board starts empty. Reusing the old name restores the old standings. Browser bests stay local. Runs started before the switch can only save locally when they finish on the new board.
