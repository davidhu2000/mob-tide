# Mob Tide

[**Play Mob Tide**](https://davidhu.io/mob-tide/) · [Deployments](https://github.com/davidhu2000/mob-tide/actions/workflows/deploy.yml)

For offline play, open [index.html](index.html) directly in a browser. No installation, build step or network connection required.

Defend the blue line for as long as you can. Three breaches end the run. Every run starts with three riflemen at base fire rate. Upgrades last for the rest of that run, including through pauses. Play Again and Restart reset your squad and upgrades. Your browser keeps your best time, sound preference and leaderboard identity when local storage is available.

| Action | Controls |
| --- | --- |
| Start or retry | Play, Play Again, or Enter |
| Move the squad | Move the mouse, drag, press A/D, or use the arrow keys |
| Choose a tactic | Tap its button or press Q or E |
| Launch a charged Titan | Tap Launch in the middle or press Space |
| Pause or resume | Pause button, Escape, or P |
| Toggle sound | Speaker button or M |
| View global scores online | Tap the trophy beside Play or the leaderboard after a run |

A second row forms at five soldiers and a third at eleven. Everyone fires straight up automatically. Moving the squad changes where the next shots start. Rounds already in flight stay in their original lanes.

## Global leaderboard

Completed online runs submit automatically. The leaderboard shows the ten longest survival times and your own rank. Each browser gets a random player ID and a public callsign. Only its best time counts. Earlier submissions win exact ties. Clearing site data or changing browsers starts a new identity.

The server checks each time against a single-use start recorded before play. This is a casual leaderboard. The browser still runs the simulation. Offline runs and failed submissions stay local.

The hosted page uses the same [Google Analytics script](https://davidhu.io/analytics.js) as the other games on davidhu.io. The offline file and local development build omit analytics.

## Squad tactics

Every run opens with Split on the left and Overdrive on the right. Choose either tactic when you need it or stay in your normal formation. Each choice locks you in for eight seconds. When the timer runs out, the squad regroups and a different tactic replaces the one you used.

On touchscreens, hold either edge as long as you like. You can steer with one thumb and tap a tactic or Launch with the other. Swipes and long presses on the buttons are ignored.

With a mouse button or movement key held down, staying against an edge for 0.65 seconds also selects that side's tactic.

| Tactic | Advantage | Risk |
| --- | --- | --- |
| Split | Two groups cover both flanks and fire 35% faster | Enemies can slip through the gap between them |
| Lance | Each round pierces for two extra damage in a tight column | You have to aim precisely to catch enemies on both sides |
| Overdrive | Three bursts at triple fire rate, each lasting two seconds | Guns jam for one second between bursts. Save a charged Titan to cover a jam |

A red marker flags the next enemy within a second of crossing. Watch for a tight shield column followed by a wide line and a rush down both rails.

## Upgrades

A gate and a crate arrive at the start of a run and every 12 seconds after that. You can collect both by breaking the crate first, then sliding into the gate.

- **Gate** — Touch any part of the gate with any soldier to collect its reward once. The PASS sign turns yellow when a soldier is lined up. You can still catch the gate with the back row after it passes the blue line. Bullets pass straight through.
- **Crate** — Shoot the gold crate until its health reaches zero. You get the reward immediately. An intact crate that reaches the blue line expires.

The opening pair offers troops and fire rate. The next two pairs each offer one weapon upgrade alongside troops or fire rate. This cycle repeats every 36 seconds. Collect every weapon and you can reach Nova just after 1:36.

The first troop pickup adds two soldiers. Later pickups add one each, up to 15 soldiers. Each fire rate pickup raises both firing frequency and projectile speed by 10% of base, up to 160%. Once a bonus is maxed out, it stops appearing. When both are maxed out, each drop is a single weapon gate.

Each weapon pickup replaces the whole squad's gun, including for future recruits. Miss one and the next offer still shows the same weapon. Shots already in flight keep their original effects.

| Level | Weapon | Effect |
| --- | --- | --- |
| 0 | Rifle | Each soldier fires one round straight ahead |
| 1 | Twin | Fire two parallel rounds per shot |
| 2 | Saw | Cut a wide path through up to three points of enemy health |
| 3 | Rockets | Deal four damage on impact and one to nearby enemies |
| 4 | Laser | Fire fast beams that pierce up to four points of enemy health |
| 5 | Tesla | Deal six damage and arc to up to three more enemies for two each |
| 6+ | Nova | Fire piercing plasma for eight damage and blast nearby enemies for two each. Each further upgrade adds one point of piercing damage |

## Survival

Hitting enemies charges your Titan. Launch it to clear a path through the crowd.

After the opening rush, you face groups of 20 enemies. Each 10-second wave adds four enemies per group. Reinforcements arrive faster, with larger surges every fifth group.

Watch both sides of the bridge. Each surge sends charging guards down both rails. Shields block rocket and plasma splash damage, so aim directly at guards. Regular guards and kings charge at half health. Sprinters flank the kings. The scenery changes every 20 seconds. Later encounters add escorts and twin kings.

The game uses Canvas 2D and Web Audio. The embedded Lilita One typeface is distributed under the [SIL Open Font License](FONT-LICENSE.txt).

## Development and deployment

To play against a local leaderboard with Node.js 24, run the following from the project root and open the local address printed by Wrangler.

```sh
mkdir -p dist
cp index.html dist/
npx --yes wrangler@4.173.1 dev --local --assets dist
```

[Deploy Mob Tide](.github/workflows/deploy.yml) runs on pushes to `main` or by manual dispatch on `main`. It deploys the Cloudflare Worker at `mob-tide.davidhu.workers.dev` using the repository secrets `CLOUDFLARE_ACCOUNT_ID` and `CLOUDFLARE_API_TOKEN`. A SQLite-backed Durable Object keeps the global standings. Once the Worker deploys, GitHub Pages publishes only the game and font license. The Pages publishing source is GitHub Actions.
