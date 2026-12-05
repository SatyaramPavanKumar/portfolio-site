import "../../styles/experience.css";
import { motion as Motion } from "framer-motion";

const experiences = [
  {
    date: "Apr 2025 - Present",
    company: "Entro Labs IT Solutions Pvt Ltd | Vijayawada",
    client: "Client: APCRDA (Andhra Pradesh Capital Region Development Authority)",
    role: ".NET Full Stack Developer",
    stack:
      "C#, ASP.NET Core, ASP.NET Framework (MVC / Web Forms), Razor Pages, REST / SOAP APIs, OAuth2 & JWT, EF Core, LINQ, ADO.NET, MS SQL Server, IIS",
  },
  {
    date: "Aug 2024 - Apr 2025",
    company: "ACS Technologies Limited | Kochi",
    client: "Client: Navy Headquarters (Indian Navy)",
    role: "Software Developer",
    stack:
      "ASP.NET Core 6, ASP.NET Web Forms, C#, Entity Framework / EF Core, LINQ, SQL Server, SignalR, JavaScript, HTML, CSS, Razor Pages",
  },
  {
    date: "Apr 2023 - Apr 2024",
    company: "Siyanda Info Tech | Vizag",
    client: "Client: Naval Dockyard",
    role: "Software Developer",
    stack:
      "ASP.NET Web Forms (.NET Framework 3.5/4.6.1/4.8), C#, ADO.NET, SQL Server, JavaScript, jQuery, HTML, CSS, Crystal Reports, IIS",
  },
  {
    date: "Jun 2022 - Jan 2023",
    company: "GVR Info Systems | Hyderabad",
    client: "Client: Employees' State Insurance Corporation (ESIC)",
    role: "Software Developer",
    stack:
      "ASP.NET Web Forms (.NET Framework 3.5), C#, SQL Server, JavaScript, HTML, CSS, IIS",
  },
];

export default function Experience() {
  return (
    <Motion.section
      id="experience"
      className="timeline-section"
      initial={{ opacity: 0, y: 70 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.8 }}
    >
      <h2 className="timeline-title">Career Journey</h2>

      <div className="timeline">
        {experiences.map((exp, index) => (
          <Motion.div
            className="timeline-item"
            key={index}
            whileHover={{ x: 4 }}
            transition={{ duration: 0.2 }}
          >
            <div className="timeline-dot" />

            <div className="timeline-content">
              <h3>{exp.date}</h3>
              <h4>{exp.company}</h4>
              <p className="timeline-role">{exp.role}</p>
              <p className="timeline-client">{exp.client}</p>
              <p className="timeline-stack">{exp.stack}</p>
            </div>
          </Motion.div>
        ))}
      </div>
    </Motion.section>
  );
}
