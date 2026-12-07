// Game development lexicon. Each concept is one Noul question; aliases are other names for the same idea.
// Semantic definitions and criteria only. No keyword trigger lists.

const GAME_FEEL = [
  {
    id: "coyote_time", term: "Coyote time", aliases: ["Ledge forgiveness"], domain: "Game Feel",
    definition: "Let the player still jump for a few frames after running off a ledge, so late inputs feel fair instead of punishing.",
    when: "Players swear they pressed jump on time but fell anyway because they had just left the platform.",
    trueCriteria: "User says jumps feel unfair, missed, or unresponsive near platform edges, or wants platforming to feel more forgiving.",
    falseCriteria: "User is not building jumping or platforming controls.",
    related: ["Input buffering", "Variable jump height", "Corner correction"]
  },
  {
    id: "input_buffering", term: "Input buffering", aliases: ["Jump buffering"], domain: "Game Feel",
    definition: "Remember a button press for a short window and execute it as soon as the action becomes possible, such as a jump pressed just before landing.",
    when: "Presses made a few frames too early, before landing or before an attack ends, are silently dropped.",
    trueCriteria: "User says the game ignores or eats button presses, controls feel unresponsive, or early inputs do not register.",
    falseCriteria: "User is not dealing with player input timing in a game.",
    related: ["Coyote time", "Animation cancelling", "Input-to-photon latency"]
  },
  {
    id: "hitstop", term: "Hitstop", aliases: ["Hit pause", "Impact frames"], domain: "Game Feel",
    definition: "Freeze or slow both attacker and target for a few frames on impact, often with a flash frame, so hits read as powerful.",
    when: "Attacks connect but feel weightless, like swinging through air.",
    trueCriteria: "User wants hits, attacks, or impacts in a game to feel more powerful, crunchy, or satisfying.",
    falseCriteria: "User is not working on combat or impact feedback in a game.",
    related: ["Screen shake (trauma)", "Juice", "Weight and heft"]
  },
  {
    id: "screen_shake", term: "Screen shake (trauma)", aliases: ["Camera shake", "Trauma-based shake"], domain: "Game Feel",
    definition: "Shake the camera from a decaying trauma value using smooth noise, so explosions and hits land with physical punch without causing nausea.",
    when: "Explosions and big hits feel flat, or existing shake feels random, jittery, or sickening.",
    trueCriteria: "User wants explosions, impacts, or big moments in a game to feel more intense, or their camera shake feels bad.",
    falseCriteria: "User is not working on camera feedback for game events.",
    related: ["Hitstop", "Juice", "Camera damping"]
  },
  {
    id: "camera_look_ahead", term: "Camera look-ahead", aliases: ["Camera lead"], domain: "Game Feel",
    definition: "Offset the camera toward where the player is moving or aiming so they can see what is coming instead of what they passed.",
    when: "Fast-moving players keep running into hazards they could not see because the camera is centered on them.",
    trueCriteria: "User says players cannot see ahead, the camera feels too tight or centered, or fast movement needs better camera framing.",
    falseCriteria: "User is not working on a game camera.",
    related: ["Camera damping", "Screen shake (trauma)"]
  },
  {
    id: "camera_damping", term: "Camera damping", aliases: ["Camera smoothing", "Camera lag"], domain: "Game Feel",
    definition: "Have the camera follow its target with smoothed, frame-rate-independent easing and dead zones instead of locking rigidly to it.",
    when: "The camera feels jittery, snaps abruptly, or makes players motion sick.",
    trueCriteria: "User says their game camera is jittery, jerky, too stiff, or nauseating, or wants smoother camera follow.",
    falseCriteria: "User is not working on a game camera.",
    related: ["Camera look-ahead", "Easing curves", "Delta time"]
  },
  {
    id: "acceleration_curves", term: "Acceleration and friction curves", aliases: ["Acceleration curves", "Deceleration curves", "Friction curves"], domain: "Game Feel",
    definition: "Tune how quickly a character reaches top speed and stops, separately on ground and in air, to define how movement feels.",
    when: "Movement feels slippery like ice, or stiff and robotic because speed changes instantly.",
    trueCriteria: "User says character movement feels slippery, floaty, sluggish, stiff, or unresponsive and wants it to feel better.",
    falseCriteria: "User is not tuning character movement in a game.",
    related: ["Air control", "Momentum preservation", "Weight and heft"]
  },
  {
    id: "air_control", term: "Air control", domain: "Game Feel",
    definition: "Decide how much the player can steer while airborne, trading realism for responsiveness.",
    when: "Players feel locked into bad jumps, or can change direction so freely mid-air that jumps feel weightless.",
    trueCriteria: "User wants to adjust how much players can steer during jumps, or jumps feel uncontrollable or too floaty.",
    falseCriteria: "User is not building jumping or aerial movement.",
    related: ["Acceleration and friction curves", "Jump gravity modulation"]
  },
  {
    id: "variable_jump_height", term: "Variable jump height", aliases: ["Jump cut"], domain: "Game Feel",
    definition: "Cut upward velocity when the jump button is released early, so tapping gives a short hop and holding gives a full jump.",
    when: "Every jump is the same height, so players cannot make small precise hops.",
    trueCriteria: "User wants jump height to depend on how long the button is held, or wants more precise jumping control.",
    falseCriteria: "User is not building jumping controls.",
    related: ["Jump gravity modulation", "Coyote time"]
  },
  {
    id: "jump_gravity_modulation", term: "Jump gravity modulation", aliases: ["Apex hang", "Fast fall", "Fall multiplier"], domain: "Game Feel",
    definition: "Use lower gravity near the top of a jump and stronger gravity when falling, so jumps feel snappy instead of floaty.",
    when: "Jumps feel like moon gravity, floaty, or slow to come down.",
    trueCriteria: "User says jumps feel floaty, slow, unnatural, or wants snappier, more satisfying jump arcs.",
    falseCriteria: "User is not building jumping or falling movement.",
    related: ["Variable jump height", "Air control"]
  },
  {
    id: "corner_correction", term: "Corner correction", aliases: ["Corner nudging"], domain: "Game Feel",
    definition: "Nudge the player a few pixels sideways when they clip the corner of a ceiling or ledge, instead of stopping them dead.",
    when: "Jumps are cancelled because the player's head barely grazed the edge of a block.",
    trueCriteria: "User says the player gets stuck on edges, corners, or ceilings when jumping, or collisions feel unfair by a pixel.",
    falseCriteria: "User is not dealing with player collisions against level geometry.",
    related: ["Coyote time", "Collision detection"]
  },
  {
    id: "step_offset", term: "Step offset", aliases: ["Step-up"], domain: "Game Feel",
    definition: "Let a character controller automatically climb small ledges such as stairs and curbs instead of being blocked by them.",
    when: "Characters get stuck on stairs, small rocks, or tiny bumps in the floor.",
    trueCriteria: "User says characters get stuck on stairs, small bumps, or curbs, or walking over uneven ground is clunky.",
    falseCriteria: "User is not building character movement over level geometry.",
    related: ["Slope handling", "Collision detection"]
  },
  {
    id: "slope_handling", term: "Slope handling", aliases: ["Slope limit", "Ground snapping"], domain: "Game Feel",
    definition: "Keep characters glued to slopes at a consistent speed, define which angles are walkable, and avoid bouncing when going downhill.",
    when: "Characters bounce down ramps, slide off gentle hills, or move at odd speeds on slopes.",
    trueCriteria: "User says characters bounce, slide, launch, or move strangely on ramps, hills, or slopes.",
    falseCriteria: "User is not building character movement on sloped terrain.",
    related: ["Step offset", "Collision detection"]
  },
  {
    id: "animation_cancelling", term: "Animation cancelling", aliases: ["Cancel windows"], domain: "Game Feel",
    definition: "Allow specific frames of an animation to be interrupted by other actions, balancing responsiveness against commitment.",
    when: "Players feel trapped in long attack or reload animations and controls feel sluggish.",
    trueCriteria: "User says actions feel sluggish because animations must finish, or wants combat that feels responsive or combo-friendly.",
    falseCriteria: "User is not dealing with animation-driven actions in a game.",
    related: ["Input buffering", "Telegraphing"]
  },
  {
    id: "animation_principles", term: "Animation principles", aliases: ["Anticipation", "Follow-through", "Overshoot", "Squash and stretch"], domain: "Game Feel",
    definition: "Apply classic animation principles such as anticipation before an action, follow-through after it, overshoot, and squash and stretch.",
    when: "Characters and UI move correctly but look stiff, lifeless, or mechanical.",
    trueCriteria: "User wants game characters, objects, or effects to look more alive, cartoony, expressive, or less stiff.",
    falseCriteria: "User is not working on animation.",
    related: ["Easing curves", "Spring physics", "Juice"]
  },
  {
    id: "root_motion", term: "Root motion", domain: "Game Feel",
    definition: "Drive a character's movement from the animation itself rather than from code, so feet do not slide across the ground.",
    when: "Characters moonwalk or their feet slide because movement speed and animation do not match.",
    trueCriteria: "User says character feet slide or skate, or movement and animation do not match.",
    falseCriteria: "User is not dealing with animated characters moving through a world.",
    related: ["Motion matching", "Inverse kinematics (IK)"]
  },
  {
    id: "motion_matching", term: "Motion matching", domain: "Game Feel",
    definition: "Pick the best frame from a large motion-capture database each frame based on current pose and desired trajectory, replacing hand-built state machines.",
    when: "Character locomotion looks robotic, with visible pops between walk, run, and turn animations.",
    trueCriteria: "User wants realistic, fluid, AAA-quality character movement animation with natural transitions.",
    falseCriteria: "User is not working on character locomotion animation.",
    related: ["Root motion", "Inverse kinematics (IK)", "Procedural animation"]
  },
  {
    id: "inverse_kinematics", term: "Inverse kinematics (IK)", aliases: ["Foot planting", "Foot IK"], domain: "Game Feel",
    definition: "Solve joint angles backward from a target position, so feet plant on uneven ground and hands reach objects correctly.",
    when: "Feet float above stairs or sink into slopes, or hands miss the objects they grab.",
    trueCriteria: "User says character feet float or clip into uneven ground, or wants limbs to reach, grab, or touch things realistically.",
    falseCriteria: "User is not animating character limbs.",
    related: ["Procedural animation", "Root motion"]
  },
  {
    id: "procedural_animation", term: "Procedural animation", domain: "Game Feel",
    definition: "Generate motion in code from rules and physics, such as legs that step on their own, instead of playing only pre-made clips.",
    when: "Creatures with many legs or dynamic bodies are impossible to hand-animate for every situation.",
    trueCriteria: "User wants creatures or characters to animate dynamically and react to terrain or physics without hand-made animations.",
    falseCriteria: "User is not working on runtime animation.",
    related: ["Inverse kinematics (IK)", "Ragdoll physics", "Spring physics"]
  },
  {
    id: "ragdoll", term: "Ragdoll physics", aliases: ["Active ragdoll"], domain: "Game Feel",
    definition: "Simulate a character's body as connected rigid bodies, either limp on death or actively driven by motors to keep balance.",
    when: "Death animations look canned and repetitive, or characters do not react physically to hits and falls.",
    trueCriteria: "User wants characters to fall, tumble, or react to hits physically and believably.",
    falseCriteria: "User is not dealing with physical character reactions.",
    related: ["Procedural animation", "Inverse kinematics (IK)"]
  },
  {
    id: "juice", term: "Juice", aliases: ["Game juice", "Feedback layering"], domain: "Game Feel",
    definition: "Layer redundant feedback such as sound, particles, animation, shake, and haptics on every action so it feels satisfying.",
    when: "The game works but feels flat, quiet, and unsatisfying to play.",
    trueCriteria: "User says their game feels boring, flat, lifeless, or unsatisfying, or wants actions to feel more impactful or fun.",
    falseCriteria: "User is not working on how a game feels to play.",
    related: ["Hitstop", "Screen shake (trauma)", "Haptics", "Micro-interactions"]
  },
  {
    id: "haptics", term: "Haptics", aliases: ["Rumble", "Adaptive triggers"], domain: "Game Feel",
    definition: "Use controller vibration patterns and adaptive trigger resistance to make actions physically felt.",
    when: "Actions lack physical feedback on controller or phone, or rumble is a constant generic buzz.",
    trueCriteria: "User wants controller or phone vibration, rumble, or tactile feedback in a game.",
    falseCriteria: "User is not working on physical device feedback.",
    related: ["Juice", "Hitstop"]
  },
  {
    id: "aim_assist", term: "Aim assist", aliases: ["Aim magnetism", "Bullet magnetism", "Aim slowdown"], domain: "Game Feel",
    definition: "Subtly slow, pull, or bend aim toward targets on controllers and touch screens to offset their lower precision.",
    when: "Aiming with a gamepad or phone feels frustrating compared with a mouse.",
    trueCriteria: "User says aiming with a controller or touch screen feels hard or frustrating, or wants shooting to feel easier.",
    falseCriteria: "User is not building aiming or shooting mechanics.",
    related: ["Input dead zones and response curves", "Accessibility (WCAG / ARIA)"]
  },
  {
    id: "dead_zones", term: "Input dead zones and response curves", aliases: ["Dead zones", "Response curves", "Sensitivity curves", "Turn rate"], domain: "Game Feel",
    definition: "Ignore tiny stick drift and map stick or mouse input through tuned curves so small motions are precise and large ones are fast.",
    when: "Characters drift on their own, or the camera is either too twitchy or too slow to turn.",
    trueCriteria: "User says joystick or camera controls feel twitchy, drifty, too sensitive, or too slow.",
    falseCriteria: "User is not working on analog stick or mouse input handling.",
    related: ["Aim assist", "Camera damping"]
  },
  {
    id: "telegraphing", term: "Telegraphing", aliases: ["Readability"], domain: "Game Feel",
    definition: "Signal upcoming enemy attacks and hazards clearly through wind-ups, sounds, and color, so players can read and react.",
    when: "Players feel enemies hit them out of nowhere and deaths feel cheap.",
    trueCriteria: "User says enemy attacks feel unfair, unreadable, or come out of nowhere, or players die without understanding why.",
    falseCriteria: "User is not designing enemy behavior or hazards.",
    related: ["Animation principles", "Behavior trees"]
  },
  {
    id: "weight_heft", term: "Weight and heft", aliases: ["Heft"], domain: "Game Feel",
    definition: "Convey mass through acceleration, recoil, animation timing, camera, and sound so heavy things feel heavy and light things feel light.",
    when: "A giant hammer feels the same as a dagger, or a big character moves like a small one.",
    trueCriteria: "User wants weapons, characters, or objects in a game to feel heavier, more solid, or more physical.",
    falseCriteria: "User is not working on game feel.",
    related: ["Acceleration and friction curves", "Hitstop", "Juice"]
  },
  {
    id: "momentum_preservation", term: "Momentum preservation", domain: "Game Feel",
    definition: "Carry velocity through jumps, slides, and landings instead of resetting it, rewarding skilled movement chains.",
    when: "Movement feels stop-start because each action kills the speed built up by the previous one.",
    trueCriteria: "User wants fast, flowing, skillful movement where speed carries over between moves.",
    falseCriteria: "User is not tuning character movement.",
    related: ["Acceleration and friction curves", "Air control"]
  }
];

const GAME_SYSTEMS = [
  {
    id: "fixed_timestep", term: "Fixed timestep game loop", aliases: ["Fixed timestep", "Accumulator loop"], domain: "Game Systems",
    definition: "Advance physics and game logic in constant time steps (e.g. 1/60 s) using an accumulator, while rendering as often as the display allows.",
    when: "Physics behaves differently on fast and slow machines, objects tunnel through walls at low frame rates, or replays drift.",
    trueCriteria: "User is making a game and wants physics or gameplay to behave the same on every machine or frame rate, or wants a stable game loop.",
    falseCriteria: "User is not building a game or real-time simulation loop.",
    related: ["Delta time", "Interpolation", "Deterministic simulation"]
  },
  {
    id: "delta_time", term: "Delta time", domain: "Game Systems",
    definition: "Scale movement and animation by the time elapsed since the last frame so speed stays the same regardless of frame rate.",
    when: "A character moves faster on a 144Hz monitor than on a 60Hz one, or the game slows down when frames drop.",
    trueCriteria: "User says game objects, characters, or animations move at different speeds depending on frame rate or device speed.",
    falseCriteria: "User is not dealing with frame-rate-dependent movement in a game or animation loop.",
    related: ["Fixed timestep game loop", "Frame pacing"]
  },
  {
    id: "entity_component_system", term: "Entity Component System (ECS)", domain: "Game Systems",
    definition: "Model game objects as plain IDs with data-only components, processed in bulk by systems, instead of deep class inheritance trees.",
    when: "Game object classes become tangled inheritance hierarchies, or updating thousands of entities each frame is slow.",
    trueCriteria: "User wants to organize game objects, characters, or enemies more cleanly, avoid messy inheritance, or update many game entities efficiently.",
    falseCriteria: "User is not structuring game objects or simulation entities.",
    related: ["Data-oriented design", "Object pooling", "Separation of concerns"]
  },
  {
    id: "collision_detection", term: "Collision detection", aliases: ["Broad phase / narrow phase"], domain: "Game Systems",
    definition: "Detect when game shapes overlap using bounding volumes, a cheap broad phase, and a precise narrow phase, then resolve the contact.",
    when: "Players walk through walls, bullets miss targets they visibly hit, or objects get stuck inside each other.",
    trueCriteria: "User wants game objects to hit, block, bump into, or react to each other, or objects pass through walls or each other.",
    falseCriteria: "User is not dealing with objects touching or overlapping in a game or physics simulation.",
    related: ["Spatial partitioning", "Fixed timestep game loop", "Corner correction"]
  },
  {
    id: "spatial_partitioning", term: "Spatial partitioning", aliases: ["Quadtree", "Octree", "Spatial hashing", "Uniform grid"], domain: "Game Systems",
    definition: "Divide the world into grids, quadtrees, octrees, or BVHs so the game only checks nearby objects instead of every pair.",
    when: "Collision checks, neighbor searches, or visibility tests slow to a crawl as the number of objects grows.",
    trueCriteria: "User's game or simulation slows down with many objects, or wants fast lookups of nearby objects, enemies, or collisions.",
    falseCriteria: "User is not searching or colliding many objects in 2D or 3D space.",
    related: ["Collision detection", "Culling", "Interest management"]
  },
  {
    id: "pathfinding_astar", term: "Pathfinding (A*)", aliases: ["A*", "Navigation mesh (NavMesh)"], domain: "Game Systems",
    definition: "Find the shortest route across a grid or navigation mesh with the A* algorithm, guided by a distance heuristic.",
    when: "Enemies or units walk into walls, get stuck on corners, or cannot find their way to the player.",
    trueCriteria: "User wants game characters, enemies, NPCs, or units to move intelligently around obstacles to reach a target.",
    falseCriteria: "User is not dealing with characters or agents navigating a map.",
    related: ["Behavior trees", "Spatial partitioning"]
  },
  {
    id: "behavior_trees", term: "Behavior trees", domain: "Game Systems",
    definition: "Structure NPC decision-making as a tree of reusable conditions and actions instead of one large tangle of if-statements.",
    when: "Enemy AI logic grows into nested conditionals that are hard to extend, debug, or tune.",
    trueCriteria: "User wants smarter or more organized enemy, NPC, or game AI behavior that reacts to the player.",
    falseCriteria: "User is not designing decision logic for game characters or NPCs.",
    related: ["Explicit state machines", "Pathfinding (A*)", "Telegraphing"]
  },
  {
    id: "origin_rebasing", term: "Origin rebasing", aliases: ["Floating origin", "Large-world coordinates"], domain: "Game Systems",
    definition: "Shift the world back toward the origin as the player travels, or use double-precision coordinates, to avoid floating-point precision loss far from 0,0,0.",
    when: "Objects jitter, shake, or physics breaks down when the player travels far across a huge world.",
    trueCriteria: "User says things jitter or wobble far from the world center, or is building a very large open world or space game.",
    falseCriteria: "User is not dealing with very large game worlds.",
    related: ["Deterministic simulation", "Asset streaming"]
  }
];

