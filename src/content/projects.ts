/**
 * Case studies. In the Good Fights entry, `{users}`, `{fightRatings}`, `{reviews}`, `{fights}`,
 * `{events}`, `{fighters}` are replaced with live numbers when the page renders
 * (src/lib/good-fights.ts), so the copy stays in step with production. To add a project: append an object here - the home page card and
 * the /work/<slug> page are generated from it. `featured` projects each get a full-width card
 * in Projects, in this order (Good Fights and Swipe Racer since 2026-12-12); `volunteer`
 * entries render in the Volunteer section instead of Projects.
 * Anything in [square brackets] is a placeholder still to be filled in.
 */

export type Project = {
  slug: string;
  title: string;
  /** One line under the title on the home card. */
  summary: string;
  /** Slightly longer line at the top of the case study page. */
  deck: string;
  tags: string[];
  /** Short label pair shown on the small home cards, e.g. "Business site · Booking". */
  kind: string;
  featured?: boolean;
  /** 2:1 wordmark tile on the featured card (public/logos), with the tile's background colour. */
  logo?: { src: string; bg?: string };
  /** Volunteer work: shown in the Volunteer section instead of Projects. */
  volunteer?: boolean;
  /** Logo or icon shown on cards. Path under /public. */
  /** `logo` is blended onto the card (designed for logos on white); `artwork` is a
   *  full-bleed image such as a site screenshot and must not be blended. */
  image?: { src: string; alt: string; kind: "icon" | "logo" | "artwork" };
  /** Screenshots for the case study page. Paths under /public. Empty = placeholder frames.
   *  width/height are the file's real pixel size - pass them so the layout box matches the
   *  image's aspect ratio and nothing gets squashed. */
  screenshots: { src: string; alt: string; width?: number; height?: number }[];
  screenshotKind: "phone" | "web";
  meta: { label: string; value: string }[];
  links: { label: string; href: string }[];
  problem: string[];
  shipped: string[];
  /** Renders the architecture diagram when true (Good Fights only, for now). */
  architecture?: "good-fights";
  hardParts: { title: string; body: string }[];
  /** "stats" (default) renders big figures. "quote" renders a single pull quote -
   *  a sentence set at the stat size wraps badly. */
  outcomeKind?: "stats" | "quote";
  outcome: { value: string; label: string }[];
};

