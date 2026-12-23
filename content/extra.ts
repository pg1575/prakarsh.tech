// Content for the himanshu.wtf-style sections. Everything marked TODO needs your input.

export const hero = {
  role: "Data Science · QA · AI/ML",
  name: ["Prakarsh", "Goel."],
  lines: [
    "I enjoy breaking software, building projects, and exploring how AI can solve real-world problems.",
  ],
  // second paragraph: [before, accent word, after]
  accentLine: ["Mostly in ", "Python", ". Reinforcement learning rabbit holes are my version of touching grass."],
  extraLine: "Currently teaching agents to play games",
  extraHand: "(and losing to them)",
  handLine: "Final-year B.Tech Data Science at",
  pills: [
    { kind: "signal", text: "QA Intern at Arcfront" },
    { kind: "pin", text: "Electronic City, Bengaluru" },
  ],
};

export const quote =
  "I put “Data Science” and “QA” on everything because I like building models and then trying very hard to break them.";

// Shown in the nav player and the §01 music card. Put an audio file you have the rights to in /public/music/.

export const nowPlaying: { title: string; artist: string; src?: string; link: string } | null = {
  title: "Resonance",
  artist: "HOME",
  // Drop the MP3 at public/music/resonance.mp3 to play it in the nav. Without the file, play opens YouTube Music.
  src: "/music/resonance.mp3",
  link: "https://music.youtube.com/watch?v=8GW6sLrK40k",
};

export const map = { lat: 12.8452, lon: 77.6602, zoom: 13, label: "Electronic City, Bengaluru" };

export const marquee = ["Python", "PyTorch", "NumPy", "Transformers", "RAG", "DQN", "LSTM", "XGBoost", "SQL", "C++", "Docker", "Selenium", "Git", "Claude", "Foundry", "Matplotlib"];


export type SocialPost = { id: string; title: string; body: string; date: string; votes: number; images: { src: string; alt: string }[] };
// `date` is "YYYY-MM" (shown as e.g. "Oct 2026"); the "new" sort uses it.
// TODO: add more posts with your own photos + captions.
export const socialPosts: SocialPost[] = [
  {
    id: "evaratus-week-one",
    title: "First weeks at Evaratus",
    body: "New desk, new mug, a lot of RL environments to break. Thumbs up for now.",
    date: "2026-10",
    votes: 214,
    images: [
      { src: "/images/mug.webp", alt: "Prakarsh giving two thumbs up behind a Scaler AI Labs mug" },
      { src: "/images/mirror.webp", alt: "Mirror selfie at the office" },
    ],
  },
  {
    id: "kainchi-dham",
    title: "Kainchi Dham, Uttarakhand.",
    body: "Pine hills, cold river, zero network. Best debugging session I’ve had all year.",
    date: "2026-07",
    votes: 342,
    images: [{ src: "/images/kainchi.webp", alt: "Prakarsh at Kainchi Dham temple complex" }],
  },
  {
    id: "planespotting",
    title: "Planespotting by the runway",
    body: "Every takeoff is a well-tuned control problem. Stayed for six of them.",
    date: "2026-05",
    votes: 189,
    images: [{ src: "/images/runway.webp", alt: "Prakarsh leaning on a flyover railing beside an airport runway" }],
  },
];

export const playlist: { name: string; url: string; tracks: { title: string; artist: string; time: string; id: string }[] } = {
  name: "Prakiiiii",
  url: "https://music.youtube.com/playlist?list=PLRGI32KeHAT0",
  tracks: [
    { title: "Sin City", artist: "Karan Bhargava · Sharn · 40K · Meet", time: "2:22", id: "EP7dfOHqUgc" },
    { title: "Bulleya", artist: "Amit Mishra · Pritam · Ae Dil Hai Mushkil", time: "3:13", id: "hXh35CtnSyU" },
    { title: "Mareez-E-Ishq", artist: "Arijit Singh · Sharib–Toshi · ZiD", time: "2:33", id: "Ph9WRhlPacY" },
    { title: "Dil Mein Chhupa Loonga", artist: "Armaan Malik & Tulsi Kumar · Meet Bros", time: "5:32", id: "qUvPzjSWMSM" },
    { title: "Wanted", artist: "Sharn · Karan · 40K · Meet", time: "2:38", id: "f6JMnUTfWXY" },
    { title: "Aja", artist: "Kaléra feat. Jaski", time: "2:16", id: "q7e348rz27I" },
    { title: "Tu Zaroori (Cover)", artist: "Armaan Malik", time: "3:04", id: "lvJrFoglKL0" },
    { title: "Kabhi Jo Badal Barse", artist: "Arijit Singh · Jackpot", time: "2:23", id: "RazuWp5kSHk" },
    { title: "Superstar", artist: "Parmish Verma feat. Paradox", time: "3:48", id: "l2I6YClmhMA" },
    { title: "Damage", artist: "Sharn · Karan · Meez · 40K · Meet", time: "2:53", id: "BolfORiYcJQ" },
    { title: "Kuley Kuley", artist: "Yo Yo Honey Singh & Apache Indian", time: "3:30", id: "z3LZbS6pM3M" },
  ],
};

