// Content for the macOS-style desktop home page.
// Edit these lists to change the dock and the case-study windows.

export type DockItem = {
  label: string;
  icon: string; // path under /public
  href?: string;
};

export type DockGroup = {
  name: string;
  use: string; // "I use this for …" line shown when the group opens. TODO(Tim): rewrite in your words.
  items: DockItem[]; // first item is the one shown in the dock
};

// Left of the divider: one icon per kind of work; hovering opens the rest to the right.
export const toolGroups: DockGroup[] = [
  {
    name: "Design",
    use: "I use this for flows, hi-fi screens, prototypes and design systems.",
    items: [
      { label: "Figma", icon: "/dock/figma.svg" },
      { label: "ProtoPie", icon: "/dock/protopie.svg" },
      { label: "Photoshop", icon: "/dock/photoshop.svg" },
      { label: "Illustrator", icon: "/dock/illustrator.svg" },
      { label: "Mobbin", icon: "/dock/mobbin.svg" },
    ],
  },
  {
    name: "Develop",
    use: "I use this for coded prototypes and shipping sites like this one.",
    items: [
      { label: "VS Code", icon: "/dock/vscode.svg" },
      { label: "Claude Code", icon: "/dock/claude-code.svg" },
      { label: "Cursor", icon: "/dock/cursor.svg" },
      { label: "Lovable", icon: "/dock/lovable.svg" },
      { label: "GitHub", icon: "/dock/github.svg" },
      { label: "Vercel", icon: "/dock/vercel.svg" },
      { label: "Unity", icon: "/dock/unity.svg" },
    ],
  },
  {
    name: "Research",
    use: "I use this for usability tests, analytics and making sense of data.",
    items: [
      { label: "Maze", icon: "/dock/maze.svg" },
      { label: "Google Analytics 4", icon: "/dock/ga4.svg" },
      { label: "Python", icon: "/dock/python.svg" },
      { label: "R", icon: "/dock/r.svg" },
    ],
  },
  {
    name: "AI",
    use: "I use this for research synthesis, writing and pressure-testing ideas.",
    items: [
      { label: "Claude", icon: "/dock/claude.svg" },
      { label: "ChatGPT", icon: "/dock/chatgpt.svg" },
    ],
  },
  {
    name: "Project management",
    use: "I use this for plans, specs and team workshops.",
    items: [
      { label: "Notion", icon: "/dock/notion.svg" },
      { label: "Miro", icon: "/dock/miro.svg" },
    ],
  },
];

// Right of the divider: ways to reach Tim.
export const contactItems: DockItem[] = [
  { label: "Email", icon: "/dock/mail.svg", href: "mailto:ttim817@umd.edu" },
  { label: "LinkedIn", icon: "/dock/linkedin.svg", href: "https://www.linkedin.com/in/tzutingtang/" },
];

// Résumé sits on the desktop as a file, under the folders.
export const resumeLink = "https://drive.google.com/file/d/1A3wY18nXhb0ccTkU8NvYhoKiXsI0VSEM/view?usp=sharing";

export type CaseStudy = {
  id: string;
  file: string; // window title, e.g. "DentedPuck.case"
  index: string;
  title: string;
  headline: string;
  summary: string;
  meta: string[]; // role, timeline, team…
  kicker: string;
  stats: { value: string; label: string }[]; // 1–2 numbers shown on the home card
  href: string | null; // null = page not written yet
  cover?: string;
  accent: string; // cover background when there is no image
  accentInk: string;
};

// Tim's images hosted on his Framer site
const framer = (file: string) => `https://framerusercontent.com/images/${file}?scale-down-to=1024`;

// Tim 12/16: hide the 2 stats on home cards until the numbers are stronger. Set true to show them again.
export const showHomeStats = false;

