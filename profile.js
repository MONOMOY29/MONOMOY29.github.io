window.PORTFOLIO_DATA = {
  lastUpdated: "28 December 2026",
  name: "Monomoy Dikshit",
  brand: "MONOMOY.DEV",
  avatar: "avatar.jpg",
  resumePdf: "resume.pdf",
  badge: "B.Tech CSE '29 · Academy of Technology",
  heroTitle: "Building practical software with clarity and proof.",
  headline: "AI / Machine Learning-oriented CSE undergraduate focused on backend systems, applied AI prototypes, and verifiable engineering.",
  location: "West Bengal, India",
  availability: "Open to internships from April 2027 (Remote / On-site)",
  email: "tanushree.kht@gmail.com",
  links: {
    github: "https://github.com/MONOMOY29",
    linkedin: "https://www.linkedin.com/in/monomoy-dikshit-064391344",
    portfolio: "https://monomoy29.github.io"
  },
  quickStats: [
    { label: "Institution", value: "Academy of Technology (MAKAUT)" },
    { label: "Year 1 YGPA", value: "8.30 (Sem 1: 8.54 · Sem 2: 8.10)" },
    { label: "Hackathons", value: "SYNAPSE 1.0 Finalist · PromptWars Top 400" },
    { label: "Transparency", value: "AI-assisted builds · Clear attribution" }
  ],
  about: [
    "I am a second-year (Semester 3) B.Tech Computer Science & Engineering student at Academy of Technology (MAKAUT), West Bengal. My focus is on AI/ML, backend development, and shipping practical software prototypes that solve concrete problems.",
    "Most of my projects so far have been developed with AI-assisted workflows. Rather than treating AI as a black box, I focus on understanding the architecture, validating outputs with automated tests, benchmarking real tradeoffs, and documenting my exact contribution honestly."
  ],
  principles: [
    {
      title: "System Understanding",
      detail: "Prioritizing clean architecture, fail-closed design, and rule-based fallbacks over fragile demos."
    },
    {
      title: "Verified Outputs",
      detail: "Testing critical logic in plain code, running automated pytest/CI gates, and reporting honest limitations."
    },
    {
      title: "Clear Attribution",
      detail: "Every solo build, team contribution, event rank, and AI-assisted workflow is stated transparently."
    }
  ],
  skills: [
    {
      category: "Programming Foundations",
      note: "Core languages practiced independently",
      items: ["Python (basics)", "C (basics)"]
    },
    {
      category: "Tools & Workflow",
      note: "Daily version control & collaboration",
      items: ["Git", "GitHub", "GitHub Actions CI"]
    },
    {
      category: "Used in AI-Assisted Projects",
      note: "Applied across deployed prototypes & hackathons",
      items: ["FastAPI", "Flask", "Streamlit", "Gemini API", "React / TypeScript", "Node.js / Express", "Tailwind CSS", "pytest"]
    },
    {
      category: "Currently Strengthening",
      note: "Active Semester 3–4 learning roadmap",
      items: ["Data Structures & Algorithms (Python & C)", "Flask", "Automated Software Testing"]
    }
  ],
  projects: [
    {
      name: "Real-Time Prompt Injection & Jailbreak Firewall",
      repoName: "prompt-firewall",
      category: ["ai", "backend"],
      type: "Team (4 members) · Doomsnight: ML Sprint 2026",
      description: "Multi-layer, fail-closed security pipeline combining input normalization, high-confidence text rules, a fine-tuned DistilBERT classifier with sentence-level explainability, and an output leak guard.",
      stack: ["FastAPI", "Python", "DistilBERT", "React", "Streamlit"],
      contribution: "My part: FastAPI backend, rule engine, output guard, and GitHub lead. Built with AI assistance.",
      repo: "https://github.com/MONOMOY29/prompt-firewall",
      live: "",
      note: "Held-out benchmarks: F1 0.713 (deepset) & 0.979 (jackhhao), ~3× faster on CPU than ProtectAI DeBERTa v2 · 20/20 sentence highlight · Level 1 & 3A gates passing · Submitted (not selected)."
    },
    {
      name: "Celebration & Event Planner",
      repoName: "celebration-planner-ai",
      category: ["ai", "backend"],
      type: "Solo · PromptWars Challenge 5",
      description: "Separates deterministic budget splits in plain Python from Gemini-assisted event timelines validated by code, with support for instant re-planning.",
      stack: ["Python", "Streamlit", "Gemini API", "pytest"],
      contribution: "Solo project. Built with AI assistance.",
      repo: "https://github.com/MONOMOY29/celebration-planner-ai",
      live: "https://celebration-planner-ai-6vuhredcku5jxbzkjzcpc8.streamlit.app/",
      note: "31 automated pytest tests · GitHub Actions CI passing · MIT license."
    },
    {
      name: "Chunav Mitra",
      repoName: "election-edu-assistant",
      category: ["ai", "backend"],
      type: "Solo · PromptWars Challenge 2",
      description: "Election-education assistant explaining Indian elections through Gemini-powered chat, a visual timeline, a server-validated MCQ quiz, and a structured glossary.",
      stack: ["Flask", "Python", "Gemini API"],
      contribution: "Solo project. Built with AI assistance.",
      repo: "https://github.com/MONOMOY29/election-edu-assistant",
      live: "https://election-edu-assistant.onrender.com",
      note: "Hosted on Render's free tier; initial cold start may take a few seconds."
    },
    {
      name: "Volunteer AI Coordinator",
      repoName: "volunteer-ai-coordinator",
      category: ["ai", "backend"],
      type: "Team HQ DOPAMINE · Solution Challenge 2026",
      description: "Volunteer-to-NGO task matching prototype powered by Gemini, backed by a deterministic rule-based fallback when the AI service is unavailable or rate-limited.",
      stack: ["FastAPI", "Python", "Gemini API"],
      contribution: "My part: FastAPI backend, Gemini matching with rule-based fallback, Render deployment, README, and security cleanup. Built with AI assistance.",
      repo: "https://github.com/MONOMOY29/volunteer-ai-coordinator",
      live: "https://volunteer-ai-coordinator.onrender.com",
      note: "Free-tier API hosting; rate limits may trigger the rule-based fallback."
    },
    {
      name: "CareLoop",
      repoName: "careloop",
      category: ["ai"],
      type: "Team Gita Yoddhas (4 members) · SYNAPSE 1.0",
      description: "Healthcare care-plan coordination prototype developed for problem statement PS-14 at SYNAPSE 1.0 (KGEC).",
      stack: ["Team Prototype"],
      contribution: "My part: integration and presentation. Built with AI assistance. Team-owned repository (not an individual project).",
      repo: "https://github.com/sanchayansaha2025-tech/careloop",
      live: "",
      note: "Team placed 8th among finalist teams in event results (rank from event results, not printed on certificate)."
    },
    {
      name: "LegalEase AI",
      repoName: "legal-ease-ai",
      category: ["ai"],
      type: "Solo Project",
      description: "Explains Indian rental agreements in plain language and flags potentially risky clauses. Informational tool, not legal advice.",
      stack: ["Streamlit", "Python", "Gemini API", "pytest"],
      contribution: "Solo project. Built with AI assistance.",
      repo: "https://github.com/MONOMOY29/legal-ease-ai",
      live: "",
      note: "MIT license · Local/source-only (no live demo)."
    }
  ],
  otherRepos: [
    {
      name: "Global Pulse (NYE 2027 Platform)",
      repoName: "global-pulse",
      category: ["frontend"],
      description: "Interactive timezone-synchronized New Year's Eve 2027 web app with chronological city tabs (UTC+13 to UTC-5), hover-reactive city vibes, live Open-Meteo weather overlays, continuous pre-live highlight reels, and persistent Tone.js mood audio. Solo project. Built with AI assistance.",
      stack: ["React", "Vite", "Tailwind CSS", "Framer Motion", "Tone.js"],
      repo: "https://github.com/MONOMOY29/global-pulse",
      live: "https://global-pulse-theta.vercel.app",
      note: "Deployed live on Vercel."
    },
    {
      name: "airwise-india",
      repoName: "airwise-india",
      category: ["ai"],
      description: "Urban air-quality assistant for Indian cities: fetches live AQI data and uses Gemini with a household profile to generate a personalized plan, with rule-based fallback advice. Solo project for PromptWars Challenge 6. Built with AI assistance.",
      stack: ["Streamlit", "Gemini API", "Open-Meteo", "pytest"],
      repo: "https://github.com/MONOMOY29/airwise-india",
      live: "",
      note: "Uses modeled AQI data (not official station readings); informational estimates, not medical advice."
    },
    {
      name: "venueflow",
      repoName: "venueflow",
      category: ["backend"],
      description: "Stadium exit-guidance demo using simulated crowd data and Gemini API integration.",
      stack: ["Node.js / Express", "Gemini API", "Jest (18 tests, ~84% coverage)"],
      repo: "https://github.com/MONOMOY29/venueflow",
      live: "",
      note: "Prototype with simulated data."
    },
    {
      name: "carbon-footprint-platform",
      repoName: "carbon-footprint-platform",
      category: ["frontend"],
      description: "Carbon-footprint calculator prototype built for PromptWars Challenge 3.",
      stack: ["React", "TypeScript", "Vite"],
      repo: "https://github.com/MONOMOY29/carbon-footprint-platform",
      live: "",
      note: "Not featured as a primary project until emission factors are formally sourced."
    },
    {
      name: "pyq-pattern-analyzer",
      repoName: "pyq-pattern-analyzer",
      category: ["frontend"],
      description: "HACKHAZARDS '26 submission page; underlying application built on Base44.",
      stack: ["Base44"],
      repo: "https://github.com/MONOMOY29/pyq-pattern-analyzer",
      live: "",
      note: "Hackathon submission landing repo."
    }
  ],
  achievements: [
    {
      name: "SYNAPSE 1.0 — Finalist",
      period: "Oct 2026",
      organizer: "IEEE Systems, Man, and Cybernetics Society Student Branch Chapter · KGEC",
      result: "Finalist · 8th among finalist teams (event results)",
      detail: "Team Gita Yoddhas (Team ID SYN26-0018, 4 members) built CareLoop (PS-14). My part: integration and presentation. The 8th-place rank is from event results, not wording printed on the certificate.",
      proof: ""
    },
    {
      name: "PromptWars: Virtual",
      period: "Apr 2026 – Present",
      organizer: "Hack2Skill × Google for Developers community",
      result: "Top 400 · Challenge 1",
      detail: "Earned Top 400 Achievement Certificate in Challenge 1 and completed Challenges 2, 3, 5, and 6 (Participation/Appreciation tier).",
      proof: "https://certificate.hack2skill.com/verify/2026H2S04PWVCHL1-AT00208"
    },
    {
      name: "Doomsnight: ML Sprint 2026",
      period: "Dec 2026",
      organizer: "Doomsnight ML Sprint (Tier 3, Problem Statement #02)",
      result: "Submitted (Not Selected)",
      detail: "4-member team built Real-Time Prompt Injection & Jailbreak Firewall. My part: FastAPI backend, rule engine, output guard, and GitHub lead.",
      proof: ""
    },
    {
      name: "Solution Challenge 2026: Build with AI",
      period: "2026",
      organizer: "Hack2Skill in collaboration with GDG on Campus",
      result: "Participated · Working Prototype Submitted",
      detail: "Team HQ DOPAMINE (3 members) built and submitted Volunteer AI Coordinator.",
      proof: ""
    },
    {
      name: "HACKHAZARDS '26",
      period: "May – Jul 2026",
      organizer: "NAMESPACE · Global Online Hackathon",
      result: "Participated · General Software Development Track",
      detail: "Submitted a project in the General Software Development track (Certificate ID: T8VLR7tG1Uwy).",
      proof: ""
    },
    {
  name: "Smart India Hackathon 2026 — Internal Round",
  period: "2026",
  organizer: "Academy of Technology (CSE Department)",
  result: "Participated · Portal Update Pending",
  detail: "Participated in the internal round; submitted on the official portal with no official selection announcement yet.",
  proof: ""
},
{
  name: "Paradigm Shift 2026",
  period: "2026",
  organizer: "SRISTI × IEEE SB JGEC",
  result: "Participation",
  detail: "Certificate of Participation in the flagship hackathon of SRISTI in association with IEEE SB JGEC.",
  proof: ""
},
{
  name: "Hack<N>Pitch — E-Summit'26",
  period: "2026",
  organizer: "Jadavpur University, Kolkata",
  result: "Participation",
  detail: "Participated as Team Gita Yoddhas (Academy of Technology, Hooghly).",
  proof: ""
}
    
  ],
  experience: [
    {
      role: "Campus Ambassador",
      organization: "E-Cell, IIT Bombay",
      period: "Jun 2026 – Sep 2026",
      detail: "Completed 9 ambassador tasks on the E-Cell Campus Ambassador platform."
    },
    {
      role: "Aspire Leaders Program — Cohort 3",
      organization: "Aspire Institute",
      period: "Jul 2026 – Sep 2026",
      detail: "Completed live masterclasses and self-paced global leadership curriculum alongside an international student cohort."
    }
  ],
  education: [
    {
      degree: "B.Tech in Computer Science & Engineering",
      institution: "Academy of Technology, Hooghly",
      meta: "MAKAUT · West Bengal, India",
      period: "Sep 2025 – Jul 2029",
      score: "Year 1 YGPA: 8.30",
      detail: "Semester 1: 8.54 CGPA · Semester 2: 8.10 CGPA · Currently in Semester 3."
    },
    {
      degree: "Higher Secondary & Secondary Education",
      institution: "DAV Public School",
      meta: "CBSE",
      period: "Completed 2025",
      score: "Class 12: 82.8% · Class 10: 93%",
      detail: ""
    }
  ],
  certificates: [
    { name: "SYNAPSE 1.0 · Finalist", detail: "IEEE SMC SBC, KGEC · Oct 2026 · Team ID SYN26-0018" },
    { name: "PromptWars Challenge 1 · Top 400", detail: "ID: 2026H2S04PWVCHL1-AT00208", link: "https://certificate.hack2skill.com/verify/2026H2S04PWVCHL1-AT00208" },
    { name: "Aspire Leaders Program · Cohort 3", detail: "Completion Certificate · Aspire Institute · Sep 2026" },
    { name: "Solution Challenge 2026: Build with AI", detail: "Participation · ID: 2026H2S07SCBWAI-PS07790" },
    { name: "HACKHAZARDS '26", detail: "Participation · ID: T8VLR7tG1Uwy" },
    { name: "Build with AI Agent Builder Camp", detail: "GfG × Google for Developers" }
  ],
  inProgress: [
    "Building a structured DSA practice repository in Python and C (ongoing milestone, not claimed as complete).",
    "Participating in open-source programs (Open Source Connect India 2026; no merged contribution claimed yet).",
    "Deepening independent ownership of every system architecture and codebase without relying on AI assistance.",
    "Next-semester engineering goals: add automated CI to a second project and deploy an end-to-end ML service."
  ]
};