const NETCODE = [
  {
    id: "client_side_prediction", term: "Client-side prediction", domain: "Multiplayer Netcode",
    definition: "Apply the player's input locally at once, then reconcile with the authoritative server state and correct smoothly when they disagree.",
    when: "Online multiplayer controls feel laggy because every move waits for a server round-trip.",
    trueCriteria: "User is building an online multiplayer game and wants controls to feel responsive despite network lag.",
    falseCriteria: "User is not building networked multiplayer gameplay.",
    related: ["Server reconciliation", "Entity interpolation", "Optimistic UI"]
  },
  {
    id: "server_reconciliation", term: "Server reconciliation", domain: "Multiplayer Netcode",
    definition: "When an authoritative server update arrives, rewind to it and replay the player's unacknowledged inputs, so mispredictions are corrected without rubber-banding.",
    when: "Players get yanked backward (rubber-banding) whenever the server corrects their predicted position.",
    trueCriteria: "User says players rubber-band, snap back, or teleport in an online game, or predicted movement disagrees with the server.",
    falseCriteria: "User is not building networked multiplayer movement.",
    related: ["Client-side prediction", "Authoritative server"]
  },
  {
    id: "entity_interpolation", term: "Entity interpolation", aliases: ["Snapshot interpolation"], domain: "Multiplayer Netcode",
    definition: "Render other players slightly in the past, smoothly blending between received server snapshots instead of snapping to each one.",
    when: "Other players and objects stutter or teleport around the screen in an online game.",
    trueCriteria: "User says other players, enemies, or objects look jittery, choppy, or teleport in an online multiplayer game.",
    falseCriteria: "User is not displaying remote entities in a networked game.",
    related: ["Dead reckoning", "Jitter buffer", "Lag compensation"]
  },
  {
    id: "dead_reckoning", term: "Dead reckoning", aliases: ["Extrapolation"], domain: "Multiplayer Netcode",
    definition: "Predict where a remote object is now from its last known position and velocity, correcting when the next update arrives.",
    when: "Vehicles or fast objects in an online game freeze or lag behind when packets are late.",
    trueCriteria: "User wants remote players or vehicles in an online game to keep moving smoothly when network updates are slow or lost.",
    falseCriteria: "User is not dealing with remote entity movement over a network.",
    related: ["Entity interpolation", "Client-side prediction"]
  },
  {
    id: "lag_compensation", term: "Lag compensation", aliases: ["Server-side rewind", "Hit rewind"], domain: "Multiplayer Netcode",
    definition: "Let the server rewind other players to where the shooter saw them, so hits register fairly for players with different pings.",
    when: "Players with high ping complain that shots that clearly hit on their screen do not count.",
    trueCriteria: "User wants fair hit detection in an online multiplayer game, or shots and actions do not register because of network delay.",
    falseCriteria: "User is not dealing with network latency in multiplayer gameplay.",
    related: ["Entity interpolation", "Authoritative server", "Collision detection"]
  },
  {
    id: "rollback_netcode", term: "Rollback netcode", aliases: ["GGPO-style rollback"], domain: "Multiplayer Netcode",
    definition: "Predict remote inputs, simulate ahead, and when real inputs arrive, roll back and resimulate the missed frames instantly.",
    when: "An online fighting or action game feels laggy or uses input delay that ruins tight timing.",
    trueCriteria: "User is building an online fighting game or precise competitive game and wants it to feel like local play despite lag.",
    falseCriteria: "User is not building latency-sensitive peer-to-peer or competitive multiplayer.",
    related: ["Deterministic simulation", "Client-side prediction", "Input buffering"]
  },
  {
    id: "authoritative_server", term: "Authoritative server", aliases: ["Server authority"], domain: "Multiplayer Netcode",
    definition: "Make the server the single source of truth for game state; clients send inputs and only display results.",
    when: "Clients disagree about what happened, or players can change their own health or position by tampering with the client.",
    trueCriteria: "User wants online players to see one consistent game state, or wants to stop players from manipulating their own game client.",
    falseCriteria: "User is not designing networked multiplayer architecture.",
    related: ["Cheat resistance", "Server reconciliation", "Tick rate"]
  },
  {
    id: "cheat_resistance", term: "Cheat resistance", aliases: ["Anti-cheat", "Server-side validation"], domain: "Multiplayer Netcode",
    definition: "Validate client actions on the server, hide information clients should not know, and detect impossible behavior such as speed hacks.",
    when: "Players use wallhacks, speed hacks, or modified clients to ruin matches.",
    trueCriteria: "User wants to stop cheating, hacking, or exploits in an online multiplayer game.",
    falseCriteria: "User is not dealing with untrusted players in an online game.",
    related: ["Authoritative server", "Interest management", "Input sanitization"]
  },
  {
    id: "tick_rate", term: "Tick rate", aliases: ["Simulation rate", "Send rate"], domain: "Multiplayer Netcode",
    definition: "Choose how many times per second the server simulates and sends updates, trading responsiveness against CPU and bandwidth.",
    when: "Hits feel imprecise and movement feels sluggish, or servers run out of CPU and bandwidth with many players.",
    trueCriteria: "User wants a more precise, responsive online game, or wants to balance server cost against update frequency.",
    falseCriteria: "User is not running a multiplayer game server.",
    related: ["Bandwidth budget", "Authoritative server", "Fixed timestep game loop"]
  },
  {
    id: "delta_compression", term: "Delta compression", aliases: ["Snapshot compression", "Delta encoding"], domain: "Multiplayer Netcode",
    definition: "Send only what changed since the last acknowledged snapshot, with quantized values, instead of the full game state every tick.",
    when: "Network traffic explodes as player and object counts grow.",
    trueCriteria: "User wants to reduce network bandwidth or packet size in an online game, or the game uses too much data.",
    falseCriteria: "User is not syncing game state over a network.",
    related: ["Bandwidth budget", "Interest management"]
  },
  {
    id: "interest_management", term: "Interest management", aliases: ["Relevancy", "Area of interest"], domain: "Multiplayer Netcode",
    definition: "Send each client only the entities near or relevant to them, cutting bandwidth and hiding information they should not have.",
    when: "Large multiplayer worlds or battle royales send every object to every player and saturate the network.",
    trueCriteria: "User is building a large multiplayer world, MMO, or battle royale and needs to scale network updates to many players.",
    falseCriteria: "User is not syncing large numbers of entities to many players.",
    related: ["Spatial partitioning", "Delta compression", "Cheat resistance"]
  },
  {
    id: "jitter_buffer", term: "Jitter buffer", domain: "Multiplayer Netcode",
    definition: "Hold incoming packets for a short adaptive delay so uneven network arrival times do not cause stutter.",
    when: "Online movement or voice chat stutters even though average ping is fine.",
    trueCriteria: "User says network updates or voice arrive unevenly and cause stutter or choppiness in an online game.",
    falseCriteria: "User is not processing real-time network streams.",
    related: ["Entity interpolation", "Clock synchronization"]
  },
  {
    id: "clock_sync", term: "Clock synchronization", domain: "Multiplayer Netcode",
    definition: "Estimate the offset between client and server clocks from round-trip times so both agree on which tick or moment an event happened.",
    when: "Timers, cooldowns, or rewinds disagree between client and server.",
    trueCriteria: "User needs clients and server in an online game to agree on time, ticks, timers, or event order.",
    falseCriteria: "User is not coordinating time across networked machines.",
    related: ["Jitter buffer", "Tick rate", "Lag compensation"]
  },
  {
    id: "bandwidth_budget", term: "Bandwidth budget", domain: "Multiplayer Netcode",
    definition: "Set a fixed bytes-per-second limit per client and prioritize the most important updates to fit inside it.",
    when: "Mobile or poor-connection players suffer lag spikes because the game sends more data than their link can carry.",
    trueCriteria: "User wants an online game to work on slow, mobile, or poor connections, or wants to control network usage.",
    falseCriteria: "User is not sending game data over a network.",
    related: ["Delta compression", "Interest management", "Tick rate"]
  },
  {
    id: "deterministic_simulation", term: "Deterministic simulation", aliases: ["Determinism", "Floating-point determinism", "Lockstep"], domain: "Multiplayer Netcode",
    definition: "Guarantee that the same inputs always produce exactly the same game state on every machine, including identical floating-point math.",
    when: "Lockstep games, replays, or rollback desync because machines compute slightly different results.",
    trueCriteria: "User needs replays, lockstep multiplayer, or rollback to stay in sync, or reports desyncs between players.",
    falseCriteria: "User is not relying on identical simulation across machines or runs.",
    related: ["Fixed timestep game loop", "Rollback netcode", "Pure functions"]
  }
];

