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
  phase: string;
  num: string;
  metric: string;
  metricLabel: string;
  title: string;
  description: string;
  visualType: "curve" | "orbit" | "bars" | "launch";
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
      rest: ". Since March 2026 I've been building and shipping live web apps at Jains Computer — the company website, a Student Portal with a built-in LMS, and an ERP — with cloud video on Cloudflare R2 & HLS.",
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
          { key: "Since", value: "Mar 2026" },
        ],
        location: "Rajasthan,\nIndia",
      },
      flipHint: "Hover or tap the card to flip ↺",
    },
    bottomMeta: [
      "Live in production · 2026",
      "Web · Student Portal · ERP",
      "MERN + Next.js",
    ],
    scrollPrompt: "Scroll to explore ↓",
  },
  work: {
    tag: "Work",
    heading: {
      line1: "Selected work,",
      line2: "built for production.",
    },
    sideNote:
      "Hover or tap a card to flip it and see the stack, my role and the live links.",
    projects: [
      {
        id: "student-lms-portal",
        num: "01",
        status: "Live",
        isLive: true,
        thumbType: "t1",
        title: "Student Portal & LMS",
        subtitle: "Attendance · Fees · LMS",
        backTag: "01 · In production",
        backTitle: "Student Portal & LMS",
        backDesc:
          "Attendance, Fees Management and automated due-installment notifications, plus an integrated LMS — admin video uploads and student HLS streaming (FFmpeg + Cloudflare R2 + Video.js).",
        chips: ["React", "Node.js", "HLS · FFmpeg", "Cloudflare R2"],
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
          "Multi-module institute ERP — Attendance, Lead and Fees Management plus Certificate Verification, with admin controls and a responsive UI.",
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
          "Company website with course listings, consultation booking, technical SEO (canonical tags, metadata, sitemap, robots.txt) and Cloudflare DNS.",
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
    tag: "Process",
    heading: {
      line1: "How I work —",
      line2: "four rules I build by.",
    },
    steps: [
      {
        phase: "Phase 01",
        num: "01",
        metric: "Why?",
        metricLabel: "Users · workflow · deadline",
        title: "Discover",
        description:
          "Understand the users, the workflow and the constraints before writing a single line of code.",
        visualType: "curve",
      },
      {
        phase: "Phase 02",
        num: "02",
        metric: "API",
        metricLabel: "Schemas · REST · UI flows",
        title: "Design the system",
        description:
          "Plan MongoDB / MySQL schemas, REST contracts and UI flows so the build stays simple.",
        visualType: "orbit",
      },
      {
        phase: "Phase 03",
        num: "03",
        metric: "3",
        metricLabel: "Live apps in production",
        title: "Build in small pieces",
        description:
          "Ship tested, lazy-loaded increments with React, Next.js, Redux Toolkit and Node.js.",
        visualType: "bars",
      },
      {
        phase: "Phase 04",
        num: "04",
        metric: "Live",
        metricLabel: "Hostinger · Railway · R2",
        title: "Launch & iterate",
        description:
          "Deploy, wire up Cloudflare DNS, watch real usage and keep improving speed & technical SEO.",
        visualType: "launch",
      },
    ] as ProcessStep[],
  },
  skills: {
    tag: "Skills",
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
      {
        num: "04",
        title: "Tools, Testing & Perf",
        tools: [
          "Git & GitHub",
          "NPM & Vite",
          "VS Code & Postman",
          "React Testing Library",
          "Lazy Loading & Code Splitting",
          "React.memo · useMemo · useCallback",
        ],
      },
    ] as SkillCategory[],
  },
  experience: {
    tag: "Experience",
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
        desc: "Frontend, backend, database integration, deployment and production maintenance for live web apps — jainscomputer.com (Next.js, course listings, booking, technical SEO), Student Portal with attendance, fees, due-installment notifications and an integrated LMS (student.jainscomputer.com), and a multi-module ERP (erp.jainscomputer.com). Video on Cloudflare R2 + HLS/FFmpeg, frontends on Hostinger, APIs on Railway, DNS on Cloudflare.",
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
    tag: "Contact",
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
