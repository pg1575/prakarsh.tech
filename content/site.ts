// ─────────────────────────────────────────────────────────────
//  Everything on the site comes from this file.
//  Edit text, links and toggles here — no need to touch components.
// ─────────────────────────────────────────────────────────────

export const site = {
  url: "https://prakarsh.tech",
  name: "Prakarsh Goel",
  short: "pg",
  role: "Data Science student",
  tagline: "QA, AI/ML, and building things that actually work.",
  bio: "I’m a Data Science student at Bennett University who enjoys breaking software, building projects, and exploring how AI can solve real-world problems. From reinforcement learning to scam detection, I like working on things that go beyond just looking good on a resume.",
  aside:
    "Currently teaching agents to play games and teaching myself to find the bugs before they find users.",
  education: {
    school: "Bennett University",
    logo: "/logos/bennett.png",
    degree: "B.Tech, Data Science",
    years: "2023 – 2027",
    place: "Greater Noida, UP",
    status: "Semester 7 of 8",
    // Key courses from the university course plan, shown on /work.
    coursework: [
      {
        group: "AI & machine learning",
        courses: ["Artificial Intelligence & Machine Learning", "Applications of AI", "Soft Computing", "AI and Society"],
      },
      {
        group: "Data & analytics",
        courses: [
          "Data Mining & Predictive Modelling",
          "Time Series Analysis",
          "Big Data Analytics & Business Intelligence",
          "Business Intelligence & Analytics (NPTEL)",
          "Advanced Database Management Systems",
        ],
      },
      {
        group: "Computer science",
        courses: [
          "Design & Analysis of Algorithms",
          "Competitive Programming",
          "High Performance Computing",
          "Operating Systems",
          "Computer Networks",
          "Automata Theory & Computability",
        ],
      },
      {
        group: "Maths & research",
        courses: ["Linear Algebra & Differential Equations", "Discrete Mathematical Structures", "Undergraduate Research in CSE"],
      },
    ],
    // Courses running this semester get a live dot.
    current: ["Advanced Database Management Systems"],
    capstone: { name: "MindScope", note: "A student well-being platform, built this semester as a team of three. I owned the data pipeline and the Insights page.", href: "/projects#mindscope" },
  },
  focus: [
    "QA at Arcfront — getting better at testing, debugging and finding edge cases in RL environments.",
    "Building AI/ML projects: a DQN agent that plays FlappyBird and a Transformer–RAG system that catches SMS scams.",
    "Two research papers under review: AI-based scam detection and groundwater time-series forecasting.",
    "Third paper in progress: how far a daily mood chart can be trusted.",
    "Final-year capstone: MindScope, a student well-being platform. I built its data pipeline and Insights page.",
  ],
  location: {
    city: "Electronic City, Bengaluru",
    coords: "12.85° N, 77.66° E",
    timezone: "Asia/Kolkata",
  },
  contact: {
    email: "prakarshgoel1575@gmail.com",
    whatsapp: "+91 63630 40595",
    whatsappLink: "https://wa.me/916363040595",
  },
  resume: "/resume.pdf",
  github: "pg1575",
  medium: "prakarshgoel1575",
};

// Primary socials get large cards; the rest render as a compact list.
export const socials = {
  primary: [
    {
      name: "LinkedIn",
      handle: "prakarshgoel1575",
      href: "https://www.linkedin.com/in/prakarshgoel1575/",
      note: "The professional version of me. Same jokes, fewer of them.",
    },
    {
      name: "GitHub",
      handle: "pg1575",
      href: "https://github.com/pg1575",
      note: "Where the code lives, trains, and occasionally converges.",
    },
  ],
  secondary: [
    { name: "Medium", handle: "@prakarshgoel1575", href: "https://medium.com/@prakarshgoel1575" },
    { name: "YouTube", handle: "@PrakarshGoel", href: "https://www.youtube.com/@PrakarshGoel" },
    { name: "X", handle: "@pg_1575", href: "https://x.com/pg_1575" },
    // Set `show: true` once your Instagram fits the portfolio look.
    { name: "Instagram", handle: "@pg_1575", href: "https://www.instagram.com/pg_1575/" },
  ],
};