const GAME_PERFORMANCE = [
  {
    id: "frame_budget", term: "Frame budget", aliases: ["Frame time budget"], domain: "Game Performance",
    definition: "Divide the time available per frame (16.6 ms at 60 fps, 8.3 ms at 120 fps) among systems such as gameplay, physics, rendering, and audio.",
    when: "No one knows which system is responsible when the game misses its target frame rate.",
    trueCriteria: "User wants their game to hit a steady 60 or 120 fps, or needs to know where frame time goes.",
    falseCriteria: "User is not optimizing a real-time game or renderer.",
    related: ["Profiling", "CPU-bound vs GPU-bound", "Frame pacing"]
  },
  {
    id: "percentile_frame_times", term: "Percentile frame times", aliases: ["1% lows", "p99 frame time", "Hitches", "Stutter"], domain: "Game Performance",
    definition: "Measure the slowest frames (p99, 1% lows) rather than average FPS, because occasional long hitches are what players feel.",
    when: "Average FPS looks fine but the game still feels stuttery.",
    trueCriteria: "User says the game stutters, hitches, or has random lag spikes even when average frame rate looks good.",
    falseCriteria: "User is not measuring real-time frame performance.",
    related: ["Frame budget", "Shader precompilation", "Allocation-free frames"]
  },
  {
    id: "cpu_gpu_bound", term: "CPU-bound vs GPU-bound", aliases: ["Bottleneck analysis", "Fill-rate-bound", "Bandwidth-bound"], domain: "Game Performance",
    definition: "Find which resource limits the frame, such as CPU, GPU shading, fill rate, or memory bandwidth, before optimizing anything.",
    when: "Optimizations make no difference because they target the wrong bottleneck.",
    trueCriteria: "User's game runs slowly and they do not know why, or optimizations are not improving frame rate.",
    falseCriteria: "User is not diagnosing real-time rendering performance.",
    related: ["Profiling", "Frame budget", "Overdraw"]
  },
  {
    id: "draw_calls", term: "Draw call reduction", aliases: ["Draw calls", "State changes"], domain: "Game Performance",
    definition: "Cut the number of separate draw submissions and pipeline state changes per frame, which are costly for the CPU and driver.",
    when: "Scenes with many small objects are CPU-bound in the renderer even though the GPU is idle.",
    trueCriteria: "User's game slows down with many objects on screen, or profiling shows rendering is limited by the CPU.",
    falseCriteria: "User is not working on rendering performance.",
    related: ["Instancing and batching", "Texture atlas", "GPU-driven rendering"]
  },
  {
    id: "instancing_batching", term: "Instancing and batching", aliases: ["GPU instancing", "Batching", "Static batching"], domain: "Game Performance",
    definition: "Draw many copies of the same mesh in one call (instancing), or merge objects that share materials (batching).",
    when: "Forests, crowds, bullets, or grass with thousands of copies tank the frame rate.",
    trueCriteria: "User wants to render thousands of trees, grass, crowds, or repeated objects efficiently.",
    falseCriteria: "User is not rendering many repeated objects.",
    related: ["Draw call reduction", "GPU-driven rendering", "Level of detail (LOD)"]
  },
  {
    id: "texture_atlas", term: "Texture atlas", aliases: ["Sprite sheet"], domain: "Game Performance",
    definition: "Pack many sprites or textures into one large image so the GPU can draw them in fewer draw calls with fewer texture switches.",
    when: "A 2D game with many sprites or UI icons has too many draw calls and low frame rates, especially on mobile.",
    trueCriteria: "User wants a game with many sprites, tiles, or images to render faster or use fewer draw calls.",
    falseCriteria: "User is not rendering many sprites or textures in a game or graphics engine.",
    related: ["Draw call reduction", "Instancing and batching"]
  },
  {
    id: "gpu_driven_rendering", term: "GPU-driven rendering", aliases: ["Indirect draws", "Multi-draw indirect"], domain: "Game Performance",
    definition: "Let compute shaders cull objects and build draw commands on the GPU, so the CPU no longer submits each object.",
    when: "Huge scenes with hundreds of thousands of objects are bottlenecked on CPU draw submission.",
    trueCriteria: "User wants to render enormous scenes with massive object counts in a modern engine.",
    falseCriteria: "User is not building an advanced rendering pipeline.",
    related: ["Draw call reduction", "Culling", "Async compute"]
  },
  {
    id: "level_of_detail", term: "Level of detail (LOD)", aliases: ["LOD"], domain: "Game Performance",
    definition: "Swap in simpler meshes, textures, and logic for objects far from the camera so detail goes where the player is looking.",
    when: "Large 3D scenes or open worlds drop frames because distant objects are drawn at full detail.",
    trueCriteria: "User wants a large 3D game world or scene to run faster, or render many detailed objects without frame drops.",
    falseCriteria: "User is not rendering 3D scenes or large game worlds.",
    related: ["HLOD", "Impostors", "Culling"]
  },
  {
    id: "hlod", term: "HLOD", aliases: ["Hierarchical LOD"], domain: "Game Performance",
    definition: "Merge whole groups of distant objects, such as a city block, into single simplified meshes, cutting both triangles and draw calls.",
    when: "Distant skylines or towns cost too much even with per-object LOD.",
    trueCriteria: "User wants distant parts of a large open world or city to render cheaply while staying visible.",
    falseCriteria: "User is not rendering large 3D worlds.",
    related: ["Level of detail (LOD)", "Impostors", "Asset streaming"]
  },
  {
    id: "impostors", term: "Impostors", aliases: ["Billboards", "Octahedral impostors"], domain: "Game Performance",
    definition: "Replace far-away 3D objects with pre-rendered flat images that face the camera, nearly free to draw.",
    when: "Thousands of distant trees or props are too expensive as real geometry.",
    trueCriteria: "User wants distant trees, props, or crowds to render extremely cheaply.",
    falseCriteria: "User is not rendering many distant 3D objects.",
    related: ["Level of detail (LOD)", "HLOD"]
  },
  {
    id: "culling", term: "Culling", aliases: ["Frustum culling", "Occlusion culling", "Distance culling", "Small-object culling", "Hierarchical Z-buffer (HZB)"], domain: "Game Performance",
    definition: "Skip rendering objects that are off-screen, hidden behind others, too far away, or too small to matter.",
    when: "The game draws everything in the level even though the player can see only a fraction of it.",
    trueCriteria: "User's 3D game renders slowly in big levels, or wants to avoid drawing things the player cannot see.",
    falseCriteria: "User is not rendering 3D scenes.",
    related: ["Level of detail (LOD)", "GPU-driven rendering", "Spatial partitioning"]
  },
  {
    id: "asset_streaming", term: "Asset streaming", aliases: ["Level streaming", "World partition", "Texture streaming"], domain: "Game Performance",
    definition: "Load and unload world chunks, textures, and meshes in the background based on player position, instead of loading everything up front.",
    when: "Open worlds hit loading screens, run out of memory, or pop in visibly.",
    trueCriteria: "User wants a large or open world without loading screens, or the game runs out of memory or has long load times.",
    falseCriteria: "User is not dealing with loading large amounts of game content.",
    related: ["Asset compression", "HLOD", "Lazy loading"]
  },
  {
    id: "asset_compression", term: "Asset compression", aliases: ["Texture compression", "Mesh compression", "BCn / ASTC"], domain: "Game Performance",
    definition: "Store textures and meshes in GPU-native compressed formats so they use less memory, disk, and bandwidth.",
    when: "Game downloads are huge, VRAM runs out, or textures load slowly.",
    trueCriteria: "User wants a smaller game download, less memory or VRAM usage, or faster asset loading.",
    falseCriteria: "User is not shipping game assets.",
    related: ["Asset streaming"]
  },
  {
    id: "shader_precompilation", term: "Shader precompilation", aliases: ["Pipeline cache", "PSO caching", "Shader compilation stutter"], domain: "Game Performance",
    definition: "Compile and cache shader pipelines ahead of time or during loading, so they are not built mid-gameplay.",
    when: "The game stutters the first time an effect, area, or enemy appears, then runs smoothly afterward.",
    trueCriteria: "User says their game stutters the first time something appears or on first play, especially on PC.",
    falseCriteria: "User is not dealing with GPU shader loading.",
    related: ["Shader permutations", "Percentile frame times"]
  },
  {
    id: "shader_permutations", term: "Shader permutations", aliases: ["Shader variants"], domain: "Game Performance",
    definition: "Control the combinatorial explosion of shader variants created by feature toggles, which bloats build times, memory, and compile stutter.",
    when: "Shader builds take hours, or thousands of variants cause stutter and huge caches.",
    trueCriteria: "User has very slow shader compile times, too many shader variants, or huge shader caches.",
    falseCriteria: "User is not managing shaders in an engine.",
    related: ["Shader precompilation"]
  },
  {
    id: "gpu_occupancy", term: "Register pressure and occupancy", aliases: ["GPU occupancy", "Register pressure"], domain: "Game Performance",
    definition: "Keep shaders' register use low so the GPU can run enough threads at once to hide memory latency.",
    when: "A shader is slow even though it does little math, because few threads can run in parallel.",
    trueCriteria: "User is optimizing a specific slow GPU shader or compute kernel.",
    falseCriteria: "User is not optimizing low-level GPU code.",
    related: ["Async compute", "Profiling"]
  },
  {
    id: "async_compute", term: "Async compute", domain: "Game Performance",
    definition: "Run compute work on a separate GPU queue overlapping graphics work, filling idle GPU units.",
    when: "Parts of the GPU sit idle during shadow or depth passes while compute effects wait their turn.",
    trueCriteria: "User wants to squeeze more GPU performance out of a modern rendering pipeline.",
    falseCriteria: "User is not working on low-level GPU scheduling.",
    related: ["GPU-driven rendering", "Register pressure and occupancy"]
  },
  {
    id: "time_slicing", term: "Time slicing", aliases: ["Amortization"], domain: "Game Performance",
    definition: "Spread expensive work, such as AI updates or lighting probes, across many frames so no single frame pays the full cost.",
    when: "Periodic expensive updates cause regular frame spikes.",
    trueCriteria: "User has expensive periodic work causing lag spikes and wants to spread it out over time.",
    falseCriteria: "User is not dealing with expensive per-frame work.",
    related: ["Job system", "Frame budget"]
  },
  {
    id: "job_system", term: "Job system", aliases: ["Multithreading", "Task graph", "Fiber scheduler"], domain: "Game Performance",
    definition: "Split frame work into small independent jobs scheduled across all CPU cores, with explicit dependencies.",
    when: "The game uses one core at 100% while the other cores sit idle.",
    trueCriteria: "User's game is limited by a single CPU core, or they want to use more CPU cores for gameplay, physics, or AI.",
    falseCriteria: "User is not parallelizing game or engine work.",
    related: ["Data-oriented design", "Time slicing", "Web Workers"]
  },
  {
    id: "data_oriented_design", term: "Data-oriented design", aliases: ["Cache locality", "Structure of arrays (SoA)"], domain: "Game Performance",
    definition: "Lay out data in tight contiguous arrays matching how it is processed, so the CPU cache stays full and loops run fast.",
    when: "Updating thousands of objects is slow because of pointer chasing and cache misses.",
    trueCriteria: "User wants to update huge numbers of game objects, particles, or units much faster on the CPU.",
    falseCriteria: "User is not optimizing CPU-heavy data processing.",
    related: ["Entity Component System (ECS)", "Job system"]
  },
  {
    id: "allocation_free_frames", term: "Allocation-free frames", aliases: ["Memory pools", "Arena allocators", "Frame allocators"], domain: "Game Performance",
    definition: "Avoid heap allocation during gameplay by using preallocated pools and per-frame arenas, removing garbage-collection spikes.",
    when: "The game hitches every few seconds as the garbage collector runs.",
    trueCriteria: "User sees periodic lag spikes from garbage collection or memory allocation, especially in Unity, C#, or JavaScript games.",
    falseCriteria: "User is not dealing with runtime memory allocation.",
    related: ["Object pooling", "Percentile frame times"]
  },
  {
    id: "object_pooling", term: "Object pooling", domain: "Game Performance",
    definition: "Reuse a preallocated set of objects such as bullets, particles, or enemies instead of creating and destroying them every frame.",
    when: "Spawning many short-lived objects causes garbage-collection spikes and visible stutters during gameplay.",
    trueCriteria: "User's game stutters or lags when spawning lots of bullets, particles, enemies, or effects.",
    falseCriteria: "User is not creating and destroying many short-lived objects at runtime.",
    related: ["Allocation-free frames", "Entity Component System (ECS)"]
  },
  {
    id: "dynamic_resolution", term: "Dynamic resolution", aliases: ["Upscaling", "DLSS / FSR / XeSS", "Dynamic resolution scaling"], domain: "Game Performance",
    definition: "Render at a lower or varying internal resolution when the GPU is busy, then upscale to the display resolution.",
    when: "Heavy scenes drop below the target frame rate and the GPU is the bottleneck.",
    trueCriteria: "User wants higher or steadier frame rates when the GPU is overloaded, especially at 4K or on consoles.",
    falseCriteria: "User is not dealing with GPU-bound rendering.",
    related: ["Variable rate shading (VRS)", "CPU-bound vs GPU-bound"]
  },
  {
    id: "variable_rate_shading", term: "Variable rate shading (VRS)", aliases: ["VRS"], domain: "Game Performance",
    definition: "Shade less important screen regions, such as edges, motion-blurred, or dark areas, at a coarser rate to save GPU time.",
    when: "Pixel shading cost is too high and lowering resolution everywhere hurts image quality.",
    trueCriteria: "User wants to reduce GPU shading cost without visibly lowering image quality.",
    falseCriteria: "User is not optimizing GPU pixel shading.",
    related: ["Dynamic resolution", "Overdraw"]
  },
  {
    id: "profiling", term: "Profiling", aliases: ["GPU timers", "Frame capture", "CPU profiler"], domain: "Game Performance",
    definition: "Measure where time is actually spent with CPU profilers, GPU timer queries, and frame captures instead of guessing.",
    when: "The team argues about why the game is slow, and optimizations are based on guesses.",
    trueCriteria: "User wants to find out why their game or app is slow, or what is causing lag.",
    falseCriteria: "User is not investigating performance.",
    related: ["CPU-bound vs GPU-bound", "Frame budget", "Observability (Logging & tracing)"]
  },
  {
    id: "overdraw", term: "Overdraw", domain: "Game Performance",
    definition: "Cut how many times the same pixel is shaded per frame, often caused by stacked transparent particles, foliage, or UI.",
    when: "Smoke, particles, or foliage make frame rate collapse, especially on mobile.",
    trueCriteria: "User's game slows down when lots of particles, smoke, transparent effects, or foliage fill the screen.",
    falseCriteria: "User is not dealing with GPU fill-rate cost.",
    related: ["CPU-bound vs GPU-bound", "Variable rate shading (VRS)"]
  },
  {
    id: "thermal_throttling", term: "Thermal throttling", domain: "Game Performance",
    definition: "Phones, handhelds, and laptops lower clock speeds when hot, so sustained performance is lower than peak; budget for the throttled state.",
    when: "The game runs well for five minutes, then frame rate drops as the device heats up.",
    trueCriteria: "User says their mobile or handheld game gets slower over time, drains battery, or makes the device hot.",
    falseCriteria: "User is not targeting heat-limited devices.",
    related: ["Frame budget", "Dynamic resolution"]
  },
  {
    id: "input_to_photon_latency", term: "Input-to-photon latency", aliases: ["Input latency", "Input lag", "Motion-to-photon latency"], domain: "Game Performance",
    definition: "Measure and reduce the total delay from a button press to the result appearing on screen, across input polling, simulation, render queue, and display.",
    when: "The game feels sluggish to control even at a high frame rate.",
    trueCriteria: "User says controls feel delayed, laggy, or unresponsive even though the frame rate is fine.",
    falseCriteria: "User is not dealing with control responsiveness.",
    related: ["Input buffering", "Frame pacing", "Frame budget"]
  }
];

const LIGHTING = [
  {
    id: "pbr", term: "Physically based rendering (PBR)", aliases: ["PBR", "Energy conservation"], domain: "Lighting & Reflections",
    definition: "Shade surfaces with physically grounded light math and measured material values, so they look right under any lighting.",
    when: "Materials look fine in one scene but plastic, too shiny, or glowing in another.",
    trueCriteria: "User wants materials or a 3D scene to look realistic, or surfaces look plastic, fake, or inconsistent under different lighting.",
    falseCriteria: "User is not working on 3D rendering or material appearance.",
    related: ["Roughness / metalness workflow", "BRDF", "Image-based lighting (IBL)"]
  },
  {
    id: "linear_color", term: "Linear color space", aliases: ["Linear workflow", "Gamma correction", "sRGB conversion"], domain: "Lighting & Reflections",
    definition: "Do lighting math on linear values and convert to sRGB only for display, so light adds up correctly and gradients look natural.",
    when: "Lighting looks too dark or harsh, falloffs look wrong, or blending creates muddy dark fringes.",
    trueCriteria: "User says lighting looks too dark, washed out, harsh, or wrong, colors blend into muddy edges, or textures look too dark or bright.",
    falseCriteria: "User is not dealing with color or lighting math in rendering.",
    related: ["HDR rendering", "Physically based rendering (PBR)"]
  },
  {
    id: "hdr_rendering", term: "HDR rendering", aliases: ["High dynamic range rendering", "Floating-point render targets"], domain: "Lighting & Reflections",
    definition: "Render light in a wide brightness range far above white, then compress it for the screen, so suns, lamps, and shadows can all exist in one frame.",
    when: "Bright areas clip to flat white and dark areas crush to black, so scenes look flat and lifeless.",
    trueCriteria: "User says bright areas blow out to white, dark areas crush to black, or scenes look flat with no sense of real brightness.",
    falseCriteria: "User is not working on rendering brightness or lighting.",
    related: ["Linear color space", "Physically based rendering (PBR)", "Emissive surfaces"]
  },
  {
    id: "global_illumination", term: "Global illumination (GI)", aliases: ["Indirect lighting", "Bounce light", "Multi-bounce GI"], domain: "Lighting & Reflections",
    definition: "Simulate light that bounces off surfaces onto other surfaces, so shadowed areas get soft colored fill light instead of flat ambient.",
    when: "Interiors look flat and fake, shadows are pitch black or uniformly gray, and colors do not bleed onto nearby surfaces.",
    trueCriteria: "User says lighting looks flat, fake, or video-gamey, shadows are too dark or uniform, or wants realistic indoor lighting.",
    falseCriteria: "User is not working on 3D scene lighting.",
    related: ["Irradiance probes (DDGI)", "Path tracing", "Screen-space GI (SSGI)", "Ambient occlusion"]
  },
  {
    id: "lightmaps", term: "Baked lightmaps", aliases: ["Lightmapping", "Light baking"], domain: "Lighting & Reflections",
    definition: "Precompute lighting, including bounces, into textures offline, so static scenes get high-quality lighting at almost no runtime cost.",
    when: "Good lighting is too expensive at runtime, especially on mobile, but the scene and lights do not move.",
    trueCriteria: "User wants high-quality lighting that runs cheaply, especially on mobile or low-end hardware, for scenes that do not change.",
    falseCriteria: "User is not working on 3D scene lighting.",
    related: ["Global illumination (GI)", "Irradiance probes (DDGI)"]
  },
  {
    id: "path_tracing", term: "Path tracing", domain: "Lighting & Reflections",
    definition: "Trace many random light paths per pixel to compute all lighting effects together, giving reference-quality images at high cost.",
    when: "A team wants offline-film-quality lighting, or a ground-truth reference to compare real-time lighting against.",
    trueCriteria: "User wants the most realistic, film-like lighting possible, or a ground-truth reference image for lighting.",
    falseCriteria: "User is not working on photorealistic rendering.",
    related: ["Importance sampling", "Russian roulette", "ReSTIR", "Hardware ray tracing"]
  },
  {
    id: "hardware_ray_tracing", term: "Hardware ray tracing", aliases: ["Ray queries", "DXR / Vulkan ray tracing", "RT cores"], domain: "Lighting & Reflections",
    definition: "Use GPU ray-tracing hardware to cast rays against scene geometry at runtime for shadows, reflections, and lighting.",
    when: "Screen-space tricks break at screen edges or miss off-screen objects, and the target hardware supports ray tracing.",
    trueCriteria: "User wants accurate reflections, shadows, or lighting that include off-screen objects, or asks about ray tracing on modern GPUs.",
    falseCriteria: "User is not working on advanced real-time rendering.",
    related: ["Acceleration structures (BVH)", "Ray-traced reflections", "Ray-traced shadows"]
  },
  {
    id: "acceleration_structures", term: "Acceleration structures (BVH)", aliases: ["BVH", "BLAS / TLAS", "Bounding volume hierarchy"], domain: "Lighting & Reflections",
    definition: "Organize geometry into a tree of bounding boxes (bottom-level per mesh, top-level per scene) so rays find hits without testing every triangle.",
    when: "Ray tracing is slow because acceleration structures are rebuilt too often or are poorly built for animated objects.",
    trueCriteria: "User's ray tracing is slow, or they are managing many moving or animated objects in a ray-traced scene.",
    falseCriteria: "User is not implementing or tuning ray tracing.",
    related: ["Hardware ray tracing", "Spatial partitioning"]
  },
  {
    id: "radiance_cache", term: "Radiance caching", aliases: ["Irradiance cache", "Radiance cache", "Surfels"], domain: "Lighting & Reflections",
    definition: "Store and reuse lighting computed at sparse points in the world (probes, surfels, or a hash grid) instead of recomputing it for every pixel each frame.",
    when: "Real-time GI is too noisy or too expensive because every pixel traces its own bounces from scratch.",
    trueCriteria: "User wants real-time dynamic global illumination that is cheaper or less noisy.",
    falseCriteria: "User is not building real-time global illumination.",
    related: ["Global illumination (GI)", "Irradiance probes (DDGI)", "ReSTIR"]
  },
  {
    id: "ddgi", term: "Irradiance probes (DDGI)", aliases: ["Light probes", "DDGI", "Dynamic diffuse GI"], domain: "Lighting & Reflections",
    definition: "Place a grid of probes that capture incoming light, updated with ray tracing for DDGI, and interpolate them to light moving objects and dynamic scenes.",
    when: "Moving characters look out of place against baked lighting, or lighting must change with time of day or destruction.",
    trueCriteria: "User wants dynamic objects or characters to match scene lighting, or wants bounce lighting that updates when lights or the world change.",
    falseCriteria: "User is not working on 3D lighting.",
    related: ["Global illumination (GI)", "Baked lightmaps", "Radiance caching"]
  },
  {
    id: "voxel_gi", term: "Voxel GI", aliases: ["Voxel cone tracing", "VXGI"], domain: "Lighting & Reflections",
    definition: "Voxelize the scene into a 3D grid and trace cones through it to approximate bounce lighting without ray-tracing hardware.",
    when: "A project needs dynamic GI on hardware without ray tracing support.",
    trueCriteria: "User wants dynamic bounce lighting on hardware that lacks ray tracing.",
    falseCriteria: "User is not building real-time global illumination.",
    related: ["Global illumination (GI)", "Screen-space GI (SSGI)"]
  },
  {
    id: "ssgi", term: "Screen-space GI (SSGI)", domain: "Lighting & Reflections",
    definition: "Approximate bounce light using only what is already on screen, which is cheap but misses off-screen and hidden surfaces.",
    when: "A cheap boost of bounce lighting is needed, and some artifacts at screen edges are acceptable.",
    trueCriteria: "User wants cheap bounce lighting, or sees lighting change or vanish when objects move off screen.",
    falseCriteria: "User is not working on real-time lighting.",
    related: ["Global illumination (GI)", "Screen-space reflections (SSR)", "Ambient occlusion"]
  },
  {
    id: "restir", term: "ReSTIR", aliases: ["ReSTIR DI", "ReSTIR GI", "Reservoir resampling", "Many-light sampling"], domain: "Lighting & Reflections",
    definition: "Reuse good light samples across neighboring pixels and previous frames through reservoir resampling, so scenes with thousands of lights stay clean in real time.",
    when: "A ray-traced scene with many lights, such as a neon city, is unusably noisy.",
    trueCriteria: "User wants many lights, such as neon signs or a city at night, to look clean in real time, or ray-traced lighting is very noisy.",
    falseCriteria: "User is not working on ray-traced lighting.",
    related: ["Importance sampling", "Path tracing", "Radiance caching"]
  },
  {
    id: "importance_sampling", term: "Importance sampling", aliases: ["Multiple importance sampling (MIS)"], domain: "Lighting & Reflections",
    definition: "Send more random samples where light contributes most, such as toward bright lights or along the shiny reflection direction, to cut noise per sample.",
    when: "Path-traced or ray-traced images take far too many samples before the noise goes away.",
    trueCriteria: "User says ray-traced or path-traced images are too noisy or grainy and wants them to clean up faster.",
    falseCriteria: "User is not working on sampled (Monte Carlo) rendering.",
    related: ["Next-event estimation", "Russian roulette", "ReSTIR"]
  },
  {
    id: "next_event_estimation", term: "Next-event estimation", aliases: ["Direct light sampling", "Explicit light sampling"], domain: "Lighting & Reflections",
    definition: "At each path bounce, shoot a ray straight at a light source instead of hoping a random bounce hits it, which hugely reduces noise from small lights.",
    when: "Small or distant lights produce bright fireflies and noise in a path tracer.",
    trueCriteria: "User's path tracer shows noise or fireflies from small lights, or lighting takes forever to converge.",
    falseCriteria: "User is not writing a path tracer or ray tracer.",
    related: ["Importance sampling", "Path tracing"]
  },
  {
    id: "russian_roulette", term: "Russian roulette", aliases: ["Path termination"], domain: "Lighting & Reflections",
    definition: "End light paths randomly based on how little they still contribute, reweighting survivors, so long paths stop without adding bias.",
    when: "A path tracer wastes time tracing dim deep bounces, or a fixed bounce limit makes images too dark.",
    trueCriteria: "User wants a path tracer to run faster without darkening the image, or is choosing how many bounces to trace.",
    falseCriteria: "User is not writing a path tracer.",
    related: ["Path tracing", "Importance sampling"]
  },
  {
    id: "ibl", term: "Image-based lighting (IBL)", aliases: ["Environment lighting", "HDRI lighting", "Prefiltered environment maps"], domain: "Lighting & Reflections",
    definition: "Light objects from a captured or rendered panoramic environment image, prefiltered by roughness, so they pick up realistic ambient light and reflections.",
    when: "Objects look like they are floating in a void, unlit by their surroundings.",
    trueCriteria: "User wants 3D objects to look naturally lit by their surroundings, or products and models look flat or out of place.",
    falseCriteria: "User is not lighting 3D objects.",
    related: ["Reflection probes", "Physically based rendering (PBR)"]
  },
  {
    id: "area_lights", term: "Area lights", aliases: ["LTC area lights", "Rect lights", "Soft lights"], domain: "Lighting & Reflections",
    definition: "Light from shaped sources such as rectangles, disks, or tubes instead of infinitely small points, giving soft shadows and realistic highlights.",
    when: "Highlights look like tiny dots and lighting feels harsh and artificial, unlike real windows, panels, or softboxes.",
    trueCriteria: "User wants softer, more realistic light from windows, screens, or panels, or highlights look like unnatural tiny dots.",
    falseCriteria: "User is not working on 3D lighting.",
    related: ["Soft shadows (PCF / PCSS)", "Photometric lights"]
  },
  {
    id: "photometric_lights", term: "Photometric lights", aliases: ["IES profiles", "Physical light units"], domain: "Lighting & Reflections",
    definition: "Set lights in real units such as lumens, candela, and lux, and use IES profiles from real fixtures to get correct brightness and beam shapes.",
    when: "Light intensities are guessed, so scenes need constant retuning and lamps look unlike their real-world counterparts.",
    trueCriteria: "User wants lamps or architectural lighting to match real-world fixtures, or light brightness feels arbitrary and inconsistent.",
    falseCriteria: "User is not setting up lights in a 3D scene.",
    related: ["Area lights", "Physically based rendering (PBR)", "HDR rendering"]
  },
  {
    id: "clustered_lighting", term: "Clustered lighting", aliases: ["Tiled lighting", "Forward+", "Light culling"], domain: "Lighting & Reflections",
    definition: "Split the view into tiles or 3D clusters and assign each only the lights that touch it, so scenes can have hundreds of lights cheaply.",
    when: "Adding more than a handful of dynamic lights tanks the frame rate.",
    trueCriteria: "User wants many lights, such as torches, lamps, or muzzle flashes, in a scene without the game slowing down.",
    falseCriteria: "User is not rendering many dynamic lights.",
    related: ["ReSTIR", "Culling"]
  },
  {
    id: "emissive_surfaces", term: "Emissive surfaces", aliases: ["Emissive lighting", "Mesh lights"], domain: "Lighting & Reflections",
    definition: "Make glowing materials such as screens, neon, or lava actually light their surroundings, not just look bright.",
    when: "Neon signs and screens glow but cast no light on anything around them.",
    trueCriteria: "User wants glowing objects such as neon, screens, or lava to light up nearby surfaces.",
    falseCriteria: "User is not working on 3D lighting.",
    related: ["Global illumination (GI)", "ReSTIR", "HDR rendering"]
  },
  {
    id: "caustics", term: "Caustics", domain: "Lighting & Reflections",
    definition: "Render the focused patterns of light made by curved glass or water surfaces, such as shimmering pool floors.",
    when: "Water, glass, and gems look fake because they do not cast the bright focused light patterns real ones do.",
    trueCriteria: "User wants realistic light patterns under water, through glass, or from gems.",
    falseCriteria: "User is not rendering light through water or glass.",
    related: ["Path tracing", "Translucency and transmission"]
  },
  {
    id: "ssr", term: "Screen-space reflections (SSR)", aliases: ["SSR"], domain: "Lighting & Reflections",
    definition: "Reflect what is already on screen by marching through the depth buffer; cheap and sharp, but reflections vanish at screen edges and behind objects.",
    when: "Wet floors and puddles need reflections, but reflections pop out when the camera moves or objects leave the screen.",
    trueCriteria: "User wants reflections on floors, puddles, or water, or reflections disappear or cut off at the screen edges.",
    falseCriteria: "User is not working on real-time reflections.",
    related: ["Hybrid reflections", "Reflection probes", "Ray-traced reflections"]
  },
  {
    id: "rt_reflections", term: "Ray-traced reflections", domain: "Lighting & Reflections",
    definition: "Trace reflection rays against the real scene, so mirrors and shiny surfaces show off-screen objects correctly.",
    when: "Mirrors and glossy floors show wrong or missing content compared with what should be reflected.",
    trueCriteria: "User wants accurate mirror-like reflections that include things off screen or behind the camera.",
    falseCriteria: "User is not working on real-time reflections.",
    related: ["Hardware ray tracing", "Hybrid reflections", "Glossy reflections"]
  },
  {
    id: "planar_reflections", term: "Planar reflections", aliases: ["Mirror reflections"], domain: "Lighting & Reflections",
    definition: "Render the scene a second time from a mirrored camera for one flat surface such as a mirror, lake, or polished floor.",
    when: "A single mirror or calm lake needs perfect reflections without ray tracing.",
    trueCriteria: "User wants a working mirror, calm water, or a perfectly reflective flat floor.",
    falseCriteria: "User is not working on reflections.",
    related: ["Screen-space reflections (SSR)", "Ray-traced reflections"]
  },
  {
    id: "reflection_probes", term: "Reflection probes", aliases: ["Cubemap reflections", "Box projection", "Parallax-corrected cubemaps"], domain: "Lighting & Reflections",
    definition: "Capture the surroundings into cubemaps at points in the level, with box projection so reflections line up with room walls.",
    when: "Shiny objects reflect the sky indoors, or reflections slide around and do not match the room.",
    trueCriteria: "User says reflections look wrong indoors, slide around, or show the sky inside rooms, or wants cheap reflections.",
    falseCriteria: "User is not working on reflections in a 3D scene.",
    related: ["Image-based lighting (IBL)", "Hybrid reflections", "Screen-space reflections (SSR)"]
  },
  {
    id: "glossy_reflections", term: "Glossy reflections", aliases: ["Rough reflections", "Blurry reflections"], domain: "Lighting & Reflections",
    definition: "Blur and stretch reflections according to surface roughness, so satin and brushed surfaces reflect softly instead of like mirrors.",
    when: "Every surface reflects like chrome, or rough reflections are noisy and sparkly.",
    trueCriteria: "User wants rough or semi-shiny surfaces to reflect softly, or reflections look too sharp, too mirror-like, or noisy on rough surfaces.",
    falseCriteria: "User is not working on reflections.",
    related: ["Ray-traced reflections", "GGX microfacet model", "Roughness / metalness workflow"]
  },
  {
    id: "hybrid_reflections", term: "Hybrid reflections", aliases: ["Reflection fallback chain"], domain: "Lighting & Reflections",
    definition: "Combine screen-space reflections, ray tracing, and probe fallbacks, using the cheapest method that is correct for each pixel.",
    when: "No single reflection method is both fast enough and free of missing or popping reflections.",
    trueCriteria: "User wants reflections that are fast and never disappear, or is choosing how to combine reflection techniques.",
    falseCriteria: "User is not working on real-time reflections.",
    related: ["Screen-space reflections (SSR)", "Ray-traced reflections", "Reflection probes"]
  }
];