export const projects: Project[] = [
  {
    slug: "good-fights",
    title: "Good Fights",
    summary:
      "A fight-tracking app for combat-sports fans. It's live on the App Store and Google Play, and is kept current by an automated system.",
    deck: "A fight-tracking app for combat-sports fans. It's live on iOS, Android and Web, and is kept current by automated systems.",
    tags: [
      "React Native · Expo",
      "TypeScript",
      "Node",
      "PostgreSQL · Prisma",
      "Next.js",
      "LLM enrichment",
      "Docker",
      "GitHub Actions",
      "iOS + Android",
    ],
    kind: "iOS, Android & Web",
    featured: true,
    logo: { src: "/logos/good-fights.png", bg: "#181818" },
    image: { src: "/good-fights-icon.png", alt: "Good Fights app icon", kind: "icon" },
    screenshots: [
      {
        src: "/good-fights-home.png",
        width: 1080,
        height: 2400,
        alt: "Good Fights home screen: events for Saturday September 12th, each card carrying its poster, start time and broadcaster, with the UFC Fight Night card expanded to show four hype-rated fights scored 7.5 to 9.2.",
      },
      {
        src: "/good-fights-event.png",
        width: 1080,
        height: 2400,
        alt: "An event page: the UFC Fight Night Silva vs Delgado poster, a written preview, an add-to-calendar action, Canadian broadcast listings for Sportsnet+ and Paramount+, and the main card with a hype score beside every fight.",
      },
      {
        src: "/good-fights-hype.png",
        width: 1080,
        height: 2400,
        alt: "The rating sheet: How hyped are you for Silva vs Miguel Delgado, scored 8 out of 10 on a colour-graded flame scale, with a box for why and a link to the comments.",
      },
    ],
    screenshotKind: "phone",
    meta: [
      { label: "Role", value: "Founder · sole developer" },
      { label: "Platforms", value: "iOS · Android · Web" },
      {
        label: "Stack",
        value:
          "React Native (Expo), Node/Fastify in TypeScript, PostgreSQL + Prisma, Next.js, Docker on Render, a Linux VPS for the daily automations and live trackers, Cloudflare R2",
      },
    ],
    links: [
      { label: "goodfights.app", href: "https://goodfights.app" },
      { label: "App Store", href: "https://apps.apple.com/ca/app/good-fights/id6757172609" },
      {
        label: "Google Play",
        href: "https://play.google.com/store/apps/details?id=com.fightcrewapp.mobile",
      },
    ],
    problem: [
      "Film fans have Rotten Tomatoes. Fight fans had nothing - no place to rate an individual fight, see what the crowd thought, or see what's hyped in upcoming weeks.",
      "Fighting Tomatoes, my earlier web version, proved people wanted this. Good Fights is the mobile-first successor, with advanced functionality and user reach.",
    ],
    shipped: [
      "iOS and Android apps from one React Native codebase.",
      "Migrated the legacy Fighting Tomatoes accounts onto the new platform. Good Fights users have submitted {totalRatings} fight ratings on {fightsInApp} fights dating back to 1993.",
      "A REST API in TypeScript on PostgreSQL, shared by the apps and the Next.js web version at goodfights.app.",
      "Claude-based enrichment that writes fight, fighter and event detail, gated on a confidence score so nothing the model is unsure about is published - with unit tests that check its output, including one that verifies quoted material is real.",
      "More than 30 scheduled jobs on the VPS, each with per-job locking and failure alerts, running the scrapers, Brave Search lookups, Claude API enrichment, database backups, deduplication and content-freshness checks.",
      "A Remotion video pipeline that renders promo clips from live database data, with generated voice-over, plus an automated content system that writes an SEO-focused preview and results article for every numbered UFC card and refreshes a monthly fighter-rankings article from live data.",
      "Over-the-air updates so fixes reach users without a new store submission.",
    ],
    architecture: "good-fights",
    hardParts: [
      {
        title: "Live trackers that stay accurate",
        body: "Good Fights promises to let users know exactly when the fight they want to watch is about to start. This means tracking events while they are live to determine exactly when each fight ends and the next one starts, and doing this consistently across 15+ organizations, week in, week out. So I built trackers that handle complex and changing data sources, degrade gracefully and alert me when there are any issues.",
      },
      {
        title: "Clear the moment you open it",
        body: "A first-time user has to grasp what they are looking at and what to do, without having to figure it out. This meant limiting feature creep and creating a UI optimized for immediate, intuitive understanding.",
      },
      {
        title: "Developing functionality users actually want",
        body: "Identifying valuable use cases for Good Fights and building clean solutions. Good Fights started as rating historic fights only, but has expanded to include hyping upcoming fights, comments, fighter walkout notifications and more. Each of these was built out in response to user feedback.",
      },
    ],
    outcome: [
      { value: "{fightRatings}", label: "fight ratings submitted by users" },
      { value: "{reviews}", label: "written reviews" },
      { value: "{fights}", label: "fights catalogued across {events} events" },
    ],
  },
  {
    slug: "swipe-racer",
    title: "Swipe Racer",
    summary:
      "A racing game that runs in your phone's browser. Swipe to change lanes, hit boosts and dodge pylons, alone or against up to 8 friends on live video.",
    deck: "A mobile-first racing game in the browser. Your live camera face is your driver, and up to 8 friends can race each other while video chatting.",
    tags: [
      "JavaScript",
      "HTML Canvas",
      "Web Audio",
      "LiveKit · WebRTC",
      "MediaPipe",
      "Cloudflare Workers",
      "Vercel",
    ],
    kind: "Browser game for phones",
    featured: true,
    logo: { src: "/logos/swipe-racer.png", bg: "#070b18" },
    image: { src: "/logos/swipe-racer.png", alt: "Swipe Racer logo", kind: "artwork" },
    screenshots: [
      {
        src: "/swipe-racer-title.png",
        width: 750,
        height: 1520,
        alt: "Swipe Racer title screen: a Multiplayer Mode button, a one-minute Driving School, the Track of the Day panel for Neon City with its world record, and a list of races starting with Los Angeles, Phosphor City, Shanghai, Acapulco and Agra.",
      },
      {
        src: "/swipe-racer-race-1.png",
        width: 750,
        height: 1520,
        alt: "A race in Los Angeles: the player's cart seen from behind on a multi-lane road, with a speedometer bar across the top and a boost meter on the left.",
      },
      {
        src: "/swipe-racer-race-2.png",
        width: 750,
        height: 1520,
        alt: "A race in Phosphor City, drawn in amber lines on black: the cart heads into a tunnel of glowing frames with boost strips and a pylon ahead, a full boost meter on the left.",
      },
    ],
    screenshotKind: "phone",
    meta: [
      { label: "Role", value: "Designer · sole developer" },
      { label: "Platforms", value: "Any phone or desktop browser, nothing to install" },
      {
        label: "Stack",
        value:
          "JavaScript on HTML Canvas with no framework, Web Audio, MediaPipe face tracking, LiveKit video and voice, a Cloudflare Workers game server on Durable Objects, hosting and API functions on Vercel",
      },
    ],
    links: [{ label: "swiperacer.com", href: "https://swiperacer.com" }],
    problem: [
      "Racing games on phones usually mean an app-store download, an account and a tutorial. I wanted one a friend could open from a link and understand at a glance: swipe to change lanes, hit the boosts, dodge the pylons.",
      "It also had to be something to play together. Each player's live front-camera face rides in their cart, and friends can see and hear each other while they race.",
    ],
    shipped: [
      "Twelve races, each with its own road, scenery and song, plus a Driving School tutorial and a Track of the Day time trial.",
      "Multiplayer for up to 8 players with live video and voice, joined from an invite link.",
      "Face tracking in the browser that finds each player's face in their camera and puts it in the driver's seat.",
      "A game server on Cloudflare Workers that runs each race room, checks finish times and keeps the world records.",
      "A ghost racer: your best run, or the world record's, drives beside you. Every time earns a grade from A+ to D against everyone's best times.",
      "A song for every race and an engine note that follows your speed, played through Web Audio.",
      "53 automated test files covering the race rules, the netcode and the game server.",
    ],
    hardParts: [
      {
        title: "Understood at a glance",
        body: "The players are not gamers. Every screen and every race has to make sense in seconds, so the controls are a swipe left or right and a swipe up to spend a boost, and a one-minute Driving School covers the rest.",
      },
      {
        title: "Smooth on an ordinary phone",
        body: "The whole game is drawn on a 2D canvas, frame by frame, while the same phone may be running a video call and face tracking. Keeping it smooth meant measuring where frames were dropped, race by race, and fixing the cause.",
      },
      {
        title: "Fair racing over the network",
        body: "Players are on different phones and connections. The game server runs the room, carries times from one race to the next, and checks every record against the race itself before keeping it.",
      },
    ],
    outcome: [
      { value: "12", label: "races, each with its own road and song" },
      { value: "8", label: "players in one race, on live video" },
      { value: "Live", label: "at swiperacer.com" },
    ],
  },
  {
    slug: "lgbt-voice-tanzania",
    title: "LGBT Voice Tanzania",
    summary:
      "I re-built an old WordPress site using a modern WordPress framework. I made the website nicer looking, more comprehensive and easier to maintain.",
    deck: "A WordPress site for an LGBT+ advocacy organization, built so the team can run it themselves.",
    tags: ["WordPress", "Non-profit"],
    kind: "WordPress · Non-profit",
    volunteer: true,
    image: { src: "/logo-lgbt-voice.png", alt: "LGBT Voice logo", kind: "logo" },
    screenshots: [],
    screenshotKind: "web",
    meta: [
      { label: "Role", value: "Volunteer developer" },
      { label: "Organization", value: "LGBT Voice Tanzania" },
      { label: "Stack", value: "WordPress" },
    ],
    links: [{ label: "lgbtvoicetz.org", href: "https://lgbtvoicetz.org/" }],
    problem: [
      "An advocacy organization needed an update to its old WordPress site. I migrated all their content to a modern WordPress configuration, redesigned and built out features and content, then handed it back to the organization for daily posting and maintenance.",
    ],
    shipped: [
      "A WordPress site set up so the team can publish news and pages without a developer.",
      "A clear structure for who the organization is, what it does, and how to get involved.",
      "A beautiful design that effectively communicates the organization's work and the coverage it has earned.",
    ],
    hardParts: [
      {
        title: "Working across an ocean",
        body: "I am in Canada; the organization and its web host are in Tanzania. Anything that touches hosting, DNS or server access goes through the host by email, so a step that takes minutes in the same room takes days. Every question had to be asked up front and the work planned in batches, so nothing sat waiting on a reply.",
      },
      {
        title: "Built for hand-off",
        body: "The measure of success was the team not needing me afterwards: a simple theme, sensible defaults and no custom code to break.",
      },
      {
        title: "All their content, beautifully told",
        body: "What existed about the organization was scattered across the web: coverage, references and material published elsewhere. I gathered it, judged what belonged, and shaped it into pages that read as one coherent account of who they are and what they do. Then it had to look the part: an advocacy group has to appear credible and cared-for to be taken seriously, with no design team and no budget, so much of the effort went into a design that feels considered.",
      },
    ],
    outcome: [{ value: "Live", label: "and maintained by the organization" }],
  },
];

// "The big challenges" titles wrap onto a second line when they need to (Mike supplied a
// 44-character title on 2026-09-17, which ended the earlier one-line rule).

export const featuredProjects = projects.filter((p) => p.featured);
export const otherProjects = projects.filter((p) => !p.featured && !p.volunteer);
export const volunteerProjects = projects.filter((p) => p.volunteer);
export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
