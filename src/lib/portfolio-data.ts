import certElementsOfAi from "@/assets/certs/AI.png";
import certKaggleMl from "@/assets/certs/ML.png";
import certKagglePython from "@/assets/certs/Python.jpg";
import certGuviFullStack from "@/assets/certs/GUVI Certification.png";
import certIntelAppreciate from "@/assets/certs/JIVITHESH A S_AI_APPRECIATE_CERTIFICATE.png";
import certIntelAware from "@/assets/certs/JIVITHESH A S_AI_AWARE_CERTIFICATE.png";
import certDcPythonToolbox from "@/assets/certs/Screenshot 2026-08-26 at 8.32.21 PM.png";
import certDcDataTypes from "@/assets/certs/Screenshot 2026-08-26 at 8.32.35 PM.png";
import certDcIntermediatePython from "@/assets/certs/Screenshot 2026-08-26 at 8.32.46 PM.png";
import certDcPythonFundamentals from "@/assets/certs/Screenshot 2026-08-26 at 8.32.57 PM.png";
import certDcIntroPython from "@/assets/certs/Screenshot 2026-08-26 at 8.33.08 PM.png";
import certDcGitFundamentals from "@/assets/certs/Screenshot 2026-08-26 at 8.33.18 PM.png";
import certDcAdvancedGit from "@/assets/certs/Screenshot 2026-08-26 at 8.33.28 PM.png";
import certDcGithubConcepts from "@/assets/certs/Screenshot 2026-08-26 at 8.33.38 PM.png";
import certDcIntermediateGit from "@/assets/certs/Screenshot 2026-08-26 at 8.36.47 PM.png";
import certDcIntroGit from "@/assets/certs/Screenshot 2026-08-26 at 8.36.58 PM.png";
import certKodeKloudLinux from "@/assets/certs/Screenshot 2026-08-26 at 8.50.15 PM.png";
import certKodeKloudDocker from "@/assets/certs/Screenshot 2026-08-26 at 8.50.27 PM.png";
import certSimplilearnCopilot from "@/assets/certs/simplilearn-copilot-prompt-eng.png";
import certCodtechC from "@/assets/certs/codtech-c-internship.png";
import certIbmIntroAi from "@/assets/certs/ibm-skillsbuild-intro-ai.png";
import certGoogleCloudGenAi from "@/assets/certs/google-cloud-intro-genai.png";
import certIeeeMindSync from "@/assets/certs/ieee-mindsync.png";
import certOpenCvPython from "@/assets/certs/opencv-python-beginners.png";
import certEdutaClaudeAi from "@/assets/certs/eduta-claude-ai.png";
import certHackerRankCss from "@/assets/certs/hackerrank-css-basics.png";
import certGoogleGemini from "@/assets/certs/google-gemini-certified-student.png";
import certMicrosoftCopilot from "@/assets/certs/microsoft-copilot-startups.png";
import certOracleOciAi from "@/assets/certs/oracle-oci-ai-foundations.png";
import achRobofest from "@/assets/certs/robofest-gujarat.png.asset.json";
import { assetUrl } from "@/lib/asset-url";

export const NAV_LINKS = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "achievements", label: "Achievements" },
  { id: "timeline", label: "Timeline" },
  { id: "leetcode", label: "LeetCode" },
  { id: "certifications", label: "Certifications" },
  { id: "contact", label: "Contact" },
];

export const SOCIAL_LINKS = [
  { label: "GitHub", handle: "Jivithesh-2007", href: "https://github.com/Jivithesh-2007/" },
  { label: "LinkedIn", handle: "in/jivithesh", href: "https://www.linkedin.com/in/jivithesh/" },
  { label: "LeetCode", handle: "30aYsYXBXU", href: "https://leetcode.com/u/30aYsYXBXU/" },
  { label: "Email", handle: "jivithesh448@gmail.com", href: "mailto:jivithesh448@gmail.com" },
];

export const STATS = [
  { value: "9.38", label: "CGPA — B.Tech CSE" },
  { value: "3", label: "Internships completed" },
  { value: "10+", label: "Engineering projects" },
  { value: "46", label: "Verified credentials" },
];

/** Horizontal running skill rows — grouped so each marquee row reads coherently. */
export const SKILL_ROWS: { direction: "left" | "right"; items: string[] }[] = [
  {
    direction: "left",
    items: [
      "Python",
      "TypeScript",
      "JavaScript",
      "C",
      "SQL",
      "Data Structures & Algorithms",
      "OOP",
      "Graph Theory",
      "Computer Networks",
      "DBMS",
    ],
  },
  {
    direction: "right",
    items: [
      "PyTorch",
      "scikit-learn",
      "CatBoost",
      "NumPy",
      "Pandas",
      "ONNX Runtime",
      "OpenCV",
      "MediaPipe",
      "RapidOCR",
      "spaCy",
      "MiniLM",
      "Google Gemini API",
      "Ollama",
    ],
  },
  {
    direction: "left",
    items: [
      "React",
      "HTML5",
      "CSS3",
      "Tailwind CSS",
      "Vite",
      "Node.js",
      "Express.js",
      "FastAPI",
      "MongoDB",
      "MySQL",
      "SQLite",
      "REST APIs",
      "Socket.IO",
    ],
  },
];

