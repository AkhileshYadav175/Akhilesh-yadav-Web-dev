export interface NavLink {
  label: string;
  href: string;
}

export interface ProjectItem {
  id: string;
  num: string;
  status: string;
  isLive?: boolean;
  thumbType: "t1" | "t2" | "t3" | "t4";
  title: string;
  subtitle: string;
  backTag: string;
  backTitle: string;
  backDesc: string;
  chips: string[];
  links: { label: string; href: string }[];
  stringLen: number;
}

export interface ProcessStep {
  filename: string;
  phase: string;
  num: string;
  metric: string;
  metricLabel: string;
  title: string;
  description: string;
  visualType: "curve" | "orbit" | "nodes" | "launch";
}

export interface SkillCategory {
  num: string;
  title: string;
  tools: string[];
}

export interface ExperienceItem {
  period: string;
  isCurrent?: boolean;
  role: string;
  company: string;
  desc: string;
}

export interface SocialLink {
  label: string;
  href: string;
}

export const siteContent = {
  meta: {
    title: "Akhilesh Yadav — Full Stack Developer",
    description:
      "Akhilesh Yadav — Full Stack & Frontend Developer. React.js, Next.js, Node.js, Express, MongoDB, and Cloudflare R2 + HLS cloud media systems.",
  },
  nav: {
    brand: "Akhilesh Yadav",
    links: [
      { label: "Work", href: "#work" },
      { label: "Process", href: "#process" },
      { label: "Skills", href: "#skills" },
      { label: "Experience", href: "#experience" },
      { label: "Contact", href: "#contact" },
    ] as NavLink[],
    cta: {
      label: "Let's talk",
      href: "#contact",
    },
  },
  hero: {
    tag: "Portfolio — 2026",
    titleLines: [
      { text: "Full stack", isSoft: false },
      { text: "developer,", isSoft: false },
      { text: "building for", isSoft: true },
      { text: "the real web.", isSoft: true },
    ],
    lead: {
      greeting: "Hi, I'm",
      highlightName: "Akhilesh",
      rest: ". For 8+ months I've been shipping production web apps, Student LMS & ERP portals at Jains Computer — with cloud video on Cloudflare R2 & HLS.",
    },
    ctas: {
      primary: { label: "Get in touch", href: "#contact" },
      secondary: {
        label: "Download CV",
        href: "/Akhilesh_Yadav_CV.pdf",
        download: "Akhilesh_Yadav_CV.pdf",
      },
    },
    badge: {
      lanyardText: "AKHILESH · DEV · AKHILESH · DEV · AKHILESH",
      front: {
        category: "Developer ID",
        serial: "№ 0001",
        initials: "AY",
        avatarNote: "[ add your 3D avatar here ]",
        name: "Akhilesh Yadav",
        role: "Full Stack Developer",
        countryCode: "RJ · IN",
      },
      back: {
        tag: "Access · All stacks",
        name: "Akhilesh Yadav",
        kv: [
          { key: "Frontend", value: "React · Next.js" },
          { key: "Backend", value: "Node · Express" },
          { key: "Database", value: "MongoDB · MySQL" },
          { key: "Media", value: "R2 · HLS · FFmpeg" },
          { key: "Live prod.", value: "8+ months" },
        ],
        location: "Rajasthan,\nIndia",
      },
      flipHint: "Hover the card to flip ↺",
    },
    bottomMeta: [
      "8+ mo live production",
      "LMS + ERP + Web",
      "MERN + Next.js",
    ],
    scrollPrompt: "Scroll to explore ↓",
  },
  work: {
    tag: "Work — 01",
    heading: {
      line1: "Selected work,",
      line2: "built for production.",
    },
    sideNote:
      "Hover a card to flip it and see the stack, my role and the live links.",
    projects: [
      {
        id: "student-lms-portal",
        num: "01",
        status: "Live",
        isLive: true,
        thumbType: "t1",
        title: "Student Portal & LMS",
        subtitle: "Learning platform · R2 + HLS",
        backTag: "01 · In production",
        backTitle: "Student Portal & LMS",
        backDesc:
          "Full-stack LMS & student portal with course access control, progress tracking, and adaptive HLS video playback via Cloudflare R2 & FFmpeg.",
        chips: ["Next.js", "Node.js", "HLS", "Cloudflare R2"],
        links: [
          { label: "Live ↗", href: "https://student.jainscomputer.com" },
        ],
        stringLen: 70,
      },
      {
        id: "erp-portal",
        num: "02",
        status: "Live",
        isLive: true,
        thumbType: "t2",
        title: "ERP Portal",
        subtitle: "Operations dashboard · Business",
        backTag: "02 · In production",
        backTitle: "ERP Portal",
        backDesc:
          "Multi-module institute ERP with Attendance Management, Lead Management, Fees Tracking, Certificate Verification, and role-based admin workflows.",
        chips: ["React", "Express", "MongoDB", "Node.js"],
        links: [
          { label: "Live ↗", href: "https://erp.jainscomputer.com" },
        ],
        stringLen: 120,
      },
      {
        id: "jains-computer-web",
        num: "03",
        status: "Live",
        isLive: true,
        thumbType: "t3",
        title: "Jains Computer",
        subtitle: "Main web platform · Next.js & SEO",
        backTag: "03 · Production web",
        backTitle: "Jains Computer Web",
        backDesc:
          "Production website with course listings, consultation booking, technical SEO (canonical tags, sitemap, metadata), and Cloudflare DNS.",
        chips: ["Next.js", "React", "Technical SEO", "Hostinger"],
        links: [
          { label: "Live ↗", href: "https://jainscomputer.com" },
        ],
        stringLen: 85,
      },
      {
        id: "portfolio-2026",
        num: "04",
        status: "You're here",
        isLive: false,
        thumbType: "t4",
        title: "This Portfolio",
        subtitle: "Interactive site · 2026",
        backTag: "04 · Designed & built by me",
        backTitle: "Portfolio 2026",
        backDesc:
          "Hand-built with Next.js, GSAP ScrollTrigger, Lenis smooth scroll and CSS 3D transforms — no templates.",
        chips: ["Next.js", "GSAP", "Lenis", "CSS 3D"],
        links: [
          {
            label: "Code ↗",
            href: "https://github.com/AkhileshYadav175/Akhilesh-yadav-Web-dev",
          },
        ],
        stringLen: 105,
      },
    ] as ProjectItem[],
  },
  process: {
    tag: "Process — 02",
    heading: {
      line1: "How I work —",
      line2: "four rules I build by.",
    },
    steps: [
      {
        filename: "discover.md",
        phase: "Phase 01",
        num: "01",
        metric: "100%",
        metricLabel: "Clarity before code",
        title: "Discover",
        description:
          "Understand the users, workflows and constraints before writing a single line of code.",
        visualType: "curve",
      },
      {
        filename: "schema.ts",
        phase: "Phase 02",
        num: "02",
        metric: "API",
        metricLabel: "Models & contracts",
        title: "Design the system",
        description:
          "Plan MongoDB/MySQL schemas, REST contracts and UI flows so the build stays clean.",
        visualType: "orbit",
      },
      {
        filename: "page.tsx",
        phase: "Phase 03",
        num: "03",
        metric: "60fps",
        metricLabel: "Optimized UI & APIs",
        title: "Build in small pieces",
        description:
          "Ship lazy-loaded, tested increments with React, Next.js, Redux Toolkit and Node.js.",
        visualType: "nodes",
      },
      {
        filename: "deploy.yml",
        phase: "Phase 04",
        num: "04",
        metric: "Live",
        metricLabel: "Hostinger · Railway · R2",
        title: "Launch & iterate",
        description:
          "Deploy with Cloudflare DNS, monitor real usage, and refine speed & technical SEO.",
        visualType: "launch",
      },
    ] as ProcessStep[],
  },
  skills: {
    tag: "Skills — 03",
    heading: {
      line1: "The stack",
      line2: "I ship with.",
    },
    categories: [
      {
        num: "01",
        title: "Frontend",
        tools: [
          "React.js",
          "Next.js",
          "JavaScript (ES6+)",
          "Redux Toolkit",
          "HTML5 & CSS3",
          "Responsive Design",
        ],
      },
      {
        num: "02",
        title: "Backend & DB",
        tools: [
          "Node.js",
          "Express.js",
          "MongoDB",
          "MySQL",
          "RESTful APIs",
        ],
      },
      {
        num: "03",
        title: "Cloud, Media & SEO",
        tools: [
          "Cloudflare R2",
          "HLS & Video.js",
          "FFmpeg",
          "Hostinger & Railway",
          "Cloudflare DNS",
          "Technical SEO",
        ],
      },
    ] as SkillCategory[],
  },
  experience: {
    tag: "Experience — 04",
    heading: {
      line1: "Where I've",
      line2: "shipped code.",
    },
    items: [
      {
        period: "Mar 2026 — Present",
        isCurrent: true,
        role: "Full Stack Developer",
        company: "Jains Computer, Jhotwara, Jaipur",
        desc: "Built & deployed jainscomputer.com, Student Portal & LMS (student.jainscomputer.com), and ERP Portal (erp.jainscomputer.com) — covering Next.js, Node.js/Express, MongoDB, Cloudflare R2 + HLS/FFmpeg video, Hostinger/Railway deployment, and Technical SEO.",
      },
      {
        period: "Certification",
        isCurrent: false,
        role: "Full Stack Development in MERN",
        company: "Multitech Bulls Software Technologies Pvt. Ltd., Sri Ganganagar",
        desc: "Hands-on full-stack training in MongoDB, Express.js, React.js, Node.js, RESTful APIs, and responsive web architecture.",
      },
      {
        period: "Education",
        isCurrent: false,
        role: "Bachelor of Science (B.Sc.) — Maths",
        company: "Swami Keshvanand College, New Mandi Gharsana (MGSU)",
        desc: "Completed undergraduate degree in Mathematics, building strong analytical and problem-solving foundations.",
      },
    ] as ExperienceItem[],
  },
  contact: {
    tag: "Contact — 05",
    heading: {
      line1: "Have an idea?",
      line2: "Let's build it.",
    },
    email: "yadavakhil415@gmail.com",
    emailDisplay: "yadavakhil415@gmail.com",
    socials: [
      { label: "GitHub", href: "https://github.com/AkhileshYadav175" },
      { label: "Call · 9069061062", href: "tel:+919069061062" },
      { label: "Resume", href: "/Akhilesh_Yadav_CV.pdf" },
    ] as SocialLink[],
  },
  footer: {
    copyright: "© 2026 Akhilesh Yadav",
    location: "Designed & developed by me · Rajasthan, India",
    backToTop: "Back to top ↑",
  },
};
