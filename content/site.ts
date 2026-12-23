// ─────────────────────────────────────────────────────────────
//  Professional content. The resume (public/resume.pdf) is the
//  source of truth: every `src` below names the resume section
//  that supports the claim, and the "Sources" switch in the header
//  prints it on the page. Details that come from a project's public
//  repository say so. See PORTFOLIO_CONTENT_SOURCE.md.
// ─────────────────────────────────────────────────────────────

export const site = {
  url: "https://www.prakarsh.tech", // the address the domain redirects to; canonical links and the sitemap must match it
  name: "Prakarsh Goel",
  description:
    "Prakarsh Goel is a QA intern on reinforcement learning at Arcfront and a Computer Science (Data Science) student at Bennett University. Projects in RL, scam detection and forecasting.",
  city: "Bengaluru, India",
  timezone: "Asia/Kolkata",
  email: "prakarshgoel1575@gmail.com",
  resume: "/resume.pdf",
  github: "pg1575",
  medium: "prakarshgoel1575",
  leetcode: "pg1575",
};

export const links = {
  linkedin: { name: "LinkedIn", href: "https://www.linkedin.com/in/prakarshgoel1575/" },
  github: { name: "GitHub", href: "https://github.com/pg1575" },
  others: [
    { name: "Medium", href: "https://medium.com/@prakarshgoel1575" },
    { name: "LeetCode", href: "https://leetcode.com/u/pg1575/" },
    { name: "YouTube", href: "https://www.youtube.com/@PrakarshGoel" },
    { name: "X", href: "https://x.com/pg_1575" },
    { name: "Instagram", href: "https://www.instagram.com/pg_1575/" },
  ],
};

export const quote =
  "I put “Data Science” and “QA” on everything because I like building models and then trying very hard to break them.";

export const education = {
  school: "Bennett University",
  logo: "/logos/bennett.png",
  degree: "Bachelor of Technology in Computer Science and Engineering (Data Science)",
  short: "B.Tech, Computer Science and Engineering (Data Science)",
  years: "2023 – 2027",
  place: "Greater Noida, UP",
  cgpa: "7.66 / 10",
  coursework: ["Machine Learning", "Time Series Analysis", "Data Mining", "Big Data Analytics", "Algorithms", "DBMS"],
  src: "Resume, Education",
};

export type Job = {
  id: string;
  company: string;
  formerly?: string;
  logo?: string;
  logoDark?: boolean;
  role: string;
  mode: string;
  period: string;
  start: string; // YYYY-MM
  end?: string; // omit when current
  points: { lead: string; body: string }[];
  uses: string[];
  src: string;
};

export const experience: Job[] = [
  {
    id: "arcfront",
    company: "Arcfront",
    formerly: "formerly Evaratus, Scaler AI Labs",
    logo: "/logos/arcfront.png",
    logoDark: true,
    role: "QA Intern, Reinforcement Learning",
    mode: "Bengaluru, India, onsite",
    period: "Oct 2026 – Present",
    start: "2026-10",
    points: [
      { lead: "Validate", body: "RL tasks for the MTS team, checking task specs, expected outputs and grading logic." },
      { lead: "Stress-test", body: "RL environments with edge-case and adversarial inputs to find reward hacks and failure modes." },
      { lead: "Automate", body: "browser checks with Selenium and Python, and run environments in Docker so bugs reproduce." },
    ],
    uses: ["Selenium", "Python", "Docker"],
    src: "Resume, Experience: Arcfront",
  },
  {
    id: "climetrix",
    company: "Climetrix",
    role: "Finance Operations",
    mode: "Freelance, remote",
    period: "Jun 2024 – Present",
    start: "2024-06",
    points: [{ lead: "Maintain", body: "financial records and manage accounts payable and receivable, with organised tracking and reporting." }],
    uses: [],
    src: "Resume, Experience: Climetrix",
  },
  {
    id: "chegg",
    company: "Chegg",
    logo: "/logos/chegg.png",
    role: "Managed Network Expert, Statistics and Probability",
    mode: "Remote",
    period: "Feb 2024 – Mar 2026",
    start: "2024-02",
    end: "2026-03",
    points: [{ lead: "Solved", body: "advanced statistics and probability problems, with structured, step-by-step solutions." }],
    uses: ["Statistics"],
    src: "Resume, Experience: Chegg",
  },
];

