# 0ni design brief and status

What was asked for, gathered from the design conversation, and how far 0ni meets it.
"Gap" says what is missing or only on the surface.

## Core identity

| Decision | Asked for | Gap before this pass |
|---|---|---|
| World scale | Vast: the world feels far larger than what you can see | Far structures existed, but faded into a dark sky instead of receding into haze, so depth read as "dark", not "far" |
| Identity | Cold. References: misty grey-blue void, floating stone blocks, brutalist concrete planes, light through openings | The look was a warm purple-blue nebula with sparkling stars: space, not a cold void |
| Movement | Teleport: spatial jumps | Double-tap teleport existed but jumped into empty air, with nothing to stand on |
| Purpose | Not a game. No predetermined purpose. Wandering, even doing nothing, is valid | No way to simply watch; the interface never gets out of the way |

## Rules of the space

| Rule | Asked for | Gap before this pass |
|---|---|---|
| Expansion | Selecting an object makes it the entrance to its own environment; a new environment unfolds from it; the outer space stays faintly visible | The view shattered from the tap point, but the object itself never expanded; leaving did not collapse back into it |
| Transition | 01 the view breaks, 02 surroundings distort and lose definition, 03 the destination materialises around you. Reality shifts; you do not travel. No portal, no tunnel | Present, but the distortion was only a blur |
| Arrangement vs. environment | Your objects and groups stay exactly where you put them. The outer environment shifts around you: distant structures move, the world subtly reconfigures | Not built: the environment was completely static |
| Platforms | Temporary physical realities: flat, fractured, asymmetric, partly ghostlike | Platforms existed only as scenery; nothing temporary about them |
| Positions | Fixed by default, optional autonomous behaviour | Not built |
| Reality has its own rules | Gravity varies, distance behaves unpredictably, surfaces in several states, larger inside than outside, objects persist/disappear/transform, you can create your own rules | Not built |

## What you do there

| Activity | Asked for | Gap before this pass |
|---|---|---|
| Play music | Yes, with a visible, three-dimensional player | Generated score, own tracks, Spotify and a ring player: built. The player's controls were a flat label |
| Files | Add, delete, move and store files | Add and delete worked. Moving between spaces was missing. Storage could be evicted by the browser and showed no usage |
| Documents | Everything three-dimensional; a PDF looks 3D but stays readable | Panels in perspective: built. They appeared in front of you instead of unfolding from their object, and had no depth |
| Build and create | Shape the space yourself | Not built: only notes, spaces and collections |
| Observe | Watch the space | Not built |

## Now

What this pass changed, against the gaps above.

| Area | Now |
|---|---|
| Rendering | The world draws on the GPU (WebGL2) with multisampling, aerial haze, a low mist and drifting dust. Older devices, or `?flat`, keep the original canvas renderer. Resolution adapts to hold the frame rate |
| Scale | Contrast drops into haze within a few hundred metres, and silhouettes stand thousands of metres out. Near cells are thinner, so you see far |
| Identity | Four atmospheres: Void (default: cold grey-blue mist), Concrete (pale brutalist fog), Abyss (dark, light from above) and Origin (the original nebula). Every space has its own tint and light direction |
| Expansion | Entering breaks the view into glass from the object itself. The shards distort and blur, then the new space materialises around you, piece by piece, out of the mist. Leaving collapses the view back into the object you came from |
| Outer space | The space you came from stays faintly visible through the membrane: its structures as shadow, and its objects as points of light |
| Environment shift | Distant structures drift and turn while your arrangement stays exactly as placed. From time to time one far structure dissolves and returns reconfigured. Rule: Still, Shifting or Restless |
| Platforms | A teleport onto a surface stands you on it. A teleport into open air forms a fractured, half-ghostly platform under you, which dissolves once you leave |
| Rules | A Rules panel per space: atmosphere, environment, gravity (none, falling, rising), distance (true, stretched, folded), surfaces (solid, ghost, unstable) and objects (fixed, drifting, orbiting, fading). Rules are kept with your universe |
| Larger inside | Each space is a whole world, with its own signature structures inside a small object |
| Files | Drag an object onto a space to move it inside. Use "Move to…" for any space, and Move or Remove for a selection of several. Storage is made persistent once you open your universe, and the Add menu shows the space used |
| Build | Slabs, platforms, rings, arches, stairs, spires, monoliths and shard fields. You can place, drag, turn, scale, copy and remove them, and they are kept with the space |
| Observe | Press the eye button (or O): the interface fades and the view drifts on its own, steering around structures, while the music plays on. Any touch returns |
| Documents | A document unfolds out of its object as a thick panel hinged in space, readable while you look around, and folds back into the object when closed. The player's controls are a tilted plate in space |
