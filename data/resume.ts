import type {
  Project,
  SkillCategory,
  Achievement,
  LeadershipRole,
  NavLink,
} from "@/types";

export const profile = {
  name: "Harsh Sankhe",
  initials: "HS",
  role: "Computer Engineering Student",
  college: "Veermata Jijabai Technological Institute, Mumbai",
  location: "Mumbai, Maharashtra",
  email: "harshsankhe06@gmail.com",
  phone: "+91 9370960139",
  github: "https://github.com/harsh-sankhe",
  linkedin: "https://linkedin.com/in/harsh-sankhe",
  resumeFile: "/Harsh_Sankhe_Resume.pdf",
  tagline:
    "Building AI systems, machine learning applications, and full-stack software products.",
};

export const navLinks: NavLink[] = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Achievements", href: "#achievements" },
  { label: "Leadership", href: "#leadership" },
  { label: "Contact", href: "#contact" },
];

export const education = [
  {
    school: "Veermata Jijabai Technological Institute",
    detail: "Bachelor of Technology in Computer Engineering — CGPA 7.63",
    period: "Sep 2024 — Present",
    location: "Mumbai, Maharashtra",
  },
  {
    school: "U.S. Ostwal English Academy",
    detail: "CBSE Board XII — 91.6%",
    period: "Jun 2022 — Apr 2024",
    location: "Palghar, Maharashtra",
  },
];

export const aboutPillars = [
  {
    title: "AI & Machine Learning",
    body: "Designing and training models end to end — from speech recognition and translation to real-time network-intrusion classification — across PyTorch, TensorFlow, and Scikit-learn.",
  },
  {
    title: "Backend Engineering",
    body: "Building scalable services with FastAPI and Express.js, from REST endpoints to WebSocket-driven real-time pipelines that move data the moment it changes.",
  },
  {
    title: "Full-Stack Development",
    body: "Shipping complete products — React and TypeScript frontends wired to real backends and real datasets, not just static mockups.",
  },
  {
    title: "First Principles",
    body: "Implementing core architectures by hand — CNN+BiLSTM+CTC pipelines, Transformer encoder-decoders — to understand systems at the level beneath the framework.",
  },
];

export const skillCategories: SkillCategory[] = [
  {
    label: "Languages",
    path: "~/skills/languages",
    items: ["Python", "C++", "JavaScript", "TypeScript"],
  },
  {
    label: "Frontend",
    path: "~/skills/frontend",
    items: ["React", "Tailwind CSS", "HTML", "CSS"],
  },
  {
    label: "Backend",
    path: "~/skills/backend",
    items: ["Node.js", "Express.js", "FastAPI"],
  },
  {
    label: "AI / ML",
    path: "~/skills/ai-ml",
    items: [
      "PyTorch",
      "TensorFlow",
      "Scikit-learn",
      "NumPy",
      "Pandas",
      "OpenCV",
    ],
  },
  {
    label: "Databases",
    path: "~/skills/databases",
    items: ["MongoDB", "MySQL"],
  },
  {
    label: "Developer Tools",
    path: "~/skills/tools",
    items: ["Git", "GitHub", "VS Code", "Vercel", "Render", "Colab", "Kaggle"],
  },
];

export const projects: Project[] = [
  {
    slug: "voice2english",
    name: "Voice2English",
    tagline: "An end-to-end speech-to-English translation pipeline.",
    period: "Jul 2025 — Oct 2025",
    stack: ["Python", "PyTorch", "NumPy", "Matplotlib"],
    points: [
      "Built a hybrid CNN + BiLSTM + CTC speech recognizer alongside a Transformer encoder-decoder for robust multi-accent ASR.",
      "Trained a Transformer NMT model on the Bhashaanuvaad dataset for Hindi-to-English translation, evaluated with BLEU and WER.",
    ],
    href: "https://github.com/harsh-sankhe/Voice2English",
  },
  {
    slug: "ai-intrusion-detection-dashboard",
    name: "AI Intrusion Detection Dashboard",
    tagline: "A real-time AI-powered system for network attack detection.",
    period: "Dec 2025 — Jan 2026",
    stack: ["Python", "FastAPI", "Scikit-learn", "React", "WebSockets"],
    points: [
      "Trained binary and multi-class attack classifiers on the CIC-IDS-2017 dataset with custom feature engineering.",
      "Streamed live threat alerts over WebSockets to a real-time React + Recharts dashboard, backed by a FastAPI service.",
    ],
    href: "https://github.com/ajatshatru01/AI-INTRUSION-DETECTION-DASHBOARD",
  },
  {
    slug: "resumind",
    name: "Resumind — AI Resume Analyzer",
    tagline: "A full-stack platform that scores resumes against ATS standards.",
    period: "May 2026 — Jun 2026",
    stack: ["React", "TypeScript", "Express.js", "Gemini API"],
    points: [
      "Built a PDF-parsing and Gemini API analysis pipeline that generates ATS scores with specific strengths and weaknesses.",
      "Shipped a React + TypeScript frontend with persistent resume previews and history tracking, backed by a secure Express.js upload API.",
    ],
    href: "https://github.com/harsh-sankhe/ai-resume-analyzer",
  },
];

export const achievements: Achievement[] = [
  { value: "230+", label: "Problems solved on LeetCode" },
  { value: "60+", label: "Problems solved on GeeksforGeeks" },
  { value: "7.63", label: "CGPA at VJTI" },
  { value: "3", label: "AI & full-stack products shipped" },
];

export const leadership: LeadershipRole[] = [
  {
    org: "Project X",
    role: "Mentee",
    points: [
      "Applied theoretical knowledge to build, test, and deploy software components in a hands-on environment.",
      "Engaged in collaborative open-source development alongside a diverse team to advance project milestones.",
      "Gained proficiency in industry-standard practices, using Git/GitHub workflows to ensure code integrity.",
    ],
  },
  {
    org: "Technovanza, VJTI",
    role: "Department Head",
    points: [
      "Planned and executed workshops and tech-fests, driving campus-wide engagement and participation.",
      "Managed logistics, volunteers, and promotional strategy to maximize event reach across departments.",
      "Coordinated cross-functional teams to ensure smooth, end-to-end execution of large-scale technical events.",
    ],
  },
];