import "../../styles/interests.css";
import { motion as Motion } from "framer-motion";

const interests = [
  {
    title: "Security-Centric System Development",
    description:
      "Focused on designing secure government and defence systems with OAuth2, JWT Bearer authentication, OWASP/ZAP compliance, and role-based access control (RBAC).",
  },
  {
    title: "Government & Third-Party API Ecosystems",
    description:
      "Experienced in integrating mission-critical external services (IGRS, ArcGIS, Aadhaar, NPCI, CDAC SMS) with strict schema validation, data reconciliation, and retry resilience.",
  },
  {
    title: "Workflow & Real-Time Automation",
    description:
      "Passionate about multi-level approval engines, dynamic hierarchy routing, digital document signing, and SignalR-powered live notification systems.",
  },
  {
    title: "Enterprise Architecture & Modernization",
    description:
      "Focused on N-Tier architecture, maintainable C# / ASP.NET Core modules, SQL Server indexing & query tuning, and modern React.js front-end integration.",
  },
];

export default function Interests() {
  return (
    <Motion.section
      id="interests"
      className="interests-section"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.7 }}
    >
      <h2 className="interests-title">Core Focus &amp; Engineering Interests</h2>

      <div className="interests-grid">
        {interests.map((item, index) => (
          <Motion.div
            className="interest-card"
            key={index}
            whileHover={{ y: -6 }}
            transition={{ duration: 0.2 }}
          >
            <h3>{item.title}</h3>
            <p>{item.description}</p>
          </Motion.div>
        ))}
      </div>
    </Motion.section>
  );
}
