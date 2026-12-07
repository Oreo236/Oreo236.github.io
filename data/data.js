const projectsData = [
    {
        id: 12,
        title: "SideQuest",
        description: "A discovery engine for things to do around Cornell and Ithaca. Search \"cheap dinner in Collegetown\" or \"quiet study spot\" and it blends lexical search with SVD-based semantic reranking, filters by category, time, area and vibe, and shows which latent dimensions matched. An LLM writes a short recommendation grounded in the retrieved results, so you can browse while it loads. Built for Cornell CS/INFO 4300 by a team of 3 with a Flask + SQLite backend and a React + TypeScript frontend. I built the LLM layer and part of the React UI.",
        emoji: "🐻",
        cover: "#ffffff",
        coverImage: "assets/projects/sidequest.jpg",
        featured: 3,
        summary: "Search for things to do around Cornell and Ithaca and get ranked results with a grounded recommendation.",
        owned: "I built the LLM layer and part of the React UI, on a team of 3.",
        demoLink: "https://sidequest.4300showcase.infosci.cornell.edu",
        team: "I built the LLM layer + part of the UI · team of 3",
        githubLink: "https://github.com/geonna51/SideQuest",
        isPublic: true,
        loomEmbed: "",
        category: "fullstack",
        tags: ["React", "TypeScript", "Flask", "Python", "Information Retrieval", "SVD", "LLM", "Search"]
    },
    {
        id: 11,
        title: "Frogtographer",
        description: "A puzzle platformer where you play Zuko, a frog with the last working magical camera in a corrupted forest. Photograph a property (sticky honey, slippery ice, floaty cloud) and stick it onto another object to rewrite how it behaves, then reach the door. Built by Crazy Architechs for the 2026 GDIAC Showcase, where you can download and play it.",
        emoji: "🐸",
        cover: "linear-gradient(135deg,#cfe8d5,#a7c7a3)",
        coverImage: "assets/projects/frogtographer-1.jpg",
        award: "Audience-voted award · 2026 GDIAC Showcase",
        team: "I was a programmer · team of 8",
        screenshots: ["assets/projects/frogtographer-1.jpg", "assets/projects/frogtographer-2.jpg", "assets/projects/frogtographer-3.jpg", "assets/projects/frogtographer-4.jpg"],
        downloads: [
            { label: "Showcase page", href: "https://gdiac.cs.cornell.edu/gdiac/showcase/games/frogtographer/", icon: "fas fa-gamepad" },
            { label: "macOS", href: "https://gdiac.cs.cornell.edu/gdiac/showcase/games/frogtographer/Frogtographer-macOS.zip", icon: "fab fa-apple" },
            { label: "Windows", href: "https://gdiac.cs.cornell.edu/gdiac/showcase/games/frogtographer/Frogtographer-win32.zip", icon: "fab fa-windows" },
        ],
        demoLink: "#",
        githubLink: "https://github.com/sienna0/crazyarchitechs",
        isPublic: true,
        loomEmbed: '<video controls preload="metadata" poster="assets/projects/frogtographer-1.jpg" style="width:100%;border-radius:12px;display:block" src="https://gdiac.cs.cornell.edu/gdiac/showcase/games/frogtographer/trailer.mp4"></video>',
        category: "game",
        tags: ["Java", "Box2D", "Game Dev", "Puzzle", "Platformer", "Team"]
    },
    {
        id: 10,
        title: "Pulse",
        description: "Hum a melody, get a live, ever-evolving song. Pulse transcribes your humming to MIDI, seeds MusicGen with it, then hands off to Google's Lyria for real-time generation. A Gemini-powered steering agent turns prompts like \"add jazz piano\" or \"make it more chill\" into live music changes, all wrapped in a glassy Three.js visualizer. Running the models in parallel cut perceived latency from 15+ seconds to under 5.",
        emoji: "🎶",
        cover: "linear-gradient(135deg,#d9c8ff,#ffb8d9)",
        coverImage: "assets/projects/pulse.jpg",
        featured: 2,
        summary: "Hum a melody and get a live song you can steer with plain-English prompts.",
        owned: "I built the Gemini steering agent and part of the visuals, on a team of 3.",
        award: "People's Choice · Cornell Big Red Hacks 2025",
        team: "I built the Gemini steering agent + part of the visuals · team of 3",
        demoLink: "https://pulse.qtzx.dev",
        githubLink: "https://github.com/qtzx06/pulse",
        isPublic: true,
        loomEmbed: '<div style="position: relative; padding-bottom: 56.25%; height: 0;"><iframe src="https://www.youtube.com/embed/bwiFqrOQw84" title="Pulse demo" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen style="position: absolute; top: 0; left: 0; width: 100%; height: 100%; border-radius: 12px;"></iframe></div>',
        category: "frontend",
        tags: ["React", "TypeScript", "Three.js", "WebGL", "Gemini", "Lyria", "AI", "Hackathon"]
    },
    {
        id: 7,
        title: "Deadline",
        description: "An installable PWA that sends real lock-screen reminders for your daily schedule and follows up if a task isn't marked done. A Jobs tab tracks new-grad SWE postings and your application status. Runs with no server: GitHub Pages, GitHub Actions on a cron, and a Cloudflare Worker.",
        emoji: "⏰",
        cover: "linear-gradient(135deg,#ffe3b8,#ffb8c8)",
        coverImage: "assets/projects/deadline.jpg",
        featured: 1,
        summary: "An installable web app that sends lock-screen reminders and follows up until a task is done.",
        owned: "I built it end to end: the PWA, Web Push, a Cloudflare Worker API and scheduled GitHub Actions.",
        demoLink: "#",
        githubLink: "https://github.com/Oreo236/accountability",
        isPublic: true,
        loomEmbed: "",
        category: "fullstack",
        tags: ["JavaScript", "PWA", "Web Push", "GitHub Actions", "Cloudflare Workers", "Redis"]
    },
    {
        id: 8,
        title: "Breadcrumbs",
        description: "A social navigation app. Describe your time, budget and interests, get a generated route of real places, walk it with friends, and drop photo \"breadcrumbs\" along the way. The finished trip becomes a shared album on your memory map.",
        emoji: "🗺️",
        cover: "linear-gradient(135deg,#d6ecff,#ffd3e1)",
        demoLink: "#",
        githubLink: "https://github.com/Oreo236/breadcrumbs",
        isPublic: true,
        loomEmbed: "",
        category: "fullstack",
        tags: ["TypeScript", "React Native", "Expo", "Supabase", "Mobile"]
    },
    {
        id: 9,
        title: "AI Music Recommender",
        description: "A Streamlit app that pairs a deterministic content-based scoring engine with an LLM. Ask for songs in plain English through a RAG chat or an autonomous agent workflow, backed by a built-in reliability and evaluation suite.",
        emoji: "🎧",
        cover: "linear-gradient(135deg,#e3d4ff,#ffe0ea)",
        demoLink: "#",
        githubLink: "https://github.com/Oreo236/applied-ai-system-project",
        isPublic: true,
        loomEmbed: '<div style="position: relative; padding-bottom: 62.5%; height: 0;"><iframe src="https://www.loom.com/embed/805a1b0cd8924fdeb020b80452bb4aca" frameborder="0" webkitallowfullscreen mozallowfullscreen allowfullscreen style="position: absolute; top: 0; left: 0; width: 100%; height: 100%;"></iframe></div>',
        category: "backend",
        tags: ["Python", "Streamlit", "LLM", "RAG", "AI"]
    },
    {
        id: 1,
        title: "Food FlashCard",
        description: "A game for the people who love food and know their countries well. This is a game that matches the national dish to its country. It may have you second guessing several times but, I truly hope it is fun and encourages people to experiment with their taste buds.",
        emoji: "🍽️",
        cover: "linear-gradient(135deg,#ffd9c7,#ffb3c6)",
        demoLink: "#",
        githubLink: "#",
        isPublic: false,
        loomEmbed: '<div style="position: relative; padding-bottom: 62.5%; height: 0;"><iframe src="https://www.loom.com/embed/a5ca85b3a58d453d8e9e6f33d9d9dd02?sid=b0f4adbd-c1b4-44c7-b200-6474377d954d" frameborder="0" webkitallowfullscreen mozallowfullscreen allowfullscreen style="position: absolute; top: 0; left: 0; width: 100%; height: 100%;"></iframe></div>',
        category: "frontend",
        tags: ["React", "Node.js", "JavaScript", "CSS", "Game", "Food"]
    },
    {
        id: 2,
        title: "Best Eats",
        description: "Includes the recipes and spots of all of my favorite foods in NYC and at home. I truly hope it would be a guide for anyone looking for a restaurant to explore.",
        emoji: "🥘",
        cover: "linear-gradient(135deg,#ffe5b4,#f7b1a3)",
        demoLink: "#",
        githubLink: "#",
        isPublic: false,
        loomEmbed: '<div style="position: relative; padding-bottom: 62.5%; height: 0;"><iframe src="https://www.loom.com/embed/4d926c698610442a8686bb8daa8556d8?sid=d3b055ec-727b-4f64-8786-a614356182a4" frameborder="0" webkitallowfullscreen mozallowfullscreen allowfullscreen style="position: absolute; top: 0; left: 0; width: 100%; height: 100%;"></iframe></div>',
        category: "frontend",
        tags: ["React", "Node.js", "JavaScript", "CSS", "Food"]
    },
    {
        id: 3,
        title: "Dog App",
        description: "This app allows users to carefully select which dog is a perfect fit for them. If the user does not like a certain attribute about one of the dogs they have viewed, they can always ban that attribute so they get the perfect fit for them.",
        emoji: "🐶",
        cover: "linear-gradient(135deg,#d9e8ff,#ffcfe0)",
        demoLink: "#",
        githubLink: "#",
        isPublic: false,
        loomEmbed: '<div style="position: relative; padding-bottom: 62.5%; height: 0;"><iframe src="https://www.loom.com/embed/99b25aa4dd01494baac506f387a0bbf5?sid=3594804c-491f-4ab5-9bae-2bccafeb1308" frameborder="0" webkitallowfullscreen mozallowfullscreen allowfullscreen style="position: absolute; top: 0; left: 0; width: 100%; height: 100%;"></iframe></div>',
        category: "frontend",
        tags: ["React", "Node.js", "JavaScript", "CSS", "Dogs", "Animals", "API"]
    },
    {
        id: 4,
        title: "Recipe Finder",
        description: "This is a recipe finder app. You can search for what foods you are specifically looking for and you can also filter just for specific diets like gluten free, vegan and vegetarian",
        emoji: "🥗",
        cover: "linear-gradient(135deg,#d8f0d0,#ffe3b8)",
        demoLink: "#",
        githubLink: "#",
        isPublic: false,
        loomEmbed: '<div style="position: relative; padding-bottom: 62.5%; height: 0;"><iframe src="https://www.loom.com/embed/ba3a2b27ee794eb39b18dc84e0d483a9?sid=b4f91ee8-a0af-4703-8ed6-e592a0e9401b" frameborder="0" webkitallowfullscreen mozallowfullscreen allowfullscreen style="position: absolute; top: 0; left: 0; width: 100%; height: 100%;"></iframe></div>',
        category: "frontend",
        tags: ["React", "Node.js", "JavaScript", "CSS", "Food", "API"]
    },
    {
        id: 5,
        title: "Crewmates",
        description: "This is an AmongUs inspired app where you can form ideal crewmates. You can specify their color and speed. Delete the crewmate if you do not like them and edit their information.",
        emoji: "🚀",
        cover: "linear-gradient(135deg,#e3d4ff,#ffb8d2)",
        demoLink: "#",
        githubLink: "#",
        isPublic: false,
        loomEmbed: '<div style="position: relative; padding-bottom: 62.5%; height: 0;"><iframe src="https://www.loom.com/embed/6b9f45110b9b4b098707bd4620a82581?sid=113225f9-4346-4d6f-8c91-31e1387172d0" frameborder="0" webkitallowfullscreen mozallowfullscreen allowfullscreen style="position: absolute; top: 0; left: 0; width: 100%; height: 100%;"></iframe></div>',
        category: "frontend",
        tags: ["React", "Node.js", "JavaScript", "CSS", "Supabase", "API"]
    },
    {
        id: 6,
        title: "CommuniCare Website",
        description: "This is website for CommuniCare, a non-profit organization that provides healthcare services to underserved communities. The website includes information about the organization, its services, and how to get involved.",
        emoji: "🩺",
        cover: "linear-gradient(135deg,#cfeee8,#ffd0dc)",
        demoLink: "#",
        githubLink: "#",
        isPublic: false,
        loomEmbed: '<div style="position: relative; padding-bottom: 62.5%; height: 0;"><iframe src="https://www.loom.com/embed/14de02bf1e40448893fc76dd744d55ca?sid=9d4d5b2d-6ba3-4ccb-bfd1-c33db340a0ba" frameborder="0" webkitallowfullscreen mozallowfullscreen allowfullscreen style="position: absolute; top: 0; left: 0; width: 100%; height: 100%;"></iframe></div>',
        category: "frontend",
        tags: ["React", "Node.js", "JavaScript", "Tailwind CSS", "Healthcare", "Non-Profit"]
    },
];

