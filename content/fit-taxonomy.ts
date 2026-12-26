/* ✏️ JOB FIT SKILLS LIST
   status: "HAVE" = shown as MATCH, "LEARNING" = on my plan, "NO" = not yet (be honest).
   synonyms: words a job advert might use for this skill (lower case).
   evidence: project slugs, or "page:/path/|Label" for other proof. */
export type FitStatus = "HAVE" | "LEARNING" | "NO";
export interface FitSkill { key: string; label: string; synonyms: string[]; status: FitStatus; evidence: string[] }

const edu = "page:/education/|B.Tech CSE (AI and ML)";
const msc = "page:/education/|MSc AI with Industry (in progress)";
const devops = "page:/certifications/|DevOps Fundamentals certificate";
const oracle = "page:/certifications/|Oracle Cloud AI Foundations certificate";

export const FIT_TAXONOMY: FitSkill[] = [
  { key: "python", label: "Python", synonyms: ["python"], status: "HAVE", evidence: ["credit-card-fraud-detection", "rag-from-scratch", "promptshield"] },
  { key: "sql", label: "SQL", synonyms: ["sql", "postgres", "postgresql", "mysql"], status: "HAVE", evidence: [edu] },
  { key: "pandas", label: "pandas and NumPy", synonyms: ["pandas", "numpy"], status: "HAVE", evidence: ["mortgage-loan-analysis", "credit-card-fraud-detection"] },
  { key: "sklearn", label: "scikit-learn", synonyms: ["scikit-learn", "sklearn", "scikit learn"], status: "HAVE", evidence: ["credit-card-fraud-detection"] },
  { key: "ml", label: "Machine learning", synonyms: ["machine learning", "ml models", "predictive model", "predictive modelling", "classification", "regression"], status: "HAVE", evidence: ["credit-card-fraud-detection", "mortgage-loan-analysis"] },
  { key: "dl", label: "Deep learning (PyTorch, TensorFlow)", synonyms: ["deep learning", "pytorch", "tensorflow", "keras", "neural network", "neural networks"], status: "HAVE", evidence: [edu, msc] },
  { key: "stats", label: "Statistics", synonyms: ["statistics", "statistical", "a/b test", "a/b tests", "a/b testing", "hypothesis testing"], status: "HAVE", evidence: ["mortgage-loan-analysis"] },
  { key: "viz", label: "Data visualisation", synonyms: ["data visualisation", "data visualization", "power bi", "tableau", "matplotlib", "seaborn", "dashboards"], status: "HAVE", evidence: ["mortgage-loan-analysis"] },
  { key: "excel", label: "Excel", synonyms: ["excel", "spreadsheets"], status: "HAVE", evidence: [edu] },
  { key: "llm", label: "LLMs", synonyms: ["llm", "llms", "large language model", "large language models", "genai", "generative ai", "gen ai"], status: "HAVE", evidence: ["agentic-rag-live-data", "legal-ai-assistant", "promptshield"] },
  { key: "rag", label: "RAG", synonyms: ["rag", "retrieval-augmented generation", "retrieval augmented generation", "vector database", "vector search", "embeddings"], status: "HAVE", evidence: ["rag-from-scratch", "legal-ai-assistant", "multimodal-rag", "agentic-rag-live-data"] },
  { key: "langchain", label: "LangChain", synonyms: ["langchain"], status: "HAVE", evidence: ["legal-ai-assistant"] },
  { key: "langgraph", label: "LangGraph", synonyms: ["langgraph"], status: "HAVE", evidence: ["agentic-rag-live-data"] },
  { key: "agents", label: "AI agents", synonyms: ["ai agents", "agents", "agentic", "tool use", "function calling", "multi-agent"], status: "HAVE", evidence: ["agentic-rag-live-data", "ai-research-agent"] },
  { key: "local-llm", label: "Open-source and local models", synonyms: ["ollama", "hugging face", "huggingface", "open-source models", "open source models", "transformers"], status: "HAVE", evidence: ["promptshield", "offline-ai-guardrails"] },
  { key: "prompting", label: "Prompt engineering", synonyms: ["prompt engineering", "prompting", "prompt design"], status: "HAVE", evidence: ["promptshield", "legal-ai-assistant"] },
  { key: "eval", label: "Model evaluation", synonyms: ["evaluation", "evals", "metrics", "model evaluation", "precision", "recall"], status: "HAVE", evidence: ["credit-card-fraud-detection", "agentic-rag-live-data"] },
  { key: "injection", label: "Prompt injection", synonyms: ["prompt injection", "prompt-injection", "jailbreak", "jailbreaks", "jailbreaking"], status: "HAVE", evidence: ["promptshield"] },
  { key: "guardrails", label: "Guardrails", synonyms: ["guardrails", "guardrail", "safety filters", "content filtering", "llm safety"], status: "HAVE", evidence: ["promptshield", "offline-ai-guardrails"] },
  { key: "redteam", label: "Red teaming", synonyms: ["red teaming", "red team", "red-teaming", "adversarial testing"], status: "HAVE", evidence: ["promptshield"] },
  { key: "owasp", label: "OWASP Top 10 for LLMs", synonyms: ["owasp"], status: "LEARNING", evidence: [msc] },
  { key: "cyber", label: "Cyber security", synonyms: ["cyber security", "cybersecurity", "information security", "infosec", "security operations", "soc"], status: "LEARNING", evidence: [msc] },
  { key: "ethics", label: "Responsible AI and ethics", synonyms: ["responsible ai", "ai ethics", "ethical ai", "ai governance", "fairness", "bias"], status: "LEARNING", evidence: [msc] },
  { key: "git", label: "Git and GitHub", synonyms: ["git", "github", "version control"], status: "HAVE", evidence: ["page:https://github.com/Reddy-1608|GitHub profile", devops] },
  { key: "docker", label: "Docker", synonyms: ["docker", "containers", "containerisation", "containerization"], status: "LEARNING", evidence: [devops] },
  { key: "cicd", label: "CI/CD", synonyms: ["ci/cd", "ci cd", "continuous integration", "github actions", "jenkins"], status: "LEARNING", evidence: [devops] },
  { key: "testing", label: "Unit testing", synonyms: ["unit tests", "unit testing", "pytest", "test-driven", "tdd"], status: "LEARNING", evidence: [] },
  { key: "mcp", label: "Model Context Protocol (MCP)", synonyms: ["mcp", "model context protocol"], status: "LEARNING", evidence: [] },
  { key: "mlops", label: "MLOps", synonyms: ["mlops", "model deployment", "model monitoring", "mlflow"], status: "LEARNING", evidence: [] },
  { key: "nlp", label: "NLP", synonyms: ["nlp", "natural language processing", "text classification"], status: "LEARNING", evidence: [edu] },
  { key: "cv", label: "Computer vision", synonyms: ["computer vision", "image classification", "object detection", "opencv"], status: "LEARNING", evidence: [msc] },
  { key: "cloud", label: "Cloud (general)", synonyms: ["cloud", "cloud platforms"], status: "LEARNING", evidence: [oracle] },
  { key: "aws", label: "AWS", synonyms: ["aws", "amazon web services", "sagemaker"], status: "NO", evidence: [] },
  { key: "azure", label: "Azure", synonyms: ["azure"], status: "NO", evidence: [] },
  { key: "gcp", label: "Google Cloud", synonyms: ["gcp", "google cloud", "vertex ai"], status: "NO", evidence: [] },
  { key: "k8s", label: "Kubernetes", synonyms: ["kubernetes", "k8s"], status: "NO", evidence: [] },
  { key: "spark", label: "Spark and big data", synonyms: ["spark", "pyspark", "hadoop", "databricks"], status: "NO", evidence: [] },
  { key: "snowflake", label: "Snowflake and dbt", synonyms: ["snowflake", "dbt"], status: "NO", evidence: [] },
  { key: "java", label: "Java", synonyms: ["java"], status: "HAVE", evidence: [edu] },
  { key: "cpp", label: "C++", synonyms: ["c++", "cpp"], status: "NO", evidence: [] },
  { key: "js", label: "JavaScript and TypeScript", synonyms: ["javascript", "typescript", "react", "node.js", "nodejs"], status: "LEARNING", evidence: ["page:/|This website"] },
];
