export const LINKS = {
  email: "pahalavankandeepan@gmail.com",
  linkedin: "https://www.linkedin.com/in/pahalavan-kandeepan-380205345",
  github: "https://github.com/Pahalavan30",
  resume: "/resume.pdf",
};

export const ROLES = [
  "Data Analyst",
  "Data Scientist",
  "Audit Analytics",
  "CS Student",
];

export const NAV_LINKS = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
];

export const SKILL_GROUPS = [
  {
    title: "Data & Analysis",
    icon: "database",
    skills: [
      "Python",
      "SQL",
      "R",
      "pandas",
      "NumPy",
      "scikit-learn",
      "XGBoost",
      "Statistical Analysis",
    ],
  },
  {
    title: "Visualisation & BI",
    icon: "chart",
    skills: ["Power BI", "DAX", "Power Query", "matplotlib", "seaborn", "Excel"],
  },
  {
    title: "Development",
    icon: "code",
    skills: ["FastAPI", "REST APIs", "Docker", "JavaScript", "React", "Next.js"],
  },
  {
    title: "Tools & Platforms",
    icon: "wrench",
    skills: ["AWS", "Render", "Git", "GitHub", "Jupyter Notebook"],
  },
] as const;

export const FEATURED_PROJECT = {
  title: "Urban Streetscape Intervention Analysis",
  subtitle: "Deakin Capstone × Infrastructure Victoria",
  description:
    "Worked as a data analyst in an agile team measuring how new bike lanes change parking use across Melbourne streets. I cleaned and joined four spatial datasets in Python, fixed coordinate system mismatches between them, and counted parked cars in 137 aerial images for the team's before-and-after analysis.",
  tags: ["Python", "GeoPandas", "QGIS", "Google Colab", "GitHub"],
  status: "Jul – Oct 2026",
  demoUrl: "",
  caseStudyUrl: "",
};

export const PROJECTS = [
  {
    title: "Government Procurement Audit",
    description:
      "Audit analytics on 59,688 Australian Government contracts worth $52.1B. Benford's Law, duplicate and threshold-splitting tests flagged $732M for review, including identical $37.9M contracts signed four days apart.",
    tags: ["Python", "pandas", "Power BI", "DAX", "REST API"],
    visual: "bars",
    image: "/projects/audit.png",
    github: "https://github.com/Pahalavan30/austender-audit-analytics",
    demo: "",
  },
  {
    title: "Melbourne House Price Predictor",
    description:
      "XGBoost model trained on 13,580 Melbourne sales that cuts prediction error by 52% versus a suburb-median baseline (R² 0.81), served as a live FastAPI web app in Docker.",
    tags: ["Python", "XGBoost", "scikit-learn", "FastAPI", "Docker"],
    visual: "scatter",
    image: "/projects/house-price.png",
    github: "https://github.com/Pahalavan30/melbourne-house-price-predictor",
    demo: "https://melbourne-house-price-predictor.onrender.com",
  },
  {
    title: "Melbourne CBD Foot Traffic",
    description:
      "Power BI dashboard of 815,000 hourly readings from 102 City of Melbourne sensors, with a star schema, DAX measures and 6.1M pedestrian counts recovered from sensors missing in the City's lookup table.",
    tags: ["Power BI", "DAX", "Power Query", "Python"],
    visual: "map",
    image: "/projects/foot-traffic.png",
    github: "https://github.com/Pahalavan30/melbourne-pedestrian-dashboard",
    demo: "",
  },
  {
    title: "Smart Air-Conditioning IoT on AWS",
    description:
      "Zone-based climate control for a commercial building, using Node.js sensor simulators, Node-RED and MQTT, with microservices on AWS ECS Fargate behind a load balancer with auto-scaling.",
    tags: ["AWS", "Docker", "Node.js", "MQTT", "MongoDB"],
    visual: "network",
    image: "",
    github: "https://github.com/Pahalavan30/smart-ac-iot",
    demo: "",
  },
] as const;

export const CERTIFICATIONS = [
  { title: "SQL (Advanced)", issuer: "HackerRank" },
  { title: "Python", issuer: "HackerRank" },
  { title: "Data Analytics", issuer: "Google" },
  { title: "Data Analysis", issuer: "Microsoft & LinkedIn" },
];
