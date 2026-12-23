// Medium posts, newest first. The site reads the live feed. This list fills in when Medium doesn't answer,
// and links posts to the projects they're about. After publishing, add the post here if it belongs to a project.
export type KnownPost = { title: string; link: string; date: string; project?: string };

const at = (slug: string) => `https://medium.com/@prakarshgoel1575/${slug}`;

export const knownPosts: KnownPost[] = [
  { title: "Catching SMS scams in India with a Transformer and RAG", link: at("catching-sms-scams-in-india-with-a-transformer-and-rag-85191c9e96e7"), date: "2026-12-10", project: "scamshield-ai" },
  { title: "What testing reinforcement-learning environments taught me as a QA intern", link: at("what-testing-reinforcement-learning-environments-taught-me-as-a-qa-intern-08c90d180fa9"), date: "2026-12-09" },
  { title: "Making an RL agent explain itself", link: at("making-an-rl-agent-explain-itself-10a5d708b300"), date: "2026-12-08", project: "flappybird-rl" },
  { title: "Building a student mental-health app responsibly", link: at("building-a-student-mental-health-app-responsibly-cac273193d06"), date: "2026-12-07", project: "mindscope" },
  { title: "One input took my agent from 113 to 848 pipes on Hard", link: at("one-input-took-my-agent-from-113-to-848-pipes-on-hard-1f749f3f5295"), date: "2026-12-06", project: "flappybird-rl" },
  { title: "What 1,100 students’ data says about stress (and why I don’t fully trust it)", link: at("what-1-100-students-data-says-about-stress-and-why-i-don-t-fully-trust-it-fd8a3ff6e487"), date: "2026-12-05", project: "mindscope" },
  { title: "My DQN hit 1,000 pipes, then forgot how to fly", link: at("my-dqn-hit-1-000-pipes-then-forgot-how-to-fly-89353ec51c66"), date: "2026-12-04", project: "flappybird-rl" },
  { title: "I rebuilt my college RL project from scratch. Here’s what v1 got wrong.", link: at("i-rebuilt-my-college-rl-project-from-scratch-heres-what-v1-got-wrong-c8dcc0a97aca"), date: "2026-12-03", project: "flappybird-rl" },
  { title: "Predictive Analytics for UPI Transaction Trends and Fraud Detection", link: at("predictive-analytics-for-upi-transaction-trends-and-fraud-detection-c1dce4c38d83"), date: "2025-10-13" },
];