const SHADOWS = [
  {
    id: "shadow_maps", term: "Shadow maps", aliases: ["Shadow mapping", "Depth shadows"], domain: "Shadows",
    definition: "Render depth from each light's point of view, then test whether each pixel is farther than what the light sees to decide if it is in shadow.",
    when: "Objects in a 3D scene cast no shadows, so they look like they float.",
    trueCriteria: "User wants objects in a 3D game or scene to cast shadows, or objects look like they are floating.",
    falseCriteria: "User is not rendering 3D shadows.",
    related: ["Cascaded shadow maps", "Shadow bias", "Soft shadows (PCF / PCSS)"]
  },
  {
    id: "cascaded_shadow_maps", term: "Cascaded shadow maps", aliases: ["CSM", "Shadow cascades"], domain: "Shadows",
    definition: "Split the view distance into several shadow maps, high resolution near the camera and low far away, so sun shadows stay sharp close up and still reach the horizon.",
    when: "Outdoor sun shadows are blurry and blocky near the player, or vanish in the distance.",
    trueCriteria: "User says outdoor or sun shadows are blurry, pixelated, or blocky near the camera, or shadows disappear in the distance.",
    falseCriteria: "User is not rendering shadows from the sun or a directional light.",
    related: ["Shadow maps", "Virtual shadow maps"]
  },
  {
    id: "virtual_shadow_maps", term: "Virtual shadow maps", aliases: ["Sparse shadow maps"], domain: "Shadows",
    definition: "Use one huge, sparsely allocated shadow map and render only the pages the camera needs, giving crisp shadows everywhere at a fixed memory cost.",
    when: "High-detail geometry needs sharp shadows at all distances and cascades are not enough.",
    trueCriteria: "User wants sharp, detailed shadows everywhere in a large or highly detailed world.",
    falseCriteria: "User is not working on advanced shadow rendering.",
    related: ["Cascaded shadow maps", "Virtualized geometry"]
  },
  {
    id: "rt_shadows", term: "Ray-traced shadows", domain: "Shadows",
    definition: "Cast rays toward lights to find shadows exactly, with physically correct softening from area lights and no resolution artifacts.",
    when: "Shadow maps cause flicker, aliasing, or wrong softness that tuning cannot fix.",
    trueCriteria: "User wants perfectly accurate, artifact-free, or realistically soft shadows on modern GPUs.",
    falseCriteria: "User is not rendering shadows.",
    related: ["Hardware ray tracing", "Area lights", "Soft shadows (PCF / PCSS)"]
  },
  {
    id: "soft_shadows", term: "Soft shadows (PCF / PCSS)", aliases: ["PCF", "PCSS", "Contact-hardening shadows", "Shadow filtering"], domain: "Shadows",
    definition: "Filter shadow-map lookups (PCF) and widen the blur with distance from the blocker (PCSS), so edges are soft and harden near contact like real shadows.",
    when: "Shadows have jagged, pixelated stair-step edges or are uniformly sharp everywhere.",
    trueCriteria: "User says shadows have jagged, pixelated, or hard edges, or wants softer, more natural shadows.",
    falseCriteria: "User is not rendering shadows.",
    related: ["Shadow maps", "Area lights", "Ray-traced shadows"]
  },
  {
    id: "contact_shadows", term: "Contact shadows", aliases: ["Screen-space shadows"], domain: "Shadows",
    definition: "Add short screen-space ray marches toward the light to catch the fine shadows that shadow maps miss, where objects touch surfaces.",
    when: "Feet, props, and small details seem to float above the ground because their tiny shadows are missing.",
    trueCriteria: "User says characters or objects look like they float or are not grounded, or small details lack shadows.",
    falseCriteria: "User is not rendering shadows.",
    related: ["Shadow bias", "Ambient occlusion", "Capsule shadows"]
  },
  {
    id: "shadow_bias", term: "Shadow bias", aliases: ["Shadow acne", "Peter-panning", "Normal offset bias"], domain: "Shadows",
    definition: "Offset shadow depth tests to stop surfaces from shadowing themselves (acne) without pushing shadows away from objects (peter-panning).",
    when: "Surfaces show stripes or speckled dark patterns, or shadows detach from the objects that cast them.",
    trueCriteria: "User sees striped, speckled, or moire patterns on surfaces from shadows, or shadows are detached from objects.",
    falseCriteria: "User is not debugging shadow rendering.",
    related: ["Shadow maps", "Contact shadows"]
  },
  {
    id: "ambient_occlusion", term: "Ambient occlusion", aliases: ["SSAO", "GTAO", "RTAO", "AO"], domain: "Shadows",
    definition: "Darken creases, corners, and spots where surfaces meet, because less ambient light reaches them.",
    when: "Objects look pasted on and corners look flat because nothing darkens where surfaces meet.",
    trueCriteria: "User says the scene looks flat, objects look pasted on, or corners and crevices lack depth.",
    falseCriteria: "User is not working on 3D rendering.",
    related: ["Global illumination (GI)", "Specular occlusion", "Bent normals", "Contact shadows"]
  },
  {
    id: "specular_occlusion", term: "Specular occlusion", domain: "Shadows",
    definition: "Reduce reflections in occluded areas, so crevices and the insides of objects do not glow with sky reflections.",
    when: "Cavities, the undersides of objects, and interiors shine with reflections they should not receive.",
    trueCriteria: "User sees shiny glowing reflections in crevices, undersides, or places light should not reach.",
    falseCriteria: "User is not working on 3D reflections or shading.",
    related: ["Ambient occlusion", "Bent normals", "Reflection probes"]
  },
  {
    id: "bent_normals", term: "Bent normals", domain: "Shadows",
    definition: "Store the average unoccluded direction per pixel and use it for ambient lighting, so light comes from where it actually can.",
    when: "Ambient lighting and occlusion look wrong on detailed or concave surfaces.",
    trueCriteria: "User wants more accurate ambient lighting or occlusion on detailed surfaces.",
    falseCriteria: "User is not working on detailed 3D shading.",
    related: ["Ambient occlusion", "Specular occlusion"]
  },
  {
    id: "capsule_shadows", term: "Capsule shadows", domain: "Shadows",
    definition: "Approximate characters with capsules to cast cheap soft indirect shadows and ground contact, even in areas lit only by baked or ambient light.",
    when: "Characters in indirectly lit or baked areas cast no shadow and look like they hover.",
    trueCriteria: "User says characters look like they float or lack shadows in shaded or indirectly lit areas.",
    falseCriteria: "User is not rendering character shadows.",
    related: ["Contact shadows", "Ambient occlusion", "Baked lightmaps"]
  }
];