export type SkillGroup = {
  code: string;
  title: string;
  summary: string;
  items: string[];
};

export const SKILL_GROUPS: SkillGroup[] = [
  {
    code: "01",
    title: "Programming & CS Fundamentals",
    summary: "Core languages and computer science fundamentals across AI, systems, and web builds.",
    items: [
      "Python",
      "TypeScript",
      "JavaScript",
      "C",
      "SQL",
      "Data Structures & Algorithms",
      "OOP",
      "Graph Theory",
    ],
  },
  {
    code: "02",
    title: "AI & Machine Learning",
    summary:
      "Building and evaluating ML pipelines for classification, prediction, and local inference.",
    items: ["PyTorch", "scikit-learn", "CatBoost", "NumPy", "Pandas", "ONNX Runtime", "Matplotlib"],
  },
  {
    code: "03",
    title: "Generative AI & NLP",
    summary: "Document intelligence, semantic retrieval, and language-driven workflows.",
    items: [
      "Generative AI",
      "Google Gemini API",
      "spaCy",
      "MiniLM",
      "Semantic Search",
      "Prompt Engineering",
      "Ollama",
    ],
  },
  {
    code: "04",
    title: "Computer Vision & Robotics",
    summary: "Image processing, gesture recognition, embedded systems, and simulated navigation.",
    items: [
      "OpenCV",
      "MediaPipe",
      "RapidOCR",
      "Embedded Systems",
      "Path Planning",
      "Robot Simulation",
    ],
  },
  {
    code: "05",
    title: "Full-Stack Development",
    summary:
      "Responsive interfaces, backend services, real-time messaging, and persistent storage.",
    items: [
      "React",
      "Node.js",
      "Express.js",
      "FastAPI",
      "MongoDB",
      "MySQL",
      "SQLite",
      "REST APIs",
      "Socket.IO",
    ],
  },
  {
    code: "06",
    title: "Engineering & Tools",
    summary:
      "Desktop integration, version control, containerisation, testing, and simulation tooling.",
    items: ["Git", "GitHub", "Docker", "Electron", "PySide6", "Pytest", "Streamlit"],
  },
];

export const TOOLBELT = [
  "Git",
  "GitHub",
  "Docker",
  "Electron",
  "Monaco Editor",
  "PySide6",
  "Pytest",
  "Streamlit",
  "Plotly",
  "Vite",
  "Tailwind CSS",
  "Postman",
  "Linux",
  "Playwright",
  "ESLint",
  "Prettier",
];

export type Achievement = {
  code: string;
  title: string;
  org: string;
  date: string;
  result: string;
  detail: string;
  tags: string[];
  image?: string;
  highlights: string[];
};

export const ACHIEVEMENTS: Achievement[] = [
  {
    code: "A_01",
    title: "Aurelion 24-Hour Hackathon",
    org: "Karunya University — IEEE Computer Society & KITS ACM Student Chapter",
    date: "Feb 2026",
    result: "Top 12 Finalist",
    detail:
      "Secured a place in the top 12 teams of the 24-Hour Aurelion Hackathon, held as part of the 3-Day AI Innovation Bootcamp powered by ElevenLabs and co-sponsored by featherless.ai.",
    tags: ["AI Innovation", "Hackathon", "24 Hours", "Team Build"],
    highlights: [
      "Top 12 of the 24-Hour Aurelion Hackathon leaderboard.",
      "Part of the 3-Day AI Innovation Bootcamp at Karunya University.",
      "Powered by ElevenLabs, co-sponsored by featherless.ai.",
      "Organised by the IEEE Computer Society and KITS ACM Student Chapter.",
    ],
  },
  {
    code: "A_02",
    title: "RoboFest Gujarat 5.0 Competition",
    org: "Gujarat Council on Science & Technology (GUJCOST), DST — Government of Gujarat",
    date: "Dec 2025",
    result: "Round 2 Winner",
    detail:
      "Advanced as a Round 2 (Level-II Proof of Concept) winner at Senior Level in the category Autonomous Underwater Vehicle Robot, held at the International Automobile Centre of Excellence, Gandhinagar.",
    tags: ["Autonomous Robotics", "AUV", "Proof of Concept", "Senior Level"],
    image: assetUrl(achRobofest.url),
    highlights: [
      "Round 2 (Level-II Proof of Concept) winner at Senior Level.",
      "Category: Autonomous Underwater Vehicle Robot.",
      "Held at the International Automobile Centre of Excellence, Gandhinagar (28–30 Dec 2025).",
      "Organised by GUJCOST, Dept. of Science & Technology, Government of Gujarat.",
      "Team of four, mentored by Dr. S. Jeba Priya, Karunya University.",
    ],
  },
];

