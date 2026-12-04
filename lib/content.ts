export type Project = {
  id: string;
  title: string;
  year: string;
  role: string;
  summary: string;
  tags: string[];
  href: string;
  wip?: boolean;
};

export const projects: Project[] = [
  {
    id: "find-me",
    title: "FindMe",
    year: "2026",
    role: "Product Design",
    summary:
      "A digital business-card redesign that pulls the card above the fold and turns onboarding into a 3-second first impression — distilled into a scalable design system.",
    tags: ["Internship", "Product Design", "Design System"],
    href: "/find-me",
  },
  {
    id: "parallel",
    title: "Parallel",
    year: "2026",
    role: "UX Research · Product Design",
    summary:
      "An accountability-driven body-doubling app that helps people with ADHD start tasks and stay focused through structured, reliable virtual co-working.",
    tags: ["UX Research", "Accessibility", "Mobile"],
    href: "/parallel",
  },
  {
    id: "spendifique",
    title: "Spendifique",
    year: "2025",
    role: "Product Design",
    summary:
      "An expense-management tool that gives founders and small businesses a calmer, clearer view of where the money goes.",
    tags: ["Product Design", "Fintech", "Client Project"],
    href: "/spendifique",
  },
  {
    id: "htc-creative-labs",
    title: "HTC Creative Labs",
    year: "2024",
    role: "User Research",
    summary:
      "Post-launch and exploratory XR research across VR headsets, platforms, and AI wearables — turning field signals into product direction.",
    tags: ["User Research", "XR", "Work"],
    href: "#",
  },
  {
    id: "blossom",
    title: "Blossom",
    year: "2024",
    role: "Interaction Design",
    summary:
      "A tangible system that makes stress visible through embodied interaction — reframing well-being as something you can hold.",
    tags: ["Interaction Design", "Well-being"],
    href: "#",
  },
  {
    id: "travel-taipei",
    title: "Travel Taipei",
    year: "2026",
    role: "Product Design",
    summary:
      "A tourism-platform redesign focused on information clarity and wayfinding for visitors moving through the city.",
    tags: ["Product Design", "Civic Tech"],
    href: "#",
    wip: true,
  },
];

export const profile = {
  name: "Tim Tang",
  roles: ["UX Designer", "User Researcher"],
  tagline:
    "I design accessible, human-centered products that improve everyday quality of life.",
  status: "HCIM, 1st year @ UMD · prev. User Researcher @ HTC",
  location: "College Park, MD",
  place: "College Park, US",
  coords: "38.9897° N, 76.9378° W",
  timezone: "America/New_York",
  available: true,
  email: "ttim817@umd.edu",
  linkedin: "https://www.linkedin.com/in/tzutingtang/",
  resume:
    "https://drive.google.com/file/d/1nJ_cswhpZr2LMx86PCvLeYIpsVRl-HBA/view?usp=drive_link",
  socials: [
    { label: "LinkedIn", href: "https://www.linkedin.com/in/tzutingtang/" },
    { label: "Email", href: "mailto:ttim817@umd.edu" },
    {
      label: "Resume",
      href: "https://drive.google.com/file/d/1nJ_cswhpZr2LMx86PCvLeYIpsVRl-HBA/view?usp=drive_link",
    },
  ],
  about: [
    "I'm a UX designer and researcher currently studying Human-Computer Interaction at the University of Maryland. Before UMD I was a user researcher at HTC, working across VR, wearables, and emerging XR platforms.",
    "My work sits where careful research meets considered design — I like problems where the right interface quietly makes someone's day a little easier. Accessibility and clarity aren't features I add at the end; they're where I start.",
  ],
};
