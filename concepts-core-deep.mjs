// Deeper core lexicon: extends the original core domains in concepts.mjs.
// Same shape as concepts.mjs. Semantic criteria only, with no keyword triggers.

const UI_DEEP = [
  {
    id: "safe_area_insets", term: "Safe area insets", aliases: ["Notch handling", "env(safe-area-inset-*)", "viewport-fit=cover"], domain: "UI/UX & Design",
    definition: "Pad layouts by the device's safe-area insets so content and fixed bars never hide under notches, rounded corners, or home indicators.",
    when: "A bottom tab bar sits under the iPhone home indicator, or a header slides under the notch.",
    trueCriteria: "User says content is hidden behind the phone notch, rounded corners, or home bar, or a fixed bar overlaps system UI on mobile.",
    falseCriteria: "User is not laying out for mobile screens.",
    related: ["Fixed positioning", "Responsive breakpoints", "Dynamic viewport units"]
  },
  {
    id: "dynamic_viewport_units", term: "Dynamic viewport units", aliases: ["dvh / svh / lvh", "100vh bug", "Mobile viewport height"], domain: "UI/UX & Design",
    definition: "Size full-height layouts with dvh, svh, or lvh instead of vh, which ignores mobile browser toolbars that appear and disappear.",
    when: "A full-screen section is cut off on mobile, or it jumps when the address bar hides.",
    trueCriteria: "User says a full-screen section is too tall or cut off on phones, or the layout jumps when the mobile address bar moves.",
    falseCriteria: "User is not sizing elements to the viewport.",
    related: ["Safe area insets", "Responsive breakpoints"]
  },
  {
    id: "container_queries", term: "Container queries", aliases: ["@container", "Component-level responsiveness"], domain: "UI/UX & Design",
    definition: "Style a component by the size of its container rather than the whole viewport, so it adapts correctly wherever it is placed.",
    when: "A card looks right in the main column but breaks in a narrow sidebar at the same screen size.",
    trueCriteria: "User wants a component to adapt to the space it is placed in, not only to screen width.",
    falseCriteria: "User is not building responsive components.",
    related: ["Responsive breakpoints", "Fluid typography (clamp)", "CSS Grid / Flexbox"]
  },
  {
    id: "fluid_typography", term: "Fluid typography (clamp)", aliases: ["clamp()", "Fluid type", "Fluid spacing"], domain: "UI/UX & Design",
    definition: "Scale font sizes and spacing smoothly between a minimum and maximum with clamp(), instead of jumping at breakpoints.",
    when: "Headlines are huge on phones or tiny on large screens, with abrupt jumps between sizes.",
    trueCriteria: "User wants text or spacing to scale smoothly across screen sizes, or headings are too big on mobile.",
    falseCriteria: "User is not working on typography or spacing.",
    related: ["Typography scale", "Container queries"]
  },
  {
    id: "spacing_system", term: "Spacing system", aliases: ["8-point grid", "Spacing scale", "Vertical rhythm"], domain: "UI/UX & Design",
    definition: "Use a small set of spacing values on a consistent scale, so gaps feel deliberate and related items group visually.",
    when: "Margins are random numbers and the page feels messy even though nothing is broken.",
    trueCriteria: "User says the layout looks messy, cramped, unbalanced, or amateur, or spacing is inconsistent.",
    falseCriteria: "User is not working on visual layout.",
    related: ["Design tokens", "Gestalt principles", "Visual hierarchy"]
  },
  {
    id: "gestalt", term: "Gestalt principles", aliases: ["Proximity", "Similarity", "Common region", "Grouping"], domain: "UI/UX & Design",
    definition: "Group related things by proximity, similarity, and shared containers, so users read structure without needing labels or lines.",
    when: "Labels sit equally far from two fields, or users cannot tell which controls belong together.",
    trueCriteria: "User says the interface is confusing, things look unrelated or jumbled, or users cannot tell what goes together.",
    falseCriteria: "User is not designing a visual layout.",
    related: ["Spacing system", "Visual hierarchy"]
  },
  {
    id: "color_contrast", term: "Color contrast", aliases: ["WCAG contrast ratio", "APCA", "Text legibility"], domain: "UI/UX & Design",
    definition: "Keep text and essential icons at a measured contrast ratio against their background so everyone can read them, in every theme.",
    when: "Light grey text on white looks elegant but is hard to read, especially in sunlight.",
    trueCriteria: "User says text is hard to read, too faint, or low contrast, or wants accessible colors.",
    falseCriteria: "User is not choosing interface colors.",
    related: ["Accessibility (WCAG / ARIA)", "Dark mode theming"]
  },
  {
    id: "dark_mode", term: "Dark mode theming", aliases: ["Dark mode", "prefers-color-scheme", "Semantic color tokens"], domain: "UI/UX & Design",
    definition: "Define colors as semantic tokens with light and dark values, and adjust elevation, saturation, and shadows instead of simply inverting.",
    when: "Dark mode looks harsh, shadows vanish, or some components stay bright white.",
    trueCriteria: "User wants to add dark mode, or their dark theme looks harsh, muddy, or inconsistent.",
    falseCriteria: "User is not theming an interface.",
    related: ["Design tokens", "Color contrast"]
  },
  {
    id: "fitts_law", term: "Fitts's law", aliases: ["Target size", "Touch targets", "Tap target size"], domain: "UI/UX & Design",
    definition: "Time to hit a target grows with distance and shrinks with size, so make important targets large and near, and touch targets at least 44 px.",
    when: "Users miss small buttons on mobile or travel far across the screen for frequent actions.",
    trueCriteria: "User says buttons are hard to tap or click, users mis-tap on mobile, or key actions are hard to reach.",
    falseCriteria: "User is not designing interactive controls.",
    related: ["Hick's law", "Accessibility (WCAG / ARIA)"]
  },
  {
    id: "hicks_law", term: "Hick's law", aliases: ["Choice overload", "Decision fatigue"], domain: "UI/UX & Design",
    definition: "Decision time grows with the number of choices, so reduce options, group them, and highlight a clear default.",
    when: "A pricing page or menu offers so many options that users freeze or leave.",
    trueCriteria: "User says users are overwhelmed, the menu or page has too many options, or people cannot decide.",
    falseCriteria: "User is not designing choices or navigation.",
    related: ["Progressive disclosure", "Fitts's law", "Information architecture"]
  },
  {
    id: "information_architecture", term: "Information architecture", aliases: ["IA", "Navigation structure", "Information scent", "Card sorting"], domain: "UI/UX & Design",
    definition: "Organize and label content so users predict where things live, with links whose labels clearly signal what lies behind them.",
    when: "Users cannot find features, or navigation labels mean something only to the team.",
    trueCriteria: "User says people cannot find things on their site or app, or navigation is confusing.",
    falseCriteria: "User is not organizing navigation or content.",
    related: ["Hick's law", "Progressive disclosure"]
  },
  {
    id: "form_ux", term: "Form design", aliases: ["Inline validation", "Form UX", "Error messages"], domain: "UI/UX & Design",
    definition: "Use clear labels, sensible defaults, input types, and inline validation with specific error messages that say how to fix the problem.",
    when: "Users abandon sign-up forms, or errors appear only after submit with vague messages.",
    trueCriteria: "User wants better forms, fewer form abandonments, or clearer validation errors.",
    falseCriteria: "User is not building forms.",
    related: ["Schema validation", "Accessibility (WCAG / ARIA)", "Empty states"]
  },
  {
    id: "toast_feedback", term: "Feedback and system status", aliases: ["Toasts", "Snackbars", "Undo instead of confirm", "Visibility of system status"], domain: "UI/UX & Design",
    definition: "Always tell users what happened and what is happening, with brief toasts, progress, and undo for destructive actions instead of confirm dialogs.",
    when: "Users click Save and are unsure it worked, or confirm dialogs get clicked through without reading.",
    trueCriteria: "User says users are unsure whether actions worked, or wants confirmation, undo, or progress feedback.",
    falseCriteria: "User is not designing action feedback.",
    related: ["Optimistic UI", "Micro-interactions", "Skeleton screens"]
  },
  {
    id: "dialog_modal", term: "Modal dialogs", aliases: ["<dialog>", "Popover API", "Modal UX"], domain: "UI/UX & Design",
    definition: "Use modals sparingly for focused decisions, with the native dialog or popover element, focus trapping, Escape to close, and background inert.",
    when: "Modals stack, focus escapes behind them, or the background still scrolls.",
    trueCriteria: "User is building a popup, modal, dialog, or dropdown and wants it to behave correctly.",
    falseCriteria: "User is not building overlays.",
    related: ["Focus management", "Overscroll behavior", "Stacking context (z-index)"]
  },
  {
    id: "keyboard_shortcuts", term: "Keyboard shortcuts and command palette", aliases: ["Command palette", "Cmd+K", "Hotkeys"], domain: "UI/UX & Design",
    definition: "Give power users fast keyboard paths, with a searchable command palette and discoverable shortcuts that do not clash with browser keys.",
    when: "Frequent users click through menus for actions they repeat many times a day.",
    trueCriteria: "User wants power-user features, keyboard shortcuts, or faster navigation for frequent users.",
    falseCriteria: "User is not designing productivity interactions.",
    related: ["Focus management", "Accessibility (WCAG / ARIA)"]
  },
  {
    id: "content_layout_shift", term: "Reserved space for media", aliases: ["aspect-ratio", "Image dimensions", "Placeholder sizing"], domain: "UI/UX & Design",
    definition: "Reserve space for images, ads, and embeds with explicit dimensions or aspect-ratio, so content does not jump when they load.",
    when: "Text jumps down as images pop in, and users click the wrong thing.",
    trueCriteria: "User says the page jumps around while loading, or images push content down.",
    falseCriteria: "User is not dealing with loading layout.",
    related: ["Cumulative Layout Shift (CLS)", "Skeleton screens"]
  }
];