// First item is the featured (large) window.
export const caseStudies: CaseStudy[] = [
  {
    id: "dented-puck",
    file: "DentedPuck.case",
    index: "01",
    title: "Dented Puck",
    kicker: "Mobile app · Launching Apr 2027",
    stats: [
      { value: "300–500", label: "Users at launch" },
      { value: "80+", label: "Screens annotated for VoiceOver" },
    ],
    headline: "A team app built for players who are visually impaired",
    summary:
      "6 flows and 80+ screens, each annotated with screen reader tags and reading order that engineers built from directly.",
    meta: ["UX Designer", "Sep 2026 – Present", "2 PMs · 3 designers · 10 engineers"],
    href: "/dented-puck",
    cover: "/dented-puck/cover-mockup.jpg",
    accent: "#111111",
    accentInk: "#FFD101",
  },
  {
    id: "treasora",
    file: "Treasora.case",
    index: "02",
    title: "Treasora",
    kicker: "B2G SaaS · Phase 1 delivered",
    stats: [
      { value: "11", label: "Cross-agency interviews" },
      { value: "28", label: "Hi-fi screens" },
    ],
    headline: "One grant workflow for every kind of agency",
    summary: "Turning a federal budget tool into a grant workflow states, counties and nonprofits can all configure.",
    meta: ["Product Designer", "Oct – Dec 2026", "1 PM · 2 researchers · 2 designers"],
    href: "/treasora",
    cover: "/treasora/cover-mockup.jpg",
    accent: "#13294b",
    accentInk: "#FFFFFF",
  },
  {
    id: "spendifique",
    file: "Spendifique.case",
    index: "03",
    title: "Spendifique",
    kicker: "Fintech · Shipped",
    stats: [
      { value: "5", label: "Founder interviews" },
      { value: "2 mo", label: "From research to ship" },
    ],
    headline: "A calmer view of where a founder's money goes",
    summary: "5 founder interviews, 2 months, shipped.",
    meta: ["Product Designer", "2 months"],
    href: "/spendifique",
    cover: "/spendifique/cover-mockup.jpg",
    accent: "#2E5E4E",
    accentInk: "#FFFFFF",
  },
  {
    id: "find-me",
    file: "FindMe.case",
    index: "04",
    title: "FindMe",
    kicker: "Mobile app · WIP",
    stats: [
      { value: "6", label: "Homepage problems diagnosed" },
      { value: "3", label: "Priority fixes redesigned" },
    ],
    headline: "Turning a digital business card into a 3-second first impression",
    summary: "An audit of the homepage experience, a redesigned web and mobile flow, and a design system to scale it.",
    meta: ["Product Designer", "Self-initiated", "WIP"],
    href: null, // WIP: card not clickable yet (page lives at /find-me)
    cover: "/find-me/cover-mockup.jpg",
    accent: "#1E63D6",
    accentInk: "#FFFFFF",
  },
];

// Sticky note on the desktop: who Tim is, readable at a glance (Tim 12/19).
export const sticky = {
  hello: "Hi, I'm Tim, a product designer.",
  line: "I design complex B2B tools, accessibility-first.",
  sub: "UMD HCI · Available full-time May 2027",
};

// Boot screen shown once per visit before the desktop appears.
export const intro = {
  hello: "Hi! I'm Tim Tang.",
  // TODO(Tim): adjust to your own words
  slogan:
    "A product designer who turns research into accessible, human-centered products that make everyday life a little easier.",
};

// Playground: smaller side projects, shown as a bento grid that flies out of
// the "Playground" desktop folder. `area` places the tile in the grid.
export type PlaygroundItem = {
  id: string;
  title: string;
  tag: string; // shown under the frame, e.g. "Game design · Unity"
  line: string; // one sentence shown on hover
  image?: string;
  imagePosition?: string; // CSS object-position
  tint: string; // artwork background when there is no image
  ink: string;
  ratio: string; // artwork aspect ratio, e.g. "4 / 3"
  // Position on the wall, in % of the gallery (which is 1000 x 650 units).
  x: number;
  y: number;
  w: number;
  placeholder?: boolean;
  href?: string; // opens the live project in a new tab
};

// Framed pieces hung on the Playground wall.
export const playground: PlaygroundItem[] = [
  {
    id: "travel-taipei",
    title: "Travel Taipei",
    tag: "Redesign · WIP",
    line: "A tourism site redesign that makes visitor information clearer and easier to navigate.",
    image: framer("CRzsGSphGIf8tZ8XhViHK0ui8.png"),
    imagePosition: "30% 50%",
    tint: "#e6eef4",
    ink: "#18324a",
    ratio: "4 / 3",
    x: 3,
    y: 12,
    w: 30,
  },
  {
    id: "meanwhile",
    title: "Meanwhile",
    tag: "Design hackathon · Honorable Mention",
    line: "Honorable Mention at the SVSD Design Hackathon: a voice-memory app for families living apart.",
    image: "/playground/meanwhile.jpg",
    href: "https://svsdschool.github.io/competition/gallery/",
    tint: "#FBF5EC",
    ink: "#a8394f",
    ratio: "16 / 9",
    x: 36,
    y: 6,
    w: 25,
  },
  {
    id: "lauguguei",
    title: "Lauguguei",
    tag: "Game design · Unity",
    line: "A game I designed and built in Unity.",
    image: "/playground/lauguguei.jpg",
    tint: "#DDEFE3",
    ink: "#1f4a2f",
    ratio: "16 / 9",
    x: 69,
    y: 53,
    w: 28,
  },
  {
    id: "mirror-mirror",
    title: "Mirror Mirror on Your Own",
    tag: "Interactive installation · DCT graduation project",
    line: "A full-body motion tracking installation: your movements drive an avatar in a 3D world.",
    image: "/playground/mirror-mirror.jpg",
    tint: "#E3E6F2",
    ink: "#2a3160",
    ratio: "16 / 9",
    x: 5,
    y: 59,
    w: 30,
  },
  // TODO(Tim): replace this one with a real side project.
  {
    id: "audioterra",
    title: "AudioTerra",
    tag: "Data sonification · 2026",
    line: "Hear a country's happiness: World Happiness Report data turned into chords, tempo and stereo space.",
    image: "/playground/audioterra.jpg",
    href: "https://timtang817.github.io/INST-630/Project3/",
    tint: "#EEE9DF",
    ink: "#1c1a17",
    ratio: "4 / 3",
    x: 38,
    y: 46,
    w: 24,
  },
  {
    id: "htc",
    title: "HTC Creative Labs",
    tag: "XR research · 2 years",
    line: "Two years of research on how people really use VR headsets, XR platforms and AI wearables.",
    image: framer("ONJ6RCs1kzmpC305mfGmVcDGWAY.jpg"),
    href: "/htc",
    tint: "#e4e7ef",
    ink: "#1b2440",
    ratio: "16 / 9",
    x: 63,
    y: 8,
    w: 17,
  },
  {
    id: "blossom",
    title: "Blossom",
    tag: "Interactive installation · Best Overall",
    line: "A flower pot that wilts as stress builds and blooms when you rest. Won Best Overall with 2,000+ visitors.",
    image: framer("3M43xO7JNDGvd7CQizp193zAcw.jpg"),
    href: "/blossom",
    tint: "#f3e6e1",
    ink: "#5a2e22",
    ratio: "3 / 4",
    x: 82,
    y: 6,
    w: 16,
  },
];

