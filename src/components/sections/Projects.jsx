import "../../styles/projects.css";
import { motion as Motion } from "framer-motion";

const projects = [
  {
    title: "APCRDA Enterprise Portals & API Integration",
    duration: "Apr 2025 - Present",
    role: "Entro Labs IT Solutions Pvt Ltd — Client: APCRDA",
    points: [
      "Engineered and maintained mission-critical APCRDA portals and dedicated portals (such as Careers) using ASP.NET Core, ASP.NET Framework (MVC / Web Forms), C#, Razor Pages, SQL Server, and Entity Framework.",
      "Migrated outbound vendor API authentication from legacy static keys to time-limited OAuth2 and JWT Bearer token protocols for cross-system data exchange.",
      "Spearheaded application hardening and vulnerability remediation during OWASP/ZAP security audits (session management, anti-forgery tokens, captcha validation, CSP headers).",
      "Integrated IGRS, ArcGIS, Aadhaar, NPCI, and CDAC SMS APIs, executing SQL Server data reconciliation, REST/SOAP schema validation, and automated retry handling for production API failures.",
      "Deployed and configured applications on IIS (Application Pools, domain identities) and translated Government Orders (GOs) into technical workflows with stakeholders.",
    ],
  },
  {
    title: "Indian Navy NOC Management & Mail Management System (MMS)",
    duration: "Aug 2024 - Apr 2025",
    role: "ACS Technologies Limited — Client: Navy Headquarters",
    points: [
      "Developed a role-based NOC Management System with dynamic approval hierarchy generation based on department and designation.",
      "Implemented multi-level approval workflows, real-time approval status tracking, officer delegation during unavailability, and digitally signed approval documents.",
      "Built real-time mail notifications and live alerts using SignalR in the Mail Management System (MMS).",
      "Enhanced Inbox, Reply-All, and file-sharing modules for inter-unit communication and digital document management.",
    ],
  },
  {
    title: "Naval Dockyard Management System",
    duration: "Apr 2023 - Apr 2024",
    role: "Siyanda Info Tech — Client: Naval Dockyard",
    points: [
      "Developed and maintained core operations modules supporting ship maintenance, inspections, work planning, and material management in a large-scale Wipro-built application.",
      "Independently delivered workflow enhancements, business process automation, and complex enterprise reporting solutions using Crystal Reports and ADO.NET.",
      "Designed and developed MIS reports, work assignment workflows, approval processes, and operational dashboards across multiple departments.",
      "Provided production support, bug fixes, performance tuning, and client-driven change implementations.",
    ],
  },
  {
    title: "ESIC Recovery Module",
    duration: "Jun 2022 - Jan 2023",
    role: "GVR Info Systems — Client: Employees' State Insurance Corporation (ESIC)",
    points: [
      "Maintained and enhanced the ESIC Recovery Module using ASP.NET Web Forms (.NET Framework 3.5), C#, SQL Server, and IIS.",
      "Debugged and resolved application issues, supporting business workflow improvements and system stability in a government-sector environment.",
      "Implemented minor feature enhancements and change requests in collaboration with senior developers.",
    ],
  },
];

export default function Projects() {
  return (
    <Motion.section
      id="projects"
      className="projects-section"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.7 }}
    >
      <h2 className="projects-title">Featured Enterprise Projects</h2>

      <div className="projects-list">
        {projects.map((project, index) => (
          <Motion.div
            key={index}
            className="project-card"
            whileHover={{ y: -8 }}
            transition={{ duration: 0.25 }}
          >
            <h3>{project.title}</h3>
            <p className="project-duration">
              <strong>{project.duration}</strong>
            </p>
            <p className="project-role">{project.role}</p>

            <ul>
              {project.points.map((point, i) => (
                <li key={i}>{point}</li>
              ))}
            </ul>
          </Motion.div>
        ))}
      </div>
    </Motion.section>
  );
}
