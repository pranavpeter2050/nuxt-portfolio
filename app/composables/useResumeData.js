export const useResumeData = () => {
  // This is all the static data for your portfolio, making it easy to update.
  const resumeData = {
    name: "Pranav Peter",
    title: "Full Stack Developer",
    experienceYears: "5+",
    resumeLink: '/Pranav_Peter-Resume.pdf',
    skills: {
      frontend: ["Vue.js", "React", "JavaScript (ES6+)", "HTML5", "CSS3", "Tailwind CSS", "Bootstrap", "OutSystems"],
      backend: ["Laravel", "PHP", "SQL", "C++"],
      tools: ["WordPress", "Git/GitLab/GitHub", "JIRA", "Visual Studio Code", "Linux/Windows"],
    },
    projects: [
      {
        name: "Certificate Generator Application",
        description: "Full stack application that securely generates 'Certificates of Appreciation' for volunteers. Features a dashboard for client data management and uses **Laravel Sanctum** for robust authentication.",
        stack: ["Laravel", "VueJS", "SQL", "Sanctum"],
      },
      {
        name: "Bluelink Website & Custom CMS",
        description: "Engineered a **Vue Single-Page Application (SPA)** that consumes dynamic data from a custom-built Laravel backend via dedicated **Rest APIs**, allowing clients to edit all website content easily.",
        stack: ["Laravel API", "VueJS SPA", "Rest APIs"],
      },
      {
        name: "Breezair Custom WordPress Theme",
        description: "Developed a custom, pixel-perfect WordPress theme from a raw design. Implemented **Custom Post Types** and **Taxonomies** for flexible product management, filtering, and sorting.",
        stack: ["WordPress", "PHP", "HTML5/CSS3"],
      },
      {
        name: "Dashboard & Management Systems",
        description: "Experience building multiple data-heavy CMS and dashboard tools used for centralized management of business data, ensuring high availability and secure data access primarily using the Laravel/Vue stack.",
        stack: ["Laravel", "VueJS", "Data-Intensive"],
      },
    ]
  };
  
  return {
    resumeData
  }
}