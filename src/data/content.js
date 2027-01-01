import ashesKeyart from '../assets/ashes-keyart.webp';
import ashesNight from '../assets/ashes-night.webp';
import ashesBuild from '../assets/ashes-build.webp';
import ashesFlora from '../assets/ashes-flora.webp';
import ashesPlacing from '../assets/ashes-placing.webp';
import ashesCrafting from '../assets/ashes-crafting.webp';
import ashesOutpost from '../assets/ashes-outpost.webp';
import ashesColony from '../assets/ashes-colony.webp';
import ashesFireworks from '../assets/ashes-fireworks.webp';
import trailerHollow from '../assets/trailer-hollow.webp';
import trailerHousehold from '../assets/trailer-household.webp';
import studioHome from '../assets/studio-home.webp';
import studioAshes from '../assets/studio-ashes.webp';
import studioHollow from '../assets/studio-hollow.webp';
import studioPost from '../assets/studio-post.webp';
import labLight from '../assets/lab-light.webp';
import labDark from '../assets/lab-dark.webp';
import labPhone from '../assets/lab-phone.webp';
import secondCity from '../assets/second-city.webp';
import secondTide from '../assets/second-tide.webp';
import secondFarm from '../assets/second-farm.webp';
import secondBuild from '../assets/second-build.webp';
import secondTrade from '../assets/second-trade.webp';
import secondStorm from '../assets/second-storm.webp';
import secondBattle from '../assets/second-battle.webp';
import secondArrival from '../assets/second-arrival.webp';
import secondBelt from '../assets/second-belt.webp';
import trailerSecond from '../assets/trailer-second-ascent.webp';
import hollowCorridor from '../assets/hollow-corridor.webp';
import hollowRedLight from '../assets/hollow-red-light.webp';
import hollowRoom from '../assets/hollow-room.webp';
import hollowBed from '../assets/hollow-bed.webp';
import hollowTreatment from '../assets/hollow-treatment.webp';
import hollowCage from '../assets/hollow-cage.webp';
import hollowInventory from '../assets/hollow-inventory.webp';
import hollowKeypad from '../assets/hollow-keypad.webp';
import retroHome from '../assets/retro-home.webp';
import retroTetris from '../assets/retro-tetris.webp';
import planetJumper from '../assets/planet-jumper.webp';
import woodshop from '../assets/woodshop.webp';

// In-engine captures of Hollow Ward, saved by the project's own play-mode capture tests.
const hollowShots = [
  { src: hollowCorridor, caption: 'The main corridor, lights out', alt: 'A dark hospital corridor seen in first person, with a red light at the far end.' },
  { src: hollowRedLight, caption: 'Floor two, east corridor', alt: 'A corridor lit by a red emergency light, with a wheelchair against the wall.' },
  { src: hollowRoom, caption: 'Waking up in the patient room', alt: 'A bare patient room with a stained bed, a bedside cabinet and an IV stand.' },
  { src: hollowBed, caption: 'Flashlight on the bed', alt: 'A flashlight beam on a hospital bed with restraint straps.' },
  { src: hollowTreatment, caption: 'The treatment room', alt: 'An old treatment chair and its control machine in a dark tiled room.' },
  { src: hollowCage, caption: 'The records cage', alt: 'Filing cabinets behind a barred cage in the archive.' },
  { src: hollowInventory, caption: 'Inventory, with the heartbeat monitor', alt: 'The inventory screen showing a flashlight, its description and a heartbeat line reading caution.' },
  { src: hollowKeypad, caption: 'A locker keypad puzzle', alt: 'A flashlight beam on a keypad fitted to a metal locker.' },
];