const PERF_DEEP = [
  {
    id: "core_web_vitals", term: "Core Web Vitals", aliases: ["Web Vitals", "Page experience metrics"], domain: "Performance",
    definition: "Google's three field metrics for real-user experience: loading (LCP), responsiveness (INP), and visual stability (CLS), measured at the 75th percentile.",
    when: "The team argues about whether the site is fast, with no shared numbers, or SEO suffers from poor page experience.",
    trueCriteria: "User wants to measure or improve how fast their website feels, or wants better SEO from page speed.",
    falseCriteria: "User is not working on website performance.",
    related: ["Largest Contentful Paint (LCP)", "Interaction to Next Paint (INP)", "Cumulative Layout Shift (CLS)"]
  },
  {
    id: "lcp", term: "Largest Contentful Paint (LCP)", aliases: ["LCP", "Hero image loading"], domain: "Performance",
    definition: "Time until the largest visible element, usually a hero image or headline, renders; improve with preloading, priority hints, and fast servers.",
    when: "The page looks blank or incomplete for seconds before the main image or heading appears.",
    trueCriteria: "User says their page takes long to show the main content, or the hero image loads slowly.",
    falseCriteria: "User is not measuring page loading.",
    related: ["Core Web Vitals", "Resource hints (preload / preconnect)", "Time to First Byte (TTFB)"]
  },
  {
    id: "inp", term: "Interaction to Next Paint (INP)", aliases: ["INP", "Interaction latency", "Input delay"], domain: "Performance",
    definition: "Time from a click, tap, or key press until the next frame shows a response; long JavaScript tasks are the usual cause.",
    when: "Buttons and menus react a noticeable beat after clicking on real phones.",
    trueCriteria: "User says clicks or taps feel delayed, the page is unresponsive, or buttons react slowly.",
    falseCriteria: "User is not working on interactive web performance.",
    related: ["Long tasks", "Yielding to the main thread", "Web Workers"]
  },
  {
    id: "cls", term: "Cumulative Layout Shift (CLS)", aliases: ["CLS", "Layout shift", "Content jumping"], domain: "Performance",
    definition: "A score for how much visible content moves unexpectedly while the page loads or updates.",
    when: "Users tap a link just as an ad or image pushes it down, hitting something else.",
    trueCriteria: "User says the page jumps or shifts while loading, or users click the wrong thing because content moves.",
    falseCriteria: "User is not working on layout stability.",
    related: ["Reserved space for media", "Font loading strategy", "Skeleton screens"]
  },
  {
    id: "ttfb", term: "Time to First Byte (TTFB)", aliases: ["TTFB", "Server response time"], domain: "Performance",
    definition: "Time until the browser receives the first byte of the response, which covers DNS, TLS, redirects, and server work.",
    when: "Everything on the page is late because the server itself takes long to answer.",
    trueCriteria: "User says the server or backend responds slowly, or pages wait before anything starts loading.",
    falseCriteria: "User is not measuring server response speed.",
    related: ["Edge caching / CDN", "Largest Contentful Paint (LCP)", "Caching"]
  },
  {
    id: "long_tasks", term: "Long tasks", aliases: ["Main thread blocking", "Total Blocking Time (TBT)", "Long Animation Frames (LoAF)"], domain: "Performance",
    definition: "JavaScript work running over 50 ms on the main thread, which blocks input and rendering until it finishes.",
    when: "The page freezes briefly during load or after clicks, and profiles show big yellow script blocks.",
    trueCriteria: "User says the page freezes, stutters, or ignores clicks for a moment, especially while loading.",
    falseCriteria: "User is not dealing with browser main-thread performance.",
    related: ["Yielding to the main thread", "Interaction to Next Paint (INP)", "Web Workers"]
  },
  {
    id: "yielding", term: "Yielding to the main thread", aliases: ["scheduler.yield()", "Task chunking", "requestIdleCallback"], domain: "Performance",
    definition: "Break long work into small chunks and yield between them so the browser can handle input and paint in the gaps.",
    when: "One big loop or render blocks the UI even though the total work is acceptable.",
    trueCriteria: "User wants heavy JavaScript work to stop freezing the page without moving it off the main thread.",
    falseCriteria: "User is not handling long-running browser work.",
    related: ["Long tasks", "Time slicing", "Web Workers"]
  },
  {
    id: "hydration_cost", term: "Hydration cost", aliases: ["Partial hydration", "Islands architecture", "Resumability", "Selective hydration"], domain: "Performance",
    definition: "Server-rendered pages look ready but stay unresponsive until JavaScript re-attaches to them; hydrate only interactive islands, or resume instead.",
    when: "The page appears instantly but buttons do nothing for seconds on mid-range phones.",
    trueCriteria: "User says the server-rendered page shows quickly but is not clickable for a while, or the framework ships too much JavaScript.",
    falseCriteria: "User is not using server rendering with client JavaScript.",
    related: ["State hydration", "Code splitting", "Server components"]
  },
  {
    id: "bundle_analysis", term: "Bundle analysis", aliases: ["Bundle size budget", "Webpack bundle analyzer", "Source map explorer"], domain: "Performance",
    definition: "Visualize what makes up the JavaScript bundle and set a size budget in CI, so heavy dependencies are caught before they ship.",
    when: "Bundles grew slowly to megabytes and nobody knows which dependency is to blame.",
    trueCriteria: "User wants to find what makes their JavaScript bundle large, or stop it from growing.",
    falseCriteria: "User is not working on frontend bundle size.",
    related: ["Tree shaking", "Code splitting", "Regression gates"]
  },
  {
    id: "image_optimization", term: "Image optimization", aliases: ["Responsive images", "srcset", "AVIF / WebP", "Image CDN"], domain: "Performance",
    definition: "Serve images in modern formats at the right size for each device with srcset, compression, and lazy loading below the fold.",
    when: "A 4000-pixel photo downloads to a phone that shows it 400 pixels wide.",
    trueCriteria: "User says images make the site slow or heavy, or wants faster image loading.",
    falseCriteria: "User is not serving images.",
    related: ["Lazy loading", "Largest Contentful Paint (LCP)", "Edge caching / CDN"]
  },
  {
    id: "font_loading", term: "Font loading strategy", aliases: ["font-display: swap", "FOIT / FOUT", "Font subsetting", "Size-adjust fallback"], domain: "Performance",
    definition: "Preload critical fonts, subset them, and match fallback metrics, so text shows immediately without invisible text or layout jumps.",
    when: "Text is invisible for a second, or jumps when the web font swaps in.",
    trueCriteria: "User says text flashes, is invisible at first, or jumps when custom fonts load.",
    falseCriteria: "User is not loading web fonts.",
    related: ["Cumulative Layout Shift (CLS)", "Resource hints (preload / preconnect)"]
  },
  {
    id: "resource_hints", term: "Resource hints (preload / preconnect)", aliases: ["preload", "preconnect", "fetchpriority", "Priority hints", "103 Early Hints"], domain: "Performance",
    definition: "Tell the browser early which critical resources and origins it will need, and which matter most, so it fetches them sooner.",
    when: "The hero image or key font is discovered late because it hides behind CSS or JavaScript.",
    trueCriteria: "User wants critical images, fonts, or scripts to load sooner, or wants to prioritize what loads first.",
    falseCriteria: "User is not optimizing resource loading.",
    related: ["Prefetching", "Largest Contentful Paint (LCP)", "Font loading strategy"]
  },
  {
    id: "critical_rendering_path", term: "Critical rendering path", aliases: ["Render-blocking resources", "Critical CSS", "async / defer scripts"], domain: "Performance",
    definition: "Minimize the CSS and scripts the browser must process before first paint, inlining critical CSS and deferring the rest.",
    when: "A white screen shows while large stylesheets and synchronous scripts download.",
    trueCriteria: "User says their page shows a blank screen for too long before anything appears.",
    falseCriteria: "User is not optimizing first paint.",
    related: ["Resource hints (preload / preconnect)", "Code splitting"]
  },
  {
    id: "memory_leaks", term: "Memory leaks", aliases: ["Detached DOM nodes", "Heap snapshots", "Unbounded growth"], domain: "Performance",
    definition: "Memory that is never released because listeners, timers, caches, or references keep it alive, so the app slows and crashes over time.",
    when: "A dashboard left open for hours becomes sluggish and the tab eventually crashes.",
    trueCriteria: "User says the app gets slower the longer it runs, uses more and more memory, or crashes after a while.",
    falseCriteria: "User is not dealing with long-running memory growth.",
    related: ["Profiling", "AbortController", "Object pooling"]
  },
  {
    id: "rendering_strategies", term: "Rendering strategies (SSR / SSG / ISR / CSR)", aliases: ["Server-side rendering", "Static site generation", "Incremental static regeneration", "Client-side rendering"], domain: "Performance",
    definition: "Choose per page whether HTML is built at build time, regenerated on a schedule, rendered per request, or rendered in the browser.",
    when: "A marketing page renders on every request though it never changes, or a dashboard is pre-built though it is per-user.",
    trueCriteria: "User is choosing how to render pages for speed or SEO, or pages are slow or bad for search engines.",
    falseCriteria: "User is not choosing a web rendering approach.",
    related: ["Hydration cost", "Edge caching / CDN", "Server components"]
  },
  {
    id: "n_plus_one", term: "N+1 queries", aliases: ["N+1 problem", "Eager loading", "DataLoader batching"], domain: "Performance",
    definition: "Loading a list and then running one extra query per item; batch or eager-load related data in a single query instead.",
    when: "A page with 50 rows makes 51 database queries and gets slower as data grows.",
    trueCriteria: "User says a list page or API is slow and makes many database queries, or an ORM is slow with related data.",
    falseCriteria: "User is not querying related data.",
    related: ["Database indexing", "Query plans (EXPLAIN)", "Caching"]
  }
];