const MATERIALS = [
  {
    id: "brdf", term: "BRDF", aliases: ["Shading model", "Bidirectional reflectance distribution function"], domain: "Materials",
    definition: "The function that describes how a surface reflects light from each incoming direction to each outgoing direction; the core of any shading model.",
    when: "A custom shader or material model looks wrong at grazing angles or does not match reference renders.",
    trueCriteria: "User is writing or choosing a shading model, or materials look wrong compared with real-world or reference renders.",
    falseCriteria: "User is not working on material shading.",
    related: ["GGX microfacet model", "Fresnel", "Physically based rendering (PBR)"]
  },
  {
    id: "ggx", term: "GGX microfacet model", aliases: ["GGX", "Microfacet model", "Trowbridge-Reitz"], domain: "Materials",
    definition: "Model a surface as tiny mirror facets with a roughness-driven distribution; GGX's long tail gives realistic highlight shapes.",
    when: "Highlights look too tight and plastic, with no natural glow around them.",
    trueCriteria: "User wants realistic shiny highlights, or specular highlights look plastic, fake, or too sharp.",
    falseCriteria: "User is not working on material shading.",
    related: ["BRDF", "Multi-scatter energy compensation", "Roughness / metalness workflow"]
  },
  {
    id: "energy_compensation", term: "Multi-scatter energy compensation", aliases: ["Multi-scatter GGX", "Energy compensation"], domain: "Materials",
    definition: "Add back the light lost when single-bounce microfacet models ignore bounces between facets, which otherwise darkens rough metals.",
    when: "Rough metals look too dark and dull compared with real ones.",
    trueCriteria: "User says rough metal or rough surfaces look too dark, dull, or lose brightness as roughness increases.",
    falseCriteria: "User is not working on material shading.",
    related: ["GGX microfacet model", "Physically based rendering (PBR)"]
  },
  {
    id: "clear_coat", term: "Clear coat", aliases: ["Car paint shading", "Lacquer layer"], domain: "Materials",
    definition: "Add a thin glossy transparent layer over a base material, like car paint, varnished wood, or lacquer.",
    when: "Car paint, carbon fiber, or varnished surfaces look flat without their glossy top layer.",
    trueCriteria: "User wants realistic car paint, varnished wood, lacquered, or coated surfaces.",
    falseCriteria: "User is not working on material appearance.",
    related: ["Material layering", "Fresnel"]
  },
  {
    id: "sheen", term: "Sheen", aliases: ["Cloth shading", "Velvet shading"], domain: "Materials",
    definition: "Add soft rim brightening from tiny fibers, so fabrics such as velvet, cotton, and felt read as cloth rather than plastic.",
    when: "Clothing and fabrics look like plastic or rubber.",
    trueCriteria: "User wants fabric, clothing, velvet, or cloth to look realistic, or clothes look like plastic.",
    falseCriteria: "User is not working on material appearance.",
    related: ["BRDF", "Cloth simulation"]
  },
  {
    id: "anisotropy", term: "Anisotropic specular", aliases: ["Anisotropy", "Brushed metal shading"], domain: "Materials",
    definition: "Stretch highlights along a direction for surfaces with grooves or fibers, such as brushed metal, hair, or satin.",
    when: "Brushed metal, cooking pans, or satin look wrong because their highlights are round instead of streaked.",
    trueCriteria: "User wants realistic brushed metal, satin, hair, or vinyl-record-like streaked highlights.",
    falseCriteria: "User is not working on material appearance.",
    related: ["GGX microfacet model", "Glossy reflections"]
  },
  {
    id: "subsurface_scattering", term: "Subsurface scattering (SSS)", aliases: ["SSS", "Skin shading"], domain: "Materials",
    definition: "Simulate light entering a surface, scattering inside, and exiting nearby, giving skin, wax, marble, and leaves their soft glow.",
    when: "Skin looks like plastic or a mannequin, and ears or fingers do not glow red when backlit.",
    trueCriteria: "User says skin looks plastic, waxy, or dead, or wants realistic skin, wax, marble, jade, or milk.",
    falseCriteria: "User is not working on material appearance.",
    related: ["Translucency and transmission", "Foliage translucency"]
  },
  {
    id: "transmission", term: "Translucency and transmission", aliases: ["Translucency", "Transmission", "Refraction shading"], domain: "Materials",
    definition: "Let light pass through thin or clear materials such as leaves, paper, curtains, and glass, with absorption tinting the light.",
    when: "Glass looks like a flat tinted overlay, or curtains and leaves do not glow when lit from behind.",
    trueCriteria: "User wants realistic glass, liquids, or thin materials that let light through, or backlit objects look opaque.",
    falseCriteria: "User is not working on material appearance.",
    related: ["Subsurface scattering (SSS)", "Caustics", "Fresnel"]
  },
  {
    id: "thin_film", term: "Thin-film interference", aliases: ["Iridescence", "Soap bubble shading"], domain: "Materials",
    definition: "Simulate rainbow color shifts from very thin layers, such as soap bubbles, oil slicks, beetle shells, and heat-tinted metal.",
    when: "Soap bubbles, oil on water, or iridescent surfaces look flat and single-colored.",
    trueCriteria: "User wants rainbow, iridescent, or color-shifting surfaces like soap bubbles, oil slicks, or beetle shells.",
    falseCriteria: "User is not working on material appearance.",
    related: ["Fresnel", "Clear coat"]
  },
  {
    id: "fresnel", term: "Fresnel", aliases: ["Fresnel effect", "Schlick approximation"], domain: "Materials",
    definition: "Make surfaces reflect more at grazing angles, which is why water mirrors the sky at a distance but is clear straight down.",
    when: "Water, glass, and floors reflect the same amount from every angle and look fake.",
    trueCriteria: "User says water, glass, or surfaces look fake, or reflections look too strong or too weak depending on viewing angle.",
    falseCriteria: "User is not working on material shading.",
    related: ["BRDF", "Physically based rendering (PBR)"]
  },
  {
    id: "roughness_metalness", term: "Roughness / metalness workflow", aliases: ["Metallic-roughness workflow", "PBR textures", "Specular-gloss workflow"], domain: "Materials",
    definition: "Author materials with base color, metalness, and roughness maps in valid real-world ranges, so they behave correctly under all lighting.",
    when: "Artists hand-tune shininess per scene, and materials look different in every lighting setup.",
    trueCriteria: "User wants to make realistic textures or materials, or their materials look wrong, too shiny, or too dull.",
    falseCriteria: "User is not authoring 3D materials.",
    related: ["Physically based rendering (PBR)", "GGX microfacet model", "Texel density"]
  },
  {
    id: "normal_mapping", term: "Normal mapping", aliases: ["Normal maps", "Bump mapping"], domain: "Materials",
    definition: "Store per-pixel surface directions in a texture, so flat low-poly surfaces shade as if they had bumps, scratches, and fine detail.",
    when: "Low-poly models look smooth and plain, but adding real geometry for every detail is too expensive.",
    trueCriteria: "User wants surfaces to look detailed, bumpy, or textured without adding more polygons.",
    falseCriteria: "User is not working on 3D surface detail.",
    related: ["Parallax occlusion mapping (POM)", "Displacement and tessellation", "Detail maps"]
  },
  {
    id: "pom", term: "Parallax occlusion mapping (POM)", aliases: ["POM", "Parallax mapping"], domain: "Materials",
    definition: "Ray-march a height map in the shader so bricks, cobblestones, and tiles appear to have real depth that shifts with the view angle.",
    when: "Normal-mapped bricks and stones look flat when viewed at an angle.",
    trueCriteria: "User wants bricks, stones, or tiles to look deep and 3D without real geometry, or normal maps look flat at angles.",
    falseCriteria: "User is not working on 3D surface detail.",
    related: ["Normal mapping", "Displacement and tessellation"]
  },
  {
    id: "displacement", term: "Displacement and tessellation", aliases: ["Displacement mapping", "Tessellation"], domain: "Materials",
    definition: "Subdivide geometry and push vertices by a height map, creating real 3D detail that changes silhouettes and casts shadows.",
    when: "Rocky terrain and rough walls have perfectly straight silhouettes that give away the flat geometry.",
    trueCriteria: "User wants real 3D surface detail with correct silhouettes and shadows, such as terrain, rocks, or rough walls.",
    falseCriteria: "User is not working on 3D surface detail.",
    related: ["Parallax occlusion mapping (POM)", "Normal mapping", "Virtualized geometry"]
  },
  {
    id: "detail_maps", term: "Detail maps", aliases: ["Detail textures", "Detail normals"], domain: "Materials",
    definition: "Overlay small tiling textures on top of a base texture, so surfaces stay sharp up close without huge unique textures.",
    when: "Surfaces look blurry or smeared when the camera gets close.",
    trueCriteria: "User says textures look blurry, low-resolution, or smeared up close.",
    falseCriteria: "User is not working on texture detail.",
    related: ["Texel density", "Normal mapping", "Anti-tiling (texture bombing)"]
  },
  {
    id: "triplanar_mapping", term: "Triplanar mapping", aliases: ["Triplanar projection", "Box mapping"], domain: "Materials",
    definition: "Project textures from three axes and blend by surface direction, so cliffs and procedural meshes get textures without UV stretching.",
    when: "Terrain cliffs and generated meshes show smeared, stretched textures.",
    trueCriteria: "User sees stretched or smeared textures on cliffs, steep terrain, or procedural meshes, or has meshes without UVs.",
    falseCriteria: "User is not texturing 3D surfaces.",
    related: ["Terrain blending", "Anti-tiling (texture bombing)"]
  },
  {
    id: "anti_tiling", term: "Anti-tiling (texture bombing)", aliases: ["Texture bombing", "Stochastic texturing", "Tiling breakup"], domain: "Materials",
    definition: "Randomize the placement, rotation, or blending of repeated texture tiles, so large surfaces do not show an obvious repeating grid.",
    when: "Grass, sand, or ground textures show an obvious repeating pattern across the landscape.",
    trueCriteria: "User says textures look repetitive or show an obvious tiling pattern over large areas.",
    falseCriteria: "User is not texturing large surfaces.",
    related: ["Detail maps", "Triplanar mapping", "Material layering"]
  },
  {
    id: "decals", term: "Decals", aliases: ["Deferred decals", "Projected decals"], domain: "Materials",
    definition: "Project textures such as bullet holes, graffiti, cracks, or dirt onto existing surfaces without changing their base materials.",
    when: "Environments look too clean and uniform, or impacts leave no marks.",
    trueCriteria: "User wants bullet holes, blood, cracks, graffiti, stains, or grime on surfaces, or environments look too clean.",
    falseCriteria: "User is not working on surface detail in a 3D scene.",
    related: ["Weathering masks", "Material layering"]
  },
  {
    id: "weathering", term: "Weathering masks", aliases: ["Wear masks", "Grime masks", "Edge wear"], domain: "Materials",
    definition: "Use masks driven by curvature, occlusion, and height to add rust, chipped paint on edges, and dirt in crevices where they naturally collect.",
    when: "Assets look brand new and CG-clean, with no history or use.",
    trueCriteria: "User wants surfaces to look aged, worn, rusty, dirty, or used, or assets look too clean and new.",
    falseCriteria: "User is not working on material appearance.",
    related: ["Decals", "Material layering", "Wetness and puddles"]
  },
  {
    id: "wetness", term: "Wetness and puddles", aliases: ["Wet surfaces", "Puddles", "Rain wetness"], domain: "Materials",
    definition: "Darken and smooth materials when wet, fill low spots with reflective puddles, and drive it all from a weather value.",
    when: "Rain falls but the ground looks bone dry.",
    trueCriteria: "User wants surfaces to look wet in rain, puddles to form, or weather to change how the ground looks.",
    falseCriteria: "User is not working on weather effects on surfaces.",
    related: ["Weathering masks", "Screen-space reflections (SSR)", "Snow and dust accumulation"]
  },
  {
    id: "snow_accumulation", term: "Snow and dust accumulation", aliases: ["Snow accumulation", "Dust accumulation", "Top-down coverage"], domain: "Materials",
    definition: "Blend snow, sand, or dust onto upward-facing surfaces based on surface direction, so coverage collects where it naturally would.",
    when: "Snow is painted onto assets by hand, or a snowy level reuses props that look oddly clean.",
    trueCriteria: "User wants snow, dust, or sand to settle naturally on objects and terrain, or wants seasonal or weather changes.",
    falseCriteria: "User is not working on environmental surface effects.",
    related: ["Wetness and puddles", "Material layering"]
  },
  {
    id: "texel_density", term: "Texel density", domain: "Materials",
    definition: "Keep texture pixels per meter consistent across assets, so nothing looks oddly blurry or oddly sharp next to its neighbors.",
    when: "Some props look crisp while the wall next to them looks blurry and low-resolution.",
    trueCriteria: "User says some textures look blurry next to others, or texture sharpness is inconsistent across a scene.",
    falseCriteria: "User is not authoring textured 3D assets.",
    related: ["Detail maps", "Virtual texturing"]
  },
  {
    id: "virtual_texturing", term: "Virtual texturing", aliases: ["Sparse virtual textures", "Megatextures", "Runtime virtual texturing"], domain: "Materials",
    definition: "Stream only the visible tiles of enormous textures into a page cache, so huge unique textures fit in limited memory.",
    when: "Large terrains need unique, detailed texturing that does not fit in video memory.",
    trueCriteria: "User wants huge, detailed, unique textures for terrains or worlds, or runs out of video memory from textures.",
    falseCriteria: "User is not managing large textures.",
    related: ["Asset streaming", "Texel density"]
  },
  {
    id: "photogrammetry", term: "Photogrammetry materials", aliases: ["Scanned materials", "Photoscanned assets"], domain: "Materials",
    definition: "Capture real-world surfaces from photos and process them into PBR textures with lighting removed, for highly realistic materials.",
    when: "Hand-made materials such as rock, bark, and soil look synthetic.",
    trueCriteria: "User wants photorealistic rocks, ground, bark, or real-world surfaces in their game or scene.",
    falseCriteria: "User is not creating realistic 3D materials.",
    related: ["Roughness / metalness workflow", "Physically based rendering (PBR)"]
  },
  {
    id: "material_layering", term: "Material layering", aliases: ["Material blending", "Layered materials", "Vertex paint blending"], domain: "Materials",
    definition: "Stack and blend materials such as moss over stone or mud over grass through masks or vertex paint, instead of authoring unique textures.",
    when: "Every variant of a surface needs its own texture set, and transitions between materials look like hard seams.",
    trueCriteria: "User wants to blend materials such as moss, mud, or rust over base surfaces, or sees hard seams between materials.",
    falseCriteria: "User is not authoring 3D materials.",
    related: ["Weathering masks", "Decals", "Terrain blending"]
  }
];

const ATMOSPHERE = [
  {
    id: "atmospheric_scattering", term: "Atmospheric scattering", aliases: ["Physically based sky", "Rayleigh / Mie scattering", "Physical sun and sky intensity"], domain: "Atmosphere & Water",
    definition: "Compute sky color and sunlight from how air molecules and haze scatter light, so blue skies, red sunsets, and sun brightness come out right at any time of day.",
    when: "A painted skybox does not match the lighting, or sunsets and time-of-day changes look fake.",
    trueCriteria: "User wants a realistic sky, sunsets, or a day-night cycle, or the sky does not match the scene lighting.",
    falseCriteria: "User is not rendering skies or outdoor lighting.",
    related: ["Aerial perspective", "Volumetric clouds", "HDR rendering"]
  },
  {
    id: "aerial_perspective", term: "Aerial perspective", aliases: ["Atmospheric perspective", "Distance haze"], domain: "Atmosphere & Water",
    definition: "Fade and tint distant objects toward the sky color as light scatters through air, which gives landscapes a sense of scale and depth.",
    when: "Mountains far away look as crisp and saturated as nearby rocks, so the world feels small.",
    trueCriteria: "User wants landscapes to feel huge or deep, or distant objects look too sharp and close.",
    falseCriteria: "User is not rendering large outdoor scenes.",
    related: ["Atmospheric scattering", "Height fog"]
  },
  {
    id: "volumetric_fog", term: "Volumetric fog", aliases: ["Froxels", "Participating media"], domain: "Atmosphere & Water",
    definition: "Simulate light scattering through fog, smoke, or dust in a 3D grid of view-aligned cells, so fog is lit and shadowed by lights.",
    when: "Fog is a flat color fade that ignores lights, shadows, and flashlights.",
    trueCriteria: "User wants fog, mist, smoke, or dust that reacts to lights and shadows, or wants a moody atmospheric scene.",
    falseCriteria: "User is not rendering fog or atmosphere.",
    related: ["God rays", "Height fog", "Volumetric clouds"]
  },
  {
    id: "god_rays", term: "God rays", aliases: ["Light shafts", "Crepuscular rays"], domain: "Atmosphere & Water",
    definition: "Render visible beams of light where sunlight or lamps pass through gaps, trees, or windows into hazy air.",
    when: "Sunlight through a forest canopy or a window looks flat with no visible beams.",
    trueCriteria: "User wants visible light beams through trees, windows, or clouds.",
    falseCriteria: "User is not working on atmospheric lighting.",
    related: ["Volumetric fog", "Atmospheric scattering"]
  },
  {
    id: "volumetric_clouds", term: "Volumetric clouds", domain: "Atmosphere & Water",
    definition: "Ray-march 3D noise-based cloud volumes that are lit by the sun, cast shadows, and can be flown through.",
    when: "Clouds are flat sky textures that look fake from below or when flying.",
    trueCriteria: "User wants realistic 3D clouds, flight through clouds, or dynamic weather skies.",
    falseCriteria: "User is not rendering skies or clouds.",
    related: ["Atmospheric scattering", "Volumetric fog"]
  },
  {
    id: "height_fog", term: "Height fog", aliases: ["Exponential height fog", "Ground fog"], domain: "Atmosphere & Water",
    definition: "Make fog thicker near the ground and thinner with altitude, so valleys fill with mist while peaks stay clear.",
    when: "Uniform fog hides everything equally, including mountaintops that should poke out.",
    trueCriteria: "User wants low-lying mist in valleys or over water, or fog that depends on altitude.",
    falseCriteria: "User is not rendering fog.",
    related: ["Volumetric fog", "Aerial perspective"]
  },
  {
    id: "rain_effects", term: "Rain effects", aliases: ["Rain streaks", "Rain splashes", "Weather particles"], domain: "Atmosphere & Water",
    definition: "Combine motion-stretched rain streaks, ground splashes, drips, and occlusion so rain stops under roofs and reads as real weather.",
    when: "Rain looks like falling dots, falls through ceilings, or leaves no splashes.",
    trueCriteria: "User wants convincing rain or storms in their game.",
    falseCriteria: "User is not rendering weather.",
    related: ["Wetness and puddles", "Volumetric fog"]
  },
  {
    id: "fft_ocean", term: "FFT ocean", aliases: ["Tessendorf waves", "Gerstner waves", "Ocean simulation"], domain: "Atmosphere & Water",
    definition: "Generate ocean surfaces from a wave spectrum with FFTs (or summed Gerstner waves), giving realistic choppy, tiling seas.",
    when: "The sea is a flat plane with a scrolling normal map and looks like a lake.",
    trueCriteria: "User wants realistic ocean waves, open seas, or boats on rough water.",
    falseCriteria: "User is not rendering oceans or large water bodies.",
    related: ["Foam and whitecaps", "Fresnel", "Underwater scattering"]
  },
  {
    id: "foam_whitecaps", term: "Foam and whitecaps", aliases: ["Ocean foam", "Whitecaps"], domain: "Atmosphere & Water",
    definition: "Add foam where waves crest, collide, or meet objects and shores, often driven by wave steepness and a decaying foam buffer.",
    when: "Waves crash with no foam, and boats or rocks leave no trail in the water.",
    trueCriteria: "User wants foam on waves, wakes behind boats, or surf around rocks.",
    falseCriteria: "User is not rendering water.",
    related: ["FFT ocean", "Shoreline wetness"]
  },
  {
    id: "shoreline_wetness", term: "Shoreline wetness", aliases: ["Shoreline blending", "Wave run-up"], domain: "Atmosphere & Water",
    definition: "Darken and gloss sand and rocks where waves reach, and blend the water edge softly with depth so shores do not show a hard line.",
    when: "Water meets the beach in a sharp, artificial line.",
    trueCriteria: "User says the edge where water meets land looks harsh or fake, or wants realistic beaches.",
    falseCriteria: "User is not rendering water edges.",
    related: ["Wetness and puddles", "Foam and whitecaps"]
  },
  {
    id: "underwater_scattering", term: "Underwater scattering", aliases: ["Underwater absorption", "Water fog"], domain: "Atmosphere & Water",
    definition: "Absorb red light first and scatter blue-green with depth, so underwater scenes fade and tint naturally.",
    when: "Underwater areas look like the surface world with a blue filter.",
    trueCriteria: "User wants underwater scenes or deep water to look realistic.",
    falseCriteria: "User is not rendering underwater or water depth.",
    related: ["Caustics", "FFT ocean", "Refraction"]
  },
  {
    id: "refraction", term: "Refraction", aliases: ["Screen-space refraction", "Distortion"], domain: "Atmosphere & Water",
    definition: "Bend the view of what lies behind water, glass, or heat haze by offsetting the background based on surface normals.",
    when: "Looking through water or glass shows the background perfectly straight.",
    trueCriteria: "User wants water, glass, ice, or heat haze to distort what is behind them.",
    falseCriteria: "User is not rendering transparent surfaces.",
    related: ["Translucency and transmission", "Fresnel", "Underwater scattering"]
  }
];