// In-engine captures of Second Ascent, filmed by the game's own trailer mode.
const secondShots = [
  { src: secondCity, caption: 'The city at dusk', alt: 'A coastal city of white modular buildings with lit windows at dusk, below red cliffs.' },
  { src: secondArrival, caption: 'Arriving at the old dock', alt: 'A small ship heading for a green island with a broken dock and an old rocket behind it.' },
  { src: secondBuild, caption: 'Planning the streets', alt: 'The city from above with the build bar, stores and tide clock on screen.' },
  { src: secondFarm, caption: 'Grain farms and their fields', alt: 'Golden grain fields behind wooden fences, with a row of white farm buildings.' },
  { src: secondTide, caption: 'Low tide around the docks', alt: 'Docks standing on bare sand while the sea is out, with the city behind.' },
  { src: secondStorm, caption: 'A storm tide coming over the beach', alt: 'Rough grey water and rain around fishing piers and buildings.' },
  { src: secondTrade, caption: 'Trading with Saltmarket', alt: 'The trading panel of a neighbouring island, listing goods and prices.' },
  { src: secondBattle, caption: 'War at sea, with cargo ships standing in for warships', alt: 'Ships with lit cabins fighting off a neighbouring harbour at dusk.' },
  { src: secondBelt, caption: 'A look ahead: pods and tubes in the asteroid belt', alt: 'Glowing domes joined by glass tubes on a grey asteroid.' },
];

export const profile = {
  name: 'Austin Croucher',
  role: 'Web Developer',
  location: 'Toronto area, Canada',
  email: 'austin.croucher@gmail.com',
  linkedin: 'https://www.linkedin.com/in/austincroucher/',
  github: 'https://github.com/AustinCroucher247',
  resume: '/Austin-Croucher-Resume.pdf',
};

export const facts = [
  { label: 'Now', value: 'Web Developer at The Design Cell' },
  { label: 'Based', value: 'Toronto area, Ontario' },
  { label: 'Works in', value: 'React, Next.js, TypeScript, Sanity' },
  { label: 'Open to', value: 'Web development roles' },
];

/**
 * Featured work. `media.type` decides how the case study is illustrated:
 *   'hub'    – a live, coded miniature of the app (no private data shown)
 *   'images' – a lead image plus supporting screenshots
 *   'video'  – a muted, looping clip
 */
/** The picture that stands for a project on its card. */
export const coverOf = (project) => project.trailer?.poster ?? project.media?.images?.[0]?.src;

