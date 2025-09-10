// ===== PORTFOLIO DATA CONSTANTS =====

// Projects Data
const PROJECTS = [
    {
        id: 1,
        title: "E-Commerce Platform",
        description: "A full-stack e-commerce platform with user authentication, product management, shopping cart, and payment integration. Built with modern web technologies.",
        image: "images/project1.jpg",
        technologies: ["React", "Node.js", "MongoDB", "Express", "Stripe"],
        liveLink: "https://your-ecommerce-demo.com",
        githubLink: "https://github.com/sharath/ecommerce-platform",
        featured: true
    },
    {
        id: 2,
        title: "Task Management App",
        description: "A collaborative task management application with real-time updates, team collaboration features, and project tracking capabilities.",
        image: "images/project2.jpg",
        technologies: ["Vue.js", "Firebase", "Vuetify", "PWA"],
        liveLink: "https://your-taskapp-demo.com",
        githubLink: "https://github.com/sharath/task-management",
        featured: true
    },
    {
        id: 3,
        title: "Weather Dashboard",
        description: "A responsive weather dashboard that provides real-time weather data, forecasts, and interactive maps using external APIs.",
        image: "images/project3.jpg",
        technologies: ["JavaScript", "HTML5", "CSS3", "OpenWeather API"],
        liveLink: "https://your-weather-demo.com",
        githubLink: "https://github.com/sharath/weather-dashboard",
        featured: false
    },
    {
        id: 4,
        title: "Portfolio Website",
        description: "A modern, responsive portfolio website showcasing projects and skills with dark theme and smooth animations.",
        image: "images/project4.jpg",
        technologies: ["HTML5", "CSS3", "JavaScript", "GSAP"],
        liveLink: "https://your-portfolio.com",
        githubLink: "https://github.com/sharath/portfolio",
        featured: false
    }
];

// Experience & Education Data
const EXPERIENCE = [
    {
        id: 1,
        type: "work",
        title: "Senior Full Stack Developer",
        company: "Tech Solutions Inc.",
        location: "Bangalore, India",
        startDate: "2023",
        endDate: "Present",
        description: "Led development of scalable web applications using React and Node.js. Mentored junior developers and implemented best practices for code quality and performance optimization.",
        technologies: ["React", "Node.js", "AWS", "MongoDB", "TypeScript"]
    },
    {
        id: 2,
        type: "work",
        title: "Frontend Developer",
        company: "Digital Innovations Ltd.",
        location: "Hyderabad, India",
        startDate: "2021",
        endDate: "2023",
        description: "Developed responsive web applications and improved user experience. Collaborated with design teams to implement pixel-perfect UI components.",
        technologies: ["React", "JavaScript", "CSS3", "Redux", "Material-UI"]
    },
    {
        id: 3,
        type: "work",
        title: "Junior Web Developer",
        company: "StartUp Hub",
        location: "Chennai, India",
        startDate: "2020",
        endDate: "2021",
        description: "Built and maintained company websites and web applications. Gained experience in full-stack development and agile methodologies.",
        technologies: ["HTML5", "CSS3", "JavaScript", "PHP", "MySQL"]
    },
    {
        id: 4,
        type: "education",
        title: "Bachelor of Technology in Computer Science",
        company: "Indian Institute of Technology",
        location: "Bangalore, India",
        startDate: "2016",
        endDate: "2020",
        description: "Graduated with honors. Specialized in software engineering and web technologies. Active member of coding club and hackathon participant.",
        technologies: ["Data Structures", "Algorithms", "Software Engineering", "Database Systems"]
    }
];

