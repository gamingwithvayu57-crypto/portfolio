export interface NavItem {
  label: string;
  href: string;
}

export interface SkillGroup {
  group: string;
  items: string[];
}

export interface EducationItem {
  institution: string;
  qualification: string;
  dates: string;
  details?: string[];
}

export interface ProjectRecord {
  slug: string;
  number: string;
  title: string;
  category: string;
  summary: string;
  researchQuestion: string;
  context: string;
  whyThisTopic: string;
  coverImage?: string;
  role?: string | null;
  timeline?: string | null;
  methods?: string[] | null;
  findings?: string[] | null;
  outcomes?: string[] | null;
  externalLinks?: { label: string; url: string }[] | null;
}

export interface PortfolioData {
  identity: {
    name: string;
    role: string;
    location: string;
    email: string;
    linkedin: string;
    github?: string;
    statement: string;
    bioIntro: string[];
    aboutParagraphs: string[];
    avatar: string;
  };
  navigation: NavItem[];
  project: ProjectRecord;
  skills: SkillGroup[];
  education: EducationItem[];
  certifications: string[];
}

export const portfolioData: PortfolioData = {
  identity: {
    name: "Shivam Singh",
    role: "UI/UX Design Student",
    location: "Dehradun, Uttarakhand, India",
    email: "officialshivamsingh.in@gmail.com",
    linkedin: "https://www.linkedin.com/in/shivam-singh-uxdesigner",
    github: "https://github.com/gamingwithvayu57-crypto",
    avatar: "/images/avatar.jpg",
    statement: "I'm a B.Des UI/UX student exploring how research and thoughtful interface design help people understand and use digital products.",
    bioIntro: [
      "HI THERE, I'M SHIVAM SINGH.",
      "A UI/UX DESIGN STUDENT FOCUSING ON UX RESEARCH & INTERFACE DESIGN."
    ],
    aboutParagraphs: [
      "I'm Shivam, a B.Des UI/UX Design student at Graphic Era Deemed to be University. My interest began with interface design and grew into understanding why people struggle with digital products. I enjoy exploring user behavior and connecting research insights with design decisions.",
      "I'm building my skills through academic and personal projects, with a focus on UX research, user flows, wireframing, prototyping, and interface design."
    ]
  },
  navigation: [
    { label: "HOME", href: "/" },
    { label: "WORK", href: "/#work" },
    { label: "ABOUT", href: "/#about" },
    { label: "CONTACT", href: "/#contact" }
  ],
  project: {
    slug: "student-learning",
    number: "01",
    title: "Understanding how students learn beyond lectures",
    category: "ACADEMIC UX RESEARCH",
    summary: "Exploring why students attend classroom lectures but still turn to YouTube to understand the same topics.",
    researchQuestion: "Why do students attend classroom lectures but still rely on YouTube to understand the same topics?",
    context: "My interest in this topic comes from understanding where students struggle and how research informs design decisions. The project focuses on the relationship between learning difficulties and the resources students use for further explanation.",
    whyThisTopic: "Students often attend full lectures yet experience comprehension gaps due to pacing, lack of visual demonstration, or inability to pause and re-examine complex concepts. By understanding the core drivers behind secondary video consumption, design interventions can bridge the gap between passive listening and active, asynchronous mastery.",
    coverImage: "/images/student-learning-cover.svg",
    role: null,
    timeline: null,
    methods: null,
    findings: null,
    outcomes: null,
    externalLinks: null
  },
  skills: [
    {
      group: "Research",
      items: ["UX research", "Empathy mapping", "Journey mapping"]
    },
    {
      group: "Structure & Interaction",
      items: ["User flows", "Wireframing", "Prototyping", "Interaction design"]
    },
    {
      group: "Interface & Approach",
      items: ["UI design", "User-centered design", "Design thinking"]
    },
    {
      group: "Tool",
      items: ["Figma"]
    }
  ],
  education: [
    {
      institution: "Graphic Era Deemed to be University",
      qualification: "Bachelor of Design, UI/UX",
      dates: "August 2025 to May 2029"
    },
    {
      institution: "T.C.G. Public School",
      qualification: "10+2 Certificate",
      dates: "Completed March 2025",
      details: ["Physics", "Chemistry", "Mathematics", "English", "Physical Education", "Fine Arts"]
    }
  ],
  certifications: [
    "What Is Generative AI?",
    "Leadership Communication in the Flow of Work",
    "Enterprise Design Thinking Practitioner",
    "Graphic Design Essentials"
  ]
};
