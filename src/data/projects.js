import layananFT from "../assets/layanan_ft.png";
import siPijar from "../assets/si-pijar.png";
import notesAPP from "../assets/notes_app.png";

export const projectsData = [
  {
    id: "si-pijar",
    title: "Si-Pijar (Command Center Engineering Faculty)",
    subtitle: "Network Device & Infrastructure Inventory Management System",
    description: "Centralized network device inventory system for Engineering Faculty Universitas Lambung Mangkurat featuring an interactive Leaflet.js map, bulk Excel import, automated PDF reports, and validated through 292 Black-box test cases.",
    image: siPijar,
    role: "Full-Stack Developer (Internship)",
    timeline: "3 Months",
    team: [
      {
        name: "Ikhtiara Fakhrunisa",
        role: "Project Manager",
        linkedin: "https://www.linkedin.com/in/tiarafnnsa/"
      },
      {
        name: "Ahmad Muhsin Zein",
        role: "UI/UX Designer",
        linkedin: "https://www.linkedin.com/in/ahmad-muhsin-zeinn-788076315/?locale=en"
      }
    ],
    tags: [
      { name: "CodeIgniter", icon: "skill-icons:codeigniter-dark", bg: "#EE4323", text: "white" },
      { name: "Leaflet.js", icon: "logos:leaflet", bg: "#199900", text: "white" },
      { name: "MySQL", icon: "skill-icons:mysql-light", bg: "#00758F", text: "white" }
    ],
    overview: "Si-Pijar was developed to revolutionize how the Command Center at FT ULM manages its growing network infrastructure. By centralizing network hardware assets into a single interactive web portal, the system eliminates traditional, error-prone manual physical logging.",
    problem: "Previously, physical network device recording relied on manual spreadsheets and paper logs, causing frequent data duplication, misplaced asset records, and slow response times when troubleshooting floor-specific hardware outages.",
    solution: "We architected and deployed a web application featuring an interactive digital floor map using Leaflet.js to pinpoint physical device locations in real-time. Additionally, I built automated Excel bulk import and PDF audit reporting features to accelerate year-end inventory audits.",
    keyFeatures: [
      {
        title: "Interactive Floor Mapping",
        desc: "Integrated Leaflet.js to map precise device locations floor-by-floor with real-time status indicators."
      },
      {
        title: "Automated Reporting & Import",
        desc: "Built bulk Excel data parsing and automated PDF report generation for rapid inventory auditing."
      },
      {
        title: "Rigorous QA Validation",
        desc: "Executed 292 Black-box test cases across 4 development cycles, ensuring 99%+ operational stability and an 8.5/10 CSAT score."
      }
    ],
    liveUrl: "#",
    codeUrl: "https://github.com/ShandyDailami/PKL"
  },
  {
    id: "layanan-ft",
    title: "Layanan-FT",
    subtitle: "Academic Document Submission & Administrative Workflow Portal",
    description: "Web-based academic document submission platform featuring role-based access control (Admin & Students), responsive UI, and optimized business workflow integration.",
    image: layananFT,
    role: "Full-Stack Developer",
    timeline: "2 Months",
    team: [
      {
        name: "Ikhtiara Fakhrunisa",
        role: "Collaborator",
        linkedin: "https://www.linkedin.com/in/tiarafnnsa/"
      },
      {
        name: "Piola Evania",
        role: "Collaborator",
        linkedin: "https://www.linkedin.com/in/piolaevania/"
      }
    ],
    tags: [
      { name: "Laravel", icon: "skill-icons:laravel-dark", bg: "#FF2D20", text: "white" },
      { name: "MySQL", icon: "skill-icons:mysql-light", bg: "#00758F", text: "white" }
    ],
    overview: "Layanan-FT streamlines the academic administrative workflow by digitizing document requests for students and faculty members. It replaces paper-based submission queues with an online trackable system.",
    problem: "Students faced long waiting times for physical document approvals, while administrative staff struggled with manual tracking and scattered document archives.",
    solution: "Developed a full-stack web application using Laravel and MySQL. Implemented robust Role-Based Access Control (RBAC) to differentiate student submission portals from admin verification dashboards.",
    keyFeatures: [
      {
        title: "Role-Based Access Control (RBAC)",
        desc: "Separate, secure portals for Students (submitting & tracking) and Admins (reviewing & approving)."
      },
      {
        title: "Real-time Status Tracking",
        desc: "Allowed students to monitor the exact progress of their document applications in real-time."
      },
      {
        title: "Automated Workflow Engine",
        desc: "Streamlined multi-stage document approval pipelines, reducing manual administrative processing time for faculty staff."
      }
    ],
    liveUrl: "#",
    codeUrl: "https://github.com/ShandyDailami/UAS_P_Web_II_2024"
  },
  {
    id: "notes-api",
    title: "Notes API Service",
    subtitle: "RESTful API Architecture with Django",
    description: "Structured RESTful API for note management built with Django, featuring strict input validation, standardized error handling, and end-to-end endpoint testing via Postman.",
    image: notesAPP,
    role: "Backend Engineer",
    timeline: "1 Month",
    team: null,
    tags: [
      { name: "Django", icon: "skill-icons:django", bg: "#092E20", text: "white" },
      { name: "Python", icon: "skill-icons:python-dark", bg: "#3776AB", text: "white" },
      { name: "Postman", icon: "skill-icons:postman", bg: "#FF6C37", text: "white" }
    ],
    overview: "A clean, production-ready RESTful API service built as a submission project for Dicoding Academy, showcasing best practices in Django architecture and endpoint validation.",
    problem: "Building a scalable API requires more than basic CRUD functionality; it requires defensive data validation, uniform error messaging, and edge-case handling under heavy payload loads.",
    solution: "Engineered a modular Django REST API using clean architecture principles. Designed strict custom validation rules, comprehensive error handling middlewares, and automated endpoint test collections.",
    keyFeatures: [
      {
        title: "Defensive Validation",
        desc: "Implemented strict payload validation to prevent malicious or malformed inputs from reaching the database."
      },
      {
        title: "Standardized Responses",
        desc: "Uniform JSON response schemas for both success states and edge-case error handling."
      },
      {
        title: "Postman Test Suite",
        desc: "Comprehensive automated API testing collection covering edge cases and status code assertions."
      }
    ],
    liveUrl: "#",
    codeUrl: "https://github.com/ShandyDailami/notes-app"
  }
];