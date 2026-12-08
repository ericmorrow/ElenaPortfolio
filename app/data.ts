export type Project = {
  id: string;
  name: string;
  company: string;
  description: string;
  link: string;
  sourceUrl: string;
  skills: string;
  outcome: string;
};

export type WorkExperience = {
  id: string;
  company: string;
  title: string;
  start: string;
  end: string;
  description: string;
};

export const PROJECTS: Project[] = [
  {
    id: "b2b-sales",
    name: "B2B Sales and Migration Strategy",
    company: "Sovos",
    description:
      "Researched customer needs and the existing sales and migration process to help shape a transition from on-premise software to a cloud product.",
    link: "/projects/#b2b-sales",
    sourceUrl: "https://elenaw.online/b2bsales",
    skills: "Stakeholder workshops, customer interviews, personas, journey mapping, and user story mapping",
    outcome:
      "Created an as-is journey and refined personas, then aligned cross-functional teams on a future Discover, Try and Buy journey and three mission statements.",
  },
  {
    id: "b2b-saas-research",
    name: "B2B SaaS Generative Research Study",
    company: "B2B SaaS",
    description:
      "Investigated the challenges customers face when reconciling tax data as part of the filing process.",
    link: "/projects/#b2b-saas-research",
    sourceUrl: "https://elenaw.online/b2b-saas-generative-research-study",
    skills: "Stakeholder interviews, recruitment, moderated interviews, affinity mapping, and journey mapping",
    outcome:
      "Mapped customer pain points and opportunities and facilitated cross-functional sessions that informed the filing product vision and roadmap.",
  },
];

export const WORK_EXPERIENCE: WorkExperience[] = [
  {
    id: "mongodb",
    company: "MongoDB",
    title: "Senior User Researcher",
    start: "2021",
    end: "Present",
    description:
      "Researches developer workflows across AI, search, and database infrastructure, informing product roadmaps and adoption strategies.",
  },
  {
    id: "sovos",
    company: "Sovos",
    title: "Customer Experience Strategist, User Researcher",
    start: "2020",
    end: "2021",
    description:
      "Built a research repository and UX toolkit, increasing research velocity by 30%, and facilitated alignment across five product lines.",
  },
  {
    id: "viget",
    company: "Viget",
    title: "User Experience Research Apprentice",
    start: "2019",
    end: "2020",
    description:
      "Conducted research including tree testing and usability studies to inform product recommendations for clients.",
  },
];

export const SOCIAL_LINKS = [
  {
    label: "LinkedIn",
    link: "https://www.linkedin.com/in/elena-woiciechowska-07843272/",
  },
];

export const EDUCATION = [
  {
    degree: "M.S. in Food Science",
    institution: "North Carolina State University",
  },
  {
    degree: "B.S. in Molecular Biology and B.S. in French",
    institution: "Juniata College",
  },
];
