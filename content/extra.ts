// Personal, off-hours content: photos, music, hardware and the capstone reading list.

export type SocialPost = { id: string; title: string; body: string; date: string; images: { src: string; alt: string }[] };
// `date` is "YYYY-MM", shown as e.g. "Oct 2026".
export const socialPosts: SocialPost[] = [
  {
    id: "evaratus-week-one",
    title: "First weeks at Evaratus",
    body: "New desk, new mug, a lot of RL environments to break. Thumbs up for now.",
    date: "2026-10",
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
    images: [{ src: "/images/kainchi.webp", alt: "Prakarsh at Kainchi Dham temple complex" }],
  },
  {
    id: "planespotting",
    title: "Planespotting by the runway",
    body: "Every takeoff is a well-tuned control problem. Stayed for six of them.",
    date: "2026-05",
    images: [{ src: "/images/runway.webp", alt: "Prakarsh leaning on a flyover railing beside an airport runway" }],
  },
];

export const nowPlaying = { title: "Resonance", artist: "HOME", src: "/music/resonance.mp3", link: "https://music.youtube.com/watch?v=8GW6sLrK40k" };

export const loadout = {
  quote: "Charged, synced, signed in, and somehow still training.",
  hardware: [
    { kind: "laptop", name: "MacBook Air 13″ · M5", note: "Work machine", os: "macOS", year: "M5 · 2026", url: "https://www.apple.com/in/macbook-air/" },
    { kind: "laptop", name: "MacBook Air 15″ · M2", note: "Personal machine", os: "macOS", year: "M2", url: "https://www.apple.com/in/macbook-air/" },
  ],
  phones: [
    { name: "iPhone 15 Pro", note: "Main phone", os: "iOS", url: "https://www.apple.com/in/iphone/" },
    { name: "Pixel 6 Pro", note: "Backup", os: "Android", url: "https://store.google.com/in/category/phones" },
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