const MOTION_DEEP = [
  {
    id: "reduced_motion", term: "Reduced motion", aliases: ["prefers-reduced-motion", "Vestibular safety"], domain: "Motion",
    definition: "Respect the user's reduced-motion setting by replacing large movement, parallax, and zooms with fades or instant changes.",
    when: "Parallax and zoom transitions make some users dizzy or nauseous.",
    trueCriteria: "User wants animations to be accessible, or some users feel sick from motion and parallax.",
    falseCriteria: "User is not adding animation.",
    related: ["Accessibility (WCAG / ARIA)", "Easing curves"]
  },
  {
    id: "view_transitions", term: "View Transitions API", aliases: ["View transitions", "Shared element transitions", "Page transitions"], domain: "Motion",
    definition: "Animate between page or DOM states natively by snapshotting old and new views, including morphing shared elements across navigations.",
    when: "Navigating between list and detail pages cuts abruptly, and custom transition code is complex.",
    trueCriteria: "User wants smooth transitions between pages or views, or an element to morph from one screen to the next.",
    falseCriteria: "User is not animating navigation.",
    related: ["FLIP animation", "Easing curves"]
  },
  {
    id: "scroll_driven_animation", term: "Scroll-driven animations", aliases: ["animation-timeline: scroll()", "Scroll-linked animation", "Parallax"], domain: "Motion",
    definition: "Drive animation progress directly from scroll position with CSS timelines, off the main thread, instead of scroll event listeners.",
    when: "Scroll-linked effects stutter because JavaScript updates styles on every scroll event.",
    trueCriteria: "User wants elements to animate as the user scrolls, parallax, or reveal-on-scroll effects that stay smooth.",
    falseCriteria: "User is not animating with scroll.",
    related: ["GPU compositing", "Reduced motion"]
  },
  {
    id: "motion_duration", term: "Motion duration and choreography", aliases: ["Stagger", "Animation timing", "Motion choreography"], domain: "Motion",
    definition: "Keep UI transitions short, about 150 to 300 ms, scale duration with distance, and stagger related items so motion guides the eye.",
    when: "Animations feel slow and in the way, or many elements move at once with no order.",
    trueCriteria: "User says animations feel slow, sluggish, chaotic, or distracting.",
    falseCriteria: "User is not designing UI motion.",
    related: ["Easing curves", "Micro-interactions"]
  },
  {
    id: "gesture_physics", term: "Gesture-driven motion", aliases: ["Interruptible animations", "Velocity handoff", "Drag to dismiss"], domain: "Motion",
    definition: "Let animations follow the finger directly and hand off the release velocity to a spring, so gestures can be interrupted and reversed at any time.",
    when: "A sheet ignores the swipe speed, or animations must finish before the user can act again.",
    trueCriteria: "User wants swipe, drag, or gesture interactions to feel native and responsive on mobile.",
    falseCriteria: "User is not building gesture interactions.",
    related: ["Spring physics", "Interpolation"]
  }
];

const CORRECTNESS = [
  {
    id: "race_conditions", term: "Race conditions", aliases: ["Data races", "Check-then-act", "TOCTOU"], domain: "Testing & Correctness",
    definition: "Bugs where the result depends on the timing of concurrent operations, such as two requests reading and writing the same value.",
    when: "A counter loses updates under load, or a bug appears only sometimes and vanishes when debugging.",
    trueCriteria: "User describes bugs that happen randomly or only under load, lost updates, or two things changing the same data at once.",
    falseCriteria: "User is not dealing with concurrency or timing bugs.",
    related: ["Atomicity", "Optimistic concurrency control", "Locks and mutexes"]
  },
  {
    id: "deadlock", term: "Deadlock", aliases: ["Lock ordering", "Circular wait"], domain: "Testing & Correctness",
    definition: "Two or more tasks each hold a resource the other needs, so all of them wait forever.",
    when: "The app or database hangs under concurrent load and only a restart fixes it.",
    trueCriteria: "User says their app, threads, or database transactions hang or freeze forever under concurrent use.",
    falseCriteria: "User is not using locks or concurrent transactions.",
    related: ["Livelock", "Locks and mutexes", "Liveness and safety"]
  },
  {
    id: "livelock", term: "Livelock", aliases: ["Retry storms"], domain: "Testing & Correctness",
    definition: "Tasks keep reacting to each other and retrying, so they stay busy but nobody makes progress.",
    when: "CPU is high and everything retries constantly, yet no work completes.",
    trueCriteria: "User says the system is busy retrying but nothing finishes, or components keep undoing each other's work.",
    falseCriteria: "User is not dealing with concurrent retries.",
    related: ["Deadlock", "Exponential backoff", "Starvation"]
  },
  {
    id: "starvation", term: "Starvation", aliases: ["Fairness", "Priority inversion"], domain: "Testing & Correctness",
    definition: "Some tasks never get a turn because others always win the scheduler, lock, or queue.",
    when: "Large jobs never run because small ones keep jumping ahead, or one tenant hogs all workers.",
    trueCriteria: "User says some jobs, users, or requests never get processed while others keep going.",
    falseCriteria: "User is not scheduling shared resources.",
    related: ["Livelock", "Message queues", "Rate limiting"]
  },
  {
    id: "liveness_safety", term: "Liveness and safety", aliases: ["Safety properties", "Liveness properties"], domain: "Testing & Correctness",
    definition: "Safety means nothing bad ever happens; liveness means something good eventually happens. Specify and test both.",
    when: "A system never corrupts data but sometimes stalls forever, and nobody wrote that down as a bug.",
    trueCriteria: "User wants to define what correct means for a concurrent or distributed system, including that it never gets stuck.",
    falseCriteria: "User is not reasoning about system correctness.",
    related: ["Invariants and assertions", "Model checking (TLA+)", "Deadlock"]
  },
  {
    id: "atomicity", term: "Atomicity", aliases: ["Transactions", "ACID", "All-or-nothing"], domain: "Testing & Correctness",
    definition: "Group related changes so they all succeed or none do, leaving no half-finished state after a crash or error.",
    when: "Money leaves one account but never arrives, because the process failed between two writes.",
    trueCriteria: "User wants several changes to happen together or not at all, or a crash left data half-updated.",
    falseCriteria: "User is not making multi-step data changes.",
    related: ["Race conditions", "Serializability and isolation levels", "Outbox pattern"]
  },
  {
    id: "serializability", term: "Serializability and isolation levels", aliases: ["Isolation levels", "Read committed", "Snapshot isolation", "Write skew"], domain: "Testing & Correctness",
    definition: "Choose how much concurrent transactions may see of each other; weaker levels are faster but allow anomalies such as write skew.",
    when: "Two concurrent bookings both succeed for the last seat despite a check in the code.",
    trueCriteria: "User sees double bookings, overselling, or rules broken when transactions run at the same time.",
    falseCriteria: "User is not using concurrent database transactions.",
    related: ["Atomicity", "Linearizability", "Optimistic concurrency control"]
  },
  {
    id: "linearizability", term: "Linearizability", aliases: ["Strong consistency", "Read-your-writes"], domain: "Testing & Correctness",
    definition: "Every operation appears to happen at one instant between its start and end, so all readers see the latest write.",
    when: "A user updates a profile, refreshes, and sees the old value because a replica lags.",
    trueCriteria: "User says changes do not show up right away, or different users or servers see different values.",
    falseCriteria: "User is not dealing with replicated data consistency.",
    related: ["Eventual consistency", "Read replicas", "Serializability and isolation levels"]
  },
  {
    id: "eventual_consistency", term: "Eventual consistency", aliases: ["Convergence", "Replication lag"], domain: "Testing & Correctness",
    definition: "Replicas may disagree for a while but converge once updates stop, trading immediate agreement for availability and speed.",
    when: "Distributed or offline-first data shows different values in different places for a short time.",
    trueCriteria: "User accepts or must handle data that is briefly out of sync across servers, devices, or regions.",
    falseCriteria: "User is not replicating data.",
    related: ["Linearizability", "CRDTs / Operational Transform", "Local-first storage"]
  },
  {
    id: "invariants", term: "Invariants and assertions", aliases: ["Invariants", "Assertions", "Design by contract"], domain: "Testing & Correctness",
    definition: "State the rules that must always hold, such as balances never going negative, and check them in code and tests so violations fail fast.",
    when: "Corrupt states are found days later, far from the code that caused them.",
    trueCriteria: "User wants to catch impossible or corrupt states early, or ensure business rules are never broken.",
    falseCriteria: "User is not enforcing correctness rules.",
    related: ["Property-based testing", "Type-driven design", "Liveness and safety"]
  },
  {
    id: "vacuous_truth", term: "Vacuous truth", aliases: ["Vacuous tests", "Tests that cannot fail"], domain: "Testing & Correctness",
    definition: "A check that passes because it tests nothing, such as asserting on every item of an empty list; make sure each test can actually fail.",
    when: "Tests stay green while the feature is obviously broken.",
    trueCriteria: "User says tests pass even though the code is broken, or doubts their tests actually check anything.",
    falseCriteria: "User is not reviewing test quality.",
    related: ["Mutation testing", "Property-based testing"]
  },
  {
    id: "property_testing", term: "Property-based testing", aliases: ["QuickCheck", "Hypothesis", "fast-check", "Generative testing"], domain: "Testing & Correctness",
    definition: "Describe properties that must hold for all inputs and let the tool generate hundreds of cases, shrinking any failure to a minimal example.",
    when: "Hand-picked examples miss the edge cases that break production.",
    trueCriteria: "User wants tests that find edge cases automatically, or examples-based tests keep missing bugs.",
    falseCriteria: "User is not writing tests.",
    related: ["Fuzzing", "Invariants and assertions"]
  },
  {
    id: "fuzzing", term: "Fuzzing", aliases: ["Fuzz testing", "Coverage-guided fuzzing"], domain: "Testing & Correctness",
    definition: "Feed huge volumes of random or mutated input to a program, guided by code coverage, to find crashes and security holes.",
    when: "A parser or file loader crashes on malformed input that nobody thought to test.",
    trueCriteria: "User wants to find crashes or security bugs from malformed input, especially in parsers or file handling.",
    falseCriteria: "User is not testing input handling robustness.",
    related: ["Property-based testing", "Input sanitization"]
  },
  {
    id: "snapshot_tests", term: "Snapshot and golden tests", aliases: ["Golden files", "Snapshot testing", "Approval testing", "Visual regression testing"], domain: "Testing & Correctness",
    definition: "Compare output such as rendered UI, images, or text against an approved reference, and review differences explicitly.",
    when: "A refactor silently changes output formatting or visuals and nobody notices.",
    trueCriteria: "User wants to catch unintended changes in UI, rendered images, or generated output.",
    falseCriteria: "User is not testing output stability.",
    related: ["Regression gates", "Evaluation harness (Evals)"]
  },
  {
    id: "regression_gates", term: "Regression gates", aliases: ["CI quality gates", "Performance budgets in CI", "Merge checks"], domain: "Testing & Correctness",
    definition: "Block merges automatically when tests, performance, bundle size, or quality metrics get worse than the agreed threshold.",
    when: "Performance and quality slowly decay because each small regression slipped through.",
    trueCriteria: "User wants to stop bugs, slowdowns, or quality drops from being merged, or wants automatic checks before deploying.",
    falseCriteria: "User is not setting up CI checks.",
    related: ["Snapshot and golden tests", "Bundle analysis", "Flaky tests"]
  },
  {
    id: "flaky_tests", term: "Flaky tests", aliases: ["Test flakiness", "Nondeterministic tests", "Quarantine"], domain: "Testing & Correctness",
    definition: "Tests that pass and fail on the same code because of timing, shared state, or network; fix the cause or quarantine them.",
    when: "CI fails randomly, people re-run until green, and real failures get ignored.",
    trueCriteria: "User says tests fail randomly, CI is unreliable, or the team keeps re-running builds.",
    falseCriteria: "User is not dealing with test reliability.",
    related: ["Race conditions", "Regression gates", "Test doubles (mocks, stubs, fakes)"]
  },
  {
    id: "mutation_testing", term: "Mutation testing", aliases: ["Mutants", "Stryker"], domain: "Testing & Correctness",
    definition: "Introduce small deliberate bugs into the code and check that the tests catch them, measuring how strong the tests really are.",
    when: "Coverage is high but bugs still slip through.",
    trueCriteria: "User wants to know whether their tests would actually catch bugs, beyond code coverage.",
    falseCriteria: "User is not evaluating test quality.",
    related: ["Vacuous truth", "Property-based testing"]
  },
  {
    id: "test_pyramid", term: "Test pyramid", aliases: ["Unit, integration, end-to-end tests", "Testing trophy", "E2E tests"], domain: "Testing & Correctness",
    definition: "Balance many fast focused tests with fewer integration tests and a small set of end-to-end tests that cover critical user journeys.",
    when: "The suite is all slow brittle browser tests, or all unit tests that miss integration bugs.",
    trueCriteria: "User wants to know what kinds of tests to write, or their test suite is slow or misses real bugs.",
    falseCriteria: "User is not planning a test strategy.",
    related: ["Test doubles (mocks, stubs, fakes)", "Contract testing", "Flaky tests"]
  },
  {
    id: "test_doubles", term: "Test doubles (mocks, stubs, fakes)", aliases: ["Mocking", "Stubs", "Fakes", "Over-mocking"], domain: "Testing & Correctness",
    definition: "Replace slow or external dependencies in tests, preferring simple fakes over brittle mocks that only check call order.",
    when: "Tests break on every refactor because they assert internal calls, or tests hit real external services.",
    trueCriteria: "User wants to test code that depends on APIs, databases, or services, or tests break whenever code is refactored.",
    falseCriteria: "User is not writing tests with dependencies.",
    related: ["Dependency injection", "Test pyramid"]
  },
  {
    id: "contract_testing", term: "Contract testing", aliases: ["Consumer-driven contracts", "Pact", "API compatibility tests"], domain: "Testing & Correctness",
    definition: "Verify that a service still honors the request and response shapes its consumers depend on, without running the whole system.",
    when: "A backend change silently breaks the mobile app or another team's service.",
    trueCriteria: "User wants to stop API changes from breaking clients or other services.",
    falseCriteria: "User is not integrating separate services.",
    related: ["API versioning", "Schema validation"]
  },
  {
    id: "model_checking", term: "Model checking (TLA+)", aliases: ["TLA+", "Formal verification", "Formal methods"], domain: "Testing & Correctness",
    definition: "Write a small model of a concurrent or distributed design and let a tool explore every interleaving to find violations before coding.",
    when: "A distributed protocol has a subtle bug that shows up once a month in production.",
    trueCriteria: "User wants to prove a concurrent or distributed design is correct, or find rare interleaving bugs.",
    falseCriteria: "User is not designing concurrent protocols.",
    related: ["Liveness and safety", "Invariants and assertions", "Deterministic simulation testing"]
  },
  {
    id: "dst", term: "Deterministic simulation testing", aliases: ["DST", "Simulation testing"], domain: "Testing & Correctness",
    definition: "Run the whole distributed system in a single-threaded simulator with controlled time, network faults, and seeds, so any failure replays exactly.",
    when: "Rare distributed bugs cannot be reproduced on real infrastructure.",
    trueCriteria: "User wants to reproduce rare distributed-system bugs reliably, or test failure scenarios like network partitions.",
    falseCriteria: "User is not testing distributed systems.",
    related: ["Model checking (TLA+)", "Chaos engineering", "Deterministic simulation"]
  }
];