export type ProjectCategory = "APPLIED AI" | "AI & ROBOTICS" | "SYSTEMS & TOOLS" | "FULLSTACK";

export type Project = {
  id: string;
  slug: string;
  spec: string;
  category: ProjectCategory;
  title: string;
  tagline: string;
  description: string;
  overview: string;
  highlights: string[];
  role: string;
  status: string;
  stack: string[];
  githubUrl: string | null;
  liveUrl?: string | null;
  videoUrl?: string | null;
};

export const PROJECTS: Project[] = [
  {
    id: "proofai-caselens",
    slug: "proofai-caselens",
    spec: "SPEC_01",
    category: "APPLIED AI",
    title: "ProofAI & CaseLens — Verifiable Analytics",
    tagline: "DATA VERIFICATION AND DOCUMENT EVIDENCE",
    description:
      "Check a sales calculation against the underlying data or trace a document answer back to the page that supports it.",
    overview:
      "A revenue total is hard to trust when the calculation is hidden. ProofAI turns supported questions into explicit operations and checks the result with a second calculation. CaseLens applies the same principle to documents by showing the passages behind an answer.",
    highlights: [
      "Calculates revenue, category rankings and return rates from structured data.",
      "Checks results independently and flags requests such as incompatible currency comparisons.",
      "Separates model predictions from verified calculations.",
      "Locates supporting pages and flags conflicting details across documents.",
    ],
    role: "Analytics pipeline, verification logic and document retrieval",
    status: "Research prototype",
    stack: ["Python", "FastAPI", "CatBoost", "Pandas", "Document retrieval", "Pytest", "Docker"],
    githubUrl: "https://github.com/Jivithesh-2007/proof_agent",
    liveUrl: null,
  },
  {
    id: "screenshotiq",
    slug: "screenshotiq",
    spec: "SPEC_02",
    category: "APPLIED AI",
    title: "ScreenshotIQ — Local Screenshot Search",
    tagline: "ON-DEVICE SEARCH, CHANGE TRACKING AND REMINDERS",
    description:
      "Find a screenshot by what it contains, compare changes across captures and turn saved dates into reminders.",
    overview:
      "A screenshot can hold a deadline, a product price or a task that gets buried in a folder. ScreenshotIQ reads and categorises the contents locally, so users can search by meaning, revisit earlier captures and follow up on saved information.",
    highlights: [
      "Extracts text with OCR and assigns categories with a trained classifier.",
      "Identifies dates, amounts and other useful details in captured text.",
      "Combines keyword search with local sentence embeddings.",
      "Groups related observations over time and suggests reminders for follow-up.",
    ],
    role: "OCR, machine learning, retrieval and desktop integration",
    status: "Desktop prototype",
    stack: [
      "Python",
      "RapidOCR",
      "ONNX Runtime",
      "PySide6",
      "SQLite",
      "scikit-learn",
      "spaCy",
      "MiniLM",
    ],
    githubUrl: null,
    liveUrl: null,
  },
  {
    id: "nivibot",
    slug: "nivibot",
    spec: "SPEC_03",
    category: "AI & ROBOTICS",
    title: "NIVIBOT — Underwater Microplastic Screening",
    tagline: "ENVIRONMENTAL MONITORING WITH UNDERWATER ROBOTICS",
    description:
      "An underwater robot prototype for examining small water samples and flagging particles that may be microplastics.",
    overview:
      "Sampling a small part of a water body can help identify where closer inspection is warranted. NIVIBOT explored how an underwater vehicle could bring particle screening to a sampling location. The prototype focused on local observations, with suspected particles requiring further confirmation.",
    highlights: [
      "Built an underwater prototype for local water monitoring.",
      "Focused on suspected microplastics within a limited sampling area.",
      "Designed a sampling sequence that lets particles settle before image capture.",
      "Planned a repeatable cycle for analysing images, recording results and flushing the chamber.",
    ],
    role: "Underwater robotics and particle-screening workflow",
    status: "Hardware rebuild pending",
    stack: ["Underwater robotics", "Image analysis", "Embedded systems"],
    githubUrl: null,
    liveUrl: null,
  },
  {
    id: "signspeak",
    slug: "signspeak",
    spec: "SPEC_04",
    category: "AI & ROBOTICS",
    title: "SignSpeak — ISL Fingerspelling to Speech",
    tagline: "CAMERA-BASED ASSISTIVE COMMUNICATION",
    description:
      "Turn supported Indian Sign Language fingerspelling gestures into text and read the assembled words aloud.",
    overview:
      "SignSpeak lets a person spell supported letters in front of a camera. The system tracks hand positions, builds words from recognised gestures and speaks the resulting text. The training tools let developers collect examples and evaluate their own gesture classifiers.",
    highlights: [
      "Normalises landmarks from both hands into a consistent feature vector.",
      "Supports recorded training samples and ONNX model inference.",
      "Uses timing controls to avoid accidental repetitions while allowing doubled letters.",
      "Runs speech output separately to keep the camera loop responsive.",
    ],
    role: "Hand tracking, gesture classification and speech integration",
    status: "Accessibility prototype",
    stack: ["Python", "MediaPipe", "OpenCV", "scikit-learn", "ONNX Runtime", "FastAPI", "React"],
    githubUrl: "https://github.com/Jivithesh-2007/SignSpeak",
    liveUrl: null,
  },
  {
    id: "robot-navigation",
    slug: "robot-navigation",
    spec: "SPEC_05",
    category: "AI & ROBOTICS",
    title: "Robot Navigation — Path Planning Simulator",
    tagline: "VISION, MOTION CONTROL AND SIMULATED LIDAR",
    description:
      "Compare four routing algorithms on the same maps and watch a simulated robot replan when an obstacle blocks its path.",
    overview:
      "A robot needs to follow a feasible route even as its surroundings change. This 2D simulator converts map images into traversable grids, plans a route and steers a differential-drive robot along it. Saved benchmarks show the trade-off between path cost and search effort.",
    highlights: [
      "Converts map images into occupancy grids with OpenCV and supports CNN terrain classification.",
      "Compares BFS, Dijkstra, Greedy and A* across three obstacle densities.",
      "Combines simulated LiDAR with trajectory tracking and dynamic replanning.",
      "In 150 paired simulation cases, A* matched Dijkstra’s recorded path cost while expanding 60.6% fewer nodes overall.",
    ],
    role: "Map processing, path planning, motion control and benchmarking",
    status: "Benchmarked simulation",
    stack: ["Python", "PyTorch", "OpenCV", "Pygame", "NumPy", "Matplotlib"],
    githubUrl: "https://github.com/Jivithesh-2007/path_planning",
    liveUrl: null,
  },
  {
    id: "lectureiq",
    slug: "lectureiq",
    spec: "SPEC_06",
    category: "APPLIED AI",
    title: "LectureIQ — Study Kits from Lectures",
    tagline: "LECTURE PROCESSING AND INTERACTIVE REVISION",
    description:
      "Upload a PDF or slide deck, generate a study kit and ask follow-up questions about the material.",
    overview:
      "Students often spend their first revision session reorganising slides. LectureIQ processes uploaded lecture files, generates structured study material and keeps earlier uploads available for later review. Students can ask questions using the generated material as context.",
    highlights: [
      "Accepts PDFs and PowerPoint lecture files.",
      "Uses separate processing paths for PDF documents and parsed slide content.",
      "Provides follow-up chat with study material and conversation history.",
      "Supports guest access, upload history and usage quotas.",
    ],
    role: "Document processing, AI integration and full-stack development",
    status: "Web application prototype",
    stack: ["TypeScript", "React", "Gemini API", "Node.js", "Express", "Multer"],
    githubUrl: "https://github.com/Jivithesh-2007/LectureIQ",
    liveUrl: "https://lecture-iq-beta.vercel.app/",
  },
  {
    id: "netroute",
    slug: "netroute",
    spec: "SPEC_07",
    category: "SYSTEMS & TOOLS",
    title: "NetRoute — Network Failure Simulator",
    tagline: "PACKET ROUTING AND NETWORK RESILIENCE",
    description:
      "Take a router or connection offline in a simulated network and see which routes survive, change or disappear.",
    overview:
      "The shortest route by hop count can differ from the lowest-cost route. NetRoute lets users build or select a network, compare routing strategies and see how the topology responds to failure. It also identifies links and routers whose removal would split the network.",
    highlights: [
      "Visualises BFS and DFS traversal alongside Dijkstra’s weighted routes.",
      "Identifies critical links and routers using graph connectivity analysis.",
      "Simulates node and link failures and compares reachability.",
      "Records timing and traversal metrics for repeatable comparisons.",
    ],
    role: "Routing algorithms, resilience analysis and visualisation",
    status: "Interactive simulator",
    stack: ["Python", "Streamlit", "Plotly", "Graph algorithms", "Pytest"],
    githubUrl: "https://github.com/Jivithesh-2007/Netroute",
    liveUrl: null,
  },
  {
    id: "nexcart",
    slug: "nexcart",
    spec: "SPEC_08",
    category: "FULLSTACK",
    title: "Nexcart — Multi-Vendor Marketplace",
    tagline: "COMMERCE WORKFLOWS FOR BUYERS, SELLERS AND ADMINISTRATORS",
    description:
      "Help buyers check out across sellers while each seller manages inventory, receives order updates and tracks fulfilment.",
    overview:
      "A single shopping cart can contain items from several sellers. Nexcart checks availability, handles payment confirmation and groups order information by seller. Separate dashboards support product management, seller approvals and order tracking.",
    highlights: [
      "Provides distinct buyer, seller and administrator workflows.",
      "Checks inventory before payment and again when creating an order.",
      "Verifies Stripe payment status before reducing stock.",
      "Groups items by seller and sends real-time order notifications.",
    ],
    role: "Marketplace APIs, checkout and role-based dashboards",
    status: "Full-stack application",
    stack: ["React", "Node.js", "MongoDB", "Express", "Stripe", "Socket.IO", "JWT"],
    githubUrl: "https://github.com/Jivithesh-2007/Nexcart",
    liveUrl: null,
  },
  {
    id: "gv-code",
    slug: "gv-code",
    spec: "SPEC_09",
    category: "SYSTEMS & TOOLS",
    title: "GV-Code — Desktop Code Editor",
    tagline: "NATIVE FILE OPERATIONS AND AN INTEGRATED DEVELOPMENT WORKSPACE",
    description:
      "Open a local project, edit several files, run terminal commands and inspect Git status in one desktop workspace.",
    overview:
      "GV-Code brings common development tasks into a single Electron application. It connects the Monaco editor to local files, project settings and terminal sessions through a desktop process and a preload bridge.",
    highlights: [
      "Opens project folders and manages files from an explorer.",
      "Supports multiple editor tabs and syntax highlighting.",
      "Runs terminal sessions in the selected working directory.",
      "Reads Git status and persists settings and recent projects.",
    ],
    role: "Desktop architecture, editor integration and native system APIs",
    status: "Desktop prototype",
    stack: ["Electron", "JavaScript", "Monaco Editor", "Node.js", "IPC", "Git"],
    githubUrl: "https://github.com/Jivithesh-2007/GV-Code",
    liveUrl: null,
  },
  {
    id: "linkedlens",
    slug: "linkedlens",
    spec: "SPEC_10",
    category: "APPLIED AI",
    title: "LinkedLens — Professional Profile Review",
    tagline: "PROFILE ANALYSIS AND CAREER DEVELOPMENT",
    description:
      "Review a LinkedIn profile export, identify missing skills or vague wording and get suggested edits for individual sections.",
    overview:
      "A student applying for internships may struggle to describe what they built or which skills they used. LinkedLens extracts profile text from a PDF, evaluates its sections and suggests clearer wording and learning priorities.",
    highlights: [
      "Extracts text from uploaded LinkedIn PDF exports.",
      "Reviews headlines, experience descriptions, skills and completeness.",
      "Highlights missing keywords and suggests section-specific rewrites.",
      "Turns skill gaps into suggested learning priorities.",
    ],
    role: "PDF extraction, AI-assisted review and results interface",
    status: "Web application prototype",
    stack: ["TypeScript", "React", "Node.js", "Express", "Gemini API", "pdf-parse"],
    githubUrl: "https://github.com/Jivithesh-2007/LinkedLens",
    liveUrl: null,
  },
  {
    id: "jaron",
    slug: "jaron",
    spec: "SPEC_11",
    category: "APPLIED AI",
    title: "JARON — Voice-Controlled macOS AI Assistant",
    tagline: "LOCAL VOICE AI ASSISTANT WITH A FLOATING 3D AVATAR",
    description:
      "Ask questions aloud or trigger Mac actions through a floating 3D avatar powered by local speech models and Ollama.",
    overview:
      "JARON is a voice-controlled personal AI assistant for macOS featuring an animated SwiftUI and SceneKit floating 3D avatar. It runs Silero VAD and Whisper Base English locally for speech detection and transcription, routes conversations through Ollama (Qwen3 4B Instruct) over LiveKit, synthesizes speech with Kokoro while driving jaw movement from playback volume, and stores explicit personal notes in SQLite.",
    highlights: [
      "Animated SwiftUI and SceneKit floating 3D avatar with wake-word ('Hey JARON'), continuous listen, and mute modes.",
      "Local speech and LLM pipeline using Silero VAD, Whisper Base English, Kokoro TTS, and Ollama (Qwen3 4B Instruct) over LiveKit.",
      "Immediate app and folder launching with one-time confirmation for uncertain matches, folder creation, volume changes, and searches.",
      "Explicit SQLite memory commands (/remember, /memories, /forget) backed by unit, room, and voice test suites.",
    ],
    role: "macOS 3D avatar UI, local speech pipeline and agent integration",
    status: "macOS prototype",
    stack: ["SwiftUI", "Python", "Ollama", "SceneKit", "LiveKit", "Whisper", "Kokoro", "SQLite"],
    githubUrl: null,
    liveUrl: null,
  },
];