// Skills Data
const SKILLS = {
    frontend: [
        { name: "HTML5", icon: "fab fa-html5", level: 95 },
        { name: "CSS3", icon: "fab fa-css3-alt", level: 90 },
        { name: "JavaScript", icon: "fab fa-js-square", level: 88 },
        { name: "React", icon: "fab fa-react", level: 85 },
        { name: "Vue.js", icon: "fab fa-vuejs", level: 75 },
        { name: "TypeScript", icon: "fas fa-code", level: 80 },
        { name: "Sass", icon: "fab fa-sass", level: 85 },
        { name: "Bootstrap", icon: "fab fa-bootstrap", level: 90 }
    ],
    backend: [
        { name: "Node.js", icon: "fab fa-node-js", level: 85 },
        { name: "Python", icon: "fab fa-python", level: 80 },
        { name: "Express.js", icon: "fas fa-server", level: 85 },
        { name: "MongoDB", icon: "fas fa-database", level: 80 },
        { name: "PostgreSQL", icon: "fas fa-database", level: 75 },
        { name: "Firebase", icon: "fas fa-fire", level: 70 },
        { name: "REST APIs", icon: "fas fa-exchange-alt", level: 88 },
        { name: "GraphQL", icon: "fas fa-project-diagram", level: 65 }
    ],
    tools: [
        { name: "Git", icon: "fab fa-git-alt", level: 90 },
        { name: "GitHub", icon: "fab fa-github", level: 90 },
        { name: "VS Code", icon: "fas fa-code", level: 95 },
        { name: "Figma", icon: "fab fa-figma", level: 75 },
        { name: "Docker", icon: "fab fa-docker", level: 70 },
        { name: "AWS", icon: "fab fa-aws", level: 65 },
        { name: "Webpack", icon: "fas fa-cube", level: 75 },
        { name: "NPM", icon: "fab fa-npm", level: 85 }
    ]
};

// Contact Information
const CONTACT_INFO = {
    personal: {
        name: "Sharath",
        title: "Full Stack Developer",
        email: "sharath.dev@example.com",
        phone: "+91 98765 43210",
        location: "Bangalore, India",
        availability: "Available for freelance work"
    },
    social: [
        {
            name: "LinkedIn",
            icon: "fab fa-linkedin",
            url: "https://linkedin.com/in/sharath-dev",
            username: "@sharath-dev"
        },
        {
            name: "GitHub",
            icon: "fab fa-github",
            url: "https://github.com/sharath",
            username: "@sharath"
        },
        {
            name: "Twitter",
            icon: "fab fa-twitter",
            url: "https://twitter.com/sharath_dev",
            username: "@sharath_dev"
        },
        {
            name: "Instagram",
            icon: "fab fa-instagram",
            url: "https://instagram.com/sharath.codes",
            username: "@sharath.codes"
        }
    ],
    resume: {
        url: "assets/Sharath_Resume.pdf",
        filename: "Sharath_Resume.pdf"
    }
};

// Typing Animation Text for Hero Section
const TYPING_TEXTS = [
    "Full Stack Developer",
    "React Specialist",
    "UI/UX Enthusiast",
    "Problem Solver",
    "Code Architect"
];

// Navigation Menu Items
const NAV_ITEMS = [
    { name: "Home", href: "#home", icon: "fas fa-home" },
    { name: "Projects", href: "#projects", icon: "fas fa-folder-open" },
    { name: "Experience", href: "#experience", icon: "fas fa-briefcase" },
    { name: "Skills", href: "#skills", icon: "fas fa-tools" },
    { name: "Contact", href: "#contact", icon: "fas fa-envelope" }
];

// Website Configuration
const SITE_CONFIG = {
    title: "Sharath - Portfolio",
    description: "Full Stack Developer specializing in modern web technologies",
    keywords: "developer, full stack, react, node.js, javascript, portfolio",
    author: "Sharath",
    url: "https://sharath-portfolio.com",
    image: "images/og-image.jpg",
    themeColor: "#00d4ff"
};

// Animation Settings
const ANIMATION_CONFIG = {
    typingSpeed: 100,
    typingDelay: 2000,
    fadeInDuration: 1000,
    scrollOffset: 100
};