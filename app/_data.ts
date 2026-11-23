export type PortfolioProject = {
  number: string;
  name: string;
  type: string;
  description: string;
  technologies: string[];
  viewUrl?: string;
  viewAccessNote?: string;
};

export const cvFileUrl = "/cv%20pdf/nkazimulo-cv%20(1).pdf";

export const skillGroups = [
  {
    number: "01",
    name: "Frontend",
    summary: "Building responsive web experiences.",
    tools: ["React", "JavaScript", "Tailwind CSS"],
  },
  {
    number: "02",
    name: "Backend",
    summary: "Learning server-side development.",
    tools: ["Python", "Django"],
  },
  {
    number: "03",
    name: "UI/UX",
    summary: "Exploring thoughtful interface design.",
    tools: ["Figma"],
  },
];

export const projects: PortfolioProject[] = [
  {
    number: "01",
    name: "Nyamatusi Camp Website",
    type: "Tourism website",
    description:
      "A tourism and safari website project created to present Nyamatusi Camp online.",
    technologies: ["React", "JavaScript", "Tailwind CSS"],
    viewUrl:
      "https://www.figma.com/design/onLfG0UhskYPRYzshOUqC2/Nyamatusi-camp?node-id=0-1&p=f&t=bRwlVUmUi6SLltN8-0",
  },
  {
    number: "02",
    name: "Nechilibi High School Website",
    type: "School website",
    description:
      "A responsive website project for Nechilibi High School, built with React and Tailwind CSS.",
    technologies: ["React", "Tailwind CSS"],
    viewUrl: "https://github.com/nkazimuloncube71/Nechilibi-High",
  },
  {
    number: "03",
    name: "Gift NK Heaven",
    type: "Online gift shop",
    description:
      "A Django gift shop project featuring products, a shopping cart, and supporting website pages.",
    technologies: ["Python", "Django"],
  },
  {
    number: "04",
    name: "Painted Dog Connect",
    type: "UI/UX design",
    description:
      "A Figma design project focused on painted dog conservation in Zimbabwe.",
    technologies: ["Figma"],
    viewUrl:
      "https://www.figma.com/design/GJ5VF6xhH4pNmui3rPZB8J/Untitled?node-id=0-1&p=f&t=B6wECq0iD9xkQ9kI-0",
  },
  {
    number: "05",
    name: "FarmConnect",
    type: "Marketplace concept",
    description:
      "An agricultural marketplace concept focused on connecting people with farm produce.",
    technologies: [],
  },
  {
    number: "06",
    name: "Canva presentation",
    type: "Presentation design",
    description:
      "A Canva presentation shared for the portfolio. Its title and subject are not visible from the shared link yet.",
    technologies: ["Canva"],
    viewUrl:
      "https://www.canva.com/design/DAHTkyyPUXc/m8bf1k8_7Q5rekXG5wNFg/view",
    viewAccessNote: "Canva may require sign-in to view this design.",
  },
];