export type Experience = {
  company: string;
  logo?: string; // path in /public/logos — falls back to a monogram
  logoDark?: boolean; // true for a light mark that sits on the dark tile
  formerly?: string;
  role: string;
  type: string; // shown in the square badge, e.g. INTERN
  current?: boolean;
  period: string;
  mode?: string;
  tech: string[]; // names must match keys in components/tech.tsx for icons
  points: { title: string; body: string; tags?: string[] }[];
};

export const experience: Experience[] = [
  {
    company: "Arcfront",
    formerly: "Evaratus · Scaler AI Labs",
    logo: "/logos/arcfront.png",
    logoDark: true,
    role: "QA Intern",
    type: "Intern",
    current: true,
    period: "Oct 2026 – Ongoing",
    mode: "Onsite · Bengaluru",
    tech: ["Foundry", "Loop", "GitHub", "Claude", "Docker", "Selenium", "Python", "Reinforcement learning"],
    points: [
      {
        title: "RL task validation for the MTS team",
        body: "Validating reinforcement-learning tasks end to end on Foundry: checking task specs, expected outputs and grading logic so every task is solvable, unambiguous and scored fairly before it reaches training.",
        tags: ["Foundry", "Task validation", "Graders"],
      },
      {
        title: "Edge-case hunting in agent environments",
        body: "Stress-testing RL environments with boundary and adversarial inputs to surface reward hacks, broken state transitions and failure modes, then flagging them with clear repro steps.",
        tags: ["Edge cases", "Reward design", "Failure modes"],
      },
      {
        title: "Automated browser checks with Selenium",
        body: "Scripting Selenium runs to replay agent trajectories in web-based environments, turning manual click-through QA into repeatable checks.",
        tags: ["Selenium", "Python", "Test automation"],
      },
      {
        title: "Reproducible environments & AI-assisted review",
        body: "Running environments in Docker so bugs reproduce the same way every time, and using Claude to trace long agent runs and speed up review. Issues and fixes tracked through GitHub and Loop.",
        tags: ["Docker", "Claude", "GitHub", "Loop"],
      },
    ],
  },
  {
    company: "Chegg",
    logo: "/logos/chegg.png",
    role: "Managed Network Expert",
    type: "Expert",
    period: "Feb 2024 – Mar 2026",
    mode: "Remote · Statistics & Probability",
    tech: ["Statistics", "Probability"],
    points: [
      {
        title: "Advanced statistics & probability solutions",
        body: "Solved advanced academic problems in Statistics and Probability with high conceptual accuracy.",
        tags: ["Statistics", "Probability"],
      },
      {
        title: "Step-by-step explanations",
        body: "Wrote structured, step-by-step solutions to quantitative and analytical questions for learners.",
        tags: ["Teaching", "Technical writing"],
      },
    ],
  },
  {
    company: "Climetrix",
    role: "Finance Operations",
    type: "Freelance",
    current: true,
    period: "Jun 2024 – Ongoing",
    mode: "Remote",
    tech: ["Financial tracking", "Reporting"],
    points: [
      {
        title: "Books & payables",
        body: "Maintain financial records and manage accounts payable and receivable for smooth transaction handling.",
        tags: ["Accounts payable", "Accounts receivable"],
      },
      {
        title: "Tracking & reporting",
        body: "Support day-to-day business operations with organised financial tracking and reporting.",
        tags: ["Financial tracking", "Reporting"],
      },
    ],
  },
];

export type Work = {
  slug: string;
  kind: "research" | "project";
  title: string;
  short: string;
  year: string;
  status?: string;
  advisor?: string;
  fullTitle?: string;
  stack: string[];
  metrics?: { value: string; label: string }[];
  summary: string;
  sections: { heading: string; body: string[] }[];
  repo?: string; // add your GitHub link — the button appears automatically
  paper?: string; // add once published
  demo?: string; // a live page — the button appears and the preview links to it
  media?: { src: string; alt: string; caption?: string }[]; // put files in /public/work/<slug>/
};

