// Centralized Portfolio Data for Zainab (IT Student)
// Modify this file to update the content of your portfolio in one single place.

export const portfolioData = {
  personalInfo: {
    name: "Zainab",
    title: "Information Technology Student",
    subtitle: "Creating elegant, user-centric, and efficient technology solutions.",
    bio: "I am a passionate IT student dedicated to developing web applications, studying software architectures, and solving real-world problems. With a strong foundation in modern frontend technologies and database design, I enjoy turning complex problems into beautiful, intuitive interfaces.",
    profileImage: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=600", // High-quality generic placeholder for female IT professional/student
    resumeUrl: "#", // Add your resume PDF link here
    socials: {
      github: "https://github.com",
      linkedin: "https://linkedin.com",
      email: "zainab.student@example.com",
      twitter: "https://twitter.com",
    }
  },
  
  skills: [
    { name: "React.js", category: "Frontend", level: 90 },
    { name: "JavaScript (ES6+)", category: "Frontend", level: 85 },
    { name: "HTML5 / CSS3", category: "Frontend", level: 95 },
    { name: "Responsive Design", category: "Frontend", level: 90 },
    { name: "Node.js", category: "Backend", level: 70 },
    { name: "SQL & Databases", category: "Database", level: 80 },
    { name: "Git & Version Control", category: "Tools", level: 85 },
    { name: "Python", category: "Languages", level: 75 },
  ],
  
  projects: [
    {
      id: "edu-portal",
      title: "EduSphere Academic Portal",
      description: "A comprehensive dashboard for university students to track courses, assignments, and grades dynamically.",
      longDescription: "EduSphere is a modern web application designed for students and educators. It streamlines academic workflows by offering a dashboard for scheduling, grading, and direct peer-to-peer discussions. Built with a React frontend, CSS Modules, and responsive layout guidelines.",
      image: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&q=80&w=800",
      tags: ["React", "CSS Modules", "Vite", "Local Storage"],
      liveUrl: "#",
      githubUrl: "https://github.com",
      category: "Web Applications"
    },
    {
      id: "e-shop",
      title: "TechMart Gadget Hub",
      description: "An interactive e-commerce product catalog with dynamic filter options, shopping cart state management, and dark theme compatibility.",
      longDescription: "TechMart is a responsive storefront that allows users to search, filter by category, and add items to a persistent shopping cart. Features interactive detail modals and sleek glassmorphic UI cards.",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800",
      tags: ["React", "State Management", "Modular CSS", "Dynamic Routing"],
      liveUrl: "#",
      githubUrl: "https://github.com",
      category: "E-Commerce"
    },
    {
      id: "it-inventory",
      title: "IT Asset Management System",
      description: "A database-driven web application for IT administrators to manage, assign, and track company hardware and software resources.",
      longDescription: "Designed to help IT departments monitor laptop allocations, software licensing expiries, and repair schedules. Includes detailed search forms, pagination, and CSV data export functionality.",
      image: "https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&q=80&w=800",
      tags: ["React", "Context API", "CSS Modules", "Charts.js"],
      liveUrl: "#",
      githubUrl: "https://github.com",
      category: "IT Systems"
    }
  ],

  education: [
    {
      degree: "Bachelor of Science in Information Technology",
      institution: "State Institute of Technology",
      period: "2023 - Present",
      grade: "CGPA: 3.82/4.00",
      details: "Specializing in Software Development, Database Management, and Web Security. Academic Head List for consecutive semesters."
    },
    {
      degree: "High School Diploma (Science & Computer Science)",
      institution: "National Academic School",
      period: "2021 - 2023",
      grade: "Grade: A+",
      details: "Focused on Physics, Mathematics, Chemistry, and Advanced Computer Programming (Java & C++)."
    }
  ],

  experience: [
    {
      role: "Junior Web Developer Intern",
      company: "InnovateTech Solutions",
      period: "June 2025 - August 2025",
      description: [
        "Collaborated in a team of 4 to design and build modular React components for a customer portal.",
        "Refactored legacy CSS code to CSS Modules, improving style scoping and maintainability by 30%.",
        "Assisted in integrating RESTful APIs and optimizing application loading speed by lazy loading assets."
      ]
    },
    {
      role: "IT Lab Assistant",
      company: "University IT Services",
      period: "September 2024 - May 2025",
      description: [
        "Provided technical support to 150+ students in setting up coding environments, IDEs, and database connections.",
        "Maintained lab systems, performed OS installations, and diagnosed local networking conflicts.",
        "Created user-friendly setup guides for college git server authentication."
      ]
    }
  ],

  resume: {
    summary: "Dedicated, detail-oriented IT Student with practical hands-on experience in building modern web applications. Eager to leverage strong analytical and programming skills to contribute to collaborative developer teams.",
    languages: ["English (Fluent)", "Hindi/Urdu (Native)"],
    certifications: [
      { name: "React Developer Professional Certificate", issuer: "Meta (Coursera)", year: "2025" },
      { name: "Database Design and SQL Foundations", issuer: "Oracle Academy", year: "2024" },
      { name: "Introduction to Cybersecurity", issuer: "Cisco Networking Academy", year: "2024" }
    ]
  }
};