const CAMERA_POST = [
  {
    id: "tone_mapping", term: "Tone mapping", aliases: ["ACES", "AgX", "Filmic tone mapping"], domain: "Camera & Post-Processing",
    definition: "Compress HDR scene brightness into displayable range with a filmic curve, so highlights roll off gracefully instead of clipping.",
    when: "Bright areas turn into flat white or skew to odd yellows, and the image looks digital and harsh.",
    trueCriteria: "User says bright areas look blown out, colors look harsh or oversaturated, or wants a cinematic look.",
    falseCriteria: "User is not working on final image output.",
    related: ["HDR rendering", "Exposure and eye adaptation", "Color grading"]
  },
  {
    id: "eye_adaptation", term: "Exposure and eye adaptation", aliases: ["Auto exposure", "Eye adaptation", "Histogram exposure"], domain: "Camera & Post-Processing",
    definition: "Adjust exposure automatically, like an eye or camera, so walking from a dark cave into sunlight briefly dazzles and then settles.",
    when: "Interiors are pitch black or exteriors are blinding because exposure is fixed.",
    trueCriteria: "User says the scene is too dark indoors or too bright outdoors, or wants light adaptation between areas.",
    falseCriteria: "User is not working on scene brightness.",
    related: ["Tone mapping", "Physical camera"]
  },
  {
    id: "color_grading", term: "Color grading", aliases: ["LUT", "Color lookup table", "Color correction"], domain: "Camera & Post-Processing",
    definition: "Shift the final image's colors and contrast, often through a lookup table, to set mood and a consistent visual identity.",
    when: "The game looks correct but bland, with no distinctive mood or style.",
    trueCriteria: "User wants a specific mood, cinematic look, or style for their game's colors.",
    falseCriteria: "User is not working on final image color.",
    related: ["Tone mapping", "White balance", "Look development"]
  },
  {
    id: "white_balance", term: "White balance", aliases: ["Color temperature"], domain: "Camera & Post-Processing",
    definition: "Neutralize or intentionally tint the light's color temperature so whites look white under warm or cool lighting.",
    when: "Scenes look overly orange under lamps or overly blue in shade.",
    trueCriteria: "User says the whole image looks too orange, too blue, or color-tinted.",
    falseCriteria: "User is not working on image color.",
    related: ["Color grading", "Physical camera"]
  },
  {
    id: "physical_camera", term: "Physical camera", aliases: ["Aperture, shutter, ISO", "Physical exposure"], domain: "Camera & Post-Processing",
    definition: "Drive exposure, depth of field, and motion blur from real camera settings so effects stay consistent with each other.",
    when: "Depth of field, blur, and brightness are tuned separately and contradict each other.",
    trueCriteria: "User wants camera effects that behave like a real camera, or cinematic shots matching real photography.",
    falseCriteria: "User is not configuring a rendering camera.",
    related: ["Depth of field", "Motion blur", "Exposure and eye adaptation"]
  },
  {
    id: "depth_of_field", term: "Depth of field", aliases: ["Bokeh", "DOF"], domain: "Camera & Post-Processing",
    definition: "Blur things in front of and behind the focus distance, with shaped bokeh highlights, to direct attention.",
    when: "Cutscenes and close-ups feel flat because everything is equally sharp.",
    trueCriteria: "User wants blurry backgrounds, cinematic focus, or bokeh in their game or render.",
    falseCriteria: "User is not working on camera effects.",
    related: ["Physical camera", "Motion blur"]
  },
  {
    id: "motion_blur", term: "Motion blur", aliases: ["Per-object motion blur", "Camera motion blur"], domain: "Camera & Post-Processing",
    definition: "Blur moving objects and camera motion along their motion vectors to make movement look smooth, especially at lower frame rates.",
    when: "Fast motion looks choppy and strobing, or existing blur smears everything during camera turns.",
    trueCriteria: "User wants fast motion to look smoother or more cinematic, or their motion blur looks bad.",
    falseCriteria: "User is not working on camera effects.",
    related: ["Motion vectors", "Physical camera"]
  },
  {
    id: "bloom", term: "Bloom", aliases: ["Glare", "Glow"], domain: "Camera & Post-Processing",
    definition: "Spread light from very bright pixels into their surroundings, mimicking lens and eye scattering so bright things feel bright.",
    when: "Lights, neon, and the sun look flat and dim despite being bright.",
    trueCriteria: "User wants lights or neon to glow, or bright things to feel brighter.",
    falseCriteria: "User is not working on post-processing.",
    related: ["HDR rendering", "Lens flare", "Emissive surfaces"]
  },
  {
    id: "lens_flare", term: "Lens flare", domain: "Camera & Post-Processing",
    definition: "Add streaks and ghost shapes from bright lights reflecting inside a simulated lens.",
    when: "Looking at the sun lacks the familiar camera flare that sells the shot.",
    trueCriteria: "User wants cinematic lens flares from the sun or bright lights.",
    falseCriteria: "User is not working on camera effects.",
    related: ["Bloom", "Chromatic aberration"]
  },
  {
    id: "chromatic_aberration", term: "Chromatic aberration", aliases: ["Color fringing"], domain: "Camera & Post-Processing",
    definition: "Offset red, green, and blue toward the screen edges like a cheap lens, used subtly for realism or heavily for stylized effects.",
    when: "The image looks too clean and CG, or the effect is overdone and blurry.",
    trueCriteria: "User wants a lens or camera-imperfection look, or color fringing on screen edges.",
    falseCriteria: "User is not working on camera effects.",
    related: ["Lens distortion", "Vignetting", "Film grain"]
  },
  {
    id: "vignetting", term: "Vignetting", aliases: ["Vignette"], domain: "Camera & Post-Processing",
    definition: "Darken the image toward the corners to frame the center and mimic real lenses.",
    when: "Shots lack focus on the center, or a heavy vignette makes the edges muddy.",
    trueCriteria: "User wants darker screen corners or a framed, cinematic look.",
    falseCriteria: "User is not working on post-processing.",
    related: ["Chromatic aberration", "Color grading"]
  },
  {
    id: "film_grain", term: "Film grain", aliases: ["Sensor noise"], domain: "Camera & Post-Processing",
    definition: "Overlay subtle animated noise like film or a camera sensor, which also hides color banding.",
    when: "The image looks sterile, or smooth gradients show visible banding steps.",
    trueCriteria: "User wants a filmic or found-footage look, or wants to hide banding in gradients.",
    falseCriteria: "User is not working on post-processing.",
    related: ["Blue noise dithering", "Halation"]
  },
  {
    id: "lens_distortion", term: "Lens distortion", aliases: ["Barrel distortion", "Panini projection"], domain: "Camera & Post-Processing",
    definition: "Bend the image like a real lens, or use projections such as Panini to reduce stretched edges at wide fields of view.",
    when: "Wide field-of-view settings stretch objects at the screen edges.",
    trueCriteria: "User says objects stretch at the edges with a wide field of view, or wants a fisheye or real-lens look.",
    falseCriteria: "User is not configuring camera projection.",
    related: ["Chromatic aberration", "Physical camera"]
  },
  {
    id: "halation", term: "Halation", domain: "Camera & Post-Processing",
    definition: "Add the reddish glow that film shows around bright highlights, a subtle cue that sells a film-camera look.",
    when: "A film look feels digital despite grain and grading.",
    trueCriteria: "User wants an authentic analog film look.",
    falseCriteria: "User is not working on film-style post-processing.",
    related: ["Film grain", "Bloom"]
  },
  {
    id: "taa", term: "Temporal anti-aliasing (TAA)", aliases: ["TAA"], domain: "Camera & Post-Processing",
    definition: "Jitter the camera slightly each frame and blend frames over time, smoothing jagged edges and shimmer cheaply.",
    when: "Edges are jagged and thin details crawl and shimmer as the camera moves.",
    trueCriteria: "User says edges look jagged, details shimmer or crawl, or wants smoother anti-aliasing.",
    falseCriteria: "User is not working on anti-aliasing.",
    related: ["Ghosting and disocclusion", "Motion vectors", "Temporal upscaling (TAAU)"]
  },
  {
    id: "taau", term: "Temporal upscaling (TAAU)", aliases: ["TAAU", "Temporal super resolution"], domain: "Camera & Post-Processing",
    definition: "Reconstruct a high-resolution image from jittered lower-resolution frames accumulated over time.",
    when: "Native-resolution rendering is too expensive but plain upscaling looks blurry.",
    trueCriteria: "User wants sharp output while rendering at lower resolution.",
    falseCriteria: "User is not working on upscaling or anti-aliasing.",
    related: ["Temporal anti-aliasing (TAA)", "Dynamic resolution"]
  },
  {
    id: "spatial_aa", term: "MSAA / FXAA / SMAA", aliases: ["MSAA", "FXAA", "SMAA", "Multisample anti-aliasing"], domain: "Camera & Post-Processing",
    definition: "Smooth jagged edges by sampling geometry more densely (MSAA) or by detecting and blurring edges after rendering (FXAA, SMAA), without temporal blur.",
    when: "TAA causes ghosting or blur, or the renderer is forward-shaded and VR or mobile needs crisp anti-aliasing.",
    trueCriteria: "User wants jagged edges fixed without blur or ghosting, especially in VR, mobile, or forward rendering.",
    falseCriteria: "User is not working on anti-aliasing.",
    related: ["Temporal anti-aliasing (TAA)", "Alpha to coverage"]
  },
  {
    id: "ghosting", term: "Ghosting and disocclusion", aliases: ["Ghosting", "Disocclusion", "Temporal smearing"], domain: "Camera & Post-Processing",
    definition: "Temporal techniques leave trails behind moving objects, or noise where hidden areas are revealed; fix with history rejection and clamping.",
    when: "Moving characters leave smeary trails, or edges flash with noise when objects move.",
    trueCriteria: "User sees trails, smears, or ghost images behind moving objects, or noisy edges appearing when things move.",
    falseCriteria: "User is not using temporal rendering techniques.",
    related: ["Temporal anti-aliasing (TAA)", "Motion vectors", "Denoising"]
  },
  {
    id: "motion_vectors", term: "Motion vectors", aliases: ["Velocity buffer"], domain: "Camera & Post-Processing",
    definition: "Store per-pixel screen motion between frames, which TAA, upscalers, denoisers, and motion blur rely on.",
    when: "Animated or particle objects ghost under TAA or DLSS because they write no motion vectors.",
    trueCriteria: "User sees ghosting on specific objects with TAA or upscalers, or is integrating DLSS, FSR, or motion blur.",
    falseCriteria: "User is not working on temporal rendering.",
    related: ["Ghosting and disocclusion", "Motion blur"]
  },
  {
    id: "denoising", term: "Denoising", aliases: ["SVGF", "A-trous filter", "Ray tracing denoiser"], domain: "Camera & Post-Processing",
    definition: "Reconstruct clean lighting from very few noisy ray-traced samples using spatial and temporal filters guided by depth and normals.",
    when: "Ray-traced shadows, reflections, or GI look grainy at real-time sample counts.",
    trueCriteria: "User's ray-traced lighting, shadows, or reflections look grainy or noisy.",
    falseCriteria: "User is not using sampled ray-traced effects.",
    related: ["ReSTIR", "Ghosting and disocclusion", "Importance sampling"]
  },
  {
    id: "specular_aliasing", term: "Specular aliasing", aliases: ["Specular shimmer", "Geometric specular AA"], domain: "Camera & Post-Processing",
    definition: "Tiny bright highlights flicker as the camera moves; reduce them by widening roughness based on normal variation.",
    when: "Shiny surfaces and normal-mapped details sparkle and flicker in motion.",
    trueCriteria: "User says shiny surfaces sparkle, flicker, or shimmer when the camera moves.",
    falseCriteria: "User is not dealing with shading artifacts.",
    related: ["Temporal stability", "Mip mapping", "Normal mapping"]
  },
  {
    id: "mip_mapping", term: "Mip mapping", aliases: ["Mipmaps"], domain: "Camera & Post-Processing",
    definition: "Store progressively smaller prefiltered copies of textures and sample the right size by distance, avoiding sparkle and moire.",
    when: "Distant textures shimmer, sparkle, or form moire patterns.",
    trueCriteria: "User sees shimmering, sparkling, or moire patterns on distant textures.",
    falseCriteria: "User is not working on texture sampling.",
    related: ["Anisotropic filtering", "Asset compression"]
  },
  {
    id: "anisotropic_filtering", term: "Anisotropic filtering", domain: "Camera & Post-Processing",
    definition: "Sample textures along the stretched direction when viewed at steep angles, so floors and roads stay sharp into the distance.",
    when: "Roads and floors turn into a blurry smear a few meters ahead.",
    trueCriteria: "User says floors, roads, or ground textures look blurry at a distance or at angles.",
    falseCriteria: "User is not working on texture sampling.",
    related: ["Mip mapping"]
  },
  {
    id: "temporal_stability", term: "Temporal stability", aliases: ["Image stability", "Flicker"], domain: "Camera & Post-Processing",
    definition: "Keep the image steady over time so nothing flickers, crawls, or pops when the camera moves slowly.",
    when: "Small details, shadows, or lighting flicker frame to frame even with a still camera.",
    trueCriteria: "User says the image flickers, crawls, buzzes, or pops when the camera moves or holds still.",
    falseCriteria: "User is not dealing with real-time image quality.",
    related: ["Temporal anti-aliasing (TAA)", "Specular aliasing", "Blue noise dithering"]
  },
  {
    id: "blue_noise", term: "Blue noise dithering", aliases: ["Blue noise", "Dithering"], domain: "Camera & Post-Processing",
    definition: "Use evenly spread noise patterns for dithering and sampling, so randomness looks like fine grain and denoises well instead of blotches.",
    when: "Gradients show banding, or stochastic effects show ugly clumpy noise.",
    trueCriteria: "User sees color banding in gradients, or blotchy noise in sampled effects.",
    falseCriteria: "User is not dealing with noise or banding.",
    related: ["Film grain", "Denoising", "Importance sampling"]
  }
];

const GEOMETRY = [
  {
    id: "virtualized_geometry", term: "Virtualized geometry", aliases: ["Meshlets", "Nanite-style geometry", "Cluster LOD"], domain: "Geometry & Detail",
    definition: "Split meshes into small clusters with a hierarchy of detail and stream and cull them on the GPU, so film-quality meshes render with no manual LODs.",
    when: "Artists spend weeks making LODs, or scenes cannot use the full-detail scanned assets.",
    trueCriteria: "User wants to render extremely detailed meshes or millions of triangles without manual LODs.",
    falseCriteria: "User is not rendering complex 3D geometry.",
    related: ["Mesh shaders", "Level of detail (LOD)", "GPU-driven rendering"]
  },
  {
    id: "mesh_shaders", term: "Mesh shaders", aliases: ["Task / amplification shaders"], domain: "Geometry & Detail",
    definition: "Process geometry in programmable meshlet workgroups that can cull and generate triangles directly, replacing the fixed vertex pipeline.",
    when: "Per-triangle culling and procedural geometry are bottlenecked by the classic vertex pipeline.",
    trueCriteria: "User wants modern GPU geometry processing, fine-grained culling, or procedural geometry on the GPU.",
    falseCriteria: "User is not writing low-level GPU geometry code.",
    related: ["Virtualized geometry", "GPU-driven rendering"]
  },
  {
    id: "alpha_to_coverage", term: "Alpha to coverage", domain: "Geometry & Detail",
    definition: "Turn alpha into MSAA coverage, so cutout foliage, fences, and hair get soft anti-aliased edges without sorting.",
    when: "Leaves and chain-link fences have harsh jagged edges or sizzle in motion.",
    trueCriteria: "User says leaves, grass, hair, or fences have jagged or sizzling edges.",
    falseCriteria: "User is not rendering cutout transparency.",
    related: ["Alpha testing vs alpha blending", "MSAA / FXAA / SMAA"]
  },
  {
    id: "alpha_test_blend", term: "Alpha testing vs alpha blending", aliases: ["Cutout transparency", "Alpha clipping", "Transparency sorting"], domain: "Geometry & Detail",
    definition: "Choose between hard cutouts that need no sorting (alpha test) and smooth see-through blending that must be sorted back to front (alpha blend).",
    when: "Transparent objects draw in the wrong order, or cutouts look jagged.",
    trueCriteria: "User says transparent objects render in the wrong order, disappear, or look jagged.",
    falseCriteria: "User is not rendering transparent or cutout objects.",
    related: ["Order-independent transparency", "Alpha to coverage", "Overdraw"]
  },
  {
    id: "oit", term: "Order-independent transparency", aliases: ["OIT", "Weighted blended OIT"], domain: "Geometry & Detail",
    definition: "Composite overlapping transparent surfaces correctly without sorting them first, using per-pixel lists or weighted blending.",
    when: "Overlapping glass, particles, or smoke flicker and pop as their sort order changes.",
    trueCriteria: "User sees transparent layers popping, flickering, or overlapping in the wrong order.",
    falseCriteria: "User is not rendering overlapping transparency.",
    related: ["Alpha testing vs alpha blending"]
  },
  {
    id: "hair_strands", term: "Hair and fur strands", aliases: ["Strand-based hair", "Hair cards", "Fur shells"], domain: "Geometry & Detail",
    definition: "Render hair as many thin strands or as textured cards and shells, with special shading for realistic highlights.",
    when: "Hair looks like a helmet or a flat plastic shape.",
    trueCriteria: "User wants realistic hair or fur on characters or animals.",
    falseCriteria: "User is not rendering hair or fur.",
    related: ["Anisotropic specular", "Alpha to coverage"]
  },
  {
    id: "cloth_simulation", term: "Cloth simulation", aliases: ["Cloth physics", "Verlet cloth"], domain: "Geometry & Detail",
    definition: "Simulate fabric as connected particles with constraints, so capes, flags, and clothing move and collide naturally.",
    when: "Capes and skirts are stiff, clip through legs, or move like rubber.",
    trueCriteria: "User wants capes, flags, curtains, or clothes to move naturally, or clothes clip through characters.",
    falseCriteria: "User is not simulating fabric.",
    related: ["Sheen", "Skinning and blend shapes"]
  },
  {
    id: "skinning", term: "Skinning and blend shapes", aliases: ["Skeletal skinning", "Morph targets", "Blend shapes", "Dual quaternion skinning"], domain: "Geometry & Detail",
    definition: "Deform meshes with bones (skinning) and stored shape offsets (blend shapes) for body movement and facial expressions.",
    when: "Elbows collapse when bent, or faces cannot show expressions.",
    trueCriteria: "User's character joints deform badly when bending, or they want facial expressions or lip sync.",
    falseCriteria: "User is not animating character meshes.",
    related: ["Inverse kinematics (IK)", "Cloth simulation"]
  },
  {
    id: "silhouette_detail", term: "Silhouette detail", domain: "Geometry & Detail",
    definition: "Spend polygons where the outline shows, because silhouettes reveal low poly counts even when surfaces are normal-mapped.",
    when: "Round objects show visible polygon corners along their edges.",
    trueCriteria: "User says round objects look polygonal or blocky along their outline.",
    falseCriteria: "User is not working on 3D model quality.",
    related: ["Normal mapping", "Displacement and tessellation", "Bevelled edges"]
  },
  {
    id: "bevelled_edges", term: "Bevelled edges", aliases: ["Edge bevels", "Chamfers", "Weighted normals"], domain: "Geometry & Detail",
    definition: "Round off hard edges slightly so they catch highlights like real manufactured objects, instead of looking razor-sharp and CG.",
    when: "Props look like perfect computer-generated boxes.",
    trueCriteria: "User says 3D models look too sharp, CG, or fake, or edges do not catch light.",
    falseCriteria: "User is not modeling 3D assets.",
    related: ["Silhouette detail", "Weathering masks"]
  }
];

