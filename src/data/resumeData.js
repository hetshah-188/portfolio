// =============================================
// Resume Data — Het Shah Portfolio
// =============================================

export const personalInfo = {
  name: "Het Shah",
  title: "Cloud-Focused Full-Stack Developer",
  summary: "Cloud-focused full-stack developer with hands-on experience across AWS, GCP, and Azure, and three end-to-end MERN/Node.js applications. AWS Certified Cloud Practitioner seeking a Cloud/Full-Stack Engineering internship or entry-level role.",
  roles: ["Cloud-Focused Full-Stack Developer", "AWS Certified Cloud Practitioner", "Azure Cloud Intern"],
  email: "hetshah.genai@gmail.com",
  phone: "+91 7984291743",
  location: "Ahmedabad, India",
  github: "https://github.com/hetshah-188",
  linkedin: "https://www.linkedin.com/in/hetshah188",
  bio: "I’m Het, a computer engineering student at Gujarat Technological University. I built Life4U to track blood supplies across five hospitals and blood banks, and FarmAssist to help farmers identify plant diseases.\n\nI’m an AWS Certified Cloud Practitioner. I’ve built a multi-tier AWS network with Terraform, completed three Google Cloud labs and worked with Azure resources during my internship at CloudThat.\n\nI’m looking for an internship or entry-level role in cloud or full-stack engineering.",
};

export const education = [
  {
    id: 1,
    degree: "Bachelor of Engineering in Computer Engineering",
    institution: "Gujarat Technological University (GTU)",
    period: "August 2024 – September 2027",
    icon: "🎓",
    color: "#0066CC",
  },
  {
    id: 2,
    degree: "Diploma in Computer Engineering",
    institution: "Bhagwan Mahavir University",
    period: "May 2021 – June 2024",
    icon: "📜",
    color: "#4D9FE8",
  },
];

export const experience = [
  {
    id: 1,
    role: "Azure Cloud Intern",
    company: "CloudThat Technologies Private Limited",
    location: "Ahmedabad, India",
    period: "July 2026 (15 Days)",
    description: "Gained practical experience with Microsoft Azure across 15 hands-on labs and completed 6 hands-on assignments involving cloud infrastructure, deployment, and Azure resource management.",
    achievements: [
      "Gained practical experience with Microsoft Azure across 15 hands-on labs, covering cloud computing, resource management, and core Azure services.",
      "Completed 6 hands-on assignments involving cloud infrastructure, deployment, and Azure resource management as part of a 15-day intensive program."
    ],
    skills: ["Microsoft Azure", "Cloud Computing", "Resource Management", "Cloud Infrastructure", "Azure Deployment"],
    icon: "☁️",
    color: "#0078D4",
  }
];

