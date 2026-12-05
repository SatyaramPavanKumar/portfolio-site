import "../../styles/skills.css";
import { motion as Motion } from "framer-motion";

const skillCategories = [
  {
    title: "Programming Languages",
    skills: "C#, JavaScript (ES6+), TypeScript, SQL (T-SQL)",
  },
  {
    title: "Web Frameworks & Tech",
    skills:
      "ASP.NET Core (3.0/8.0), ASP.NET MVC/Web Forms (4.8/3.5), SignalR, Entity Framework Core, ADO.NET, LINQ",
  },
  {
    title: "Front-End Development",
    skills: "React.js, HTML5, CSS3, Bootstrap, jQuery, Ajax, Razor Pages",
  },
  {
    title: "API & Security",
    skills:
      "RESTful APIs, GraphQL, Webhooks, OAuth2, JWT Authentication, OWASP Compliance",
  },
  {
    title: "Databases",
    skills:
      "Microsoft SQL Server (MSSQL, Stored Procedures, Views, Joins, Indexing)",
  },
  {
    title: "IDE",
    skills: "Visual Studio (2008, 2015, 2022)",
  },
  {
    title: "Version Control & CI/CD",
    skills:
      "Git (branching, merging, conflict resolution), GitLab (YAML scripting for CI/CD pipelines)",
  },
  {
    title: "Deployment & Hosting",
    skills: "IIS (Internet Information Services)",
  },
  {
    title: "Developer Tools",
    skills: "Postman, Swagger",
  },
  {
    title: "Architecture & Design",
    skills:
      "N-Tier Architecture, Role-Based Access Control (RBAC), Workflow Automation, API Integration, Secure Coding Practices",
  },
];

export default function Skills() {
  return (
    <Motion.section
      id="skills"
      className="skills-section"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.7 }}
    >
      <h2 className="skills-title">Technical Expertise</h2>

      <div className="skills-grid">
        {skillCategories.map((item, index) => (
          <Motion.div
            className="skill-card"
            key={index}
            whileHover={{ y: -6 }}
            transition={{ duration: 0.2 }}
          >
            <h3>{item.title}</h3>
            <p>{item.skills}</p>
          </Motion.div>
        ))}
      </div>
    </Motion.section>
  );
}