export const work: Work[] = [
  {
    slug: "mood-reliability",
    kind: "research",
    title: "How Many Posts Make a Mood?",
    fullTitle:
      "How Many Posts Make a Mood? A Reliability-Aware Agentic AI Framework for Daily Mental Health Sentiment",
    short: "Measures how much of a daily mood chart is real, and gives an AI agent a test to run before it explains one.",
    year: "2026",
    status: "In preparation",
    advisor: "Dipika Jain",
    repo: "https://github.com/pg1575/mood-reliability",
    demo: "/mood",
    stack: ["Python", "Pandas", "SciPy", "scikit-learn", "Qwen3-4B", "AI agents", "JavaScript"],
    metrics: [
      { value: "41,104", label: "public posts analysed" },
      { value: "0 of 32", label: "curves reached 0.50" },
      { value: "18 → 0", label: "false alarms out of 20" },
    ],
    summary:
      "Charts of online mood go up and down every day, and people explain every dip. This project measures how much of that movement is real, shows that an AI model invents stories about the rest, and gives an agent a test to run before it speaks. The paper is in preparation with Geetesh Dalal and Dipika Jain at Bennett University.",
    media: [
      {
        src: "/work/mood-reliability.webp",
        alt: "The project’s web page: as the slider goes from 15 to 1,905 posts a day, a jumpy mood curve settles and the page turns from coral to teal",
      },
    ],
    sections: [
      {
        heading: "The problem",
        body: [
          "A daily mood chart is an average of some posts. Take other posts from the same days and the curve should look the same. With too few posts it doesn’t, and the chart tells a story that isn’t there.",
        ],
      },
      {
        heading: "Approach",
        body: [
          "Collected public Bluesky posts on eight mental-health topics from September to December 2026, scored their tone, and used a variance-components model to measure the reliability of each daily curve, from 0 (all chance) to 1 (all real).",
          "Gave a small language model 40 charts whose truth is known, half of them pure noise, and asked whether the mood had really changed.",
          "Built an agent that runs the reliability test before it answers, and compared it with the model on its own and with a plain warning about chance.",
        ],
      },
      {
        heading: "Results",
        body: [
          "None of the 32 mood curves reached a reliability of 0.50, and the best got to 0.44. Reading a curve day by day takes about 0.80, which needs at least 90 to 1,300 posts a day depending on the topic. The search gave 7 to 80.",
          "On its own, the AI told a false story about 18 of the 20 noise charts. With the test as a tool it told none, and it still found 18 of the 20 real changes.",
          "A fixed rule with no AI got all 40 right. The decision belongs in code, and the AI should only explain it.",
        ],
      },
      {
        heading: "The web page",
        body: [
          "The live demo is an interactive page: add posts with a slider and watch the noise settle, browse every real curve, guess which charts are noise against the AI, or check your own CSV file without it leaving the browser.",
          "Analysis in Python, Qwen3-4B run locally, and one file of plain JavaScript for the page. Built with help from Claude.",
        ],
      },
      {
        heading: "Limits",
        body: [
          "One platform, English posts, one small model and 40 test charts. The scores describe posts, not people, and can’t tell how anyone is feeling.",
        ],
      },
    ],
  },
  {
    slug: "scamshield-ai",
    kind: "research",
    title: "ScamShield AI",
    fullTitle:
      "ScamShield AI: A Transformer–RAG Framework for Real-Time SMS Scam Detection and Explainable Guidance in India",
    short: "Catches SMS scams, says what kind they are, and explains how to stay safe.",
    year: "2026",
    status: "Under review",
    advisor: "Prof. Sanchit Tyagi",
    stack: ["Transformers", "RAG", "PyTorch", "NLP"],
    metrics: [
      { value: "96.4%", label: "accuracy" },
      { value: "91.2%", label: "macro-F1, 8 scam classes" },
      { value: "97.8%", label: "phishing-URL F1" },
    ],
    summary:
      "A Transformer–RAG framework for SMS scam detection, eight-class scam categorisation, phishing URL scoring, and explainable safety guidance for users in India.",
    sections: [
      {
        heading: "The problem",
        body: [
          "SMS scams in India change wording faster than keyword filters can keep up. Flagging a message is only half the job — people also need to know what kind of scam it is and what to do next.",
        ],
      },
      {
        heading: "Approach",
        body: [
          "A dual-head shared-encoder Transformer classifies each message as scam or legitimate and assigns one of eight scam categories in a single pass.",
          "Links inside the message are scored separately for phishing risk.",
          "A retrieval-augmented advisory layer pulls relevant safety guidance and explains why the message was flagged, in plain language.",
        ],
      },
      {
        heading: "Results",
        body: [
          "96.4% accuracy, 91.2% macro-F1 across the eight categories, and 97.8% F1 on phishing URL detection.",
        ],
      },
    ],
  },
  {
    slug: "groundwater-forecasting",
    kind: "research",
    title: "Groundwater forecasting, Italy",
    fullTitle: "Advanced Forecasting of Groundwater Levels in Italy",
    short: "Five forecasting models, one aquifer question: which one should water managers trust?",
    year: "2025",
    status: "Under review",
    advisor: "Dr. Manoj Kumar",
    stack: ["ARIMA", "Prophet", "LSTM", "XGBoost", "GARCH"],
    metrics: [
      { value: "5", label: "models compared" },
      { value: "RMSE · MAE", label: "evaluation" },
    ],
    summary:
      "Time-series analysis of Italian groundwater levels, comparing classical, ML and deep-learning forecasters for groundwater management and climate-risk analysis.",
    sections: [
      {
        heading: "The problem",
        body: [
          "Groundwater levels drive irrigation, drinking-water and drought planning. Picking the wrong forecaster means planning around the wrong future.",
        ],
      },
      {
        heading: "Approach",
        body: [
          "Analysed groundwater time-series data and implemented ARIMA, Prophet, LSTM, XGBoost and GARCH forecasters.",
          "Compared every model on RMSE and MAE to find which approaches hold up for management and climate-risk use.",
        ],
      },
    ],
  },
  {
    slug: "mindscope",
    kind: "project",
    title: "MindScope",
    fullTitle: "MindScope: A Web-Based Platform for Student Mental Well-being and Academic Stress Awareness",
    short: "A student well-being platform: check-ins, a mood journal and a dashboard, plus insights from 1,100 students’ stress data.",
    year: "2026",
    status: "Capstone",
    advisor: "Dr. Nisha Ahuja",
    repo: "https://github.com/pg1575/MindScope",
    stack: ["Next.js", "TypeScript", "Express.js", "MongoDB", "Python", "Pandas", "Matplotlib", "Chart.js", "Gemini"],
    metrics: [
      { value: "1,100", label: "records analysed" },
      { value: "r = −0.76", label: "self-esteem vs stress" },
      { value: "90% vs 7%", label: "high stress: poor vs good sleep" },
    ],
    summary:
      "Our final-year capstone at Bennett University, built with Geetesh Dalal and Mehul Kataria. Students check in on their well-being and stress, keep a private mood journal, follow their trends on a dashboard, and explore what a public student-stress dataset shows. I owned the data side: the Python analysis pipeline and the app’s Insights page.",
    media: [
      {
        src: "/work/mindscope-insights.webp",
        alt: "MindScope’s Insights page: a bar chart of how each of the 20 factors moves with stress level",
      },
    ],
    sections: [
      {
        heading: "What it does",
        body: [
          "Three check-ins scored on the server: the WHO-5 well-being index, the PSS-10 perceived stress scale and our own Stress Factors Check, all clearly labelled as non-diagnostic.",
          "A private mood journal and a dashboard with trends, a 12-week mood calendar and patterns from the student’s own tags.",
          "A Gemini coping assistant that checks every message for crisis language first and goes straight to helplines when needed. If Gemini is unavailable, it falls back to a library of 16 curated strategies.",
          "Installable as an app, with helplines that still show when the connection drops.",
        ],
      },
      {
        heading: "My part: the data",
        body: [
          "Built the Python pipeline (Pandas, NumPy, Matplotlib) that runs seven data-quality checks on the Kaggle Student Stress Level dataset, then analyses 20 psychological, physiological, academic, social and environmental factors against stress level.",
          "Strongest links: self-esteem (r = −0.76), bullying (0.75) and sleep quality (−0.75). Among students with the two poorest sleep ratings, 90% were in the highest stress level, against 7% of the best sleepers.",
          "Flagged the caveats too: 19 of the 20 factors correlate with stress at |r| ≥ 0.5, unusually uniform for survey data, so the app presents the patterns as illustrative associations, not causes.",
          "Built the Insights page: six interactive charts, each with how to read it, its limitations and a data table.",
        ],
      },
      {
        heading: "Under the hood",
        body: [
          "Next.js and TypeScript front end, an Express.js REST API with Zod validation, and MongoDB keeping each student’s records separate from the dataset findings. Charts in Chart.js.",
          "bcrypt-hashed passwords, httpOnly session cookies, a strict Content-Security-Policy and rate limits. Zero WCAG 2.2 AA violations in axe-core scans and a Lighthouse accessibility score of 100.",
          "Tested end to end: 16 pipeline tests check every exported number against a recalculation from the raw CSV, alongside backend API tests and 13 Playwright journeys.",
          "Complete and running end to end locally since November 2026.",
        ],
      },
    ],
  },
  {
    slug: "flappybird-rl",
    kind: "project",
    title: "FlappyBird RL v2",
    short: "A Double Dueling DQN that reaches the 1,000-pipe cap on Easy and Normal, in a game you can play, watch, train and race.",
    year: "2026",
    stack: ["Python", "PyTorch", "Gymnasium", "NumPy", "Pygame", "pytest", "GitHub Actions"],
    metrics: [
      { value: "100%", label: "reach 1,000 pipes, Easy/Normal" },
      { value: "848", label: "avg pipes on Hard" },
      { value: "51", label: "automated tests + CI" },
    ],
    summary:
      "A Flappy Bird game with a Deep Q-Network agent that learns to play it. Play it yourself, watch the AI think in real time, train a new agent from scratch inside the game, or race it on identical pipes. A full rebuild of my college project.",
    repo: "https://github.com/pg1575/flappy-bird",
    demo: "/flappy",
    media: [
      {
        src: "/work/flappybird-watch-ai.webp",
        alt: "Watch AI mode: the agent flies through the pipes while a live panel shows its neural network, what it sees and each flap-or-glide decision",
      },
    ],
    sections: [
      {
        heading: "Results",
        body: [
          "Tested on 20 games per difficulty with seeds it never trained on, capped at 1,000 pipes: Easy and Normal reach the cap in every game, Hard averages 848 pipes (75% reach the cap) and Insane averages 37.",
          "Adding pipe speed as an input and training on randomised worlds lifted Hard from an average of 113–460 to 848. Insane, with moving pipes and shrinking gaps, is the next target.",
        ],
      },
      {
        heading: "The agent",
        body: [
          "Double DQN with a dueling network, 3-step returns and prioritized experience replay on a custom vectorised sum-tree, stabilised with a target network, Huber loss, gradient clipping and learning-rate decay.",
          "10 normalised inputs. Every training episode randomises gap size, pipe speed, pipe spacing and moving pipes, and the final model was picked from snapshots of two training seeds, then tested on unseen ones.",
          "Diagnosed DQN’s “peak then collapse” instability (uniform replay fell from 1,000 pipes to 14) and fixed it with prioritized replay, a lower learning rate, a 1% exploration floor and snapshot selection.",
        ],
      },
      {
        heading: "Engine & game",
        body: [
          "A deterministic, frame-based engine separated from rendering runs at about 1M frames/s, wrapped in a Gymnasium environment that passes check_env. The rebuild fixed v1 bugs: rewards accumulating across steps, a score that counted time instead of pipes, and pipes spawned on a real-time clock.",
          "In pygame at 60 FPS (under 8 ms a frame): Watch AI shows a live network view, gradient-saliency explanations of each decision, Q-values and sensor overlays from 1x to MAX speed; Train AI has a live dashboard; Human vs AI races three calibrated AI levels on identical pipes.",
        ],
      },
      {
        heading: "In your browser",
        body: [
          "The live demo runs the trained network itself: race it through the same gaps, watch the ten numbers it sees turn into a flap or a glide, and pick a world on a map of where it holds up and where it crashes. In 80 test games it matched the Python version frame for frame.",
          "The map also shows its limit. With pipes slower than any it trained on, it crashes at the first gap, even when the gap is wide.",
          "One file of plain JavaScript with new artwork. Built with help from Claude.",
        ],
      },
      {
        heading: "Engineering",
        body: [
          "51 automated tests, including every UI screen run without a display, with GitHub Actions CI running ruff and pytest on Python 3.10 and 3.12.",
          "Fixed a PyTorch thread-contention problem for 12× faster in-game training, and batched evaluation runs about 5× faster. Training CLI with CSV and TensorBoard logs; works with both pygame and pygame-ce.",
        ],
      },
    ],
  },
  {
    slug: "virtual-assistant",
    kind: "project",
    title: "Virtual Assistant",
    short: "A voice-controlled macOS toolkit: weather, apps, Bluetooth and files, hands-free.",
    year: "2025",
    stack: ["Python", "SpeechRecognition", "pyttsx3", "Gemini", "WeatherAPI", "AppleScript"],
    summary:
      "A voice-controlled Python automation toolkit for weather, application, Bluetooth and file management on macOS. Built with Vedant Singh Bedi and Harsh Modi.",
    repo: "https://github.com/pg1575/Virtual-Assistant",
    sections: [
      {
        heading: "What it does",
        body: [
          "Listens with speech recognition, replies with text-to-speech, and runs system commands without touching the keyboard.",
          "Reports real-time weather, rain chance and AQI through WeatherAPI, auto-detecting location via macOS CoreLocation.",
          "Opens and closes apps, toggles Bluetooth and creates, renames, moves or deletes files — all by voice, through AppleScript and Python.",
          "Uses Google’s Gemini API for open-ended questions.",
        ],
      },
    ],
  },
  {
    slug: "boston-housing",
    kind: "project",
    title: "Boston Housing Analysis",
    short: "Statistical tests on U.S. Census housing data to explain what actually moves Boston home prices.",
    year: "2024",
    stack: ["Python", "Pandas", "NumPy", "SciPy", "statsmodels", "Seaborn"],
    metrics: [
      { value: "p < 0.001", label: "river homes priced higher" },
      { value: "r = 0.76", label: "NOX vs industry" },
      { value: "R² = 0.06", label: "distance vs value" },
    ],
    summary:
      "Played the data scientist at a Boston housing agency: explored U.S. Census housing data, visualised it, and used hypothesis tests and regression to answer management’s questions.",
    repo: "https://github.com/pg1575/Project---Boston-Housing-Data-Analysis",
    demo: "/boston",
    media: [{ src: "/work/boston-heatmap.webp", alt: "Correlation heatmap of the Boston housing features" }],
    sections: [
      {
        heading: "What I tested",
        body: [
          "T-test: homes bounding the Charles River have a significantly different median value (t = −4.0, p ≈ 7×10⁻⁵).",
          "ANOVA: median value differs across age groups of the housing stock (F = 36.4, p ≈ 2×10⁻¹⁵).",
          "Pearson: nitric-oxide levels rise with industrial land share (r = 0.76).",
          "OLS regression: distance to employment centres explains little of home value on its own (R² = 0.06).",
        ],
      },
      {
        heading: "In your browser",
        body: [
          "The live demo turns the 506 neighbourhoods into houses. Shuffle them to see what luck alone can do, then take a second look at each answer: the river gap shrinks, the age gap vanishes, the link between industry and air holds, and the distance line flips.",
          "The page runs every test itself and matches SciPy and statsmodels. One file of plain JavaScript, built with help from Claude.",
        ],
      },
    ],
  },
];

