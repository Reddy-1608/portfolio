import type { Plan, PlanWeek } from "@/lib/plan/types";

/* ✏️ 52 WEEK PLAN: this is only the starting draft.
   Once the site is live, edit everything from /admin (login with your password). Changes show straight away.
   This file is used only if nothing has been saved yet. */

type Draft = [phase: string, theme: string, tasks: string[]];

const P1 = "Foundations and placement applications";
const P2 = "AI security in depth and interviews";
const P3 = "Placement and MSc";
const P4 = "Advanced AI safety and graduate roles";

const drafts: Draft[] = [
  [P1, "Kick off", ["Publish this plan and set up weekly updates", "Finalise master CV and LinkedIn", "Apply to 10 AI or data placements"]],
  [P1, "PyTorch basics", ["Tensors, autograd and training loops", "Train a small neural network on MNIST", "Push the notebook to GitHub"]],
  [P1, "PyTorch for vision", ["Build a CNN on CIFAR-10", "Compare with and without data augmentation", "Write a short results note"]],
  [P1, "Serving a model", ["Wrap the fraud model in a FastAPI service", "Add input validation and tests", "Apply to 10 placements"]],
  [P1, "Docker", ["Learn images, containers and volumes", "Containerise the fraud model API", "Run the tests in GitHub Actions"]],
  [P1, "Cloud basics", ["Set up a free tier cloud account", "Deploy the container to the cloud", "Write a deployment guide in the README"]],
  [P1, "PromptShield build", ["Write the direct and indirect attack set", "Build input filter, spotlighting and output check layers", "Run first tests on a local model"]],
  [P1, "PromptShield evaluation", ["Measure attack block rate and false refusals", "Write what worked and what failed", "Publish the repo with a clear README"]],
  [P1, "OWASP Top 10 for LLM apps", ["Study all ten risks", "Map PromptShield defences to each risk", "Post a short summary on LinkedIn"]],
  [P1, "SentinelBank design", ["Define the guardrailed banking assistant scope", "Plan policies, tools and threat model", "Apply to 10 placements"]],
  [P1, "SentinelBank build", ["Build the assistant with input and output guardrails", "Add audit logging of every decision", "Write unit tests"]],
  [P1, "SentinelBank red team", ["Red team it with a written attack plan", "Fix the weak spots and retest", "Publish results and the repo"]],
  [P1, "Quarter review", ["Update CV, website and LinkedIn with new work", "Do two mock interviews", "Plan the next quarter"]],
  [P2, "Red teaming tools", ["Try garak and PyRIT on a local model", "Compare what each tool finds", "Write a short comparison"]],
  [P2, "Reproduce a paper", ["Pick one prompt injection or jailbreak paper", "Reproduce its main result on a small model", "Share the notebook"]],
  [P2, "LLM evaluation", ["Build an evaluation harness with test sets", "Add an LLM as judge with checks against bias", "Apply to 10 roles"]],
  [P2, "Interpretability basics", ["Work through TransformerLens tutorials", "Visualise attention on a small model", "Write learning notes"]],
  [P2, "Interpretability project", ["Start the prompt injection interpretability study", "Collect activations for safe and attack prompts", "Train a simple probe"]],
  [P2, "Interpretability results", ["Analyse what the probe finds", "Write up the results with charts", "Publish the repo"]],
  [P2, "Fine tuning basics", ["Fine tune a small model with LoRA", "Compare before and after on a test set", "Document costs and time"]],
  [P2, "Safety fine tuning", ["Fine tune refusals for unsafe requests", "Measure over refusal on normal requests", "Write the trade offs"]],
  [P2, "Coding interviews", ["Solve 20 Python and data structure problems", "Review common ML interview questions", "Do one mock interview"]],
  [P2, "ML system design", ["Write two ML system designs (fraud scoring, RAG service)", "Get feedback on one", "Apply to 10 roles"]],
  [P2, "Interview sprint", ["Prepare stories for my projects using STAR", "Do two mock interviews", "Follow up on all applications"]],
  [P2, "Placement prep", ["Revise the placement company's tech stack", "Set up a weekly work log", "Finish MSc coursework due"]],
  [P2, "Half year review", ["Update CV, website and LinkedIn", "Review what to keep, drop or change in this plan", "Celebrate progress"]],
  [P3, "Placement start", ["Learn the team, tools and codebase", "Agree goals with my manager", "Keep the weekly log"]],
  [P3, "First deliverable", ["Ship my first task at work", "Ask for feedback", "Note new skills learned"]],
  [P3, "Learning at work", ["Pick one tool from work to learn deeply", "Build a small side example with it", "Keep the weekly log"]],
  [P3, "Continual learning reading", ["Read three papers on continual learning", "Summarise them in plain English", "Pick one idea to try"]],
  [P3, "MSc work", ["Plan the remaining MSc work and deadlines", "Make steady progress on it", "Meet the supervisor if needed"]],
  [P3, "Continual learning experiment", ["Run a small forgetting experiment", "Try one method that reduces forgetting", "Record the results"]],
  [P3, "Work and write up", ["Write up the continual learning experiment", "Publish the repo", "Keep the weekly log"]],
  [P3, "Open source start", ["Find a good first issue in an AI safety tool", "Read the contribution guide", "Open my first pull request"]],
  [P3, "Open source follow up", ["Respond to review comments", "Pick a second issue", "Write about the experience"]],
  [P3, "MSc finish", ["Finish and submit MSc work", "Prepare for any final assessment", "Update the education section"]],
  [P3, "Network", ["Attend one AI safety or ML meetup", "Message three people working in AI security", "Write a LinkedIn post on my progress"]],
  [P3, "Work milestone", ["Present my work to the team", "Collect a reference or feedback", "Update the CV with placement results"]],
  [P3, "Quarter review", ["Review the quarter honestly", "Adjust the final quarter of this plan", "Rest week"]],
  [P4, "Mini R1-Zero study", ["Read about GRPO and reasoning training", "Set up a tiny reproduction", "Run a first experiment"]],
  [P4, "Mini R1-Zero results", ["Measure reward and accuracy over training", "Write up findings and limits", "Publish the repo"]],
  [P4, "Graduate applications open", ["List 30 target graduate roles", "Tailor CV and cover letters", "Apply to 10 roles"]],
  [P4, "AI governance", ["Study the UK AI safety approach and EU AI Act basics", "Write a one page summary", "Apply to 10 roles"]],
  [P4, "Agent security", ["Build tool use permission checks for an agent", "Test against indirect prompt injection", "Publish a short write up"]],
  [P4, "Interview prep", ["Revise ML and AI security fundamentals", "Do two mock interviews", "Follow up on applications"]],
  [P4, "Portfolio polish", ["Refresh website case studies with new results", "Clean up GitHub READMEs", "Record a short project demo"]],
  [P4, "Capstone plan", ["Choose a capstone AI safety project", "Write the plan and success measures", "Start the build"]],
  [P4, "Capstone build", ["Build the core of the capstone", "Write tests", "Keep the weekly log"]],
  [P4, "Capstone evaluation", ["Evaluate the capstone properly", "Write the results honestly", "Publish it"]],
  [P4, "Share the work", ["Write a blog post about the capstone", "Share it on LinkedIn", "Apply to 10 roles"]],
  [P4, "Year review", ["Review all 52 weeks", "Update CV, website and LinkedIn", "Plan the next year"]],
  [P4, "Rest and reset", ["Take a proper break", "Thank the people who helped", "Set three goals for next year"]],
];

const START = Date.UTC(2027, 0, 2);
const DAY = 24 * 3600 * 1000;

const weeks: PlanWeek[] = drafts.map(([phase, theme, tasks], i) => ({
  week: i + 1,
  start: new Date(START + i * 7 * DAY).toISOString().slice(0, 10),
  phase,
  theme,
  tasks: tasks.map((text, j) => ({ id: `w${i + 1}t${j + 1}`, text, status: "todo" as const })),
}));

export const planSeed: Plan = {
  title: "My 52 week plan",
  intro: "My plan for 2027 toward AI engineering and AI security roles. I update it every week, and finished tasks link to proof.",
  updatedAt: "2026-12-26T00:00:00.000Z",
  weeks,
};