const DATA_DEEP = [
  {
    id: "schema_migrations", term: "Schema migrations", aliases: ["Database migrations", "Expand and contract", "Zero-downtime migrations"], domain: "Data & State",
    definition: "Change database structure through versioned, reviewed scripts, using expand-then-contract steps so old and new code both work during deploys.",
    when: "Renaming a column takes the app down, or environments drift because changes were applied by hand.",
    trueCriteria: "User wants to change their database structure safely, without downtime or breaking production.",
    falseCriteria: "User is not changing a database schema.",
    related: ["Zero-downtime deployment", "Save data versioning"]
  },
  {
    id: "query_plans", term: "Query plans (EXPLAIN)", aliases: ["EXPLAIN ANALYZE", "Query optimization", "Slow query log"], domain: "Data & State",
    definition: "Read the database's execution plan to see whether a query uses indexes or scans whole tables, and where the time goes.",
    when: "One query is slow and adding random indexes has not helped.",
    trueCriteria: "User has a specific slow database query and wants to know why or how to speed it up.",
    falseCriteria: "User is not tuning database queries.",
    related: ["Database indexing", "N+1 queries"]
  },
  {
    id: "optimistic_concurrency", term: "Optimistic concurrency control", aliases: ["Version columns", "ETags / If-Match", "Compare-and-swap", "Lost update prevention"], domain: "Data & State",
    definition: "Save with the version you read, and reject the write if someone else changed it first, instead of silently overwriting their changes.",
    when: "Two people edit the same record and the last save silently wipes the other's changes.",
    trueCriteria: "User says simultaneous edits overwrite each other, or wants to prevent lost updates without locking.",
    falseCriteria: "User is not handling concurrent edits.",
    related: ["Race conditions", "Locks and mutexes", "CRDTs / Operational Transform"]
  },
  {
    id: "locks", term: "Locks and mutexes", aliases: ["Mutex", "Distributed locks", "Row locks", "SELECT FOR UPDATE", "Advisory locks"], domain: "Data & State",
    definition: "Let only one worker touch a resource at a time, with in-process mutexes, database row locks, or distributed locks with expiry.",
    when: "Two workers process the same job, or a cron task runs twice on two servers.",
    trueCriteria: "User wants only one process or server to do something at a time, or concurrent workers clash.",
    falseCriteria: "User is not coordinating concurrent workers.",
    related: ["Race conditions", "Deadlock", "Optimistic concurrency control"]
  },
  {
    id: "outbox", term: "Outbox pattern", aliases: ["Transactional outbox", "Dual-write problem"], domain: "Data & State",
    definition: "Write the event to an outbox table in the same transaction as the data change, and publish it afterwards, so data and events never disagree.",
    when: "The database saves an order but the confirmation event is lost, or the event fires but the save rolled back.",
    trueCriteria: "User needs a database update and a message or event to stay in sync, or events are lost or sent for failed writes.",
    falseCriteria: "User is not publishing events from data changes.",
    related: ["Atomicity", "Message queues", "Change data capture (CDC)"]
  },
  {
    id: "cdc", term: "Change data capture (CDC)", aliases: ["CDC", "Debezium", "Logical replication", "Database change streams"], domain: "Data & State",
    definition: "Stream every insert, update, and delete from the database log to other systems, such as search indexes and caches, in near real time.",
    when: "The search index or analytics warehouse drifts out of sync with the main database.",
    trueCriteria: "User wants other systems like search, cache, or analytics to update automatically when database data changes.",
    falseCriteria: "User is not syncing data between systems.",
    related: ["Outbox pattern", "Event sourcing", "Cache invalidation"]
  },
  {
    id: "event_sourcing", term: "Event sourcing", aliases: ["Event log", "Append-only log", "CQRS"], domain: "Data & State",
    definition: "Store every change as an immutable event and derive current state from the log, which gives full history, audit, and replay.",
    when: "The business needs to know how a record reached its state, or to rebuild views after a bug.",
    trueCriteria: "User wants full history, audit trails, undo, or to rebuild data from past changes.",
    falseCriteria: "User is not designing data storage.",
    related: ["Event-driven architecture", "Change data capture (CDC)", "Audit logging"]
  },
  {
    id: "soft_delete", term: "Soft deletes", aliases: ["Tombstones", "Trash / restore", "deleted_at"], domain: "Data & State",
    definition: "Mark records as deleted instead of removing them, so they can be restored and synced, with care to filter them from queries.",
    when: "A user deletes something by accident and support cannot restore it.",
    trueCriteria: "User wants an undo or trash feature, or needs to recover deleted data.",
    falseCriteria: "User is not handling deletion.",
    related: ["Event sourcing", "Data retention and deletion"]
  },
  {
    id: "denormalization", term: "Normalization and denormalization", aliases: ["Normal forms", "Denormalization", "Materialized views"], domain: "Data & State",
    definition: "Store each fact once to avoid inconsistency, then deliberately duplicate or precompute data with materialized views where reads must be fast.",
    when: "Data gets out of sync in multiple places, or dashboards join ten tables on every load.",
    trueCriteria: "User is designing database tables, sees inconsistent duplicate data, or has slow complex reporting queries.",
    falseCriteria: "User is not designing a data model.",
    related: ["Database indexing", "Caching"]
  },
  {
    id: "partitioning", term: "Sharding and partitioning", aliases: ["Sharding", "Partitioning", "Partition keys", "Hot partitions"], domain: "Data & State",
    definition: "Split large tables across partitions or servers by a key, choosing it so load spreads evenly and common queries stay on one shard.",
    when: "One database server cannot hold the data or load, or one shard gets all the traffic.",
    trueCriteria: "User's database is too big or too busy for one server, or one partition is overloaded.",
    falseCriteria: "User is not scaling a database.",
    related: ["Read replicas", "Horizontal scaling", "Database indexing"]
  },
  {
    id: "client_state_mgmt", term: "Server state vs client state", aliases: ["Server state", "TanStack Query", "Global state", "Prop drilling"], domain: "Data & State",
    definition: "Keep fetched server data in a cache layer with its own freshness rules, and keep only true UI state in local or global stores.",
    when: "A global store duplicates API data, goes stale, and needs manual refetch logic everywhere.",
    trueCriteria: "User finds state management messy, has duplicated or stale data in stores, or passes props through many layers.",
    falseCriteria: "User is not managing frontend state.",
    related: ["Stale-while-revalidate", "Cache invalidation", "Optimistic UI"]
  },
  {
    id: "data_retention", term: "Data retention and deletion", aliases: ["Data retention", "Right to be forgotten", "GDPR deletion", "TTL"], domain: "Data & State",
    definition: "Define how long each kind of data is kept and delete it on schedule or on request, including from backups, logs, and caches.",
    when: "Old personal data piles up forever, or a deletion request misses copies in other systems.",
    trueCriteria: "User needs to delete user data on request, comply with privacy laws, or limit how long data is stored.",
    falseCriteria: "User is not managing data lifecycle.",
    related: ["Soft deletes", "PII handling"]
  },
  {
    id: "backups", term: "Backups and point-in-time recovery", aliases: ["PITR", "Restore drills", "RPO / RTO"], domain: "Data & State",
    definition: "Take automatic backups with continuous logs so data can be restored to any minute, and rehearse restores so they actually work.",
    when: "A bad migration or deleted table would mean losing days of customer data.",
    trueCriteria: "User wants to protect against data loss, recover from mistakes, or plan disaster recovery.",
    falseCriteria: "User is not protecting stored data.",
    related: ["Schema migrations", "Disaster recovery"]
  }
];