export type TimelineEntry = {
  kind: "WORK" | "EDUCATION";
  period: string;
  role: string;
  org: string;
  location: string;
  summary: string;
  points: string[];
};

export const TIMELINE: TimelineEntry[] = [
  {
    kind: "WORK",
    period: "Nov 2025 – Jan 2026",
    role: "Internship Trainee",
    org: "Codec Technologies India",
    location: "Coimbatore, TN (Remote)",
    summary:
      "Serving as a Full Stack Development Intern focusing on real-world web application development.",
    points: [
      "Gaining hands-on experience with HTML, CSS, JavaScript, React.js, Node.js, and databases.",
      "Enhancing skills in frontend design, backend logic, API integration, and project deployment.",
      "Collaborating with a dynamic team in a startup environment to deliver innovative solutions.",
    ],
  },
  {
    kind: "WORK",
    period: "Sep 2025 – Oct 2025",
    role: "Internship Trainee",
    org: "CODTECH IT SOLUTIONS",
    location: "Coimbatore, TN (Remote)",
    summary:
      "Developed engaging front-end interfaces using HTML, CSS, and JavaScript to enhance user experience.",
    points: [
      "Assisted in building backend logic and integrating APIs to support application functionality.",
      "Gained hands-on experience with project structure, version control, and deployment processes.",
      "Collaborated with team members to understand and implement real-world software workflows.",
    ],
  },
  {
    kind: "WORK",
    period: "2025 – Present",
    role: "Trainee",
    org: "IT Training Hub – Karunya University",
    location: "Coimbatore, Tamil Nadu",
    summary: "Enrolled in the IT Training Hub program at Karunya University.",
    points: [
      "Developing industry-relevant technical skills through structured training and hands-on lab sessions.",
      "Working on real-world problem statements with guidance from experienced faculty and mentors.",
    ],
  },
  {
    kind: "EDUCATION",
    period: "Jun 2025 – Jun 2029",
    role: "B.Tech – Computer Science & Engineering",
    org: "Karunya University",
    location: "Coimbatore, Tamil Nadu",
    summary:
      "Undergraduate student in Computer Science and Engineering, driven by a passion for software development and emerging technologies.",
    points: [
      "Academic Performance: Outstanding CGPA of 9.38.",
      "Proactively learning full-stack paradigms, software logic flow, and system programming.",
    ],
  },
];

