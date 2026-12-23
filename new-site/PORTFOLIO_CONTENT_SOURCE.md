# Content sources

Every professional claim on the site, and where it comes from. The resume is `public/resume.pdf` (one page, dated 3 December 2026), so "Resume" below always means page 1.

The same information is on the site itself. Turn on **Show sources** in the header and each claim shows a link to its evidence. The text lives in the `src` fields of `content/site.ts`.

## Rule used

1. If the resume says it, the site can say it.
2. A project's public repository may add detail about that project. The source line says so.
3. Anything else professional is left out.

## Identity and contact

| On the site | Source |
|---|---|
| Name, Bengaluru, email, LinkedIn, GitHub | Resume, header |
| "Builds models, then breaks them" | Short form of the line on the previous site: "I like building models and then trying very hard to break them." Supported by Resume, Projects (built) and Experience: Arcfront (stress-tests) |

## Experience

| Claim | Source |
|---|---|
| Arcfront (formerly Evaratus, Scaler AI Labs), QA Intern, Reinforcement Learning, Oct 2026 – Present, Bengaluru, onsite | Resume, Experience |
| Validates RL tasks for the MTS team: task specs, expected outputs, grading logic | Resume, Experience: Arcfront, bullet 1 |
| Stress-tests RL environments with edge-case and adversarial inputs to find reward hacks and failure modes | Bullet 2 |
| Browser checks with Selenium and Python; Docker for reproducible bugs | Bullet 3 |
| Climetrix, Finance Operations (Freelance), Jun 2024 – Present, remote; records, accounts payable and receivable, tracking and reporting | Resume, Experience: Climetrix |
| Chegg, Managed Network Expert, Statistics and Probability, Feb 2024 – Mar 2026, remote; structured, step-by-step solutions | Resume, Experience: Chegg |

## Education

| Claim | Source |
|---|---|
| Bennett University, Greater Noida, 2023 – 2027 | Resume, Education |
| Bachelor of Technology in Computer Science and Engineering (Data Science), CGPA 7.66/10 | Resume, Education |
| Coursework: Machine Learning, Time Series Analysis, Data Mining, Big Data Analytics, Algorithms, DBMS | Resume, Education |

The timeline draws the degree across whole years with faded ends, because the resume gives years and not months.

## Research

| Claim | Source |
|---|---|
| ScamShield AI, with Prof. Sanchit Tyagi, 2026, under review | Resume, Research Experience |
| Transformer–RAG; SMS scam detection, eight classes, phishing URL scoring, explainable safety guidance | Resume, Research Experience |
| 96.4% accuracy, 91.2% macro-F1, 97.8% phishing URL F1, Dual-Head Shared-Encoder | Resume, Research Experience |
| Groundwater levels in Italy, with Dr. Manoj Kumar, 2025, under review | Resume, Research Experience |
| ARIMA, Prophet, LSTM, XGBoost, GARCH, compared on RMSE and MAE for groundwater management and climate risk | Resume, Research Experience |

The resume does not say which groundwater model did best, so the site doesn't hint at one.

## Projects

| Claim | Source |
|---|---|
| **FlappyBird RL**: Double Dueling DQN, 3-step returns, prioritised replay on a custom sum-tree | Resume, Projects |
| 1,000-pipe cap in every unseen-seed game on Easy and Normal, 20 games each | Resume, Projects |
| Domain randomisation plus a pipe-speed input lifted Hard from 113–460 to 848 | Resume, Projects |
| 51 pytest tests, GitHub Actions, about 1M frames a second, 12× faster training via a thread fix | Resume, Projects |
| Early agent perfect on Normal; uniform replay fell from 1,000 to 14; Insane averages 37 | `pg1575/flappy-bird` README, Experiments |
| Tests run on every push | `pg1575/flappy-bird`, `.github/workflows/ci.yml` |
| **MindScope**: built the Python data pipeline and Insights page, team of three, capstone | Resume, Projects |
| What the app does; six charts with explanations, limitations and data tables | `pg1575/MindScope` README, sections 1 and 2 |
| 19 of 20 factors at \|r\| ≥ 0.5, "unusually uniform for survey data" | README, section 20 |
| Geetesh Dalal (lead development), Mehul Kataria (testing), Dr. Nisha Ahuja (supervisor) | README, introduction and section 19 |
| **Virtual Assistant**: voice-controlled macOS toolkit for apps, Bluetooth, files, live weather and AQI | Resume, Projects |
| Built with Vedant Singh Bedi and Harsh Modi | `pg1575/Virtual-Assistant` README |

All project screenshots and the game clip come from those public repositories. Captions say which MindScope screens the team built.

## Skills

The list matches Resume, Technical Skills item for item. "Where I've used" links are drawn from the stacks and bullets on the resume, plus the MindScope README for EDA, NumPy and Matplotlib. Skills the resume lists without a place of use appear as plain text.

## Certifications

The six on the resume come first. The other 25 were already on the site, mirrored from LinkedIn, and 24 of them link to an issuer page where they can be checked.

## Live data

GitHub contributions, LeetCode totals and Medium posts are fetched from those services. `content/posts.ts` holds the posts in the Medium feed on 24 December 2026, with their real titles, dates and links. It fills in when Medium doesn't answer, and links posts to projects.

## Removed because the resume doesn't support it

| Removed | Why |
|---|---|
| Foundry, Loop and Claude in the Arcfront role | Not on the resume |
| statsmodels, Jupyter, SpeechRecognition, pyttsx3 and "Debugging" as skills | Not in Technical Skills |
| Twelve extra courses, and "Semester 7 of 8" | Not on the resume |
| Boston Housing project and its statistics | Not on the resume; its repository README is only a title |
| Gemini, Express.js and Matplotlib in project stacks | Not in those projects' stacks on the resume |
| "Real-time" and "in India" for ScamShield | Not on the resume |
| WhatsApp number | The resume lists a different phone number |
| Vote counts on Photos | Placeholders, not real votes |
| ScamShield inbox and forecast chart | Schematics that could be mistaken for real output |
| "Daily drivers" list of tools | Marked "TODO: confirm" in the code |

All of it is still in `previous-site/`.