const SECURITY_DEEP = [
  {
    id: "csrf", term: "CSRF protection", aliases: ["CSRF", "Cross-site request forgery", "SameSite cookies", "CSRF tokens"], domain: "Security & APIs",
    definition: "Stop other sites from making a logged-in user's browser send unwanted requests, with SameSite cookies, CSRF tokens, and origin checks.",
    when: "A cookie-authenticated app accepts state-changing requests from any origin.",
    trueCriteria: "User uses cookie-based login and wants to stop other websites from triggering actions for their users.",
    falseCriteria: "User is not securing browser sessions.",
    related: ["HttpOnly cookies", "CORS"]
  },
  {
    id: "cors", term: "CORS", aliases: ["Cross-origin resource sharing", "Preflight requests", "Access-Control-Allow-Origin"], domain: "Security & APIs",
    definition: "Server headers that tell browsers which other origins may call an API, and with which methods and credentials.",
    when: "The frontend gets a CORS error calling its own API on another domain, or the API allows every origin with credentials.",
    trueCriteria: "User gets CORS errors calling an API from the browser, or wants to control which websites can call their API.",
    falseCriteria: "User is not making cross-origin browser requests.",
    related: ["CSRF protection", "Content Security Policy (CSP)"]
  },
  {
    id: "ssrf", term: "SSRF protection", aliases: ["SSRF", "Server-side request forgery", "URL fetch allowlist"], domain: "Security & APIs",
    definition: "Stop attackers from making your server fetch internal URLs, such as cloud metadata endpoints, through features that fetch user-supplied links.",
    when: "A link-preview, webhook, or import-from-URL feature fetches any address a user enters.",
    trueCriteria: "User's server fetches URLs that users provide, such as webhooks, previews, or file imports.",
    falseCriteria: "User is not fetching user-supplied URLs server-side.",
    related: ["Input sanitization", "Webhook security"]
  },
  {
    id: "oauth_pkce", term: "OAuth 2.0 / OIDC with PKCE", aliases: ["OAuth", "OpenID Connect", "PKCE", "Social login", "SSO"], domain: "Security & APIs",
    definition: "Delegate login to an identity provider with the authorization-code flow plus PKCE, so apps never handle passwords and codes cannot be stolen.",
    when: "Adding Sign in with Google or SSO, or a single-page or mobile app stores client secrets insecurely.",
    trueCriteria: "User wants Sign in with Google, GitHub, or SSO, or wants secure login for a mobile or single-page app.",
    falseCriteria: "User is not implementing authentication.",
    related: ["Refresh token rotation", "Passkeys (WebAuthn)"]
  },
  {
    id: "passkeys", term: "Passkeys (WebAuthn)", aliases: ["WebAuthn", "Passwordless login", "FIDO2"], domain: "Security & APIs",
    definition: "Log users in with device-bound public-key credentials unlocked by biometrics, which cannot be phished or reused.",
    when: "Users forget passwords, reuse them, or fall for phishing pages.",
    trueCriteria: "User wants passwordless login, Face ID or fingerprint login, or phishing-resistant authentication.",
    falseCriteria: "User is not implementing authentication.",
    related: ["Multi-factor authentication (MFA)", "OAuth 2.0 / OIDC with PKCE"]
  },
  {
    id: "mfa", term: "Multi-factor authentication (MFA)", aliases: ["2FA", "TOTP", "Two-factor authentication"], domain: "Security & APIs",
    definition: "Require a second proof, such as an authenticator code or security key, so a stolen password alone cannot open an account.",
    when: "Accounts get taken over with leaked passwords.",
    trueCriteria: "User wants extra login security, two-factor codes, or protection from stolen passwords.",
    falseCriteria: "User is not securing logins.",
    related: ["Passkeys (WebAuthn)", "Credential stuffing defense"]
  },
  {
    id: "credential_stuffing", term: "Credential stuffing defense", aliases: ["Brute-force protection", "Account lockout", "Breached password checks"], domain: "Security & APIs",
    definition: "Block automated login attempts with leaked passwords using rate limits per account and IP, breached-password checks, and bot detection.",
    when: "Login endpoints see thousands of attempts with leaked username and password pairs.",
    trueCriteria: "User sees many failed logins, bots trying passwords, or account takeovers.",
    falseCriteria: "User is not protecting a login form.",
    related: ["Rate limiting", "Multi-factor authentication (MFA)", "Password hashing"]
  },
  {
    id: "password_hashing", term: "Password hashing", aliases: ["Argon2", "bcrypt", "Salting"], domain: "Security & APIs",
    definition: "Store passwords only as slow, salted hashes such as Argon2id or bcrypt, so a database leak does not reveal them.",
    when: "Passwords are stored in plain text, encrypted reversibly, or hashed with fast MD5 or SHA.",
    trueCriteria: "User is storing user passwords and wants to do it securely.",
    falseCriteria: "User is not storing passwords.",
    related: ["Credential stuffing defense", "Secrets management"]
  },
  {
    id: "secrets_management", term: "Secrets management", aliases: ["Vault", "Secret rotation", "Leaked API keys", ".env files"], domain: "Security & APIs",
    definition: "Keep API keys and credentials out of code and logs, in a secrets manager with access control, auditing, and rotation.",
    when: "An API key is committed to GitHub or printed in logs and abused within minutes.",
    trueCriteria: "User wants to store API keys or passwords safely, or accidentally leaked a key.",
    falseCriteria: "User is not handling credentials.",
    related: ["Principle of least privilege", "Observability (Logging & tracing)"]
  },
  {
    id: "least_privilege", term: "Principle of least privilege", aliases: ["Least privilege", "Scoped tokens", "IAM policies"], domain: "Security & APIs",
    definition: "Give every user, service, and token only the permissions it needs, so a compromise of one part limits the damage.",
    when: "Every service uses the same admin database user or an all-powerful API key.",
    trueCriteria: "User wants to limit damage if a key, service, or account is compromised, or is setting permissions for services.",
    falseCriteria: "User is not configuring access permissions.",
    related: ["RBAC (Role-Based Access Control)", "Secrets management"]
  },
  {
    id: "idor", term: "Broken object-level authorization (IDOR)", aliases: ["IDOR", "BOLA", "Insecure direct object reference"], domain: "Security & APIs",
    definition: "Check on every request that the caller owns the object an ID refers to, because changing an ID in a URL must never reveal someone else's data.",
    when: "Changing /invoices/123 to /invoices/124 shows another customer's invoice.",
    trueCriteria: "User worries users could see or edit other users' data by changing IDs in URLs or API calls.",
    falseCriteria: "User is not authorizing data access.",
    related: ["Row-level security (RLS)", "RBAC (Role-Based Access Control)"]
  },
  {
    id: "webhook_security", term: "Webhook security", aliases: ["Webhook signatures", "HMAC verification", "Replay protection"], domain: "Security & APIs",
    definition: "Verify webhook HMAC signatures and timestamps, and process events idempotently, so forged or replayed calls cannot trigger actions.",
    when: "Anyone who finds the webhook URL can fake a 'payment succeeded' event.",
    trueCriteria: "User receives webhooks from services like Stripe or GitHub and wants them to be secure and reliable.",
    falseCriteria: "User is not receiving webhooks.",
    related: ["Idempotency keys", "Deduplication", "SSRF protection"]
  },
  {
    id: "audit_logging", term: "Audit logging", aliases: ["Audit trail", "Activity log"], domain: "Security & APIs",
    definition: "Record who did what, when, and from where for sensitive actions, in tamper-resistant storage that admins can search.",
    when: "Data changed and nobody can tell who changed it, or compliance asks for an access history.",
    trueCriteria: "User wants to track who changed what, needs an activity history, or must meet compliance requirements.",
    falseCriteria: "User is not tracking user actions.",
    related: ["Event sourcing", "Observability (Logging & tracing)"]
  },
  {
    id: "pii", term: "PII handling", aliases: ["Personal data", "Data minimization", "Encryption at rest", "Log redaction"], domain: "Security & APIs",
    definition: "Collect only the personal data you need, encrypt it, redact it from logs, and restrict who can access it.",
    when: "Emails and addresses appear in logs, analytics, and error reports.",
    trueCriteria: "User handles personal or sensitive user data and wants to protect it or meet privacy rules.",
    falseCriteria: "User is not handling personal data.",
    related: ["Data retention and deletion", "Secrets management"]
  },
  {
    id: "dependency_security", term: "Supply chain security", aliases: ["Dependency scanning", "Lockfiles", "SBOM", "Typosquatting"], domain: "Security & APIs",
    definition: "Pin dependencies with lockfiles, scan them for known vulnerabilities, and review new packages, because third-party code runs with full access.",
    when: "A compromised npm package or outdated library opens a hole in an otherwise secure app.",
    trueCriteria: "User worries about vulnerable or malicious packages and dependencies.",
    falseCriteria: "User is not managing dependencies.",
    related: ["Regression gates", "Content Security Policy (CSP)"]
  },
  {
    id: "api_versioning", term: "API versioning", aliases: ["Backward compatibility", "Breaking changes", "Deprecation policy"], domain: "Security & APIs",
    definition: "Evolve an API with additive changes and explicit versions, and deprecate old behavior on a schedule so clients do not break.",
    when: "Renaming a field breaks every mobile app still installed on users' phones.",
    trueCriteria: "User wants to change an API without breaking existing apps or clients.",
    falseCriteria: "User is not maintaining a public or shared API.",
    related: ["Contract testing", "Schema validation"]
  },
  {
    id: "api_pagination_errors", term: "Consistent API errors", aliases: ["Problem details (RFC 9457)", "Error codes", "API error format"], domain: "Security & APIs",
    definition: "Return errors in one predictable shape with correct status codes, machine-readable codes, and safe messages that leak no internals.",
    when: "Each endpoint fails differently, clients parse strings, and stack traces reach users.",
    trueCriteria: "User wants clear, consistent API error responses, or error handling between frontend and backend is messy.",
    falseCriteria: "User is not designing an API.",
    related: ["API versioning", "Schema validation"]
  }
];