export type Shot = { src: string; alt: string; caption: string; w: number; h: number; video?: string };
export type Project = {
  slug: string;
  kind: "Research" | "Project";
  title: string;
  fullTitle?: string;
  year: string;
  status?: string;
  area: string;
  line: string; // one sentence, used on cards
  hook?: string; // a second line for the home page, when there is something worth adding
  role: string;
  stack: string[];
  figure?: { value: string; label: string };
  results?: { value: string; label: string }[];
  sections: { heading: string; body: string[]; src: string }[];
  repo?: string;
  shots?: Shot[];
  src: string;
};

export const projects: Project[] = [
  {
    slug: "flappybird-rl",
    kind: "Project",
    title: "FlappyBird RL",
    year: "2026",
    area: "Reinforcement learning",
    line: "An agent that learned Flappy Bird, fell apart when the pipes sped up, and was rebuilt to handle it.",
    role: "Rebuilt the agent, the engine and the tests",
    stack: ["Python", "PyTorch", "Gymnasium", "NumPy", "Pygame", "pytest", "GitHub Actions"],
    figure: { value: "1,000", label: "pipes, the test cap, reached in every unseen-seed game on Easy and Normal" },
    results: [
      { value: "20 of 20", label: "games reach the 1,000-pipe cap on Easy, and again on Normal, using seeds the agent never saw" },
      { value: "848", label: "average pipes on Hard, up from 113\u2060–\u2060460 before the speed input and domain randomisation" },
      { value: "51", label: "pytest tests, run by GitHub Actions" },
      { value: "12×", label: "faster training after a thread fix" },
    ],
    sections: [
      {
        heading: "How it learns",
        body: ["The rebuild uses a Double Dueling DQN with 3-step returns. Prioritised replay runs on a custom sum-tree, so the agent revisits the moments it got most wrong."],
        src: "Resume, Projects: FlappyBird RL",
      },
      {
        heading: "What broke",
        body: [
          "The best early agent was perfect on Normal but averaged only 113\u2060–\u2060460 pipes on Hard. It had no way to see how fast the pipes were moving.",
          "Training also peaked and then got worse. With uniform replay, one run fell from 1,000 pipes to 14.",
        ],
        src: "Resume, Projects: FlappyBird RL. Replay collapse: repository README",
      },
      {
        heading: "What fixed it",
        body: ["Pipe speed became an input, and every training episode drew a new world. That lifted Hard to an average of 848 pipes. Insane, with an average of 37, is still unsolved."],
        src: "Resume, Projects: FlappyBird RL. Insane result: repository README",
      },
      {
        heading: "The engine",
        body: ["The game engine is separate from the graphics and simulates about one million frames a second. All 51 tests run in GitHub Actions on every push."],
        src: "Resume, Projects: FlappyBird RL. CI trigger: repository workflow",
      },
    ],
    repo: "https://github.com/pg1575/flappy-bird",
    shots: [
      { src: "/work/flappybird/watch.webp", video: "/work/flappybird/watch.mp4", w: 640, h: 490, alt: "Watch AI mode: the agent flying through pipes beside a live panel of its neural network, inputs and decisions", caption: "Watch AI shows the network, its inputs and each flap-or-glide decision as it happens." },
      { src: "/work/flappybird/train.webp", w: 1176, h: 900, alt: "Train AI mode: the game beside live charts of score, loss and test score", caption: "Train AI starts a blank agent and charts its progress." },
      { src: "/work/flappybird/versus.webp", w: 1176, h: 900, alt: "Human versus AI mode: a split screen with identical pipes on both sides", caption: "Human vs AI gives both players the same pipes." },
      { src: "/work/flappybird/menu.webp", w: 1176, h: 900, alt: "The game’s main menu with play, watch, train and versus modes", caption: "The main menu." },
    ],
    src: "Resume, Projects: FlappyBird RL",
  },
  {
    slug: "scamshield-ai",
    kind: "Research",
    title: "ScamShield AI",
    fullTitle: "ScamShield AI: Transformer–RAG Framework for SMS Scam Detection",
    year: "2026",
    status: "Paper under review",
    area: "NLP and security",
    line: "Reads a text message, decides whether it is a scam, names the type, and explains what to do next.",
    role: "Research with Prof. Sanchit Tyagi",
    stack: ["Transformers", "RAG", "NLP"],
    figure: { value: "96.4%", label: "accuracy with the Dual-Head Shared-Encoder model" },
    results: [
      { value: "96.4%", label: "accuracy" },
      { value: "91.2%", label: "macro-F1" },
      { value: "97.8%", label: "F1 on phishing URLs" },
    ],
    sections: [
      {
        heading: "What it does",
        body: ["ScamShield detects scam messages, sorts them into eight classes, scores the URLs they contain for phishing, and gives safety guidance that explains itself."],
        src: "Resume, Research Experience: ScamShield AI",
      },
      {
        heading: "How it is built",
        body: ["The reported results come from a Dual-Head Shared-Encoder: one encoder feeding two output heads. The framework pairs it with retrieval-augmented generation (RAG)."],
        src: "Resume, Research Experience: ScamShield AI",
      },
    ],
    src: "Resume, Research Experience: ScamShield AI",
  },
  {
    slug: "mindscope",
    kind: "Project",
    title: "MindScope",
    year: "2026",
    status: "Capstone",
    area: "Data analytics",
    line: "A student well-being web app. I built the Python data pipeline and the Insights page.",
    role: "Data pipeline and Insights page, in a team of three",
    stack: ["Python", "Pandas", "Next.js", "TypeScript", "MongoDB", "Chart.js"],
    hook: "19 of the 20 factors in the data track stress suspiciously well. The page says so.",
    sections: [
      {
        heading: "The app",
        body: ["Students check in on their well-being and stress, keep a private mood journal, and explore what a public student-stress dataset shows. It supports self-reflection and does not diagnose anything."],
        src: "Repository README, section 1",
      },
      {
        heading: "My part",
        body: ["I built the Python data pipeline and the Insights page. The page has six interactive charts, each with an explanation, its limitations and a data table."],
        src: "Resume, Projects: MindScope. Chart details: repository README",
      },
      {
        heading: "The awkward finding",
        body: ["19 of the 20 factors correlate with stress at |r| ≥ 0.5, which is unusually uniform for survey data. So the app presents the patterns as illustrations, not as estimates for real students."],
        src: "Repository README, section 20",
      },
      {
        heading: "The team",
        body: ["Built with Geetesh Dalal (lead development) and Mehul Kataria (testing), supervised by Dr. Nisha Ahuja."],
        src: "Repository README, section 19",
      },
    ],
    repo: "https://github.com/pg1575/MindScope",
    shots: [
      { src: "/work/mindscope/insights.webp", w: 1366, h: 860, alt: "MindScope’s Insights page: a bar chart of how each factor moves with stress level", caption: "The Insights page, which I built." },
      { src: "/work/mindscope/landing.webp", w: 1366, h: 860, alt: "MindScope’s landing page asking “How are you, really?”", caption: "The landing page, built by the team." },
      { src: "/work/mindscope/dashboard.webp", w: 1024, h: 1762, alt: "MindScope’s dashboard with a demo account’s mood trend, check-ins and calendar", caption: "The top of the student dashboard with a demo account, built by the team." },
    ],
    src: "Resume, Projects: MindScope. Data caveat: repository README",
  },
  {
    slug: "groundwater-forecasting",
    kind: "Research",
    title: "Groundwater, Italy",
    fullTitle: "Advanced Forecasting of Groundwater Levels in Italy",
    year: "2025",
    status: "Paper under review",
    area: "Time-series forecasting",
    line: "Five forecasting models, one question: which should you trust with groundwater?",
    role: "Research with Dr. Manoj Kumar",
    stack: ["ARIMA", "Prophet", "LSTM", "XGBoost", "GARCH"],
    sections: [
      {
        heading: "The work",
        body: ["I implemented ARIMA, Prophet, LSTM, XGBoost and GARCH to forecast groundwater time-series data."],
        src: "Resume, Research Experience: Groundwater",
      },
      {
        heading: "The comparison",
        body: ["Each model was compared on RMSE and MAE, with groundwater management and climate-risk analysis in mind."],
        src: "Resume, Research Experience: Groundwater",
      },
    ],
    src: "Resume, Research Experience: Groundwater",
  },
  {
    slug: "virtual-assistant",
    kind: "Project",
    title: "Virtual Assistant",
    year: "2025",
    area: "Voice automation",
    line: "A Mac you can talk to: apps, Bluetooth, files and live weather, controlled by voice.",
    role: "Group project",
    stack: ["Python", "Speech Recognition", "Generative AI", "WeatherAPI", "AppleScript"],
    sections: [
      {
        heading: "What it does",
        body: ["A voice-controlled macOS automation toolkit in Python. It opens and closes apps, switches Bluetooth, manages files, and reports live weather and air quality."],
        src: "Resume, Projects: Virtual Assistant",
      },
      {
        heading: "The team",
        body: ["Built with Vedant Singh Bedi and Harsh Modi."],
        src: "Repository README",
      },
    ],
    repo: "https://github.com/pg1575/Virtual-Assistant",
    src: "Resume, Projects: Virtual Assistant",
  },
];