export const stack: { group: string; note: string; items: string[] }[] = [
  {
    group: "Data science",
    note: "Turning spreadsheets into opinions, then checking them.",
    items: ["Data analysis", "Statistics", "Hypothesis testing", "Regression", "Data visualisation", "Predictive modelling", "Time-series forecasting"],
  },
  {
    group: "Machine learning",
    note: "From gradient boosting to agents that learn by failing.",
    items: ["Reinforcement learning", "DQN", "Transformers", "RAG", "NLP", "LSTM", "XGBoost", "Neural networks"],
  },
  {
    group: "QA & testing",
    note: "Finding the edge case before production does.",
    items: ["RL task validation", "Edge-case analysis", "Debugging", "Test automation", "Selenium", "Docker"],
  },
  {
    group: "Languages",
    note: "Pick the right tool for the layer.",
    items: ["Python", "SQL", "C++"],
  },
  {
    group: "Libraries & tools",
    note: "What’s open in the other tab.",
    items: ["PyTorch", "NumPy", "Pandas", "SciPy", "statsmodels", "Seaborn", "Matplotlib", "Pygame", "SpeechRecognition", "pyttsx3", "Jupyter", "Git"],
  },
];

export const offTheClock = [
  {
    src: "/images/kainchi.webp",
    alt: "Prakarsh standing at Kainchi Dham, a temple in the hills of Uttarakhand",
    caption: "Kainchi Dham, Uttarakhand. Low signal, high signal-to-noise.",
  },
  {
    src: "/images/runway.webp",
    alt: "Prakarsh leaning on a flyover railing overlooking an airport runway",
    caption: "Planespotting. Every takeoff is a well-tuned control problem.",
  },
];
