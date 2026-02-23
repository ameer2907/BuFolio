export interface ResumeData {
  profile: {
    name: string;
    title: string;
    location: string;
    phone: string;
    email: string;
    linkedin: string;
    github: string;
  };
  summary: string;
  skills: {
    programming: string[];
    webTechnologies: string[];
    dataAI: string[];
    tools: string[];
    softSkills: string[];
  };
  experience: Array<{
    role: string;
    company: string;
    duration: string;
    responsibilities: string[];
  }>;
  projects: Array<{
    title: string;
    description: string[];
    status?: string;
  }>;
  education: {
    degree: string;
    institution: string;
    location: string;
    duration: string;
    cgpa: string;
  };
  certifications: string[];
  languages: string[];
  careerGoal: string;
}

export const resumeData: ResumeData = {
  profile: {
    name: "K. AMEER MALIK BAHAD",
    title: "B.Tech CSE (Data Science & Artificial Intelligence)",
    location: "West Tambaram, Chennai",
    phone: "9087223978",
    email: "ameermalikbahad07@gmail.com",
    linkedin: "linkedin.com/in/ameer-malik-bahad07",
    github: "ameer2907.github.io",
  },
  summary: "Data Science and AI undergraduate with a strong interest in working with data and building models that solve real-world problems. Skilled in transforming complex problems into clear, actionable insights using analytics and code. Experienced in data exploration, machine learning methods, and structured problem-solving. Seeking an internship opportunity to contribute to real projects, rapidly learn industry practices, and grow as a Data Science and AI professional.",
  skills: {
    programming: ["Python", "Java", "SQL"],
    webTechnologies: ["HTML", "CSS", "JavaScript"],
    dataAI: ["Data Structures", "DBMS", "AI/ML Fundamentals", "Business Intelligence"],
    tools: ["Git", "GitHub"],
    softSkills: ["Team Collaboration", "Time Management", "Creativity", "Adaptability"],
  },
  experience: [
    {
      role: "Machine Learning Intern",
      company: "Thirumoolar IT Solutions",
      duration: "Mar 2025 – Apr 2025",
      responsibilities: [
        "Applied machine learning techniques to solve real-world problem statements",
        "Performed data preprocessing, feature engineering, and exploratory analysis",
      ],
    },
  ],
  projects: [
    {
      title: "Advanced Traffic Management System with Real-Time Monitoring Dashboard",
      description: [
        "Designed a real-time traffic monitoring dashboard for traffic flow analysis",
        "Improved visualization and system efficiency for urban traffic scenarios",
      ],
    },
    {
      title: "AI-Driven Predictive Waste Management System (IoT)",
      description: [
        "Developing an AI-based system to predict waste collection requirements",
        "Integrating IoT data with predictive analytics models",
      ],
      status: "In Progress",
    },
    {
      title: "E-Commerce Website",
      description: [
        "Built a basic e-commerce platform with product listings and user interaction",
      ],
    },
    {
      title: "Portfolio Website",
      description: [
        "Designed a personal portfolio website to showcase projects and skills",
      ],
    },
  ],
  education: {
    degree: "B.Tech in Computer Science Engineering (Data Science & AI)",
    institution: "Dr. M.G.R Educational and Research Institute",
    location: "Maduravoyal, Chennai",
    duration: "2022 – Present",
    cgpa: "7.43",
  },
  certifications: [
    "Introduction to Generative AI Studio – Google Cloud",
    "IBM Data Science Professional Certificate",
    "IBM Data Analytics Certificate",
    "Data Analytics Job Simulation – Deloitte",
    "Machine Learning Certification – ThingBator",
    "Python for Data Analysis",
    "Power BI Online Workshop",
    "Microsoft Azure Technical Skills (Fundamentals)",
    "Cybersecurity Certification – NASSCOM",
    "NPTEL Elite – User-Centric Computing (HCI)",
  ],
  languages: ["Tamil (Native)", "English (Intermediate)"],
  careerGoal: "To become a skilled Data Science and AI professional who contributes to innovative projects that make a real-world impact through intelligent data-driven solutions.",
};