const NATURE = [
  {
    id: "foliage_translucency", term: "Foliage translucency", aliases: ["Leaf transmission", "Two-sided foliage"], domain: "Nature",
    definition: "Let light pass through thin leaves and grass so they glow when backlit by the sun.",
    when: "Forests look dull and dark when facing the sun.",
    trueCriteria: "User wants leaves, plants, or grass to glow in sunlight or look alive.",
    falseCriteria: "User is not rendering vegetation.",
    related: ["Subsurface scattering (SSS)", "Translucency and transmission"]
  },
  {
    id: "wind_animation", term: "Wind animation", aliases: ["Vegetation wind", "Trunk, branch, and leaf sway"], domain: "Nature",
    definition: "Animate vegetation in layers, with trunks swaying slowly, branches bending, and leaves fluttering, driven by a shared wind field.",
    when: "Trees are frozen, or all plants wobble in sync like jelly.",
    trueCriteria: "User wants trees, grass, or plants to move in the wind naturally.",
    falseCriteria: "User is not animating vegetation.",
    related: ["Grass rendering", "Procedural animation"]
  },
  {
    id: "grass_rendering", term: "Grass rendering", aliases: ["Grass blades", "GPU grass"], domain: "Nature",
    definition: "Generate dense fields of individual grass blades on the GPU with LOD, wind, and interaction such as bending under players.",
    when: "Grass is sparse flat cards, or dense grass kills the frame rate.",
    trueCriteria: "User wants lush, dense, or interactive grass fields.",
    falseCriteria: "User is not rendering grass or ground cover.",
    related: ["Wind animation", "Instancing and batching", "Procedural scattering"]
  },
  {
    id: "procedural_scattering", term: "Procedural scattering", aliases: ["Foliage scattering", "Poisson disk placement"], domain: "Nature",
    definition: "Place trees, rocks, and props automatically from rules about slope, height, density, and spacing, instead of by hand.",
    when: "Hand-placing thousands of objects is slow, and the result looks repetitive or unnatural.",
    trueCriteria: "User wants to fill a large world with trees, rocks, or props automatically and naturally.",
    falseCriteria: "User is not populating environments.",
    related: ["Biome rules", "Grass rendering", "Instancing and batching"]
  },
  {
    id: "biome_rules", term: "Biome rules", aliases: ["Ecotopes", "Biomes"], domain: "Nature",
    definition: "Define which plants, materials, and props belong together based on climate, altitude, moisture, and slope, so regions feel ecologically coherent.",
    when: "Palm trees grow next to snow, or regions have no distinct identity.",
    trueCriteria: "User wants believable regions such as forests, deserts, or tundra in a procedural or large world.",
    falseCriteria: "User is not building natural environments.",
    related: ["Procedural scattering", "Erosion and hydrology"]
  },
  {
    id: "tree_growth", term: "Tree growth models", aliases: ["L-systems", "Space colonization"], domain: "Nature",
    definition: "Grow trees procedurally with rule-based L-systems or space-colonization algorithms, giving natural branching.",
    when: "Procedural trees look like symmetric lollipops or copies of each other.",
    trueCriteria: "User wants to generate varied, natural-looking trees or plants procedurally.",
    falseCriteria: "User is not generating vegetation.",
    related: ["Procedural scattering", "Wind animation"]
  },
  {
    id: "ground_clutter", term: "Leaf litter and ground clutter", aliases: ["Leaf litter", "Ground debris", "Ground cover"], domain: "Nature",
    definition: "Scatter small details such as leaves, twigs, pebbles, and debris over the ground so it stops reading as a flat texture.",
    when: "Forest floors look like flat painted carpets.",
    trueCriteria: "User says the ground looks flat, empty, or fake, or wants a detailed forest floor.",
    falseCriteria: "User is not building natural environments.",
    related: ["Procedural scattering", "Decals"]
  },
  {
    id: "terrain_blending", term: "Terrain blending", aliases: ["Object-terrain blending", "Mesh terrain blending"], domain: "Nature",
    definition: "Blend the bottoms of rocks and props into the terrain's material and normals, so they sit in the ground instead of looking dropped on it.",
    when: "Rocks look like they were pasted on top of the ground with a visible seam.",
    trueCriteria: "User says objects look placed on top of terrain with harsh seams instead of sitting in it.",
    falseCriteria: "User is not working on terrain.",
    related: ["Material layering", "Triplanar mapping"]
  },
  {
    id: "erosion", term: "Erosion and hydrology", aliases: ["Hydraulic erosion", "Thermal erosion", "River generation"], domain: "Nature",
    definition: "Simulate water flow and sediment over a heightmap to carve realistic valleys, ridges, and rivers in generated terrain.",
    when: "Generated terrain looks like blobby noise with no believable valleys or rivers.",
    trueCriteria: "User wants procedural terrain or mountains to look realistic, or wants rivers and valleys generated.",
    falseCriteria: "User is not generating terrain.",
    related: ["Biome rules", "Procedural scattering"]
  }
];

const AUDIO = [
  {
    id: "spatial_audio", term: "Spatial audio", aliases: ["3D audio", "HRTF", "Binaural audio", "Positional audio"], domain: "Audio",
    definition: "Place sounds in 3D around the listener using panning or head-related transfer functions, so players hear where things are, including above and behind.",
    when: "Players cannot tell where footsteps or gunfire come from.",
    trueCriteria: "User wants players to hear the direction of sounds, or footsteps and enemies are hard to locate by ear.",
    falseCriteria: "User is not working on game or app audio.",
    related: ["Distance attenuation", "Occlusion and obstruction", "Reverb zones"]
  },
  {
    id: "distance_attenuation", term: "Distance attenuation", aliases: ["Attenuation curves", "Falloff curves", "Rolloff"], domain: "Audio",
    definition: "Shape how a sound's volume and tone fall off with distance, with a tuned curve per sound type instead of a single default.",
    when: "Distant explosions are as loud as nearby ones, or quiet sounds vanish too early.",
    trueCriteria: "User says far sounds are too loud, near sounds too quiet, or volume changes with distance feel wrong.",
    falseCriteria: "User is not working on positional audio.",
    related: ["Spatial audio", "Air absorption", "Occlusion and obstruction"]
  },
  {
    id: "air_absorption", term: "Air absorption", aliases: ["Distance low-pass filter"], domain: "Audio",
    definition: "Remove high frequencies as sounds travel farther, so distant sounds turn muffled and dull like they do in real air.",
    when: "Far-off sounds are only quieter, not duller, so distance does not sound real.",
    trueCriteria: "User wants distant sounds to sound far away, muffled, or more realistic.",
    falseCriteria: "User is not working on positional audio.",
    related: ["Distance attenuation", "Occlusion and obstruction"]
  },
  {
    id: "audio_occlusion", term: "Occlusion and obstruction", aliases: ["Sound occlusion", "Sound obstruction", "Audio propagation"], domain: "Audio",
    definition: "Muffle sounds blocked by walls (occlusion) or partly blocked by objects (obstruction), and route sound around corners through openings.",
    when: "Enemies behind a wall sound as if they stand in the same room.",
    trueCriteria: "User says sounds pass through walls unrealistically, or wants sound muffled behind doors and walls.",
    falseCriteria: "User is not working on 3D audio.",
    related: ["Spatial audio", "Reverb zones"]
  },
  {
    id: "reverb_zones", term: "Reverb zones", aliases: ["Convolution reverb", "Impulse responses", "Acoustic spaces"], domain: "Audio",
    definition: "Apply room-specific echo and decay, from small rooms to caves to cathedrals, often with convolution of recorded impulse responses.",
    when: "A cave, a hallway, and an open field all sound the same.",
    trueCriteria: "User wants caves, halls, or rooms to sound different, or wants echo that matches the space.",
    falseCriteria: "User is not working on environmental audio.",
    related: ["Occlusion and obstruction", "Spatial audio"]
  },
  {
    id: "audio_ducking", term: "Mixing and ducking", aliases: ["Ducking", "Sidechain compression", "Mix snapshots", "Audio buses"], domain: "Audio",
    definition: "Group sounds into buses and lower less important sounds automatically when important ones play, such as dialogue over music.",
    when: "Dialogue gets buried under explosions and music.",
    trueCriteria: "User says dialogue or important sounds get drowned out, or the audio mix is muddy and too loud.",
    falseCriteria: "User is not mixing game audio.",
    related: ["Voice limiting", "Loudness normalization (LUFS)"]
  },
  {
    id: "adaptive_music", term: "Adaptive music", aliases: ["Dynamic music", "Vertical layering", "Horizontal resequencing", "Interactive music"], domain: "Audio",
    definition: "Change music in real time with gameplay by adding or removing layers or switching sections on beat, so combat swells and calm returns smoothly.",
    when: "Music cuts abruptly between tracks, or does not react when combat starts.",
    trueCriteria: "User wants music to change with gameplay, intensity, or combat without abrupt cuts.",
    falseCriteria: "User is not working on game music.",
    related: ["Mixing and ducking", "Pacing"]
  },
  {
    id: "sound_variation", term: "Sound variation", aliases: ["Round-robin samples", "Pitch randomization", "Random containers"], domain: "Audio",
    definition: "Rotate through several recordings and randomize pitch and volume slightly, so repeated sounds such as footsteps never sound copy-pasted.",
    when: "Footsteps and gunshots sound like the same robotic clip every time.",
    trueCriteria: "User says repeated sounds sound robotic, repetitive, or like a machine gun of the same clip.",
    falseCriteria: "User is not working on sound effects.",
    related: ["Surface-based footsteps", "Juice"]
  },
  {
    id: "surface_footsteps", term: "Surface-based footsteps", aliases: ["Footstep material switching", "Physical material sounds"], domain: "Audio",
    definition: "Pick footstep and impact sounds from the surface material underfoot, such as wood, metal, gravel, or water.",
    when: "Walking on metal grates sounds the same as walking on grass.",
    trueCriteria: "User wants footsteps or impacts to sound different on different floors or materials.",
    falseCriteria: "User is not working on game audio.",
    related: ["Sound variation", "Spatial audio"]
  },
  {
    id: "voice_limiting", term: "Voice limiting", aliases: ["Virtual voices", "Voice stealing", "Sound priority"], domain: "Audio",
    definition: "Cap how many sounds play at once and drop or virtualize the least important ones, keeping the mix clear and the CPU safe.",
    when: "A big battle plays hundreds of overlapping sounds, the mix turns to noise, and audio CPU spikes.",
    trueCriteria: "User says too many sounds play at once, audio gets noisy or crackles in busy scenes, or audio costs too much CPU.",
    falseCriteria: "User is not working on game audio.",
    related: ["Mixing and ducking", "Frame budget"]
  },
  {
    id: "doppler_effect", term: "Doppler effect", domain: "Audio",
    definition: "Shift a sound's pitch up as its source approaches and down as it passes, as with racing cars or jets.",
    when: "Fast cars and projectiles fly past with no pitch change.",
    trueCriteria: "User wants fast vehicles or projectiles to sound like they whoosh past.",
    falseCriteria: "User is not working on moving 3D sounds.",
    related: ["Spatial audio"]
  },
  {
    id: "audio_visual_sync", term: "Audio-visual sync", aliases: ["AV sync", "Audio latency"], domain: "Audio",
    definition: "Trigger sounds on the exact animation frame and keep audio output latency low, so impacts, footsteps, and lip movement line up.",
    when: "Hit sounds play a moment after the hit, or footsteps do not match the feet.",
    trueCriteria: "User says sounds play late, out of sync with animations, or audio feels delayed.",
    falseCriteria: "User is not syncing audio with visuals.",
    related: ["Hitstop", "Input-to-photon latency"]
  },
  {
    id: "loudness_normalization", term: "Loudness normalization (LUFS)", aliases: ["LUFS", "Loudness standards", "Dynamic range"], domain: "Audio",
    definition: "Measure and target perceived loudness with LUFS, so the game is not too loud or quiet compared with other games and keeps useful dynamic range.",
    when: "Players turn the volume up and down constantly, or the game blasts louder than everything else.",
    trueCriteria: "User says the game is too loud, too quiet, or volume levels are inconsistent.",
    falseCriteria: "User is not mastering audio output.",
    related: ["Mixing and ducking"]
  },
  {
    id: "audio_middleware", term: "Audio middleware", aliases: ["FMOD", "Wwise", "Audio events"], domain: "Audio",
    definition: "Let sound designers author interactive audio as events and parameters in a tool such as FMOD or Wwise, while code only fires events.",
    when: "Every sound tweak needs a programmer and a rebuild.",
    trueCriteria: "User wants sound designers to iterate on game audio without programmer help, or is choosing an audio engine.",
    falseCriteria: "User is not building a game audio pipeline.",
    related: ["Adaptive music", "Hot reloading"]
  }
];

const FUN = [
  {
    id: "core_loop", term: "Core loop", aliases: ["Gameplay loop", "Moment-to-moment loop"], domain: "Fun & Motivation",
    definition: "The short repeated cycle of actions at the heart of a game, such as explore, fight, loot, upgrade, which must be satisfying on its own.",
    when: "The game has many features but is not fun minute to minute.",
    trueCriteria: "User says their game is boring, not fun, or lacks a clear purpose for the player.",
    falseCriteria: "User is not designing gameplay.",
    related: ["Meta progression", "Flow state", "Risk and reward"]
  },
  {
    id: "meta_progression", term: "Meta progression", aliases: ["Progression systems", "Unlocks", "Persistent upgrades"], domain: "Fun & Motivation",
    definition: "Long-term goals that carry across sessions or runs, such as unlocks and upgrades, giving players a reason to return.",
    when: "Players finish a session and feel no reason to play again.",
    trueCriteria: "User wants players to keep coming back, feel progress over time, or have long-term goals.",
    falseCriteria: "User is not designing game progression.",
    related: ["Core loop", "Game economy (sinks and faucets)"]
  },
  {
    id: "flow_state", term: "Flow state", aliases: ["Flow channel", "Challenge-skill balance"], domain: "Fun & Motivation",
    definition: "Keep challenge just above the player's skill, so the game is neither boring nor frustrating and players lose track of time.",
    when: "Players quit from boredom early or from frustration later.",
    trueCriteria: "User says the game is too easy, too hard, boring, or frustrating.",
    falseCriteria: "User is not balancing game challenge.",
    related: ["Difficulty curve", "Dynamic difficulty adjustment"]
  },
  {
    id: "difficulty_curve", term: "Difficulty curve", aliases: ["Difficulty ramp", "Sawtooth pacing"], domain: "Fun & Motivation",
    definition: "Raise challenge over time in waves, with harder peaks followed by easier rest periods, rather than a flat line or a steep wall.",
    when: "One level suddenly spikes in difficulty and players quit there.",
    trueCriteria: "User says a level is too hard compared with others, players quit at one point, or difficulty feels uneven.",
    falseCriteria: "User is not designing level or game difficulty.",
    related: ["Flow state", "Pacing", "Playtesting"]
  },
  {
    id: "dda", term: "Dynamic difficulty adjustment", aliases: ["DDA", "Difficulty rubber-banding", "Adaptive difficulty"], domain: "Fun & Motivation",
    definition: "Adjust challenge quietly based on how the player performs, such as fewer enemies after repeated deaths or catch-up speed in racing games.",
    when: "Struggling players quit while skilled players get bored on the same settings.",
    trueCriteria: "User wants difficulty to adapt to each player's skill automatically, or wants trailing players to catch up.",
    falseCriteria: "User is not designing game difficulty. Not network rubber-banding.",
    related: ["Flow state", "Difficulty curve"]
  },
  {
    id: "risk_reward", term: "Risk and reward", aliases: ["Risk-reward tradeoff"], domain: "Fun & Motivation",
    definition: "Make bigger rewards cost bigger risks, so players make interesting decisions instead of always taking the safe option.",
    when: "There is one obvious best strategy and no tension in choices.",
    trueCriteria: "User says player choices are boring or obvious, or wants more tension and interesting decisions.",
    falseCriteria: "User is not designing game mechanics.",
    related: ["Meaningful choices", "Core loop"]
  },
  {
    id: "meaningful_choices", term: "Meaningful choices", aliases: ["Player agency", "Interesting decisions"], domain: "Fun & Motivation",
    definition: "Give players choices with clear, lasting consequences and no single dominant answer, so they feel ownership of the outcome.",
    when: "Choices are cosmetic, or one upgrade path is strictly better than the rest.",
    trueCriteria: "User wants player decisions to matter, more player agency, or fewer obvious best picks.",
    falseCriteria: "User is not designing game decisions.",
    related: ["Risk and reward", "Emergent gameplay", "Balance and dominant strategies"]
  },
  {
    id: "dominant_strategy", term: "Balance and dominant strategies", aliases: ["Game balance", "Dominant strategy", "Meta"], domain: "Fun & Motivation",
    definition: "Find and fix any option that is always best, using counters, costs, and data, so many strategies stay viable.",
    when: "Every player uses the same weapon or build because it outperforms everything.",
    trueCriteria: "User says one weapon, character, or strategy is overpowered, or everyone plays the same way.",
    falseCriteria: "User is not balancing game options.",
    related: ["Meaningful choices", "Telemetry and heatmaps"]
  },
  {
    id: "emergent_gameplay", term: "Emergent gameplay", aliases: ["Systemic design", "Systemic gameplay"], domain: "Fun & Motivation",
    definition: "Build simple systems that interact, such as fire, wind, and physics, so players discover solutions the designers never scripted.",
    when: "Every puzzle has exactly one scripted solution and replay value is low.",
    trueCriteria: "User wants creative player solutions, sandbox play, or systems that combine in surprising ways.",
    falseCriteria: "User is not designing game systems.",
    related: ["Meaningful choices", "Entity Component System (ECS)"]
  },
  {
    id: "reward_schedules", term: "Reward schedules", aliases: ["Variable rewards", "Loot tables", "Drop rates", "Pity timers"], domain: "Fun & Motivation",
    definition: "Decide when and how rewards drop, using fixed or variable schedules, weighted loot tables, and pity timers that guarantee drops after bad luck.",
    when: "Rare drops take so long that players feel cheated, or rewards come too predictably to excite.",
    trueCriteria: "User wants loot or rewards to feel exciting and fair, or players complain about bad luck with drops.",
    falseCriteria: "User is not designing rewards or loot.",
    related: ["Game economy (sinks and faucets)", "Meta progression"]
  },
  {
    id: "game_economy", term: "Game economy (sinks and faucets)", aliases: ["Sinks and faucets", "Currency sinks", "Inflation control"], domain: "Fun & Motivation",
    definition: "Balance how currency and items enter the game (faucets) against how they leave (sinks), so prices and progress stay meaningful.",
    when: "Players hoard so much gold that rewards stop mattering, or the market inflates.",
    trueCriteria: "User says players have too much currency, rewards feel worthless, or the in-game economy is inflating.",
    falseCriteria: "User is not designing game currency or items.",
    related: ["Reward schedules", "Meta progression"]
  },
  {
    id: "onboarding_tutorial", term: "Onboarding and tutorialization", aliases: ["Tutorial design", "Teach by doing", "First-time user experience (FTUE)"], domain: "Fun & Motivation",
    definition: "Teach mechanics through play in safe spaces, one idea at a time, instead of walls of text, then test them in combination.",
    when: "New players skip the tutorial text and quit confused in the first minutes.",
    trueCriteria: "User says new players get confused, quit early, or skip tutorials.",
    falseCriteria: "User is not designing a first-time experience.",
    related: ["Progressive disclosure", "Telegraphing", "Playtesting"]
  },
  {
    id: "pacing", term: "Pacing", aliases: ["Intensity curve", "Tension and release"], domain: "Fun & Motivation",
    definition: "Alternate high-intensity moments with quieter ones for exploration and story, so excitement keeps its impact.",
    when: "Nonstop action feels exhausting, or long quiet stretches feel dull.",
    trueCriteria: "User says the game feels exhausting, monotonous, or drags in places.",
    falseCriteria: "User is not designing game flow.",
    related: ["Difficulty curve", "Adaptive music"]
  },
  {
    id: "power_fantasy", term: "Power fantasy", aliases: ["Player empowerment"], domain: "Fun & Motivation",
    definition: "Make players feel strong and capable, often by letting them grow from weak to dominant over enemies they once feared.",
    when: "Combat feels weak and players never feel powerful despite upgrades.",
    trueCriteria: "User wants players to feel powerful, strong, or that upgrades are satisfying.",
    falseCriteria: "User is not designing player empowerment.",
    related: ["Juice", "Meta progression", "Weight and heft"]
  },
  {
    id: "intrinsic_motivation", term: "Intrinsic motivation", aliases: ["Self-determination theory", "Autonomy, competence, relatedness"], domain: "Fun & Motivation",
    definition: "Design for autonomy, competence, and relatedness, so players play because the activity itself is rewarding, not only for points.",
    when: "Players grind only for rewards and leave when the rewards stop.",
    trueCriteria: "User wants players to genuinely enjoy the game, not just grind for rewards, or wants long-term engagement without manipulation.",
    falseCriteria: "User is not designing player motivation.",
    related: ["Flow state", "Meaningful choices"]
  }
];

