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
      { label: "Framer", icon: "/dock/framer.svg" },
      { label: "ProtoPie", icon: "/dock/protopie.svg" },
      { label: "Lottie", icon: "/dock/lottie.svg" },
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
      { label: "Qualtrics", icon: "/dock/qualtrics.svg" },
      { label: "Dovetail", icon: "/dock/dovetail.svg" },
      { label: "Google Analytics 4", icon: "/dock/ga4.svg" },
      { label: "Python", icon: "/dock/python.svg" },
      { label: "R", icon: "/dock/r.svg" },
      { label: "Notion", icon: "/dock/notion.svg" },
      { label: "Miro", icon: "/dock/miro.svg" },
      { label: "Jira", icon: "/dock/jira.svg" },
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
    href: "https://drive.google.com/file/d/1nJ_cswhpZr2LMx86PCvLeYIpsVRl-HBA/view?usp=drive_link",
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
    kicker: "Mobile app · Accessibility",
    headline: "A team app every player and family can actually use",
    summary:
      "Communication and scheduling for a hockey club, designed to WCAG 2.2 AA for people with low vision, color-vision differences and motor or cognitive disabilities.",
    meta: ["[Role]", "[Timeline]", "[Team]"],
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
