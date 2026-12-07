export type Article = {
  slug: string;
  title: string;
  description: string;
  date: string;
  readTime: string;
  sourceUrl: string;
  authors?: string;
  local?: boolean;
};

export type Project = {
  id: string;
  name: string;
  company: string;
  description: string;
  link: string;
};

export type WorkExperience = {
  id: string;
  company: string;
  title: string;
  start: string;
  end: string;
  link: string;
};

export type SocialLink = {
  label: string;
  link: string;
};

export const EMAIL = "ericmorrow@gmail.com";

export const ARTICLES: Article[] = [
  {
    slug: "six-excellent-design-thinking-workshops",
    title: "Six excellent Design Thinking workshops",
    description: "Six common workshop formats for innovation, alignment, and better experiences.",
    date: "2018-02-21",
    readTime: "5 min read",
    sourceUrl: "https://medium.com/@ericmorrow/six-magic-bullets-of-design-thinking-5911a8e1d6bc",
    local: true,
  },
  {
    slug: "build-experiences-not-features",
    title: "Build Experiences not Features, part 1 of 2",
    description: "Connecting Design Thinking to Agile Sprints with User Story Mapping.",
    date: "2017-11-06",
    readTime: "3 min read",
    sourceUrl: "https://medium.com/design-ibm/build-experiences-not-features-9ae0d2c0117a",
    authors: "Corrie Kwan, Eric Morrow, and John Murray",
    local: true,
  },
  {
    slug: "facilitator-unconference",
    title: "Facilitator Unconference with Design at Business",
    description: "How a group of design facilitators designed an event to learn by making.",
    date: "2018-01-09",
    readTime: "7 min read",
    sourceUrl: "https://medium.com/design-ibm/facilitator-unconference-2017-with-design-at-business-d20696ab6354",
    local: true,
  },
  {
    slug: "self-governance-starter-kit",
    title: "A self-governance starter kit",
    description: "A practical starting point for teams moving from consensus to explicit self-governance.",
    date: "2018-11-29",
    readTime: "7 min read",
    sourceUrl: "https://medium.com/@ericmorrow/a-self-governance-starter-kit-ca77d4ba968b",
  },
  {
    slug: "trust-fruit",
    title: "Trust Fruit: the true story about the origins of blockchain",
    description: "An illustrated fable as told by the animals who were there.",
    date: "2018-10-17",
    readTime: "2 min read",
    sourceUrl: "https://medium.com/@ericmorrow/trust-fruit-the-true-story-about-the-origins-of-blockchain-e22577ed237f",
  },
  {
    slug: "me-convention",
    title: "me Convention: Testing wild ideas using design thinking and the blockchain",
    description: "A workshop experiment exploring fairness and universal basic income.",
    date: "2018-09-12",
    readTime: "9 min read",
    sourceUrl: "https://medium.com/@ericmorrow/me-convention-testing-wild-ideas-using-design-thinking-and-the-blockchain-aaa40026416c",
  },
];

export const PROJECTS: Project[] = [
  {
    id: "cisco",
    name: "A clearer renewal experience",
    company: "Cisco",
    description:
      "Explored customer friction around fixed-term renewal dates, working across teams to shape a more customer-centered experience.",
    link: "/projects/#cisco",
  },
  {
    id: "caterpillar",
    name: "Task Manager",
    company: "Caterpillar",
    description: "Scaled the Task Manager app into a public, full-service SaaS product.",
    link: "/projects/#caterpillar",
  },
  {
    id: "endpoint",
    name: "Clinical trials software",
    company: "Endpoint",
    description: "Led product design and review for clinical trials software.",
    link: "/projects/#endpoint",
  },
  {
    id: "nature-conservancy",
    name: "Adaptive ways of working",
    company: "The Nature Conservancy",
    description: "Helped optimize a 30-person team by introducing adaptive ways of working.",
    link: "/projects/#nature-conservancy",
  },
  {
    id: "staircase-strategy",
    name: "Enterprise innovation",
    company: "Staircase Strategy",
    description: "Worked with enterprise clients on innovation initiatives.",
    link: "/projects/#staircase-strategy",
  },
];

export const WORK_EXPERIENCE: WorkExperience[] = [
  {
    id: "cisco",
    company: "Cisco",
    title: "Senior Product Designer",
    start: "2022",
    end: "Present",
    link: "https://www.cisco.com",
  },
  {
    id: "caterpillar",
    company: "Caterpillar",
    title: "Senior Product Designer",
    start: "2020",
    end: "2022",
    link: "https://www.caterpillar.com",
  },
  {
    id: "consensys",
    company: "ConsenSys",
    title: "Senior Product Strategist",
    start: "2018",
    end: "2020",
    link: "https://consensys.io",
  },
  {
    id: "ibm",
    company: "IBM",
    title: "Product Strategist",
    start: "2016",
    end: "2018",
    link: "https://www.ibm.com",
  },
];

const FEATURED_BLOG_SLUGS = [
  "build-experiences-not-features",
  "trust-fruit",
  "six-excellent-design-thinking-workshops",
];

export const BLOG_POSTS = FEATURED_BLOG_SLUGS.map((slug) => {
  const article = ARTICLES.find((item) => item.slug === slug);

  if (!article) {
    throw new Error(`Featured article not found: ${slug}`);
  }

  return {
    title: article.title,
    description: article.description,
    link: article.local ? `/blog/${article.slug}/` : article.sourceUrl,
    uid: `blog-${article.slug}`,
  };
});

export const SOCIAL_LINKS: SocialLink[] = [
  {
    label: "LinkedIn",
    link: "https://www.linkedin.com/in/ericmorrow",
  },
  {
    label: "Medium",
    link: "https://medium.com/@ericmorrow",
  },
  {
    label: "GitHub",
    link: "https://github.com/ericmorrow/",
  },
  {
    label: "X",
    link: "https://x.com/ericmorrow",
  },
];

export const EDUCATION = [
  {
    degree: "Juris Doctor",
    institution: "Georgetown University Law Center",
  },
  {
    degree: "Bachelor of Arts",
    institution: "University of California, Berkeley",
  },
];

export const PUBLICATION = {
  title: "Lean Accelerator",
  link: "https://amzn.to/1wsu9G0",
};