const AI_DEEP = [
  {
    id: "tool_calling", term: "Tool calling", aliases: ["Function calling", "Tool use", "MCP (Model Context Protocol)"], domain: "AI Agents",
    definition: "Let a model request typed actions, such as searching or writing files, that your code executes and returns, instead of acting only through text.",
    when: "A chatbot should look things up or take actions, not just talk.",
    trueCriteria: "User wants an AI to use APIs, search, run code, or take actions, or wants to connect tools to a model.",
    falseCriteria: "User is not building an AI that takes actions.",
    related: ["Structured outputs", "Agent loop", "Human-in-the-loop"]
  },
  {
    id: "agent_loop", term: "Agent loop", aliases: ["ReAct", "Plan-act-observe", "Agentic workflows"], domain: "AI Agents",
    definition: "Run a model in a loop that plans, calls a tool, observes the result, and continues until done, with step limits and stop conditions.",
    when: "Single prompts cannot finish multi-step tasks, or an agent loops forever.",
    trueCriteria: "User wants an AI to complete multi-step tasks on its own, or their agent gets stuck in loops.",
    falseCriteria: "User is not building autonomous AI workflows.",
    related: ["Tool calling", "Checkpointing", "Multi-agent orchestration"]
  },
  {
    id: "multi_agent", term: "Multi-agent orchestration", aliases: ["Subagents", "Supervisor agent", "Agent handoffs"], domain: "AI Agents",
    definition: "Split work between specialized agents with a coordinator that delegates focused tasks and merges results, keeping each context small.",
    when: "One agent with every tool and instruction gets confused on large tasks.",
    trueCriteria: "User wants several AI agents to work together, or one agent is overloaded with too many tasks or tools.",
    falseCriteria: "User is not designing AI agent systems.",
    related: ["Agent loop", "Context window management"]
  },
  {
    id: "prompt_injection", term: "Prompt injection", aliases: ["Indirect prompt injection", "Jailbreaks", "Untrusted content"], domain: "AI Agents",
    definition: "Text in documents, web pages, or emails that hijacks a model's instructions; treat all retrieved content as untrusted data, never as commands.",
    when: "An agent that reads emails or web pages follows instructions hidden inside them.",
    trueCriteria: "User worries AI could be tricked by malicious text, or their agent reads untrusted web pages, files, or emails.",
    falseCriteria: "User is not exposing an AI to untrusted input.",
    related: ["Guardrails", "Principle of least privilege", "Human-in-the-loop"]
  },
  {
    id: "guardrails", term: "Guardrails", aliases: ["Output filtering", "Content moderation", "Policy checks"], domain: "AI Agents",
    definition: "Check model inputs and outputs against rules and classifiers before they reach users or tools, blocking unsafe, off-topic, or leaking responses.",
    when: "A support bot discusses competitors, leaks system prompts, or gives dangerous advice.",
    trueCriteria: "User wants to stop an AI from saying harmful, off-topic, or confidential things.",
    falseCriteria: "User is not deploying AI to users.",
    related: ["Prompt injection", "Structured outputs", "Evaluation harness (Evals)"]
  },
  {
    id: "embeddings", term: "Embeddings", aliases: ["Vector embeddings", "Semantic similarity", "Vector database"], domain: "AI Agents",
    definition: "Turn text or images into vectors where similar meanings sit close together, enabling semantic search, clustering, and recommendations.",
    when: "Search should find 'car' when users type 'vehicle', or similar items need grouping.",
    trueCriteria: "User wants search by meaning, similar-item recommendations, or to store documents for AI retrieval.",
    falseCriteria: "User is not working with semantic search or similarity.",
    related: ["Hybrid search (BM25 + Vector)", "Chunking", "Grounding / RAG"]
  },
  {
    id: "chunking", term: "Chunking", aliases: ["Document chunking", "Semantic chunking", "Chunk overlap"], domain: "AI Agents",
    definition: "Split documents into retrievable pieces along natural boundaries, with context such as titles, so each chunk makes sense alone.",
    when: "RAG answers miss key facts because they were cut mid-sentence or lost their heading.",
    trueCriteria: "User's document Q&A or RAG gives incomplete or wrong answers, or they are preparing documents for AI search.",
    falseCriteria: "User is not indexing documents for retrieval.",
    related: ["Embeddings", "Grounding / RAG", "Reranking"]
  },
  {
    id: "prompt_caching", term: "Prompt caching", aliases: ["KV cache reuse", "Context caching"], domain: "AI Agents",
    definition: "Keep stable content such as system prompts and documents at the start of the prompt so the provider reuses it, cutting cost and latency.",
    when: "Every request resends the same long instructions, and bills and response times climb.",
    trueCriteria: "User says AI API costs are too high or responses are slow with long prompts.",
    falseCriteria: "User is not calling LLM APIs.",
    related: ["Model routing", "Context window management"]
  },
  {
    id: "model_routing", term: "Model routing", aliases: ["Model cascades", "LLM fallback", "Cost-quality tradeoff"], domain: "AI Agents",
    definition: "Send easy requests to small, cheap models and hard ones to large models, with fallbacks when a provider fails.",
    when: "Every request uses the biggest model, and costs explode for simple tasks.",
    trueCriteria: "User wants to reduce AI costs, speed up simple requests, or handle model provider outages.",
    falseCriteria: "User is not choosing between AI models.",
    related: ["Prompt caching", "Circuit breaker", "Evaluation harness (Evals)"]
  },
  {
    id: "llm_streaming_ux", term: "Token streaming", aliases: ["Streaming LLM responses", "Time to first token"], domain: "AI Agents",
    definition: "Show the model's answer token by token as it is generated, so users see progress within a second instead of waiting for the full reply.",
    when: "Users stare at a spinner for ten seconds before a long AI answer appears all at once.",
    trueCriteria: "User wants AI responses to appear as they are typed out, or AI answers feel slow to start.",
    falseCriteria: "User is not displaying LLM output.",
    related: ["Streaming responses", "WebSockets / Server-Sent Events (SSE)"]
  },
  {
    id: "llm_observability", term: "LLM observability", aliases: ["LLM tracing", "Prompt logging", "Agent traces"], domain: "AI Agents",
    definition: "Trace every prompt, tool call, token count, cost, and latency in agent runs, so failures and regressions can be inspected step by step.",
    when: "An agent produced a bad result and nobody can see which step went wrong.",
    trueCriteria: "User wants to debug why an AI agent did something, or track AI cost and latency.",
    falseCriteria: "User is not running LLM applications.",
    related: ["Observability (Logging & tracing)", "Evaluation harness (Evals)"]
  },
  {
    id: "llm_as_judge", term: "LLM-as-judge", aliases: ["Model-graded evals", "Rubric grading", "Pairwise comparison"], domain: "AI Agents",
    definition: "Use a model with a clear rubric to grade outputs at scale, calibrated against human ratings so its scores can be trusted.",
    when: "Exact-match checks cannot judge open-ended answers, and human review does not scale.",
    trueCriteria: "User wants to automatically grade or compare AI answers that have no single correct output.",
    falseCriteria: "User is not evaluating AI outputs.",
    related: ["Evaluation harness (Evals)", "Guardrails"]
  },
  {
    id: "few_shot", term: "Few-shot prompting", aliases: ["In-context examples", "Example-driven prompts"], domain: "AI Agents",
    definition: "Show the model a few input and output examples of the exact format and style you want, which steers it better than long instructions.",
    when: "Instructions alone produce output in the wrong tone or format.",
    trueCriteria: "User wants an AI to follow a specific style, tone, or format more reliably.",
    falseCriteria: "User is not writing prompts.",
    related: ["Structured outputs", "Fine-tuning"]
  },
  {
    id: "fine_tuning", term: "Fine-tuning", aliases: ["LoRA", "Supervised fine-tuning", "Distillation"], domain: "AI Agents",
    definition: "Train a model further on your own examples to lock in a style, format, or skill, often to let a smaller model match a larger one.",
    when: "Prompting and examples hit their limit, or a big model is too slow and expensive for a narrow task.",
    trueCriteria: "User wants to train or customize an AI model on their own data, or make a small model good at one task.",
    falseCriteria: "User is not customizing model weights.",
    related: ["Few-shot prompting", "Evaluation harness (Evals)", "Model routing"]
  },
  {
    id: "agent_memory", term: "Long-term agent memory", aliases: ["Agent memory", "Episodic memory", "User memory"], domain: "AI Agents",
    definition: "Store facts and preferences learned across sessions and retrieve the relevant ones later, with ways to inspect, correct, and forget them.",
    when: "A user has to repeat the same preferences to an assistant in every conversation.",
    trueCriteria: "User wants an AI assistant to remember users, preferences, or facts across conversations.",
    falseCriteria: "User is not building persistent AI assistants.",
    related: ["State persistence", "Embeddings", "Context window management"]
  }
];