const GAME_UI = [
  {
    id: "diegetic_ui", term: "Diegetic UI", aliases: ["In-world UI", "Spatial UI"], domain: "Game UI",
    definition: "Show information inside the game world, such as ammo on the gun or health on the character's back, instead of on a flat overlay.",
    when: "A cluttered HUD breaks immersion, especially in VR or horror games.",
    trueCriteria: "User wants a more immersive interface, less HUD clutter, or UI that exists in the game world.",
    falseCriteria: "User is not designing game interfaces.",
    related: ["Minimal HUD", "Readable damage feedback"]
  },
  {
    id: "minimal_hud", term: "Minimal HUD", aliases: ["HUD clutter", "Contextual HUD", "Auto-hiding HUD"], domain: "Game UI",
    definition: "Show HUD elements only when they matter, such as health when damaged, and fade them out otherwise.",
    when: "The screen is covered with bars, icons, and counters that hide the action.",
    trueCriteria: "User says the HUD is cluttered, distracting, or covers the game.",
    falseCriteria: "User is not designing a game HUD.",
    related: ["Diegetic UI", "Visual hierarchy"]
  },
  {
    id: "damage_feedback", term: "Readable damage feedback", aliases: ["Hitmarkers", "Damage numbers", "Damage direction indicators", "Ghost health bar"], domain: "Game UI",
    definition: "Confirm hits and damage clearly with hitmarkers, numbers, direction indicators, and a delayed health bar that shows how much was lost.",
    when: "Players cannot tell if their shots land or where damage comes from.",
    trueCriteria: "User says players cannot tell if they hit something, how much damage they took, or where it came from.",
    falseCriteria: "User is not designing combat feedback.",
    related: ["Juice", "Hitstop", "Telegraphing"]
  },
  {
    id: "objective_markers", term: "Waypoints and off-screen indicators", aliases: ["Objective markers", "Off-screen indicators", "Compass bar"], domain: "Game UI",
    definition: "Point players toward goals and threats, clamping markers to the screen edge when targets are off-screen.",
    when: "Players get lost or are surprised by enemies they had no way to see.",
    trueCriteria: "User says players get lost, cannot find objectives, or do not know where enemies are.",
    falseCriteria: "User is not designing game navigation aids.",
    related: ["Minimap", "Environmental guidance"]
  },
  {
    id: "minimap", term: "Minimap", aliases: ["Radar", "Fog of war map"], domain: "Game UI",
    definition: "Show a small top-down map of the surroundings, rotating or north-up, with icons for points of interest.",
    when: "Players need constant orientation in a large or maze-like world.",
    trueCriteria: "User wants a minimap, radar, or players need help with orientation.",
    falseCriteria: "User is not designing game maps.",
    related: ["Waypoints and off-screen indicators"]
  },
  {
    id: "environmental_guidance", term: "Environmental guidance", aliases: ["Leading lines", "Yellow paint", "Breadcrumbing", "Landmarks"], domain: "Game UI",
    definition: "Guide players with lighting, color, landmarks, and composition instead of explicit markers, so the world itself shows the way.",
    when: "Players miss the critical path, or designers overuse arrows and markers.",
    trueCriteria: "User wants to guide players without HUD markers, or players keep getting lost in levels.",
    falseCriteria: "User is not designing levels.",
    related: ["Waypoints and off-screen indicators", "Visual hierarchy"]
  },
  {
    id: "controller_ui_navigation", term: "Controller UI navigation", aliases: ["Gamepad menu navigation", "Focus navigation", "D-pad navigation"], domain: "Game UI",
    definition: "Make every menu fully usable with a gamepad, with clear focus states, predictable directional movement, and consistent confirm and back buttons.",
    when: "Menus need a mouse, focus jumps unpredictably, or the selected item is unclear.",
    trueCriteria: "User says game menus are hard to use with a controller, or focus or selection is confusing.",
    falseCriteria: "User is not building game menus.",
    related: ["Dynamic button prompts", "Focus management"]
  },
  {
    id: "button_prompts", term: "Dynamic button prompts", aliases: ["Input glyphs", "Input device detection"], domain: "Game UI",
    definition: "Swap on-screen prompts to match the active input device, such as keyboard keys, Xbox, or PlayStation buttons, the moment the player switches.",
    when: "The game shows keyboard keys while the player uses a controller.",
    trueCriteria: "User wants button icons to match the controller or keyboard the player is using.",
    falseCriteria: "User is not showing input prompts.",
    related: ["Controller UI navigation", "Game accessibility options"]
  },
  {
    id: "title_safe_area", term: "Title-safe area", aliases: ["TV safe zone", "Overscan safe area", "UI safe zone"], domain: "Game UI",
    definition: "Keep critical HUD and text inside a margin that TVs and odd aspect ratios never crop, with a user setting to adjust it.",
    when: "On some TVs or ultrawide screens, HUD elements are cut off at the edges.",
    trueCriteria: "User says HUD or text gets cut off on TVs, consoles, or unusual screen sizes.",
    falseCriteria: "User is not designing game UI layout.",
    related: ["UI scaling", "Safe area insets"]
  },
  {
    id: "ui_scaling", term: "UI scaling", aliases: ["Resolution-independent UI", "Text size options", "DPI scaling"], domain: "Game UI",
    definition: "Lay out game UI with anchors and scale factors so it stays readable from handheld screens to 4K TVs viewed across a room.",
    when: "Text is tiny on a TV or Steam Deck, or the UI breaks at other resolutions.",
    trueCriteria: "User says game text is too small, UI looks wrong at other resolutions, or wants a text size option.",
    falseCriteria: "User is not designing game UI.",
    related: ["Title-safe area", "Typography scale"]
  },
  {
    id: "game_accessibility", term: "Game accessibility options", aliases: ["Control remapping", "Colorblind modes", "Subtitle options", "Hold-to-toggle"], domain: "Game UI",
    definition: "Offer remappable controls, colorblind-safe palettes, subtitles with speaker names, toggle instead of hold, and difficulty assists.",
    when: "Players with disabilities cannot play, or color is the only way to tell teams apart.",
    trueCriteria: "User wants their game playable by more people, including colorblind, deaf, or motor-impaired players.",
    falseCriteria: "User is not designing game options.",
    related: ["Accessibility (WCAG / ARIA)", "Dynamic button prompts"]
  },
  {
    id: "menu_responsiveness", term: "Menu responsiveness", aliases: ["Snappy menus", "Menu latency"], domain: "Game UI",
    definition: "Make menus react within a frame, skip long transitions on repeat, and never block input while assets load.",
    when: "Menus feel sluggish with slow fades, and players wait to change one setting.",
    trueCriteria: "User says game menus feel slow, laggy, or unresponsive.",
    falseCriteria: "User is not building game menus.",
    related: ["Micro-interactions", "Input buffering"]
  }
];

const PRODUCTION = [
  {
    id: "greybox", term: "Greyboxing", aliases: ["Blockout", "Whiteboxing"], domain: "Production & Quality",
    definition: "Build levels from simple untextured shapes first, so layout, scale, and flow get tested before any art is made.",
    when: "Expensive art is thrown away because the level layout did not play well.",
    trueCriteria: "User wants to test level design quickly, or art keeps getting redone after layout changes.",
    falseCriteria: "User is not building game levels.",
    related: ["Vertical slice", "Playtesting"]
  },
  {
    id: "vertical_slice", term: "Vertical slice", aliases: ["Prototype", "Proof of concept"], domain: "Production & Quality",
    definition: "Finish one short section at final quality across all disciplines, proving the game's look, feel, and pipeline before scaling up.",
    when: "The team builds wide but shallow and cannot show what the final game will be.",
    trueCriteria: "User needs to prove their game idea to a publisher or team, or wants to validate quality before full production.",
    falseCriteria: "User is not planning game production.",
    related: ["Greyboxing", "Scope management"]
  },
  {
    id: "playtesting", term: "Playtesting", aliases: ["User testing", "Blind playtests"], domain: "Production & Quality",
    definition: "Watch fresh players play without help and note where they struggle, get bored, or get lost, instead of trusting the team's own impressions.",
    when: "The team finds the game easy, but new players get stuck.",
    trueCriteria: "User wants to know if their game is fun, too hard, or confusing to real players.",
    falseCriteria: "User is not validating gameplay with players.",
    related: ["Telemetry and heatmaps", "Difficulty curve"]
  },
  {
    id: "telemetry", term: "Telemetry and heatmaps", aliases: ["Game analytics", "Death heatmaps", "Funnel analysis"], domain: "Production & Quality",
    definition: "Record anonymous gameplay events such as deaths, quits, and route choices, and plot them to find problem spots at scale.",
    when: "Many players quit at some point but nobody knows where or why.",
    trueCriteria: "User wants data on where players die, quit, or get stuck, or wants analytics for balancing.",
    falseCriteria: "User is not collecting gameplay data.",
    related: ["Playtesting", "Balance and dominant strategies", "Observability (Logging & tracing)"]
  },
  {
    id: "crash_reporting", term: "Crash reporting", aliases: ["Minidumps", "Symbolication", "Crash triage"], domain: "Production & Quality",
    definition: "Capture crash dumps with call stacks from players' machines, symbolicate them, and group them by cause to fix the most common first.",
    when: "Players report crashes that never happen on developer machines.",
    trueCriteria: "User says their game or app crashes for players and they cannot reproduce or diagnose it.",
    falseCriteria: "User is not diagnosing crashes.",
    related: ["Replay-based bug reproduction", "Observability (Logging & tracing)"]
  },
  {
    id: "replay_repro", term: "Replay-based bug reproduction", aliases: ["Input recording", "Deterministic replays", "Repro replays"], domain: "Production & Quality",
    definition: "Record inputs and random seeds so any session, including the one with the bug, can replay exactly on a developer's machine.",
    when: "Rare bugs cannot be reproduced from a vague player description.",
    trueCriteria: "User cannot reproduce rare bugs, or wants replays of game sessions.",
    falseCriteria: "User is not debugging game sessions.",
    related: ["Deterministic simulation", "Crash reporting"]
  },
  {
    id: "hot_reloading", term: "Hot reloading", aliases: ["Live reload", "Live editing", "Iteration time"], domain: "Production & Quality",
    definition: "Apply code, shader, or asset changes to the running game without restarting, cutting iteration time from minutes to seconds.",
    when: "Every small tweak means recompiling and replaying back to the same spot.",
    trueCriteria: "User says iteration is slow, or they want to see changes without restarting the game.",
    falseCriteria: "User is not working on development workflow.",
    related: ["Asset pipeline", "Shader precompilation"]
  },
  {
    id: "asset_pipeline", term: "Asset pipeline", aliases: ["Asset cooking", "Content pipeline", "Asset import"], domain: "Production & Quality",
    definition: "Automatically convert source art into optimized, platform-specific runtime formats, with validation for naming, size, and budget rules.",
    when: "Artists hand-export files, builds include oversized textures, and broken assets reach players.",
    trueCriteria: "User wants to automate asset processing, catch broken or oversized assets, or speed up builds.",
    falseCriteria: "User is not managing game content.",
    related: ["Asset compression", "Hot reloading", "Regression gates"]
  },
  {
    id: "save_versioning", term: "Save data versioning", aliases: ["Save migration", "Save compatibility"], domain: "Production & Quality",
    definition: "Version save files and migrate old formats forward, so game updates never corrupt or orphan players' progress.",
    when: "A patch changes data structures and old saves crash or reset.",
    trueCriteria: "User worries updates will break old save files, or saves get corrupted after patches.",
    falseCriteria: "User is not handling save data.",
    related: ["State persistence", "Schema migrations"]
  },
  {
    id: "localization", term: "Localization", aliases: ["l10n", "i18n", "Internationalization", "String tables"], domain: "Production & Quality",
    definition: "Keep all text in string tables with room for longer languages, plural rules, and right-to-left scripts, so the product can ship worldwide.",
    when: "Translated text overflows buttons or sentences are built by joining fragments.",
    trueCriteria: "User wants to translate their game or app, or text breaks in other languages.",
    falseCriteria: "User is not preparing for multiple languages.",
    related: ["UI scaling", "Typography scale"]
  },
  {
    id: "platform_cert", term: "Platform certification", aliases: ["TRC / XR / Lotcheck", "Console certification", "Cert requirements"], domain: "Production & Quality",
    definition: "Meet console makers' technical requirements, such as suspend and resume, account handling, and error messages, before release.",
    when: "A console build fails certification late and delays launch.",
    trueCriteria: "User is shipping to consoles and wants to pass certification or avoid release delays.",
    falseCriteria: "User is not releasing on consoles.",
    related: ["Regression gates", "Min-spec targets"]
  },
  {
    id: "min_spec", term: "Min-spec targets", aliases: ["Minimum spec", "Target hardware", "Performance budgets per platform"], domain: "Production & Quality",
    definition: "Pick the weakest supported hardware early and test on it continuously, budgeting memory and frame time per platform.",
    when: "The game runs well on dev PCs but is unplayable on common player hardware.",
    trueCriteria: "User wants their game to run on low-end PCs, older consoles, phones, or handhelds.",
    falseCriteria: "User is not targeting multiple hardware tiers.",
    related: ["Frame budget", "Thermal throttling", "Scalability settings"]
  },
  {
    id: "scalability_settings", term: "Scalability settings", aliases: ["Graphics presets", "Quality settings"], domain: "Production & Quality",
    definition: "Expose low-to-ultra presets that trade visual features for speed, each tested so every preset looks intentional.",
    when: "Lowering settings barely helps performance, or low settings look broken.",
    trueCriteria: "User wants graphics settings, quality presets, or the game to scale across weak and strong hardware.",
    falseCriteria: "User is not building graphics options.",
    related: ["Min-spec targets", "Dynamic resolution"]
  },
  {
    id: "scope_management", term: "Scope management", aliases: ["Feature creep", "Scope creep", "Cut lists"], domain: "Production & Quality",
    definition: "Keep a ranked feature list and cut early, protecting the core experience from the endless addition of features.",
    when: "The project keeps growing and the release date keeps slipping.",
    trueCriteria: "User says the project keeps growing, never finishes, or deadlines keep slipping.",
    falseCriteria: "User is not planning project scope.",
    related: ["Vertical slice", "Core loop"]
  },
  {
    id: "look_dev", term: "Look development", aliases: ["Lookdev", "Art direction", "Visual target"], domain: "Production & Quality",
    definition: "Establish the target visual style with reference scenes, lighting setups, and calibrated materials before mass-producing content.",
    when: "Assets from different artists clash and the game has no coherent look.",
    trueCriteria: "User says their game looks inconsistent, lacks a coherent style, or wants to define an art direction.",
    falseCriteria: "User is not defining visual style.",
    related: ["Color grading", "Physically based rendering (PBR)", "Vertical slice"]
  }
];

export const GAMEDEV_CONCEPTS = [...GAME_FEEL, ...GAME_SYSTEMS, ...NETCODE, ...GAME_PERFORMANCE, ...LIGHTING, ...SHADOWS, ...MATERIALS, ...ATMOSPHERE, ...CAMERA_POST, ...GEOMETRY, ...NATURE, ...AUDIO, ...FUN, ...GAME_UI, ...PRODUCTION];