// Exactly the resume's Technical Skills section. `where` lists places the resume, or a project's
// public repository, shows the skill in use. Skills without it are listed as plain text.
type Skill = { name: string; where?: string[] };
export const skills: { group: string; items: Skill[] }[] = [
  {
    group: "Languages",
    items: [
      { name: "Python", where: ["arcfront", "mindscope", "flappybird-rl", "virtual-assistant"] },
      { name: "SQL" },
      { name: "C++" },
      { name: "TypeScript", where: ["mindscope"] },
    ],
  },
  {
    group: "Data science",
    items: [
      { name: "Statistics", where: ["chegg"] },
      { name: "Hypothesis Testing" },
      { name: "Regression" },
      { name: "EDA", where: ["mindscope"] },
      { name: "Predictive Modeling", where: ["groundwater-forecasting"] },
      { name: "Time Series Forecasting", where: ["groundwater-forecasting"] },
    ],
  },
  {
    group: "Machine learning",
    items: [
      { name: "Reinforcement Learning", where: ["arcfront", "flappybird-rl"] },
      { name: "DQN", where: ["flappybird-rl"] },
      { name: "Deep Learning", where: ["flappybird-rl", "scamshield-ai", "groundwater-forecasting"] },
      { name: "Neural Networks", where: ["flappybird-rl", "scamshield-ai", "groundwater-forecasting"] },
      { name: "Transformers", where: ["scamshield-ai"] },
      { name: "NLP", where: ["scamshield-ai"] },
      { name: "RAG", where: ["scamshield-ai"] },
    ],
  },
  {
    group: "QA and testing",
    items: [
      { name: "Test Automation", where: ["arcfront", "flappybird-rl"] },
      { name: "pytest", where: ["flappybird-rl"] },
      { name: "Selenium", where: ["arcfront"] },
      { name: "CI (GitHub Actions)", where: ["flappybird-rl"] },
      { name: "RL Task Validation", where: ["arcfront"] },
      { name: "Edge-Case Analysis", where: ["arcfront"] },
    ],
  },
  {
    group: "Libraries and tools",
    items: [
      { name: "PyTorch", where: ["flappybird-rl"] },
      { name: "Gymnasium", where: ["flappybird-rl"] },
      { name: "Pandas", where: ["mindscope"] },
      { name: "NumPy", where: ["flappybird-rl", "mindscope"] },
      { name: "SciPy" },
      { name: "Matplotlib", where: ["mindscope"] },
      { name: "Seaborn" },
      { name: "Next.js", where: ["mindscope"] },
      { name: "Docker", where: ["arcfront"] },
      { name: "Git" },
    ],
  },
];

// The certifications named on the resume, matched to their entries in certs.ts by credential ID.
export const resumeCertIds = ["3NPJENH98IS1", "RAIXOJSXZG62", "81EM85PBRH71", "X2XPHQF2BGVP", "w4vIgwUBS3iK81YM1IzEYw", "IYDZOHWG26UE"];