export const projects = [
  {
    id: 'night-shift-games',
    featured: true,
    title: 'Night Shift Games',
    kind: 'Web · Next.js + Sanity',
    year: '2026',
    status: 'Live',
    summary:
      'A studio site for my two games, built the way a marketing web team builds one: editors assemble pages from blocks in Sanity, and the site serves them as fast static pages.',
    body:
      'I built it to practise the exact loop a web team lives in: a clear content model, a publishing flow that is quick and hard to get wrong, experiments on live pages, and performance that comes from architecture rather than tricks. Search is ranked by Cohere Rerank.',
    links: [{ label: 'Visit the live site', href: 'https://games.austincroucher.com' }],
    stats: [
      { value: 8, label: 'page-builder blocks' },
      { value: 3, label: 'apps in one monorepo' },
      { value: 2, label: 'A/B buckets, all static' },
      { value: 1, label: 'webhook to publish live' },
    ],
    highlights: [
      {
        title: 'A page builder with guard rails',
        text: 'Editors stack hero, feature grid, gallery, stats, showcase, devlog and call-to-action blocks. Images cannot be published without alt text, links are validated, and each block previews as a readable outline of the page.',
      },
      {
        title: 'A/B tests without slow pages',
        text: 'Every page is prerendered once per bucket. A proxy assigns visitors by cookie and rewrites to the right copy, so an experiment adds no work at request time. Editors switch tests on from a tab in the hero block.',
      },
      {
        title: 'Publishing that shows up in seconds',
        text: 'Queries are cached and tagged. A Sanity webhook expires the tag when an editor presses Publish, and the next visit rebuilds from fresh content.',
      },
      {
        title: 'Search that understands the question',
        text: 'Cohere Rerank scores each devlog post, game and page against what was asked, so "can I play with a gamepad" finds a post that never uses the word. It falls back to keyword matching if the API is unavailable.',
      },
    ],
    stack: ['Next.js 16', 'TypeScript', 'Tailwind 4', 'Sanity', 'Cohere Rerank', 'Turborepo', 'pnpm', 'Vercel'],
    media: {
      type: 'gallery',
      images: [
        { src: studioHome, caption: 'Home page, with the hero served from a static bucket', alt: 'The Night Shift Games home page: a headline over key art of a crashed ship.' },
        { src: studioAshes, caption: 'A game page assembled from Sanity blocks', alt: 'The From Ashes to Orbit page with a hero, feature grid and stats row.' },
        { src: studioHollow, caption: 'Hollow Ward, with the flashlight hero', alt: 'The Hollow Ward page, a dark corridor lit only by a cursor-following beam.' },
        { src: studioPost, caption: 'A devlog post from the same content model', alt: 'A devlog post titled Saving the whole ward.' },
      ],
    },
    flow: [
      { title: 'Sanity Studio', text: 'Typed schemas, validation and previews for editors.' },
      { title: 'Webhook', text: 'Publishing expires the tagged cache.' },
      { title: 'Next.js on Vercel', text: 'Static pages per A/B bucket, rebuilt on demand.' },
      { title: 'Cohere Rerank', text: 'Ranks results by meaning when a visitor searches.' },
    ],
  },
  {
    id: 'page-lab',
    featured: true,
    title: 'Page Lab',
    kind: 'Web app · React + TypeScript',
    year: '2026',
    status: 'Live · open it and try it',
    summary:
      'A visual page builder that runs in your browser. Add blocks, drag them into order, edit them in a form, and watch the page rebuild beside you.',
    body:
      'I built it to show how I structure a real React app: a small typed state layer with undo and redo, a schema-driven editor, and a preview that only re-renders the block you are touching. Tick "Show re-renders" in the toolbar and type in any field to watch it happen.',
    links: [{ label: 'Open Page Lab', href: '/lab/' }],
    stats: [
      { value: 41, label: 'automated tests' },
      { value: 5, label: 'block types, fully typed' },
      { value: 1, label: 'block re-rendered per keystroke' },
      { value: 100, label: 'undo steps kept' },
    ],
    highlights: [
      {
        title: 'Undo that groups what you meant',
        text: 'History is a reducer, so every change can be undone. Typing a sentence is one step rather than forty, and a block you drag is one step however far it moved.',
      },
      {
        title: 'Types that follow the data',
        text: 'Blocks are a discriminated union, and the editor’s field setters are generic over the block they edit. Setting a hero’s alt text on a quote block is a compile error, not a bug report.',
      },
      {
        title: 'Only the block you touch re-renders',
        text: 'Blocks are immutable and memoised, and the preview reads a deferred copy of the page, so typing stays responsive while the page catches up. A live counter on each block proves it.',
      },
      {
        title: 'Accessible without a mouse',
        text: 'Every drag has a keyboard twin: focus a block and press Alt with an arrow to move it, and a live region says where it landed. The preview, dialog and tabs are all operable by keyboard.',
      },
      {
        title: 'Publishing checks before it ships',
        text: 'Missing alt text, broken links, overlong headings and an empty page are flagged on the block, in the outline and in a checklist you can click through to fix.',
      },
    ],
    stack: ['React 18', 'TypeScript', 'Vite', 'Vitest', 'Testing Library', 'Container queries', 'CSS'],
    media: {
      type: 'gallery',
      images: [
        { src: labLight, caption: 'Blocks on the left, live preview in the middle, a typed form on the right', alt: 'Page Lab in light mode: a block palette and outline, a preview of a studio landing page, and the hero block’s fields.' },
        { src: labDark, caption: 'The editor follows the site’s theme; the page you build stays its own', alt: 'Page Lab in dark mode with the same layout.' },
        { src: labPhone, caption: 'On a phone the three panes become tabs', alt: 'Page Lab on a phone, showing Build, Preview and Edit block tabs.' },
      ],
    },
    flow: [
      { title: 'Reducer', text: 'One pure function owns the page and its undo history.' },
      { title: 'Inspector', text: 'Typed fields edit the selected block; the preview reads a deferred copy.' },
      { title: 'Checks', text: 'Validation runs on every change and links back to the fix.' },
      { title: 'Storage', text: 'Saved locally; JSON import validates before replacing anything.' },
    ],
  },
  {
    id: 'household-hq',
    title: 'Household HQ',
    kind: 'Web app · PWA',
    year: '2026',
    status: 'In daily use · private',
    summary:
      'A private home platform: six small apps behind one login, synced live between two phones.',
    body:
      'It started as a replacement for a budget spreadsheet and grew into the place my household plans meals, picks movies, splits the credit card bill and keeps the grocery list. It is plain HTML, CSS and JavaScript with no build step, which keeps it fast and easy to change on a weeknight.',
    highlights: [
      {
        title: 'Real-time sync',
        text: 'Firebase Auth gates every page and Firestore keeps both devices current, with local storage as the offline fallback.',
      },
      {
        title: 'A budget engine that reads bank exports',
        text: 'It sorts each purchase into mine, theirs or shared, learns merchant rules as it goes, and keeps a rolling ledger of who owes whom.',
      },
      {
        title: 'An assistant that returns data, not prose',
        text: 'Recipe and movie suggestions come back from the LLM as tool calls, so they render as cards you can save in one tap.',
      },
      {
        title: 'Built for one thumb',
        text: 'Ticking a grocery item updates it in place. The list never reorders under your finger mid-shop.',
      },
    ],
    stack: ['JavaScript', 'HTML', 'CSS', 'Firebase Auth', 'Firestore', 'PWA', 'Claude API', 'TMDB API', 'Netlify'],
    trailer: {
      src: '/media/household-hq-trailer.mp4',
      poster: trailerHousehold,
      length: '0:30',
      alt: 'Household HQ trailer: the hub, calendar, recipes, movie night, stretches, groceries and budget screens.',
    },
    media: { type: 'hub' },
    stats: [
      { value: 6, label: 'apps behind one login' },
      { value: 18, suffix: 'k', label: 'lines of JavaScript' },
      { value: 0, label: 'build steps or frameworks' },
      { value: 2, label: 'very demanding users' },
    ],
    flow: [
      { title: 'Two phones', text: 'An installable PWA. Works offline from local storage.' },
      { title: 'Sign-in gate', text: 'Firebase Auth on every page, two allowed accounts.' },
      { title: 'Firestore', text: 'One shared store. Changes reach the other phone live.' },
      { title: 'Assistant', text: 'LLM calls return tool results that render as cards.' },
    ],
  },
  {
    id: 'second-ascent',
    title: 'Second Ascent',
    kind: 'Game · Unity',
    year: '2026',
    status: 'In development',
    summary:
      'A sci-fi city builder on a tidal coast. Twenty settlers land beside somebody else’s old rocket and build the city that will finish the job.',
    body:
      'You start with one old ship and a dock that mostly still stands. From there it is production chains, happier homes, sea routes between islands, and neighbours who will trade with you, buy your shares or send warships. The asteroid belt is the way back up, and the part I am still building.',
    highlights: [
      {
        title: 'The sea is a system',
        text: 'The tide moves the waterline through the town. Very low water bares salvage you can send a crew for, and storm tides soak anything on the beach you did not sandbag.',
      },
      {
        title: 'Nothing is free of the chain',
        text: 'Grain becomes flour, then bread, then a home that grows into the next tier. Every building says what it is waiting for, and why.',
      },
      {
        title: 'Neighbours with opinions',
        text: 'Three rival islands remember how you treat them. You can trade, take requests, buy them out share by share, or fight for the harbour.',
      },
      {
        title: 'The game tests itself',
        text: 'The built game plays itself through scripted towns, wars and storms, and checks the results before a change is kept. The same tooling flew the cameras for the trailer.',
      },
    ],
    stack: ['Unity 6', 'C#', 'URP', 'UI Toolkit', 'Meshy', 'ElevenLabs', 'Gemini', 'Claude Code'],
    trailer: {
      src: '/media/second-ascent-trailer.mp4',
      poster: trailerSecond,
      length: '0:55',
      sound: true,
      alt: 'Second Ascent trailer: a colony of lit domes and tubes on an asteroid, under the words Take back the sky.',
    },
    stats: [
      { value: 137, label: 'C# scripts' },
      { value: 14, suffix: 'k', label: 'lines of C#' },
      { value: 30, label: 'automated playthroughs' },
      { value: 7, label: 'islands to find' },
    ],
    media: {
      type: 'gallery',
      images: secondShots,
    },
  },
  {
    id: 'ashes-to-orbit',
    title: 'From Ashes to Orbit',
    kind: 'Game · Unity',
    year: '2026',
    status: 'In development',
    summary:
      'An isometric sci-fi colony sim. One crash survivor grows a settlement, then builds a rocket to bring the sleeping crew down from orbit.',
    body:
      'My long-running systems project. Every mechanic has to earn its place by serving the rocket: resource chains, power, research and defence all exist because the launch needs them.',
    highlights: [
      {
        title: 'One task system, from one unit to many',
        text: 'The player designates work; units claim jobs, path to them and carry them out. The system that moves a lone survivor on day one runs the whole colony later.',
      },
      {
        title: 'Six regions simulating at once',
        text: 'A 720 m home map and five outposts share one scene on a sparse grid, with scenery drawn as GPU instances to keep load times short.',
      },
      {
        title: 'Tested like software',
        text: 'Saves, autosaves, crafting, research and raids are covered by edit-mode and play-mode test suites.',
      },
    ],
    stack: ['Unity 6', 'C#', 'URP', 'NavMesh', 'Blender', 'Claude Code'],
    demo: 'colony',
    stats: [
      { value: 328, label: 'C# scripts' },
      { value: 62, suffix: 'k', label: 'lines of C#' },
      { value: 254, label: 'automated tests' },
      { value: 6, label: 'regions simulated at once' },
    ],
    media: {
      type: 'gallery',
      images: [
        { src: ashesKeyart, caption: 'Main menu', alt: 'From Ashes to Orbit main menu: a crashed colony ship burning on a volcanic plain under a large moon.' },
        { src: ashesNight, caption: 'First night, with the salvage mech online', alt: 'Night-time gameplay: a salvage mech beside two base modules, with the mech status panel open.' },
        { src: ashesBuild, caption: 'Construction catalogue', alt: 'The construction menu listing base modules such as Cargo Bay, Power Plant and Hydroponics Lab.' },
        { src: ashesFlora, caption: 'Alien flora near the crash site', alt: 'Glowing alien trees and small creatures near the crash site.' },
        { src: ashesPlacing, caption: 'Levelling a build pad', alt: 'A blue build pad being levelled by the mech at night, with a progress ring.' },
        { src: ashesCrafting, caption: 'Field crafting', alt: 'The field crafting window with an oxygen filter recipe selected.' },
        { src: ashesOutpost, caption: 'An outpost in a second region', alt: 'A small base of modules in an orange desert region.' },
        { src: ashesColony, caption: 'Colony overview across all regions', alt: 'The colony screen, a table listing each region with its crew, power and storage.' },
        { src: ashesFireworks, caption: 'Night at the crash site', alt: 'The crash site at night with fireworks in the corner of the sky.' },
      ],
    },
  },
  {
    id: 'hollow-ward',
    title: 'Hollow Ward',
    kind: 'Game · Unity',
    year: '2026',
    status: 'In development · chapter one',
    summary:
      'A first-person survival-horror puzzle game set in a hospital ward that should not be there.',
    body:
      'She follows a dropped wedding ring down a service stair, falls, and wakes in a ward she has never seen. There is a flashlight, no health bar, and puzzles you solve by reading the room.',
    highlights: [
      {
        title: 'Modular by design',
        text: 'Player, interaction, puzzles, enemies, save, audio and UI each live in their own assembly, so systems stay decoupled and testable.',
      },
      {
        title: 'The whole world saves',
        text: 'Autosaves at milestones and a Continue option restore every door, drawer and puzzle exactly as you left it.',
      },
      {
        title: 'Keyboard and controller together',
        text: 'Both work at all times, and on-screen prompts switch to match whichever one you touched last.',
      },
      {
        title: 'Health without a HUD',
        text: 'Getting hurt darkens the edges of the view and slows you down. The only readout is a heartbeat line in the inventory.',
      },
    ],
    stack: ['Unity 6', 'C#', 'URP', 'Blender', 'Claude Code'],
    trailer: {
      src: '/media/hollow-ward-trailer.mp4',
      poster: trailerHollow,
      length: '0:30',
      sound: true,
      alt: 'Hollow Ward trailer: a flashlight beam on a crawler in a dark tiled room.',
    },
    stats: [
      { value: 199, label: 'C# scripts' },
      { value: 31, suffix: 'k', label: 'lines of C#' },
      { value: 166, label: 'automated tests' },
      { value: 17, label: 'separate assemblies' },
    ],
    media: {
      type: 'gallery',
      flashlight: true,
      // To lead with a gameplay clip, add: video: { src: '/media/hollow-ward.mp4', label: '...' }
      images: hollowShots,
    },
  },
];