// Three albums on repeat, on a shelf. Covers hotlinked from Spotify (i.scdn.co, 640px).
const spotify = (id: string) => `https://i.scdn.co/image/ab67616d0000b273${id}`;
export type Album = { title: string; artist: string; cover?: string; tint: string; ink: string };
export const albums: Album[] = [
  { title: "Power Andre 99", artist: "Silica Gel", cover: spotify("c0e82bd1db784c147b8cbe31"), tint: "#1f1f22", ink: "#f2f2f2" },
  { title: "Blue Valentine", artist: "NMIXX", cover: spotify("ee26bd5ae483fc54e6ef9e74"), tint: "#bcd3ea", ink: "#1d3557" },
  { title: "Sweet Boy", artist: "Malcolm Todd", cover: spotify("2c1f34ecc1929fb59908aad1"), tint: "#efe6d6", ink: "#3b2f22" },
];
// Where the two shelves sit (same units as playground items).
export const albumShelf = { x: 12.5, y: 77, w: 27 };
export const coffeeShelf = { x: 66, y: 64, w: 22 };

// About Me: opens from the third desktop folder.
// TODO(Tim): rewrite the intro in your own words; fill in the [brackets].
export const about = {
  name: "Tim Tang",
  role: "Product Designer",
  photo: "/tim.jpg",
  intro: [
    "I'm a product designer who started out in research. I spent two years studying how people really use XR at HTC Creative Labs, and now I design accessible products, like a team app for hockey players who are visually impaired.",
    "Off screen you'll find me on the golf course, at the volleyball court, behind a drum kit, reading tarot for friends, traveling, or cooking.",
  ],
  facts: [
    { k: "Now", v: "UX Designer, The Dented Puck Foundation" },
    { k: "Based in", v: "College Park, MD" },
    { k: "Into", v: "Golf · Volleyball · Drums · Tarot · Travel · Cooking" },
  ],
};

// Polaroids around the About Me card. `video` plays (muted, looping) on hover; `image` is its still.
export type Snapshot = { id: string; caption: string; note: string; image?: string; video?: string; tint: string; x: number; y: number; w: number; tilt: number };
export const snapshots: Snapshot[] = [
  { id: "golf", caption: "Golf", note: "Still grinding at the driving range.", image: "/about/golf.jpg", video: "/about/golf.mp4", tint: "#dfe9d6", x: 54, y: 11, w: 15.5, tilt: -4 },
  { id: "volleyball", caption: "Volleyball", note: "Been playing since high school.", image: "/about/volleyball.jpg", video: "/about/volleyball.mp4", tint: "#f3e3c4", x: 71.5, y: 17, w: 15.5, tilt: 3 },
  { id: "drums", caption: "Drums", note: "My high school band put out an album of all-original songs.", image: "/about/drums.jpg", tint: "#e4dbe9", x: 89.5, y: 8.5, w: 15.5, tilt: -2 },
  { id: "tarot", caption: "Tarot", note: "Just started learning!", image: "/about/tarot.jpg", tint: "#e6dccd", x: 55, y: 50, w: 15.5, tilt: 4 },
  { id: "travel", caption: "Travel", note: "Fjaðrárgljúfur canyon, Iceland.", image: "/about/travel.jpg", tint: "#dbe5ec", x: 73, y: 59, w: 15.5, tilt: -3 },
  { id: "cooking", caption: "Cooking", note: "Homemade chicken paitan ramen!", image: "/about/cooking.jpg", tint: "#efe1dc", x: 91, y: 48.5, w: 15, tilt: 2 },
];
export const aboutCard = { x: 3, y: 12, w: 47 };
