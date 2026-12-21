# Mob Tide

Open [index.html](index.html) in a browser to play. Everything runs offline with no installation or build step.

Defend the blue line for as long as you can. Three breaches end the run. Your squad, fire rate and weapon levels carry over to every retry. The game saves each upgrade immediately in the current browser's local storage, along with your best time and sound preference. If storage is blocked, upgrades last until you close or reload the page.

| Action | Controls |
| --- | --- |
| Start or retry | Play, Play Again, or Enter |
| Move the squad | Move the mouse, drag, press A/D, or use the arrow keys |
| Choose a tactic | Tap its button, press Q or E, or hold against the matching edge for 0.65 seconds |
| Launch a charged Titan | Tap Launch in the middle or press Space |
| Pause or resume | Pause button, Escape, or P |
| Toggle sound | Speaker button or M |

Your first squad has three riflemen. A second row forms at five soldiers and a third at eleven. Everyone fires straight up automatically. Moving the squad changes where the next shots start. Rounds already in flight stay in their original lanes.

## Squad tactics

Choose either tactic when you need it or stay in your normal formation. Each choice locks you in for eight seconds. When the timer runs out, the squad regroups and a different tactic replaces the one you used. A quick sweep or mouse hover at the edge won't commit you.

| Tactic | Advantage | Risk |
| --- | --- | --- |
| Split | Two groups cover both flanks and fire 35% faster | Enemies can slip through the gap between them |
| Lance | Each round pierces for two extra damage in a tight column | You have to aim precisely to catch enemies on both sides |
| Overdrive | Three bursts at triple fire rate, each lasting two seconds | Guns jam for one second between bursts. Save a charged Titan to cover a jam |

A red marker flags the next enemy within a second of crossing. Watch for a tight shield column followed by a wide line and a rush down both rails.

## Permanent upgrades

A gate and a crate arrive at the start of a run and every 12 seconds after that. You can collect both by breaking the crate first, then sliding into the gate.

- **Gate** — Touch any part of the gate with any soldier to collect its reward once. The PASS sign turns yellow when a soldier is lined up. You can still catch the gate with the back row after it passes the blue line. Bullets pass straight through.
- **Crate** — Shoot the gold crate until its health reaches zero. You get the reward immediately. An intact crate that reaches the blue line expires.

Both offer the same kinds of upgrades. Your squad shares all the weapons you've unlocked. Picking up a weapon again raises its level and makes it fire faster. Each doubling of its level adds another 10% of its base fire rate before the squad-wide bonus.

| Reward | Effect |
| --- | --- |
| +2 troops | Two more soldiers join and fire, up to 15 total |
| +15% fire rate | Increase firing frequency and projectile speed by 15% of base, up to 160% |
| Twin | Fire two parallel rounds from each gun |
| Laser | Pierce up to three points of enemy health per shot |
| Rockets | Hit a target for two damage and blast nearby enemies for one each |

## Survival

Hitting enemies charges your Titan. Launch it to clear a path through the crowd. Larger, better-equipped squads need more hits to charge it.

The squad you start with sets the opening difficulty. Upgrades collected during a run count toward difficulty on your next run. A fresh squad faces groups of 20 enemies after the opening rush. Each 10-second wave adds four enemies per group. Reinforcements arrive faster, with larger surges every fifth group.

Watch both sides of the bridge. Each surge sends charging guards down both rails. Shields block rocket splash, so aim directly at guards. Regular guards and kings charge at half health. Sprinters flank the kings. The scenery changes every 20 seconds. Later encounters add escorts and twin kings.

The game uses Canvas 2D and Web Audio. The embedded Lilita One typeface is distributed under the [SIL Open Font License](FONT-LICENSE.txt).