export const earlier = {
  feature: {
    id: 'retro-rumble',
    title: 'Retro Rumble',
    year: '2023',
    kind: 'BrainStation capstone',
    summary:
      'An arcade in the browser. Tetris and Space Invaders, with accounts, leaderboards and live streams of other players’ games over WebSockets.',
    stack: ['React', 'Node', 'Express', 'MySQL', 'Socket.IO', 'Canvas'],
    images: [
      { src: retroHome, alt: 'Retro Rumble home page with a live Space Invaders stream in the centre.' },
      { src: retroTetris, alt: 'Tetris in play, with level, lines and points beside the board.' },
    ],
    games: [
      { title: 'Space Invaders', src: '/games/space-invaders/index.html' },
      { title: 'Tetris', src: '/games/tetris/index.html' },
    ],
    video: { title: 'Retro Rumble demo', src: '/media/retro-rumble.mp4' },
  },
  rest: [
    {
      id: 'planet-jumper',
      title: 'Planet Jumper',
      year: '2023',
      kind: 'Game',
      summary: 'A space-education platformer where gravity changes with the planet you land on.',
      stack: ['JavaScript', 'Canvas'],
      image: { src: planetJumper, alt: 'Planet Jumper title art.' },
      video: { title: 'Planet Jumper demo', src: '/media/planet-jumper.mp4' },
    },
    {
      id: 'croucher-woodshop',
      title: 'Croucher Woodshop',
      year: '2023',
      kind: 'Client site',
      summary: 'A portfolio site for a woodworking shop, with every page editable through a Strapi CMS.',
      stack: ['React', 'Strapi', 'Headless CMS'],
      image: { src: woodshop, alt: 'Croucher Woodshop home page.' },
      video: { title: 'Croucher Woodshop demo', src: '/media/woodshop.mp4' },
    },
  ],
};