export type Certification = {
  issuer: string;
  title: string;
  date: string;
  id?: string;
  group: "AI & GenAI" | "Python & Data Science" | "DataCamp" | "Google & Cloud" | "Git & Frontend";
  image?: string;
};

const CERT_IMAGES: Record<string, string> = {
  "UNIVERSITY OF HELSINKI|Introduction to Artificial Intelligence": certElementsOfAi,
  "KAGGLE|Intro To Machine Learning": certKaggleMl,
  "KAGGLE|Python": certKagglePython,
  "GUVI|Full-Stack Developer Roadmap": certGuviFullStack,
  "INTEL|AI APPRECIATE": certIntelAppreciate,
  "INTEL|AI AWARE": certIntelAware,
  "DATACAMP|Python Toolbox": certDcPythonToolbox,
  "DATACAMP|Data Types in Python": certDcDataTypes,
  "DATACAMP|Intermediate Python for Developers": certDcIntermediatePython,
  "DATACAMP|Python Programming Fundamentals": certDcPythonFundamentals,
  "DATACAMP|Introduction to Python for Developers": certDcIntroPython,
  "DATACAMP|Git Fundamentals": certDcGitFundamentals,
  "DATACAMP|Advanced Git": certDcAdvancedGit,
  "DATACAMP|Introduction to GitHub Concepts": certDcGithubConcepts,
  "DATACAMP|Intermediate Git": certDcIntermediateGit,
  "DATACAMP|Introduction to Git": certDcIntroGit,
  "KODEKLOUD|Crash Course: Linux For Absolute Beginners": certKodeKloudLinux,
  "KODEKLOUD|Crash Course: Docker For Absolute Beginners": certKodeKloudDocker,
  "SIMPLILEARN|Introduction to Prompt Engineering with GitHub Copilot": certSimplilearnCopilot,
  "CODTECH IT SOLUTIONS|Internship On C Programming": certCodtechC,
  "IBM SKILLSBUILD|Introduction to Artificial Intelligence": certIbmIntroAi,
  "GOOGLE CLOUD SKILLS BOOST|Introduction To Generative AI": certGoogleCloudGenAi,
  "IEEE COMPUTER SOCIETY|MindSync": certIeeeMindSync,
  "OPENCV UNIVERSITY|Python For Beginners": certOpenCvPython,
  "EDUTA.ORG|Claude AI for Beginners: A Simple Guide to Getting Started": certEdutaClaudeAi,
  "HACKERRANK|CSS Basics": certHackerRankCss,
  "GOOGLE|Gemini Certified Student": certGoogleGemini,
  "MICROSOFT|Introduction to Copilot for Startups": certMicrosoftCopilot,
  "ORACLE|Oracle Cloud Infrastructure 2025 Certified AI Foundations Associate": certOracleOciAi,
};