const skillsData = [
    "Python", "JavaScript", "React", "Node.js", "HTML/CSS", "Git",
    "SQL", "Java", "Swift", "Docker", "OCaml", "Supabase", "TypeScript", "C", "AWS", "Kubernetes"
];

// ── Resume ──────────────────────────────────────────────────────────────
// Source of truth for the Resume section. The downloadable PDF lives at
// assets/Oreoluwa_Adeniyi_Resume.pdf: replace that file when you update your resume.
const resumeData = {
    pdf: "assets/Oreoluwa_Adeniyi_Resume.pdf",

    education: {
        school: "Cornell University",
        college: "College of Arts & Sciences · Ithaca, NY",
        degree: "Bachelor of Arts in Computer Science",
        date: "Expected May 2027",
        coursework: ["Data Structures", "Functional Programming", "Computer Systems", "Operating Systems", "AI Reasoning", "Backend Development", "iOS Development", "Web Development"],
    },

    // type: "work" | "leadership"   (newest first)
    experience: [
        {
            id: "fico", type: "work", emoji: "🛠️",
            org: "FICO", role: "Software Engineer Intern", place: "Remote", date: "May 2026 – Aug 2026",
            bullets: [
                "Developed a Python automation service integrating the Argo CD REST API and GitHub API to deliver enriched deployment notifications to Microsoft Teams.",
                "Tested AWS IAM and Kubernetes RBAC permissions to validate access configurations and support Argo CD automation workflows.",
                "Implemented fallback logic for PR, commit, and tag metadata plus a file-backed cache for repository resolution, improving notification reliability and avoiding redundant API calls.",
            ],
            tags: ["Python", "Argo CD", "AWS IAM", "Kubernetes RBAC", "GitHub API"],
        },
        {
            id: "codepath", type: "work", emoji: "🎓",
            org: "CodePath", role: "Tech Fellow", place: "Remote", date: "May 2026 – Present",
            bullets: [
                "Supported students in Intermediate Web Development (WEB102), Intro to Cybersecurity (CYB101), and Applications of AI Engineering (AI201) through debugging, technical explanations, and feedback on hands-on assignments and labs.",
                "Completed and evaluated course labs to stay current on React, API integrations, cybersecurity fundamentals, and AI engineering workflow.",
            ],
            tags: ["React", "APIs", "Cybersecurity", "AI Engineering", "Teaching"],
        },
        {
            id: "hcz", type: "work", emoji: "🔐",
            org: "Harlem Children's Zone", role: "Cybersecurity Intern", place: "New York, NY", date: "Jun 2025 – Aug 2025",
            bullets: [
                "Mitigated security risks by assessing 100+ high-risk user accounts through behavioral analysis, anomaly detection, and log reviews, escalating compromised cases to prevent threats.",
                "Developed Arduino-based hardware projects to simulate troubleshooting scenarios, reinforcing hands-on skills in hardware, networking, and security.",
                "Evaluated cybersecurity training platforms, providing critical feedback to leadership to guide tool adoption and improve organizational security awareness.",
            ],
            tags: ["Security", "Anomaly detection", "Log review", "Arduino"],
        },
        {
            id: "mlt", type: "leadership", emoji: "🌟",
            org: "Management Leadership for Tomorrow", role: "Career Prep", place: "", date: "Jan 2025 – Present",
            bullets: [
                "Accepted into a selective 18-month professional development program for high-achieving diverse talent.",
                "Complete business case studies and assignments to grow leadership and technical skills.",
            ],
            tags: ["Leadership", "Professional development"],
        },
        {
            id: "communicare", type: "work", emoji: "🩺",
            org: "CommuniCare", role: "Web Developer", place: "Ithaca, NY", date: "Jul 2024 – Aug 2026",
            link: { href: "https://communicareconnect.org/", label: "communicareconnect.org" },
            bullets: [
                "Built and launched a responsive website for a healthcare resource startup with a partner, enhancing user accessibility and reducing bounce rates.",
                "Designed intuitive front-end interfaces with responsive HTML, CSS, and JavaScript, boosting mobile user engagement.",
            ],
            tags: ["HTML", "CSS", "JavaScript"],
        },
        {
            id: "csmore", type: "work", emoji: "💡",
            org: "CSMore", role: "Student Intern", place: "Ithaca, NY", date: "Jul 2024 – Aug 2024",
            bullets: [
                "Engaged in intensive hands-on learning of college-level Computer Science concepts, developing proficiency in 2 programming languages and completing 5 complex coding challenges.",
                "Built algorithm and data-structure skills through rigorous two-week modules, culminating in a BMP dump project.",
                "Gained insight from 4 expert-led research talks, which inspired the decision to join CommuniCare.",
            ],
            tags: ["Algorithms", "Data structures", "Research"],
        },
        {
            id: "ital", type: "work", emoji: "📣",
            org: "Ital Preservation", role: "Public Relations Intern", place: "Accokeek, MD", date: "Feb 2024 – Apr 2024",
            bullets: [
                "Created 2–3 weekly posts across Instagram, Twitter, and Facebook to boost follower engagement and grow the audience over 2 months.",
                "Created presentations for 3 conferences, conveying the organization's mission and increasing brand awareness.",
                "Conducted media research to identify relevant outlets, securing feature articles that increased press mentions.",
            ],
            tags: ["Communications", "Social media", "Presentations"],
        },
        {
            id: "demprep", type: "leadership", emoji: "🤝",
            org: "Democracy Prep Public Schools", role: "Senior Alumni Captain", place: "New York, NY", date: "Sep 2023 – Present",
            bullets: [
                "Lead and support a team of alumni captains, providing resources and guidance to strengthen their ability to mentor alums.",
                "Provide comprehensive financial literacy, academic success, and mental health counseling to a caseload of 12 students.",
            ],
            tags: ["Mentorship", "Leadership", "Financial literacy"],
        },
    ],

    alsoBuilt: [
        { name: "SideQuest", tech: "Flask · React · TypeScript", emoji: "🐻", text: "Hybrid search for things to do around Ithaca (Cornell CS/INFO 4300): lexical retrieval plus SVD semantic reranking, with an LLM summary grounded in the results. Team of 3; I built the LLM layer and part of the React UI." },
        { name: "Frogtographer", tech: "Java · Box2D", emoji: "🐸", text: "Puzzle platformer where you photograph properties like ice and honey and stick them onto other objects. Programmer on a team of 8 for the 2026 GDIAC Showcase, where it won an audience-voted award. Built with Box2D physics." },
        { name: "Pulse 🏆", tech: "TypeScript · Three.js · Gemini", emoji: "🎶", text: "Hum into your browser and get a live, steerable song. Won the People's Choice award at Cornell Big Red Hacks 2025, team of 3; I built the Gemini steering agent and part of the visuals." },
        { name: "Connect-N", tech: "Python", emoji: "🔴", text: "Built the game board and an AI opponent with strategic decision-making that wins consistently against human players." },
        { name: "ChefOS", tech: "Swift", emoji: "🍳", text: "A recipe book iOS app using Alamofire to fetch recipes, with category filtering and saved favorites." },
        { name: "Venmo 2.0", tech: "Python · SQL", emoji: "💸", text: "Backend for a Venmo-inspired app: transaction processing, user authentication and balance management." },
    ],

    skillGroups: [
        { title: "Languages", items: ["Python", "Java", "JavaScript", "SQL", "Swift", "HTML/CSS", "OCaml", "C"] },
        { title: "Cloud & Security", items: ["AWS", "Kubernetes (EKS)", "IAM", "RBAC", "Docker", "Cloudflare Workers"] },
        { title: "Frameworks & Tools", items: ["React", "Git/GitHub", "GitHub Actions", "Argo CD", "Redis", "Supabase", "Postman", "Box2D", "Node.js"] },
    ],

    organizations: ["ColorStack", "Cornell Computer Reuse Association", "Cornell WebDev", "National Society of Black Engineers", "Rewriting The Code", "SEO Career", "Underrepresented Minorities in Computing", "Women in Computing at Cornell", "Archery Club"],
    spokenLanguages: ["Yoruba (fluent)", "Korean (intermediate)", "French (basic)"],
};