export const experience = [
  {
    dates: '2023 — Now',
    role: 'Web Developer',
    org: 'The Design Cell',
    meta: 'Full-time · Burlington, ON',
    text: 'Agency development across the full life of a project: custom-coded websites and web applications in PHP and JavaScript, contest and rebate platforms, learning modules and internal dashboards, built and maintained for client brands.',
  },
  {
    dates: '2026 — Now',
    role: 'Sales & Partnerships',
    org: 'Adver.Games',
    meta: 'Part-time contract · Toronto',
    text: 'Outbound and partnership development for interactive and experiential gaming projects. I run early discovery calls and demos, and translate what a client wants into something a team can build.',
  },
  {
    dates: '2019 — Now',
    role: 'Web Developer',
    org: 'GTA Mac Repair',
    meta: 'On call · Toronto',
    text: 'Contract builds and troubleshooting for small businesses: sites from scratch in PHP and MySQL, others on WordPress and Wix.',
  },
  {
    dates: '2020 — 2023',
    role: 'General Manager',
    org: 'Café Landwer',
    meta: 'Full-time · Toronto',
    text: 'Ran a $3M-a-year restaurant and a team of 85. It is where I learned to stay calm, plan ahead and talk to people when things go sideways.',
  },
];

export const education = [
  { dates: '2023', title: 'Diploma, Software Engineering', org: 'BrainStation' },
  { dates: '2014', title: 'BA (Honours), Philosophy', org: 'York University' },
  { dates: '2015', title: 'Certificate, Conflict Resolution', org: 'York University' },
];

export const toolbox = [
  { label: 'Front end', items: ['React', 'Next.js', 'TypeScript', 'JavaScript', 'HTML', 'CSS / Sass', 'Tailwind'] },
  { label: 'Back end', items: ['Node', 'Express', 'PHP', 'MySQL', 'Firebase'] },
  { label: 'Content', items: ['WordPress', 'Strapi', 'Sanity'] },
  { label: 'Also', items: ['Unity / C#', 'LLM APIs and tool use', 'Git', 'Netlify'] },
];
