// Licenses & certifications — mirrored from LinkedIn.
// Add a new one by copying any entry. `url` is the verify link; leave it out if there isn't one.

export type CertCategory = "AI & ML" | "Data" | "CS & systems" | "Professional";

export type Cert = {
  title: string;
  issuer: string;
  logo: string; // /public/logos/issuers/*
  issued: string; // "YYYY-MM"
  id?: string;
  url?: string;
  category: CertCategory;
  featured?: string; // short reason shown on the highlight card
};

const L = (d: string) => `/logos/issuers/${d}.png`;
const coursera = (path: string) => `https://www.coursera.org/account/accomplishments/${path}`;

export const certs: Cert[] = [
  // ── 2026
  { title: "SQL Basics", issuer: "HackerRank", logo: L("hackerrank.com"), issued: "2026-01", id: "e5ea35c46d2f", url: "https://www.hackerrank.com/certificates/e5ea35c46d2f", category: "Data" },
  {
    title: "Foundations of Neural Networks", issuer: "Johns Hopkins University", logo: L("jhu.edu"), issued: "2026-01", id: "X2XPHQF2BGVP",
    url: coursera("specialization/X2XPHQF2BGVP"), category: "AI & ML",
    featured: "Full specialization: from the maths of a single neuron to advanced training techniques.",
  },
  { title: "Advanced Neural Network Techniques", issuer: "Johns Hopkins University", logo: L("jhu.edu"), issued: "2026-01", id: "29Y899TAHC67", url: coursera("verify/29Y899TAHC67"), category: "AI & ML" },
  { title: "Introduction to Neural Networks", issuer: "Johns Hopkins University", logo: L("jhu.edu"), issued: "2026-01", id: "4VAMFEXAYICV", url: coursera("verify/4VAMFEXAYICV"), category: "AI & ML" },
  { title: "PySpark & Python: Hands-On Guide to Data Processing", issuer: "EDUCBA", logo: L("educba.com"), issued: "2026-01", id: "YK73TZC5M6LX", url: coursera("verify/YK73TZC5M6LX"), category: "Data" },

  // ── 2025
  { title: "Computational Theory: Language Principle & Finite Automata Theory", issuer: "Skillsoft", logo: L("skillsoft.com"), issued: "2025-11", id: "165826322", url: "https://skillsoft.digitalbadges.skillsoft.com/dbdf0bcc-32e4-4e7f-a37f-18b5a1d27a9f", category: "CS & systems" },
  { title: "Structuring Machine Learning Projects", issuer: "DeepLearning.AI", logo: L("deeplearning.ai"), issued: "2025-10", id: "81EM85PBRH71", url: coursera("verify/81EM85PBRH71"), category: "AI & ML" },
  { title: "Algorithms for Searching, Sorting, and Indexing", issuer: "University of Colorado Boulder", logo: L("colorado.edu"), issued: "2025-10", id: "6RCHF93DA4A2", url: coursera("verify/6RCHF93DA4A2"), category: "CS & systems" },
  {
    title: "Improving Deep Neural Networks: Hyperparameter Tuning, Regularization and Optimization", issuer: "DeepLearning.AI", logo: L("deeplearning.ai"), issued: "2025-10", id: "RAIXOJSXZG62",
    url: coursera("verify/RAIXOJSXZG62"), category: "AI & ML",
    featured: "Andrew Ng’s deep-learning track: tuning, regularisation and optimisation, plus two companion courses.",
  },
  { title: "Neural Networks and Deep Learning", issuer: "DeepLearning.AI", logo: L("deeplearning.ai"), issued: "2025-10", id: "3NPJENH98IS1", url: coursera("verify/3NPJENH98IS1"), category: "AI & ML" },
  { title: "Business English: Making Presentations", issuer: "University of Washington", logo: L("washington.edu"), issued: "2025-10", id: "IRODTEH527EN", url: coursera("records/IRODTEH527EN"), category: "Professional" },
  { title: "Introduction to Artificial Intelligence (AI)", issuer: "IBM", logo: L("ibm.com"), issued: "2025-10", id: "N1I9BOVAL3IF", url: coursera("records/N1I9BOVAL3IF"), category: "AI & ML" },
  { title: "Agile Project Management", issuer: "Google", logo: L("google.com"), issued: "2025-10", id: "ZXJJIPH4LP21", url: coursera("records/ZXJJIPH4LP21"), category: "Professional" },
  { title: "Successful Presentation", issuer: "University of Colorado Boulder", logo: L("colorado.edu"), issued: "2025-10", id: "QK8GM567NMDF", url: coursera("records/QK8GM567NMDF"), category: "Professional" },
  { title: "Operating Systems and You: Becoming a Power User", issuer: "Google", logo: L("google.com"), issued: "2025-05", id: "KIXPQ7OOC914", url: coursera("verify/KIXPQ7OOC914"), category: "CS & systems" },
  { title: "What is Data Science?", issuer: "IBM", logo: L("ibm.com"), issued: "2025-04", id: "ILOG3HZ6ZJHN", url: coursera("verify/ILOG3HZ6ZJHN"), category: "Data" },
  { title: "Nestlé E-Learning 2025: Sustainability", issuer: "Nestlé", logo: L("nestle.com"), issued: "2025-03", category: "Professional" },
  {
    title: "Getting Started with Accelerated Computing in Modern CUDA C++", issuer: "NVIDIA", logo: L("nvidia.com"), issued: "2025-01", id: "w4vIgwUBS3iK81YM1IzEYw",
    url: "https://learn.nvidia.com/certificates?id=w4vIgwUBS3iK81YM1IzEYw", category: "AI & ML",
    featured: "NVIDIA Deep Learning Institute: writing and profiling GPU-accelerated code in CUDA C++.",
  },
  { title: "Introduction to Business Analytics", issuer: "Tableau", logo: L("tableau.com"), issued: "2025-01", id: "5FK2V7NRP81Q", url: coursera("verify/5FK2V7NRP81Q"), category: "Data" },
  { title: "Text Mining and Analytics", issuer: "University of Illinois Urbana-Champaign", logo: L("illinois.edu"), issued: "2025-01", id: "ZBSNZWYU1KFH", url: coursera("verify/ZBSNZWYU1KFH"), category: "Data" },
  { title: "Data Visualization", issuer: "University of Illinois Urbana-Champaign", logo: L("illinois.edu"), issued: "2025-01", id: "LLPKDIEVCDZM", url: coursera("verify/LLPKDIEVCDZM"), category: "Data" },
  { title: "Intro to Operating Systems 1: Virtualization", issuer: "Codio", logo: L("codio.com"), issued: "2025-01", id: "2JF1T5E2FT25", url: coursera("verify/2JF1T5E2FT25"), category: "CS & systems" },
  { title: "Algorithmic Toolbox", issuer: "UC San Diego", logo: L("ucsd.edu"), issued: "2025-01", id: "HX9M8QMXDN0Y", url: coursera("verify/HX9M8QMXDN0Y"), category: "CS & systems" },
  { title: "Peer-to-Peer Protocols and Local Area Networks", issuer: "University of Colorado System", logo: L("cu.edu"), issued: "2025-01", id: "2UCP5AWOZ6XT", url: coursera("verify/2UCP5AWOZ6XT"), category: "CS & systems" },
  { title: "Fundamentals of Network Communication", issuer: "University of Colorado System", logo: L("cu.edu"), issued: "2025-01", id: "B2SNEAYEU1G3", url: coursera("verify/B2SNEAYEU1G3"), category: "CS & systems" },
  { title: "Project Planning: Putting It All Together", issuer: "Google", logo: L("google.com"), issued: "2025-01", id: "CKQ03MM1YZSO", url: "https://coursera.org/verify/CKQ03MM1YZSO", category: "Professional" },
  { title: "Project Initiation: Starting a Successful Project", issuer: "Google", logo: L("google.com"), issued: "2025-01", id: "S0P9KNASYZKJ", url: "https://coursera.org/verify/S0P9KNASYZKJ", category: "Professional" },

  // ── 2024 and earlier
  { title: "Statistics for Data Science with Python", issuer: "IBM", logo: L("ibm.com"), issued: "2024-08", id: "IYDZOHWG26UE", url: coursera("records/IYDZOHWG26UE"), category: "Data" },
  { title: "Data Structures", issuer: "UC San Diego", logo: L("ucsd.edu"), issued: "2024-08", id: "4Q0U6VZTNYKQ", url: "https://coursera.org/verify/4Q0U6VZTNYKQ", category: "CS & systems" },
  { title: "Building a Business Presence With Facebook Marketing", issuer: "Coursera Project Network", logo: L("coursera.org"), issued: "2023-10", id: "QBMHRTHNJX3A", url: coursera("records/QBMHRTHNJX3A"), category: "Professional" },
  { title: "Fundamentals of Digital Marketing", issuer: "Google Digital Garage", logo: L("google.com"), issued: "2020-06", id: "TV6 9VL 9HF", url: "https://learndigital.withgoogle.com/digitalunlocked/validate-certificate-code", category: "Professional" },
];

export const categories: CertCategory[] = ["AI & ML", "Data", "CS & systems", "Professional"];