const ARCH_DEEP = [
  {
    id: "server_components", term: "Server components", aliases: ["React Server Components", "RSC", "Server actions"], domain: "Architecture",
    definition: "Render components on the server with direct data access and send no JavaScript for them, adding client components only where interaction is needed.",
    when: "Client bundles carry data-fetching code and libraries that only produce static markup.",
    trueCriteria: "User is using React or Next.js and wants less client JavaScript or simpler data fetching.",
    falseCriteria: "User is not using a server-component framework.",
    related: ["Hydration cost", "Rendering strategies (SSR / SSG / ISR / CSR)"]
  },
  {
    id: "monolith_vs_microservices", term: "Modular monolith", aliases: ["Monolith vs microservices", "Microservices", "Service boundaries"], domain: "Architecture",
    definition: "Keep one deployable app with strict internal module boundaries, and extract services only when a part truly needs separate scaling or ownership.",
    when: "A small team split into many microservices and now spends its time on networking and deployments.",
    trueCriteria: "User is deciding between a monolith and microservices, or their services are too tangled or too many.",
    falseCriteria: "User is not deciding system structure.",
    related: ["Modularity", "Separation of concerns", "Bounded contexts"]
  },
  {
    id: "bounded_contexts", term: "Bounded contexts", aliases: ["Domain-driven design (DDD)", "Ubiquitous language", "Domain model"], domain: "Architecture",
    definition: "Divide a system by business area, each with its own model and vocabulary, so 'customer' can mean different things in billing and support without conflict.",
    when: "One giant User model serves every feature and every change breaks something else.",
    trueCriteria: "User's domain model is tangled, one model is used everywhere, or teams argue over what terms mean.",
    falseCriteria: "User is not modeling a business domain.",
    related: ["Modular monolith", "Separation of concerns"]
  },
  {
    id: "hexagonal", term: "Ports and adapters", aliases: ["Hexagonal architecture", "Clean architecture", "Onion architecture"], domain: "Architecture",
    definition: "Keep business logic at the center with no framework or database imports, talking to the outside only through interfaces you can swap.",
    when: "Changing the database or testing business rules requires the whole framework to run.",
    trueCriteria: "User wants business logic independent of frameworks or databases, or code that is easy to test and change.",
    falseCriteria: "User is not structuring application layers.",
    related: ["Dependency injection", "Pure functions", "Test doubles (mocks, stubs, fakes)"]
  },
  {
    id: "make_illegal_states", term: "Make illegal states unrepresentable", aliases: ["Discriminated unions", "Algebraic data types", "Parse, don't validate"], domain: "Architecture",
    definition: "Model data with types that cannot express invalid combinations, such as a loading flag and data at once, so whole classes of bugs cannot exist.",
    when: "Components juggle isLoading, isError, and data booleans that contradict each other.",
    trueCriteria: "User has contradictory flags or states in code, or wants the type system to prevent invalid data.",
    falseCriteria: "User is not modeling data types.",
    related: ["Type-driven design", "Explicit state machines", "Schema validation"]
  },
  {
    id: "immutability", term: "Immutability", aliases: ["Immutable data", "Persistent data structures", "No shared mutable state"], domain: "Architecture",
    definition: "Create new values instead of changing existing ones, so data cannot change behind your back and change detection is a cheap reference check.",
    when: "A function modifies an object it received and another part of the app breaks mysteriously.",
    trueCriteria: "User has bugs from data changing unexpectedly, or React state updates do not trigger re-renders.",
    falseCriteria: "User is not managing data mutation.",
    related: ["Pure functions", "Memoization"]
  },
  {
    id: "cqs", term: "Command-query separation", aliases: ["CQS", "Side-effect-free queries"], domain: "Architecture",
    definition: "Make every function either change state or return data, not both, so reading is always safe and side effects are easy to find.",
    when: "Calling a getter twice changes the result because it also updates something.",
    trueCriteria: "User wants code with predictable side effects, or reading data accidentally changes it.",
    falseCriteria: "User is not designing function interfaces.",
    related: ["Pure functions", "Event sourcing"]
  },
  {
    id: "adr", term: "Architecture decision records", aliases: ["ADRs", "Design docs", "RFCs"], domain: "Architecture",
    definition: "Write short records of important technical decisions, with context, options, and consequences, so future developers and AI agents know why.",
    when: "Nobody remembers why the system works a certain way, so decisions get reversed by accident.",
    trueCriteria: "User wants to document why technical decisions were made, or make the codebase easier for new people or AI to understand.",
    falseCriteria: "User is not documenting design decisions.",
    related: ["Separation of concerns", "Bounded contexts"]
  },
  {
    id: "colocation", term: "Colocation", aliases: ["Feature folders", "Vertical slices architecture", "Locality of behavior"], domain: "Architecture",
    definition: "Keep code that changes together in one place, such as a feature's UI, logic, styles, and tests, rather than splitting by file type.",
    when: "One small feature change touches ten folders across the codebase.",
    trueCriteria: "User finds the codebase hard to navigate, or small changes touch many distant files.",
    falseCriteria: "User is not organizing code structure.",
    related: ["Modularity", "Separation of concerns"]
  },
  {
    id: "plugin_architecture", term: "Plugin architecture", aliases: ["Extension points", "Hooks", "Open-closed principle"], domain: "Architecture",
    definition: "Define stable extension points so new features plug in without changing the core, keeping the core small and stable.",
    when: "Every customer request means editing the core and risking regressions.",
    trueCriteria: "User wants others or future features to extend their app without changing core code.",
    falseCriteria: "User is not designing extensibility.",
    related: ["Modularity", "Dependency injection"]
  },
  {
    id: "monorepo", term: "Monorepo", aliases: ["Workspaces", "Turborepo / Nx", "Shared packages"], domain: "Architecture",
    definition: "Keep related apps and packages in one repository with workspace tooling, so shared code changes atomically and builds are cached.",
    when: "A shared library change requires coordinated releases across five repositories.",
    trueCriteria: "User wants to share code between frontend, backend, or multiple apps, or keeping repos in sync is painful.",
    falseCriteria: "User is not organizing repositories.",
    related: ["Modularity", "Build caching"]
  }
];

