// Content for the macOS-style desktop home page.
// Edit these lists to change the dock and the case-study windows.

export type DockItem = {
  label: string;
  icon: string; // path under /public
  href?: string;
};

export type DockGroup = {
  name: string; // shown as a small caption on hover / for screen readers
  items: DockItem[];
};

// Left of the divider: what Tim uses, grouped by kind of work.
export const toolGroups: DockGroup[] = [
  {
    name: "Design",
    items: [
      { label: "Figma", icon: "/dock/figma.svg" },
      { label: "ProtoPie", icon: "/dock/protopie.svg" },
      { label: "Photoshop", icon: "/dock/photoshop.svg" },
      { label: "Illustrator", icon: "/dock/illustrator.svg" },
      { label: "Mobbin", icon: "/dock/mobbin.svg" },
    ],
  },
  {
    name: "Build",
    items: [
      { label: "Lovable", icon: "/dock/lovable.svg" },
      { label: "Cursor", icon: "/dock/cursor.svg" },
      { label: "Claude Code", icon: "/dock/claude-code.svg" },
      { label: "VS Code", icon: "/dock/vscode.svg" },
      { label: "GitHub", icon: "/dock/github.svg" },
      { label: "Vercel", icon: "/dock/vercel.svg" },
      { label: "Unity", icon: "/dock/unity.svg" },
    ],
  },
  {
    name: "AI",
    items: [
      { label: "Claude", icon: "/dock/claude.svg" },
      { label: "ChatGPT", icon: "/dock/chatgpt.svg" },
    ],
  },
  {
    name: "Research & data",
    items: [
      { label: "Maze", icon: "/dock/maze.svg" },
      { label: "Google Analytics 4", icon: "/dock/ga4.svg" },
      { label: "Python", icon: "/dock/python.svg" },
      { label: "R", icon: "/dock/r.svg" },
      { label: "Notion", icon: "/dock/notion.svg" },
      { label: "Miro", icon: "/dock/miro.svg" },
    ],
  },
];

// Right of the divider: ways to reach Tim.
export const contactItems: DockItem[] = [
  { label: "Email", icon: "/dock/mail.svg", href: "mailto:ttim817@umd.edu" },
  // TODO(Tim): replace with your Instagram handle
  { label: "Instagram", icon: "/dock/instagram.svg", href: "https://www.instagram.com/" },
  { label: "LinkedIn", icon: "/dock/linkedin.svg", href: "https://www.linkedin.com/in/tzutingtang/" },
  {
    label: "Résumé",
    icon: "/dock/resume.svg",
    href: "https://drive.google.com/file/d/1A3wY18nXhb0ccTkU8NvYhoKiXsI0VSEM/view?usp=sharing",
  },
];

export type CaseStudy = {
  id: string;
  file: string; // window title, e.g. "DentedPuck.case"
  index: string;
  title: string;
  headline: string;
  summary: string;
  meta: string[]; // role, timeline, team…
  kicker: string;
  href: string | null; // null = page not written yet
  cover?: string;
  accent: string; // cover background when there is no image
  accentInk: string;
};

// First item is the featured (large) window.
export const caseStudies: CaseStudy[] = [
  {
    id: "dented-puck",
    file: "DentedPuck.case",
    index: "01",
    title: "Dented Puck",
    kicker: "0-to-1 mobile app · Accessibility",
    headline: "A team app built for players who are visually impaired",
    summary:
      "6 flows and 80+ screens, each annotated with screen reader tags and reading order that engineers built from directly.",
    meta: ["UX Designer", "Sep 2026 – Present", "2 PMs · 3 designers · 10 engineers"],
    href: null,
    accent: "#111111",
    accentInk: "#FFD101",
  },
  {
    id: "spendifique",
    file: "Spendifique.case",
    index: "02",
    title: "Spendifique",
    kicker: "Fintech · Shipped",
    headline: "A calmer view of where a founder's money goes",
    summary: "5 founder interviews, 2 months, shipped.",
    meta: ["Product Designer", "2 months"],
    href: "/spendifique",
    cover: "/spendifique/cover.png",
    accent: "#2E5E4E",
    accentInk: "#FFFFFF",
  },
  {
    id: "pff",
    file: "PFF.case",
    index: "03",
    title: "PFF",
    kicker: "[Type]",
    headline: "[One-line problem → outcome]",
    summary: "[One sentence on what changed]",
    meta: ["[Role]"],
    href: null,
    accent: "#E9E6F2",
    accentInk: "#3B3561",
  },
  {
    id: "find-me",
    file: "FindMe.case",
    index: "04",
    title: "FindMe",
    kicker: "Internship · Design system",
    headline: "A business card that makes its first impression in 3 seconds",
    summary: "Pulled the card above the fold and turned onboarding into a scalable design system.",
    meta: ["Product Design", "2026"],
    href: "/find-me",
    accent: "#DCEBF5",
    accentInk: "#1F4E6E",
  },
];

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
  tag: string; // short label, e.g. "XR research"
  line: string; // one sentence shown on hover
  image?: string;
  imagePosition?: string; // CSS object-position
  tint: string; // background when there is no image
  ink: string;
  area: string;
  placeholder?: boolean;
};

const framer = (file: string) => `https://framerusercontent.com/images/${file}?scale-down-to=1024`;

export const playground: PlaygroundItem[] = [
  {
    id: "htc",
    title: "HTC Creative Labs",
    tag: "XR research",
    line: "Two years researching how people really use VR headsets, XR platforms and AI wearables.",
    image: framer("U2Pvi9UobnCf4iHbsNB1uz5JwU.png"),
    tint: "#1b2440",
    ink: "#fff",
    area: "htc",
  },
  {
    id: "blossom",
    title: "Blossom",
    tag: "Interactive installation",
    line: "A flower pot that wilts as stress builds and blooms again when you rest. Shown as a CSCW 2022 poster.",
    image: framer("3M43xO7JNDGvd7CQizp193zAcw.jpg"),
    tint: "#f3e6e1",
    ink: "#5a2e22",
    area: "blossom",
  },
  {
    id: "travel-taipei",
    title: "Travel Taipei",
    tag: "Redesign · WIP",
    line: "A tourism site redesign that makes visitor information clearer and easier to navigate.",
    image: framer("CRzsGSphGIf8tZ8XhViHK0ui8.png"),
    imagePosition: "38% 50%",
    tint: "#e6eef4",
    ink: "#18324a",
    area: "taipei",
  },
  {
    id: "meanwhile",
    title: "Meanwhile",
    tag: "Hackathon",
    line: "Honorable Mention at the SVSD Design Hackathon.",
    tint: "#E8E1F5",
    ink: "#3b2a6b",
    area: "meanwhile",
  },
  {
    id: "lauguguei",
    title: "Lauguguei",
    tag: "Game design",
    line: "A game I designed and built in Unity.",
    tint: "#DDEFE3",
    ink: "#1f4a2f",
    area: "lauguguei",
  },
  // TODO(Tim): replace these three with real side projects.
  { id: "p6", title: "[Project]", tag: "[Type]", line: "[One sentence about it]", tint: "#F4F1EC", ink: "#8a857d", area: "p6", placeholder: true },
  { id: "p7", title: "[Project]", tag: "[Type]", line: "[One sentence about it]", tint: "#F4F1EC", ink: "#8a857d", area: "p7", placeholder: true },
  { id: "p8", title: "[Project]", tag: "[Type]", line: "[One sentence about it]", tint: "#F4F1EC", ink: "#8a857d", area: "p8", placeholder: true },
];