export const projects = [
  {
    id: 1,
    title: "Life4U",
    subtitle: "Blood Bank Management System",
    description:
      "Architected a scalable Blood Bank Management System supporting 4 user roles (donor, patient, hospital staff, admin) with role-based access control and real-time inventory tracking across 5 blood banks/hospitals.",
    longDesc:
      "Designed 5 RESTful API endpoints for real-time booking and cross-platform data sync, handling 25 concurrent users / requests.",
    stack: ["Node.js", "JavaScript", "MongoDB", "React.js", "REST API"],
    features: [
      "Role-based access control (4 roles)",
      "Real-time inventory tracking across 5 blood banks/hospitals",
      "5 RESTful API endpoints for real-time booking",
      "Handles 25 concurrent users / requests",
      "Cross-platform data sync",
    ],
    period: "March 2026 – June 2026",
    color: "#FF3B30",
    gradient: "from-red-500/20 to-rose-600/10",
    icon: "🩸",
    github: "https://github.com/hetshah-188/Life4U",
    live: "https://life4u.me",
    status: "Completed",
  },
  {
    id: 4,
    title: "Help Centre Answer Bot",
    subtitle: "Offline question answering for Hearth Fibre",
    period: "December 2026",
    description: "I built a Python bot that answers customer questions using Hearth Fibre’s help articles. It runs offline and cites the articles behind each answer.",
    longDesc: "For example, it combines a plan price with a senior discount from a separate policy to calculate the monthly bill before tax.",
    features: [
      "Checks 40 articles and excludes three outdated policies.",
      "Matches questions to policy text with regular expressions and calculates prices from the published rates.",
      "On the 60 supplied questions, 53 responses cited a source. The bot returned “I don’t know” for the other seven.",
      "Exports answers and article IDs to CSV. An optional LLM backend checks the evidence and requests a second review.",
    ],
    stack: ["Python", "Rule-based NLP", "Regex", "CSV"],
    github: "https://github.com/hetshah-188/Help-Centre-Answer-Bot",
    status: "Completed",
  },
  {
    id: 3,
    title: "AWS Infrastructure",
    subtitle: "Automation with Terraform & GitHub Actions",
    description: "I used Terraform to build a three-tier AWS network. An HTTPS load balancer routes traffic to an auto-scaling group of EC2 instances, while the MySQL database stays private.",
    longDesc: "I separated public, application and database resources into subnets and used security groups to control traffic between tiers. GitHub Actions checks the Terraform configuration on every change.",
    stack: ["Terraform", "AWS", "GitHub Actions", "Nginx"],
    features: [
      "VPC with a NAT gateway and separate subnets for each tier",
      "HTTPS Application Load Balancer and EC2 Auto Scaling",
      "Private, encrypted Amazon RDS for MySQL",
      "Database credentials stored in AWS Secrets Manager",
      "Automated terraform fmt and validate checks",
    ],
    period: "October 2026",
    color: "#D97706",
    gradient: "from-amber-500/20 to-orange-600/10",
    icon: "☁️",
    github: "https://github.com/hetshah-188/aws-terraform-devops-assessment",
    status: "Completed",
  },
  {
    id: 2,
    title: "FarmAssist",
    subtitle: "AI-Powered Farming Solution",
    description:
      "Built an AI-powered web app for automated plant disease detection via computer vision, achieving 95% classification accuracy across 1000 plant diseases, with real-time diagnostics through a smart chatbot.",
    longDesc:
      "Integrated multilingual NLP (supporting 7 languages), live weather/crop-pricing APIs, and NGO geo-mapping to support data-driven farming decisions for 10+ farmers/users.",
    stack: ["Node.js", "Python", "CSS", "Machine Learning"],
    features: [
      "95% classification accuracy across 1000 plant diseases",
      "Automated plant disease detection via Computer Vision",
      "Multilingual NLP chatbot supporting 7 languages",
      "Live weather & crop-pricing APIs",
      "NGO geo-mapping for 10+ farmers/users",
    ],
    period: "March 2025 – April 2025",
    color: "#34C759",
    gradient: "from-green-500/20 to-emerald-600/10",
    icon: "🌱",
    github: "https://github.com/hetshah-188",
    status: "Completed",
  },
];

export const skills = {
  "Cloud Platforms": [
    "AWS (EC2, IAM, S3, VPC, ALB, RDS)",
    "Google Cloud (App Engine, Monitoring)",
    "Microsoft Azure",
    "Cloud Security",
  ],
  DevOps: ["Terraform", "GitHub Actions", "Git & GitHub", "CI/CD Pipelines", "Nginx"],
  Backend: ["Python", "Node.js", "REST API Design", "Express.js", "FastAPI"],
  Frontend: ["React.js", "JavaScript", "HTML5", "CSS3", "Tailwind CSS"],
  "Databases & Analytics": ["MongoDB", "PostgreSQL", "MySQL", "Microsoft Power BI"],
  "CS Fundamentals": [
    "Data Structures & Algorithms",
    "Object-Oriented Programming",
    "System Design",
    "Computer Networks",
    "Operating Systems",
  ],
};

export const certifications = [
  {
    title: "AWS Certified Cloud Practitioner (CLF-C02)",
    issuer: "Amazon Web Services",
    year: "2026",
    achievements: [
      "Validated foundational knowledge of AWS Cloud concepts, core services (EC2, IAM, S3), security, architecture, pricing, and support.",
      "Completed AWS Cloud Quest: Cloud Practitioner – hands-on, gamified labs covering EC2, IAM, and S3."
    ],
    icon: "☁️",
    color: "#FF9900",
  },
  {
    title: "Google Cloud Skills Boost – Multiple Completions",
    issuer: "Google Cloud",
    year: "2024",
    achievements: [
      "Completed Monitoring in Google Cloud, App Engine: 3 Ways, and Build a Website on Google Cloud."
    ],
    icon: "☁️",
    color: "#4285F4",
  },
  {
    title: "Smart India Hackathon (SIH) Participant",
    issuer: "Government of India National Hackathon",
    year: "2024",
    achievements: [
      "Solved real-world government problem statements under tight deadlines, demonstrating collaborative problem-solving."
    ],
    icon: "🏆",
    color: "#FF9500",
  },
];

export const interests = [
  "Cloud Computing (AWS, GCP, Azure)",
  "DevOps & CI/CD Pipelines",
  "Cloud Security & Infrastructure",
  "Full-Stack Web Development (MERN / REST API)",
  "Machine Learning & Computer Vision",
  "System Design & Computer Networks",
];