// TODO: confirm the daily drivers list below.
export const loadout = {
  quote: "Charged, synced, signed in, and somehow still training.",
  hardware: [
    { kind: "laptop", name: "MacBook Air 13″ · M5", note: "Work machine · Arcfront, RL QA, all official things", os: "macOS", year: "M5 · 2026", url: "https://www.apple.com/in/macbook-air/" },
    { kind: "laptop", name: "MacBook Air 15″ · M2", note: "Personal · projects, research, notebooks", os: "macOS", year: "M2", url: "https://www.apple.com/in/macbook-air/" },
  ],
  phones: [
    { name: "iPhone 15 Pro", note: "Primary · 256 GB", os: "iOS", url: "https://www.apple.com/in/iphone/" },
    { name: "Pixel 6 Pro", note: "Secondary · backup", os: "Android", url: "https://store.google.com/in/category/phones" },
  ],
  drivers: [
    { name: "VS Code", role: "Editor", note: "Where the Python lives." },
    { name: "Jupyter", role: "Notebooks", note: "Every experiment starts as a messy cell." },
    { name: "Claude", role: "AI pair", note: "Reviewing agent runs and rubber-ducking bugs." },
    { name: "Docker", role: "Environments", note: "So the bug reproduces on every machine, not just mine." },
  ],
};

export type Paper = { title: string; authors: string; venue: string; publisher: string; logo: string; date: string; url: string; doi?: string; kind: string };
// Reading list on student stress + machine learning, read for my capstone (MindScope).
export const papers: Paper[] = [
  { title: "An explainable machine learning framework for academic stress classification among university students: a comparative multi-dataset study with ablation analysis and statistical significance testing", authors: "Omarbekova, Nazyrova, Bekmanova et al.", venue: "Frontiers in Computer Science", publisher: "Frontiers", logo: "/logos/issuers/frontiersin.org.png", date: "2026-07", url: "https://www.frontiersin.org/journals/computer-science/articles/10.3389/fcomp.2026.1886274/full", doi: "10.3389/fcomp.2026.1886274", kind: "Journal article" },
  { title: "Leveraging Machine Learning to Foresee Students’ Stress, Anxiety, and Depression in the COVID-19 Environment", authors: "Karmakar, Sarkar, Chatterjee et al.", venue: "Journal of The Institution of Engineers (India): Series B", publisher: "Springer", logo: "/logos/issuers/springer.com.png", date: "2026-09", url: "https://link.springer.com/article/10.1007/s40031-026-01375-9", doi: "10.1007/s40031-026-01375-9", kind: "Journal article" },
  { title: "Students’ stress prediction and explainable analysis based on improved decision trees", authors: "Liu, Yu", venue: "Frontiers in Psychology", publisher: "Frontiers", logo: "/logos/issuers/frontiersin.org.png", date: "2026-01", url: "https://www.frontiersin.org/journals/psychology/articles/10.3389/fpsyg.2025.1684529/full", doi: "10.3389/fpsyg.2025.1684529", kind: "Journal article" },
  { title: "Predicting Mental Stress Levels Among Students Using Machine Learning and Academic Data", authors: "Shekhar, Kumar", venue: "SSRN preprint", publisher: "SSRN", logo: "/logos/issuers/ssrn.com.png", date: "2026", url: "https://papers.ssrn.com/sol3/papers.cfm?abstract_id=6097176", doi: "10.2139/ssrn.6097176", kind: "Preprint" },
  { title: "AI-Based Mental Health Risk Prediction System for University Students", authors: "Kale", venue: "SSRN preprint", publisher: "SSRN", logo: "/logos/issuers/ssrn.com.png", date: "2026", url: "https://papers.ssrn.com/sol3/papers.cfm?abstract_id=6095726", doi: "10.2139/ssrn.6095726", kind: "Preprint" },
];

export const leetcode = { user: "pg1575" };
