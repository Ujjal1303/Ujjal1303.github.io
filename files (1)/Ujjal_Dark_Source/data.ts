export const github = "https://github.com/Ujjal1303";
export const linkedin = "https://www.linkedin.com/in/ujjal-vowmick-b334703a4/";
export const email = "vowmick23105101303@diu.edu.bd";
export type Project = {
  name: string;
  topic: string;
  summary: string;
  question: string;
  method: string;
  steps: string[];
  tools: string;
  repo?: string;
  paper?: string;
  screenshot?: string;
};
export const projects: Project[] = [
  {
    name: "GradeEye",
    topic: "Computer vision",
    summary: "Grading diabetic retinopathy across four retinal image datasets.",
    question:
      "How can a model account for the order of disease severity when images come from different sources?",
    method:
      "I explored a Python pipeline that uses ConvNeXt-Tiny to extract visual features. CBAM weights channels and spatial regions. CORN models the ordered severity levels through conditional comparisons. Working across four datasets makes domain generalisation a central question.",
    steps: [
      "Retinal images",
      "ConvNeXt-Tiny",
      "CBAM attention",
      "CORN grading",
    ],
    tools: "Python · ConvNeXt-Tiny · CBAM · CORN",
  },
  {
    name: "VisionScreen Pro",
    topic: "Applied ML",
    summary:
      "Estimating refractive error with an adaptive font test on a smartphone.",
    question:
      "What can a person’s responses to changing text sizes tell us about refractive error?",
    method:
      "I worked with adaptive font testing and machine learning in Python. The training approach uses CTGAN to augment tabular data with synthetic samples. SHAP helps explain how individual features influence an estimate. This is an academic screening project, with no claim of clinical validation.",
    steps: ["Font test", "Test responses", "ML estimate", "SHAP explanation"],
    tools: "Python · CTGAN · SHAP",
  },
  {
    name: "FloodSOS",
    topic: "Research poster",
    summary:
      "A multilingual framework for sharing emergency information during floods.",
    question:
      "How can flood information reach people who use different languages?",
    method:
      "The framework organises emergency information around multilingual access. My co-authors and I presented FloodSOS at the 2026 DIU Research Poster Competition.",
    steps: ["Flood information", "Multilingual access", "Community guidance"],
    tools: "Emergency communication · Poster presentation",
  },
  {
    name: "DIU Super Shop",
    topic: "Database systems",
    summary:
      "A shop management system for inventory, billing and sales reports.",
    question:
      "How can a shop keep stock records and billing connected to sales reporting?",
    method:
      "I worked in a team of five on a system combining a MySQL database with HTML and CSS interfaces. The project brought three shop operations into one application.",
    steps: ["Inventory", "Billing", "Sales reporting"],
    tools: "MySQL · HTML · CSS",
  },
  {
    name: "Restaurant Menu",
    topic: "Web development",
    summary: "A restaurant menu web application for university students.",
    question:
      "How can students browse restaurant menus through a web interface?",
    method:
      "I used Python and Flask to build a student-facing application. The web interface brings restaurant menu information into a browser.",
    steps: ["Student request", "Flask application", "Menu view"],
    tools: "Python · Flask",
  },
  {
    name: "Disease Suggestion System",
    topic: "Rule-based systems",
    summary: "A Java application that matches symptoms to possible diseases.",
    question:
      "How can explicit rules turn a list of symptoms into a set of possible matches?",
    method:
      "I used Java to compare entered symptoms against predefined rules. The program suggests possible conditions as a programming exercise. It is unsuitable for medical decisions.",
    steps: ["Symptoms", "Java rules", "Possible matches"],
    tools: "Java · Rule-based logic",
  },
];
export type Credential = {
  name: string;
  issuer: string;
  date: string;
  id: string;
  category: string;
  link?: string;
  drive?: string;
};
export const credentials: Credential[] = [
  {
    name: "AWS Academy Graduate – Machine Learning Foundations",
    issuer: "AWS Academy",
    date: "5 April 2026 · 20 hours",
    id: "AWS_Aca",
    category: "AI & ML",
    link: "https://www.credly.com/go/M7HQDXlG",
  },
  {
    name: "Data to Dashboard: Hands-on Power BI",
    issuer: "Interactive Cares & Daffodil AI Club",
    date: "7 March 2026",
    id: "DIU",
    category: "Data analytics",
  },
  {
    name: "Introduction to Neural Network",
    issuer: "Simplilearn SkillUP",
    date: "3 March 2026",
    id: "9914589",
    category: "AI & ML",
  },
  {
    name: "Introduction to Generative AI Studio",
    issuer: "Google Cloud & Simplilearn SkillUP",
    date: "2 March 2026",
    id: "9911348",
    category: "AI & ML",
  },
  {
    name: "Get Started with Databricks for Generative AI",
    issuer: "Databricks & Simplilearn SkillUP",
    date: "2 March 2026",
    id: "9912138",
    category: "AI & ML",
  },
  {
    name: "Core Organizer – Inauguration Program",
    issuer: "Daffodil AI Club, Daffodil International University",
    date: "Undated",
    id: "club",
    category: "Leadership",
  },
];