const INFRA_DEEP = [
  {
    id: "autoscaling", term: "Autoscaling", aliases: ["Horizontal pod autoscaling", "Scale to zero", "Serverless scaling"], domain: "Infrastructure",
    definition: "Add and remove instances automatically based on load, so you pay little at night and survive traffic spikes.",
    when: "Servers sit idle most of the day but fall over during launches.",
    trueCriteria: "User wants their app to handle traffic spikes automatically or reduce server costs when idle.",
    falseCriteria: "User is not running server infrastructure.",
    related: ["Horizontal scaling", "Cold starts", "Load balancing"]
  },
  {
    id: "cold_starts", term: "Cold starts", aliases: ["Serverless cold start", "Provisioned concurrency", "Warm pools"], domain: "Infrastructure",
    definition: "The delay when a serverless function or scaled-to-zero service boots for its first request; reduce with smaller bundles or warm instances.",
    when: "The first request after a quiet period takes several seconds.",
    trueCriteria: "User says the first request is slow after idle time, or serverless functions are sometimes slow.",
    falseCriteria: "User is not using serverless or scale-to-zero hosting.",
    related: ["Autoscaling", "Edge functions"]
  },
  {
    id: "edge_functions", term: "Edge functions", aliases: ["Edge computing", "Edge runtime", "Workers"], domain: "Infrastructure",
    definition: "Run lightweight code in data centers close to users, for low-latency redirects, auth checks, personalization, and API responses.",
    when: "Users far from the main region wait for every request to cross an ocean.",
    trueCriteria: "User wants faster responses for users worldwide, or wants to run code close to users.",
    falseCriteria: "User is not deploying globally.",
    related: ["Edge caching / CDN", "Cold starts", "Multi-region deployment"]
  },
  {
    id: "multi_region", term: "Multi-region deployment", aliases: ["Geo-distribution", "Active-active", "Failover regions"], domain: "Infrastructure",
    definition: "Run the system in several regions with replicated data and traffic routing, for lower latency and survival of regional outages.",
    when: "A single cloud region outage takes the whole product down.",
    trueCriteria: "User wants their app to survive a cloud region outage or serve global users with low latency.",
    falseCriteria: "User is not planning global infrastructure.",
    related: ["Disaster recovery", "Read replicas", "Edge functions"]
  },
  {
    id: "disaster_recovery", term: "Disaster recovery", aliases: ["DR plan", "Business continuity", "Recovery drills"], domain: "Infrastructure",
    definition: "Define how fast you must recover (RTO) and how much data you may lose (RPO), and rehearse the full recovery process regularly.",
    when: "Nobody has ever tested restoring the system from scratch.",
    trueCriteria: "User wants a plan for recovering from major outages, data loss, or infrastructure failures.",
    falseCriteria: "User is not planning for outages.",
    related: ["Backups and point-in-time recovery", "Multi-region deployment"]
  },
  {
    id: "iac", term: "Infrastructure as code", aliases: ["IaC", "Terraform", "Pulumi", "GitOps"], domain: "Infrastructure",
    definition: "Define servers, networks, and services in versioned code that is reviewed and applied automatically, instead of clicking in consoles.",
    when: "Production was configured by hand and nobody can recreate it or explain its settings.",
    trueCriteria: "User wants reproducible infrastructure, or their cloud setup was configured by hand and drifted.",
    falseCriteria: "User is not managing infrastructure.",
    related: ["Containers", "CI/CD pipelines"]
  },
  {
    id: "containers", term: "Containers", aliases: ["Docker", "Kubernetes", "Container orchestration"], domain: "Infrastructure",
    definition: "Package an app with its dependencies into an image that runs the same everywhere, and orchestrate many of them with health checks and restarts.",
    when: "It works on my machine but fails in production because of different versions.",
    trueCriteria: "User wants consistent environments between development and production, or is deploying with Docker or Kubernetes.",
    falseCriteria: "User is not packaging or deploying services.",
    related: ["Infrastructure as code", "Health checks"]
  },
  {
    id: "cicd", term: "CI/CD pipelines", aliases: ["Continuous integration", "Continuous deployment", "GitHub Actions"], domain: "Infrastructure",
    definition: "Build, test, and deploy automatically on every change, so releases are small, frequent, and reversible.",
    when: "Deploys are manual, rare, and scary, and broken code reaches main unnoticed.",
    trueCriteria: "User wants automatic testing and deployment, or deploying is manual and risky.",
    falseCriteria: "User is not setting up delivery automation.",
    related: ["Regression gates", "Zero-downtime deployment", "Build caching"]
  },
  {
    id: "build_caching", term: "Build caching", aliases: ["Remote cache", "Incremental builds", "Slow CI"], domain: "Infrastructure",
    definition: "Reuse outputs of unchanged build and test steps across machines, so CI only redoes work affected by a change.",
    when: "Every CI run rebuilds everything and takes thirty minutes.",
    trueCriteria: "User says builds or CI are slow, or wants faster feedback on changes.",
    falseCriteria: "User is not optimizing build times.",
    related: ["CI/CD pipelines", "Monorepo"]
  },
  {
    id: "canary", term: "Canary releases", aliases: ["Canary deployment", "Progressive delivery", "Staged rollout"], domain: "Infrastructure",
    definition: "Send a small share of traffic to a new version and watch its error rates before rolling it out to everyone, with automatic rollback.",
    when: "A bad deploy breaks the site for every user at once.",
    trueCriteria: "User wants to release changes safely to a few users first, or roll back automatically when errors rise.",
    falseCriteria: "User is not deploying changes to production.",
    related: ["Feature flags", "Zero-downtime deployment", "SLOs and error budgets"]
  },
  {
    id: "slo", term: "SLOs and error budgets", aliases: ["SLO", "SLI", "SLA", "Error budget"], domain: "Infrastructure",
    definition: "Set measurable reliability targets from the user's view, such as 99.9% of requests under 300 ms, and spend the allowed failure on change.",
    when: "Teams argue whether reliability is good enough, with no shared target.",
    trueCriteria: "User wants to define or measure reliability, uptime, or acceptable failure rates.",
    falseCriteria: "User is not operating production services.",
    related: ["Observability (Logging & tracing)", "Alerting", "Canary releases"]
  },
  {
    id: "alerting", term: "Alerting", aliases: ["On-call", "Alert fatigue", "Paging", "Runbooks"], domain: "Infrastructure",
    definition: "Page humans only for user-impacting symptoms with clear runbooks, and route everything else to dashboards, to avoid alert fatigue.",
    when: "On-call engineers ignore a flood of noisy alerts and miss the one that matters.",
    trueCriteria: "User wants to know when production breaks, or is overwhelmed by noisy alerts.",
    falseCriteria: "User is not monitoring production.",
    related: ["SLOs and error budgets", "Observability (Logging & tracing)", "Incident response"]
  },
  {
    id: "incident_response", term: "Incident response", aliases: ["Postmortems", "Blameless postmortems", "Incident commander"], domain: "Infrastructure",
    definition: "Handle outages with clear roles and communication, restore service first, then write a blameless postmortem that fixes systemic causes.",
    when: "Outages are chaotic, everybody debugs at once, and the same failure repeats.",
    trueCriteria: "User wants a process for handling outages or learning from production failures.",
    falseCriteria: "User is not operating production services.",
    related: ["Alerting", "Disaster recovery"]
  },
  {
    id: "health_checks", term: "Health checks", aliases: ["Liveness probes", "Readiness probes"], domain: "Infrastructure",
    definition: "Expose endpoints that report whether an instance is alive and ready for traffic, so orchestrators restart or bypass broken ones.",
    when: "Load balancers keep sending traffic to an instance that is still starting or stuck.",
    trueCriteria: "User wants broken servers removed or restarted automatically, or traffic reaches instances that are not ready.",
    falseCriteria: "User is not running orchestrated services.",
    related: ["Load balancing", "Containers", "Graceful shutdown"]
  },
  {
    id: "graceful_shutdown", term: "Graceful shutdown", aliases: ["Connection draining", "SIGTERM handling"], domain: "Infrastructure",
    definition: "On a stop signal, stop accepting new work, finish in-flight requests and jobs, and close connections cleanly before exiting.",
    when: "Every deploy drops some requests and leaves half-processed jobs.",
    trueCriteria: "User says deploys or restarts drop requests, cut off connections, or interrupt jobs.",
    falseCriteria: "User is not running long-lived server processes.",
    related: ["Zero-downtime deployment", "Health checks"]
  },
  {
    id: "chaos_engineering", term: "Chaos engineering", aliases: ["Fault injection", "Game days", "Chaos Monkey"], domain: "Infrastructure",
    definition: "Deliberately inject failures, such as killed instances or slow networks, in controlled experiments to prove the system degrades gracefully.",
    when: "Resilience features exist on paper but have never been tested against real failures.",
    trueCriteria: "User wants to test how their system behaves when servers, networks, or dependencies fail.",
    falseCriteria: "User is not testing system resilience.",
    related: ["Circuit breaker", "Graceful degradation", "Deterministic simulation testing"]
  },
  {
    id: "cost_optimization", term: "Cloud cost optimization", aliases: ["FinOps", "Right-sizing", "Egress costs", "Spot instances"], domain: "Infrastructure",
    definition: "Measure spend per service and feature, right-size resources, cut idle capacity and data transfer, and use cheaper capacity where safe.",
    when: "The cloud bill doubles and nobody knows which feature caused it.",
    trueCriteria: "User says their cloud, hosting, or server bills are too high.",
    falseCriteria: "User is not paying for cloud infrastructure.",
    related: ["Autoscaling", "Caching", "Edge caching / CDN"]
  }
];

const REALTIME_DEEP = [
  {
    id: "pub_sub", term: "Pub/sub", aliases: ["Publish-subscribe", "Fan-out", "Channels / topics"], domain: "Realtime",
    definition: "Publish messages to named channels that any number of subscribers receive, decoupling senders from receivers and fanning out updates.",
    when: "Each server only knows its own WebSocket clients, so messages do not reach users connected elsewhere.",
    trueCriteria: "User wants to broadcast updates to many clients or servers, or realtime messages do not reach everyone when running multiple servers.",
    falseCriteria: "User is not distributing realtime messages.",
    related: ["WebSockets / Server-Sent Events (SSE)", "Message queues", "Event-driven architecture"]
  },
  {
    id: "reconnection", term: "Reconnection and resync", aliases: ["Reconnect with backoff", "Missed message replay", "Heartbeats"], domain: "Realtime",
    definition: "Detect dropped connections with heartbeats, reconnect with backoff, and replay missed events from the last seen position.",
    when: "After a phone switches networks, the live feed silently stops or misses messages.",
    trueCriteria: "User says realtime updates stop after network changes, sleeps, or disconnects, or messages get lost.",
    falseCriteria: "User is not maintaining live connections.",
    related: ["Exponential backoff", "WebSockets / Server-Sent Events (SSE)", "Message ordering"]
  },
  {
    id: "message_ordering", term: "Message ordering", aliases: ["Sequence numbers", "Exactly-once delivery", "At-least-once delivery"], domain: "Realtime",
    definition: "Messages can arrive late, twice, or out of order; attach sequence numbers and make handlers idempotent so the final state is still right.",
    when: "Chat messages appear in the wrong order, or the same notification shows twice.",
    trueCriteria: "User sees messages or events arriving out of order, duplicated, or missing.",
    falseCriteria: "User is not processing message streams.",
    related: ["Idempotency", "Deduplication", "Reconnection and resync"]
  },
  {
    id: "live_cursors", term: "Live cursors and multiplayer editing", aliases: ["Collaborative editing", "Multiplayer UI", "Live cursors"], domain: "Realtime",
    definition: "Show other people's cursors, selections, and edits in real time, throttled and interpolated so movement looks smooth.",
    when: "Collaborators overwrite each other because they cannot see who is editing what.",
    trueCriteria: "User wants Figma-like or Google Docs-like real-time collaboration.",
    falseCriteria: "User is not building collaborative features.",
    related: ["Presence", "CRDTs / Operational Transform", "Throttling"]
  },
  {
    id: "webrtc", term: "WebRTC", aliases: ["Peer-to-peer", "STUN / TURN", "Data channels"], domain: "Realtime",
    definition: "Connect browsers directly for low-latency audio, video, and data, using STUN and TURN servers to get through NAT and firewalls.",
    when: "Video calls relay through a server and lag, or peers cannot connect behind corporate firewalls.",
    trueCriteria: "User wants video or voice calls, screen sharing, or peer-to-peer data between browsers.",
    falseCriteria: "User is not building direct browser connections.",
    related: ["WebSockets / Server-Sent Events (SSE)", "Jitter buffer"]
  }
];

export const CORE_DEEP_CONCEPTS = [...UI_DEEP, ...PERF_DEEP, ...MOTION_DEEP, ...CORRECTNESS, ...DATA_DEEP, ...SECURITY_DEEP, ...AI_DEEP, ...ARCH_DEEP, ...INFRA_DEEP, ...REALTIME_DEEP];