const CERTIFICATION_LIST: Certification[] = [
  {
    issuer: "KODEKLOUD",
    title: "Crash Course: Linux For Absolute Beginners",
    date: "JUL 2026",
    id: "3f0f0d74-b7c2-4b6f-bfce-5f8df8aee86f",
    group: "Git & Frontend",
  },
  {
    issuer: "KODEKLOUD",
    title: "Crash Course: Docker For Absolute Beginners",
    date: "JUL 2026",
    id: "056b049d-ef0f-4dd1-910c-a93d22eec393",
    group: "Google & Cloud",
  },
  {
    issuer: "IBM SKILLSBUILD",
    title: "Introduction to Data Concepts",
    date: "JUL 2026",
    id: "ALM-COURSE_4058922",
    group: "Python & Data Science",
  },
  {
    issuer: "GUVI",
    title: "Full-Stack Developer Roadmap",
    date: "JUN 2026",
    group: "Git & Frontend",
  },
  {
    issuer: "IBM SKILLSBUILD",
    title: "Introduction to Artificial Intelligence",
    date: "JUN 2026",
    id: "ALM-COURSE_4058918",
    group: "AI & GenAI",
  },
  {
    issuer: "EDUTA.ORG",
    title: "Claude AI for Beginners: A Simple Guide to Getting Started",
    date: "JUN 2026",
    group: "AI & GenAI",
  },
  { issuer: "IBM", title: "Web Development Basics", date: "MAY 2026", group: "Git & Frontend" },
  { issuer: "ANTHROPIC", title: "Claude 101", date: "MAY 2026", group: "AI & GenAI" },
  {
    issuer: "GOOGLE",
    title: "Google Cloud Digital Leader",
    date: "MAY 2026",
    id: "f9a12b30f3e34ab4811be974b497f8b7",
    group: "Google & Cloud",
  },
  { issuer: "CAREER CRAFT ACADEMY", title: "Cyberops", date: "MAR 2026", group: "Git & Frontend" },
  {
    issuer: "RED HAT",
    title: "Red Hat System Administration",
    date: "MAR 2026",
    group: "Git & Frontend",
  },
  { issuer: "DATACAMP", title: "Python Toolbox", date: "JAN 2026", group: "DataCamp" },
  { issuer: "DATACAMP", title: "Data Types in Python", date: "JAN 2026", group: "DataCamp" },
  {
    issuer: "DATACAMP",
    title: "Intermediate Python for Developers",
    date: "JAN 2026",
    group: "DataCamp",
  },
  {
    issuer: "DATACAMP",
    title: "Python Programming Fundamentals",
    date: "JAN 2026",
    group: "DataCamp",
  },
  {
    issuer: "DATACAMP",
    title: "Introduction to Python for Developers",
    date: "JAN 2026",
    group: "DataCamp",
  },
  { issuer: "DATACAMP", title: "Git Fundamentals", date: "JAN 2026", group: "DataCamp" },
  { issuer: "DATACAMP", title: "Advanced Git", date: "JAN 2026", group: "DataCamp" },
  {
    issuer: "DATACAMP",
    title: "Introduction to GitHub Concepts",
    date: "JAN 2026",
    group: "DataCamp",
  },
  { issuer: "DATACAMP", title: "Intermediate Git", date: "JAN 2026", group: "DataCamp" },
  { issuer: "DATACAMP", title: "Introduction to Git", date: "JAN 2026", group: "DataCamp" },
  {
    issuer: "MATLAB@UCL",
    title: "MATLAB Onramp",
    date: "JAN 2026",
    group: "Python & Data Science",
  },
  {
    issuer: "GOVERNMENT OF GUJARAT",
    title: "RoboFest Gujarat 5.0 – Ideation & Proof of Concept",
    date: "DEC 2025",
    group: "AI & GenAI",
  },
  {
    issuer: "SIMPLILEARN",
    title: "Python For Beginners",
    date: "JAN 2026",
    group: "Python & Data Science",
  },
  {
    issuer: "GOOGLE",
    title: "Gemini Certified Student",
    date: "DEC 2025",
    group: "Google & Cloud",
  },
  {
    issuer: "SIMPLILEARN",
    title: "Introduction To Generative AI Studio",
    date: "DEC 2025",
    group: "AI & GenAI",
  },
  {
    issuer: "SIMPLILEARN",
    title: "Introduction to Prompt Engineering with GitHub Copilot",
    date: "DEC 2025",
    group: "AI & GenAI",
  },
  { issuer: "IEEE COMPUTER SOCIETY", title: "MindSync", date: "SEP 2025", group: "AI & GenAI" },
  { issuer: "CISCO", title: "Introduction To Modern AI", date: "NOV 2025", group: "AI & GenAI" },
  {
    issuer: "CISCO",
    title: "Python Essentials 1",
    date: "NOV 2025",
    group: "Python & Data Science",
  },
  { issuer: "CISCO", title: "Javascript Essentials 1", date: "NOV 2025", group: "Git & Frontend" },
  {
    issuer: "MICROSOFT",
    title: "Introduction To Prompt Engineering Using Copilot",
    date: "OCT 2025",
    group: "AI & GenAI",
  },
  {
    issuer: "GOOGLE CLOUD SKILLS BOOST",
    title: "Introduction To Generative AI Studio",
    date: "OCT 2025",
    group: "Google & Cloud",
  },
  {
    issuer: "CODTECH IT SOLUTIONS",
    title: "Internship On C Programming",
    date: "OCT 2025",
    group: "Git & Frontend",
  },
  {
    issuer: "GOOGLE CLOUD SKILLS BOOST",
    title: "Gemini Art Forge",
    date: "OCT 2025",
    group: "Google & Cloud",
  },
  {
    issuer: "CSE KARUNYA",
    title: "Digital Campus 2.0 Hacksprint",
    date: "OCT 2025",
    id: "G-K_Hacks_2025_1352",
    group: "Git & Frontend",
  },
  { issuer: "HACKERRANK", title: "CSS Basics", date: "OCT 2025", group: "Git & Frontend" },
  {
    issuer: "MICROSOFT",
    title: "Introduction to Copilot for Startups",
    date: "OCT 2025",
    group: "AI & GenAI",
  },
  {
    issuer: "GOOGLE CLOUD SKILLS BOOST",
    title: "Introduction To Generative AI",
    date: "OCT 2025",
    group: "Google & Cloud",
  },
  {
    issuer: "SIMPLILEARN",
    title: "C Programming Basics",
    date: "OCT 2025",
    group: "Git & Frontend",
  },
  {
    issuer: "OPENCV UNIVERSITY",
    title: "OpenCV Bootcamp",
    date: "OCT 2025",
    group: "Python & Data Science",
  },
  {
    issuer: "OPENCV UNIVERSITY",
    title: "Python For Beginners",
    date: "OCT 2025",
    group: "Python & Data Science",
  },
  { issuer: "INTEL", title: "AI APPRECIATE", date: "OCT 2025", group: "AI & GenAI" },
  { issuer: "INTEL", title: "AI AWARE", date: "OCT 2025", group: "AI & GenAI" },
  { issuer: "CISCO", title: "CSS Essentials", date: "SEP 2025", group: "Git & Frontend" },
  { issuer: "CISCO", title: "HTML Essentials", date: "SEP 2025", group: "Git & Frontend" },
  {
    issuer: "UNIVERSITY OF HELSINKI",
    title: "Introduction to Artificial Intelligence",
    date: "AUG 2025",
    group: "AI & GenAI",
  },
  { issuer: "KAGGLE", title: "Python", date: "AUG 2025", group: "Python & Data Science" },
  {
    issuer: "KAGGLE",
    title: "Intro To Programming",
    date: "AUG 2025",
    group: "Python & Data Science",
  },
  {
    issuer: "KAGGLE",
    title: "Intro To Machine Learning",
    date: "AUG 2025",
    group: "Python & Data Science",
  },
  {
    issuer: "ORACLE",
    title: "Oracle Cloud Infrastructure 2025 Certified AI Foundations Associate",
    date: "AUG 2025",
    group: "Google & Cloud",
  },
];

/** Certificates with a scan attached float to the front of the grid. */
export const CERTIFICATIONS: Certification[] = CERTIFICATION_LIST.map((c) => {
  const image = CERT_IMAGES[`${c.issuer}|${c.title}`];
  return image ? { ...c, image } : c;
});

export const FEATURED_CERTIFICATIONS = CERTIFICATIONS.filter((c) => c.image);
export const OTHER_CERTIFICATIONS = CERTIFICATIONS.filter((c) => !c.image);
