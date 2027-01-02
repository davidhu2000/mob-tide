# Mob Tide

[**Play Mob Tide**](https://davidhu.io/mob-tide/) · [Deployments](https://github.com/davidhu2000/mob-tide/actions/workflows/deploy.yml)

For offline play, open [index.html](index.html) directly in a browser. No installation, build step or network connection required.

Defend the blue line for as long as you can. You start with three hearts, three soldiers, 100% fire rate and a level-zero weapon. Each breach costs one heart and sends a wave up the bridge that clears every enemy except a King. You get about two seconds of rest before the next group. Kings can restore hearts, up to three. Play Again and Restart give you a different starting weapon, coast and enemy formation. They clear all upgrades and items. Your browser keeps your best time, sound preference and leaderboard identity when local storage is available.

| Action | Controls |
| --- | --- |
| Start or retry | Play, Play Again, or Enter |
| Move the squad | Slide the Move pad, drag on the field, move the mouse, press A/D, or use the arrow keys |
| Choose an upgrade or power | Steer any soldier into one side of a pair |
| Use a saved item | Tap its slot or press Q for left or E for right |
| Launch a charged Titan | Tap Launch in the middle or press Space |
| Pick a perk or gear | Tap a card or press 1, 2 or 3 |
| Reroll or skip gear | Tap the arrow beside a card or press Q, W or E. Tap Skip or press S |
| Pause or resume | Pause button, Escape, or P |
| Toggle fullscreen | Tap the expand icon beside Play or Fullscreen in the pause menu |
| Look up guns, powers, perks and sets | Tap **?** on the start screen, or Guide in the pause menu |
| Go back to the start screen | Home in the pause menu or after a run. Leaving mid-run doesn't submit your time |
| Toggle sound | Speaker button or M |
| View global scores online | Tap the trophy beside Play or the leaderboard after a run |

On a phone, slide your left thumb across **Move** to cover the whole bridge. Keep it down and tap powers with your other thumb. You can also steer directly on the field. Swiping across a button won't spend a power.

If Safari on iPhone keeps the address bar visible, open [Mob Tide](https://davidhu.io/mob-tide/) and choose **Share → Add to Home Screen**. Turn on **Open as Web App** if shown, tap **Add**, then launch the game from its icon. [Apple's instructions](https://support.apple.com/guide/iphone/bookmark-a-website-iph42ab2f3a7/ios)

A second row forms at five soldiers and a third at eleven. Everyone fires straight up automatically. Moving the squad changes where the next shots start. Rounds already in flight stay in their original lanes.

The skull counts enemies defeated by the squad, powers and Titan during this run. Enemies that breach the line, get washed away or disappear during recovery give no kills. Pause or finish to see your total. Game Over shows what beat you and your final gun. Open **Loadout** to see your troops, fire rate, gear and perks. Each new run starts at zero.

## Squad and sharing

Tap the shirt beside Play, or **My Squad** after a run, to choose a uniform color and starting gun. Colors and extra guns unlock by lasting 2:00, 3:00 or 4:00, beating Kings, or defeating enemies across all your runs. Unlocks don't add damage per second. Progress stays in your browser.

**Share** on the game over screen opens your phone's share menu, or copies your result and a link on a computer.

## Global leaderboard

Completed online runs submit automatically. The leaderboard has two tabs. **Best time** shows the ten longest survival times. **Total kills** adds up the kills from all your runs, including ones you leave through Restart or Home. Both show your own rank. The **Sets** column shows an icon for each full gear set a player has completed. Each browser gets a random player ID and a public callsign such as Mako 001. Earlier submissions win exact ties. Kills count from version 36 on, and closing the page mid-run may lose that run's kills. Players with kills but no finished run appear as Rookie. Clearing site data or changing browsers starts a new identity.

The server checks each time against a single-use start recorded before play, and ignores kill counts too high for the run's length. This is a casual leaderboard. The browser still runs the simulation. Offline runs and failed submissions stay local.

After your first ranked run, open the leaderboard to pick a name. Names are 3 to 12 letters, numbers, single spaces, hyphens or underscores. Each belongs to one browser. Capitals, separators and lookalike characters don't make a name different, so nobody else can take `DAV1D` while you hold `David`. Changing your name frees the old one. Generated callsigns and offensive words are unavailable. There are no accounts, so a name can't be moved to another browser or recovered after clearing site data.

To hide a name, add it to `blockedNames` in [worker.js](worker.js) and push to `main`. That player's callsign shows instead.

The hosted page uses the shared [Google Analytics script](https://davidhu.io/analytics.js). The `mob_tide_run_end` event records the reason (breach, restart, home or page exit), survival time, wave, breaching enemy, squad size, fire rate, permanent weapon and level, total kills, Kings defeated, and whether a boss fight or steel crate was active. Page exits are best effort. The event omits leaderboard identifiers. Offline and local development builds omit analytics.

## Powers

Each run starts with two empty slots. Powers arrive as a pair of winged pods with their contents showing. **Fly into one and the other disappears.** A new pair comes about every seven seconds while you have a free slot, but never while a gate choice is still open. If both slots are full, the next pair waits until you use one.

The first two pairs each offer one fire power against one water or ice power, so you can always build a steam combo early. A pair never offers a power you're already holding.

You can save a power or use both slots together. Each power has its own timer and frees its slot when it ends. The five-second King countdown helps you decide when to save one. Try Gatling with Flamer for rapid bursts of flame, or Split with Lance for two piercing columns.

**Steam combo** — Hit the same enemy with fire and either water or ice within two seconds, in any order. Lightning doesn't react. The second hit and all follow-up attacks deal **double damage** to that enemy for 1.5 seconds. A steam burst also hits nearby enemies. Look for the element icons on your powers and weapon.

- **Fire** comes from Flamer, Overdrive, Airstrike, Mines, Rockets and Nova.
- **Water** comes from Vortex, Sentry and Tidal.
- **Ice** comes from Freeze and Frost.
- **Lightning** comes from Tesla.

Two or more pieces of fire, water or ice gear add that element to your hits too.

Try pulling a crowd into a Vortex before firing Flamer down that lane. Against a King, use Freeze and Airstrike together, then keep your squad aimed at the **2×** marker.

| Item | Duration | Effect |
| --- | --- | --- |
| Sentry | 7s | Drop a turret in your current lane. It keeps firing at enemies and crates while you move away. |
| Vortex | 4s | Pull nearby enemies toward your lane and slow them down. Kings resist the pull. |
| Mines | Up to 6s | Lay five traps across the bridge. Each explodes once when an enemy steps on it. |
| Flamer | 4s | Burn through crowds on the near half of the bridge. Your permanent weapon returns when the flames stop. |
| Gatling | 4s | Swap to rapid-fire guns. Your current weapon returns afterward, including any upgrades collected during the burst. |
| Freeze | 3s | Stop enemies in place while the squad keeps firing. Gates and crates keep moving. |
| Airstrike | One pass | Bomb the bridge in five rows from the blue line outward. Bombs hit enemies only. |
| Split | 8s | Cover both flanks and fire 35% faster. Enemies can slip through the gap. |
| Lance | 8s | Each round pierces for two extra damage in a tight column. Aim precisely to cover both sides. |
| Overdrive | 8s | Fire three two-second bursts at triple speed with a one-second jam between bursts. |

A red marker flags the next enemy within a second of crossing. Watch for a tight shield column followed by a wide line and a rush down both rails.

## Elemental sets

Beat the King at 0:35 and every 40 seconds after that, or break a steel crate, to choose one of three gear pieces. You can skip a gear-only offer. The game waits at least six seconds of play between reward screens. A crate still upgrades your weapon immediately.

When you beat the first King, pick **one** of three cards from a single screen. You get one perk and two gear options. If you're hurt, a heart replaces one gear option. Only gear cards can be rerolled.

You have five slots: helm, vest, gloves, boots and a rarer crest. Each holds one piece in one element for the whole run. A piece in a filled slot replaces what's there, and the card says so. Picking the piece you already wear raises its level instead, up to three. From two matching pieces on, gear never replaces part of your biggest set.

| Slot | Level 1 / 2 / 3 | Element bonus |
| --- | --- | --- |
| Helm | +10 / 15 / 20% fire rate | Doubled with a gun of its element |
| Vest | 15 / 20 / 25% wider shots | Doubled with a gun of its element |
| Gloves | +15 / 20 / 25% damage | Doubled with a gun of its element |
| Boots | 10 / 15 / 20% chance to block a breach | A block burns, throws back, freezes or strikes the crowd |
| Crest | Powers last 20 / 30 / 40% longer | Doubled for powers of its element |

You start each run with **three rerolls**. Each swaps one card for another you haven't seen in that choice, with better odds of fitting your set. A card that completes a set glows.

Watch for a **Treasure Goblin** carrying a gold chest after the fourth and eighth King fights. Each replaces a red gate when there's room for the chase. Track it with your guns for up to five seconds. Defeating it banks one extra reroll immediately. Your shots keep going through it, and you lose no hearts if it escapes.

The slots sit on the left edge on narrow screens and beside the info bar on wide ones. Their border lights up once that element has a bonus.

| Set | 2 pieces | 3 pieces | 4 pieces | All 5 |
| --- | --- | --- | --- | --- |
| Fire | Hits burn | Burning enemies explode when beaten | Titan leaves a burning trail and explodes when its timer ends | **Inferno** sweeps the bridge with fire every 5 seconds |
| Water | Hits push enemies back | Pushed enemies take 25% more damage | Titan charges straight up a lane, pushing enemies back | **Tsunami** throws the crowd back every 7 seconds |
| Ice | Hits slow enemies | Hits sometimes freeze them | Titan freezes nearby enemies on contact, up to once every 1.2 seconds | **Absolute Zero** freezes everything every 8 seconds |
| Lightning | Hits arc to one enemy | Arcs hit three and reach further | Titan arcs to as many as six more enemies on contact, once every 1.2 seconds at most | **Thunderstorm** strikes constantly from above |

Bonuses stack. The fourth piece marks the Launch button with your element. Every Titan you launch from then on keeps that bonus, even after you collect the fifth piece. Kings can't be pushed and freeze for half as long. A full set recolors your squad for the rest of the run. After that, gear choices only offer upgrades.

Each step makes the next matching piece a rarer find. Two smaller sets are the safer bet. Fire with water or ice makes steam on its own. The guide's Sets tab counts the sets you've completed in this browser.

## Perks

The first King offers a perk alongside gear. The Kings at 0:55 and every 40 seconds after that offer three perks. If you've lost a heart, the third card is a **new heart** instead, so you either heal or get stronger. The game pauses while you pick. You only get the choice if you beat the King. Perks last for the whole run and most can be picked more than once.

| Perk | Effect | Most |
| --- | --- | --- |
| Barricade | Blocks one breach, then breaks. It can be offered again afterward. | 1 |
| Slow tide | Enemies walk 8% slower. | 3 |
| Powder kegs | Shield guards explode when beaten. Each pick makes the blast bigger and stronger. | 3 |
| Big Titan | Titans last 1 second longer. | 3 |
| Long fuse | Powers last 35% longer. Airstrike is still one pass. | 3 |
| High pressure | Steam damage goes from 2× to 3×, then 4×. | 2 |
| Supply line | Power pods arrive two seconds sooner. | 2 |
| Last stand | +60% fire rate while you're down to one heart. | 2 |

Pause to see the perks and gear you have.

## Late game

Crowds stop growing at about 2:20. From then on enemies get tougher instead. Runners wear dark armor until they're one hit from defeat, and more of each group carries a shield. From about 2:35 their health also compounds, so most runs end between three and five minutes.

## Upgrades

Upgrades come in pairs. **Take one and the other disappears.** The **OR** marker shows while both are open. Three offers repeat:

1. **Gun or power** — A new weapon on one side and either troops or fire rate on the other. Arrives at the start and after every other King.
2. **Troops or fire rate** — Arrives five seconds before the next King.
3. **Safe or steel** — Arrives after the other Kings. A gate with troops or fire rate reaches you first. Take it and the steel crate disappears. Let it pass and keep shooting to break the crate for **two weapon levels**. You have about 12 seconds from when the crate appears. Run out of time and you get nothing.

- **Gate** — Touch any part with any soldier. The PASS sign turns yellow when a soldier is lined up. You can still catch a gate with the back row after it passes the blue line. Bullets pass straight through. Lean toward the side you want. A squad in the middle takes neither, however wide it is.
- **Steel crate** — Land 150 shots for levels 0–1, 300 for levels 2–4, and 600 for level 5 and beyond. Each projectile counts once, regardless of damage. Breaking the crate also offers a gear choice, closes the gate if it's still open and pushes enemies back. Gatling, Overdrive and Twin all help.
- **Red DODGE gate** — These can appear between offers after the second King fight. If any soldier touches one, lose one soldier or 15 percentage points of fire rate, as marked. You always keep at least three soldiers and 100% fire rate.

- **Gold DEAL gate** — From about 0:45, a deal sometimes replaces the second gate in the first two kinds of offer. It pays more than a plain gate and costs what's marked in red:
  - **+2 levels** for four troops. Needs at least eight.
  - **+5 troops** for one weapon level. Needs level 2 or higher and room for five.
  - **+100% fire rate** for 20 seconds, even past the limit, then 30% less than you started with. Needs at least 130%.

The opening pair is always Twin or troops. The sides are random every time.

Troop gates add two soldiers, up to 25. Fire rate gates raise both firing frequency and projectile speed by 30% of base, up to 300% total. Once one of them is full, its gates stop appearing and the other takes their place. When both are full, a gate stands alone unless a deal fills the other side.

Each weapon pickup replaces the whole squad's gun, including for future recruits. Shots already in flight keep their original effects. All starters have the same base damage per second. Levels 2 and 4 each have two possible weapons. The game picks one for each level when the run starts. Pause to see the next upgrade.

| Level | Weapon | Effect |
| --- | --- | --- |
| 0 | Rifle | Each soldier fires one round straight ahead |
| 0 | Burst | Fire three rounds in quick succession, then reload |
| 0 | Bolt | Fire slower bolts that pierce up to two points of enemy health |
| 0 | Dart | Fire fast, thin rounds. Unlock it by lasting 3:00 |
| 0 | Cannon | Fire slow, wide rounds that pierce up to four points of enemy health. Unlock it by beating 10 Kings in total |
| 1 | Twin | Fire two parallel rounds per shot |
| 2 | Saw | Cut a wide path through up to three points of enemy health |
| 2 | Frost | Pierce for three damage and slow nearby enemies by half for 1.2 seconds on the first hit |
| 3 | Rockets | Deal four damage on impact and one to nearby enemies |
| 4 | Laser | Fire fast beams that pierce up to four points of enemy health |
| 4 | Sonic | Fire a wave that widens as it travels and pierces for five damage |
| 5 | Tesla | Deal six damage and arc to up to three more enemies for two each |
| 6 | Nova | Fire piercing plasma for eight damage and blast nearby enemies for two each |
| 7 | Quake | Pierce for ten damage. Once every 1.2 seconds, a hit sends a shockwave across the bridge for four more damage |
| 8–9 | Rail | Fire fast rounds that pierce for eleven damage. Shield guards and Kings take double |
| 8–9 | Tidal | Pierce for nine damage. The first hit shoves nearby enemies back up the bridge. Kings hold their ground |
| 10+ | Mixed | Tesla, Nova, Quake, Rail or Tidal, but never the gun you're holding |

Rail and Tidal arrive in random order. Each level past Quake adds two damage to whichever gun you hold, plus one to Tesla's arcs, Nova's blast and Quake's shockwave.

## Survival

Hitting enemies charges your Titan. Its tile turns gold when it's ready, and you can launch during a jam. Every Titan fights for **3 seconds**, plus 1 second per Big Titan pick, up to 6 seconds. The launch button counts down while it fights. Hits never shorten its time. If it reaches the far end early, it holds that position. Charging pauses while a Titan fights. Once its timer ends, your hits start filling the meter again.

After a breach, a shockwave pushes enemies back and a shield protects the line for two seconds. The cyan bar shows the time remaining.

The opening rush sends 60 enemies in two packs, a wide front or a center column with flanking squads. Reinforcements start after 3.5 seconds in groups of 20. The attacks shuffle, with a rush down both rails every fifth group. Waves last ten seconds. Enemy growth slows from 0:40 to 2:00, then accelerates.

Kings arrive at 0:15 and every 20 seconds after that. Reinforcements stop during the fight. Once the last King falls or crosses the line, the crowd clears and a 4.5-second **REST** countdown begins. Use the break to pick your next upgrade. Reinforcements return gradually over the next five seconds. Kings that don't offer a choice restore one heart each, including both Twin Kings. A King that gets past you gives nothing.

The first four Kings always come in the same order: Tide King, Royal Guard, Fire Rush and Twin Kings. The next three arrive in random order from 1:35. After that, any of them except the Tide King can return.

- **Ward King** — Enemies inside his shield take about a third of the damage. Bring him to half health to break it.
- **Storm King** — Dashes to the other lane every 2.2 seconds. Yellow arrows show where he's going.
- **Gate King** — Hides behind a barred gate marked with troops, fire rate or a gun. Break the gate to win what it shows, then beat him.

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

[Deploy Mob Tide](.github/workflows/deploy.yml) runs on pushes to `main` or by manual dispatch on `main`. It deploys the Cloudflare Worker at `mob-tide.davidhu.workers.dev` using the repository secrets `CLOUDFLARE_ACCOUNT_ID` and `CLOUDFLARE_API_TOKEN`. A SQLite-backed Durable Object keeps the global standings. The version under Play is the deploy workflow's run number, and reads `dev` locally. Once the Worker deploys, GitHub Pages publishes the game, web app manifest, icons and font license.

### Reset best times

In [worker.js](worker.js), raise `season` by one and push to `main`. Best times start empty. Players keep their names, total kills and set icons. Setting the old number restores the old times. Browser bests stay local. Runs started before the switch can only save locally.
