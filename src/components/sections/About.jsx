import "../../styles/about.css";
import { motion as Motion } from "framer-motion";

export default function About() {
  return (
    <Motion.section
      id="about"
      className="about-section"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.7 }}
    >
      <h2 className="about-title">Professional Summary</h2>

      <div className="about-container">
        <div className="about-content">
          <p>
            .NET Full Stack Developer with 4.5+ years of experience designing,
            developing, and maintaining enterprise web applications for
            government and defence organizations.
          </p>

          <p>
            Experienced in ASP.NET Core (3.0/8.0), ASP.NET MVC/Web Forms
            (4.8/3.5), C#, SQL Server, REST APIs, GraphQL, Webhooks, SignalR,
            OAuth2, and JWT-based security implementations.
          </p>

          <p>
            Proven ability to deliver workflow-driven applications, complex
            third-party government and vendor integrations (IGRS, ArcGIS,
            Aadhaar, NPCI, CDAC SMS), OWASP/ZAP security hardening, production
            support, and business-critical solutions in high-security
            environments.
          </p>

          <p>
            <strong>Education:</strong> B.Sc. in Electronics and Computers –
            Krishna University (2022).
          </p>
        </div>

        <div className="about-highlights">
          <div className="highlight-card">
            <h3>4.5+ Years</h3>
            <p>Enterprise Experience</p>
          </div>

          <div className="highlight-card">
            <h3>.NET Full Stack</h3>
            <p>ASP.NET Core &amp; Web Forms</p>
          </div>

          <div className="highlight-card">
            <h3>API &amp; Security</h3>
            <p>OAuth2, JWT &amp; OWASP</p>
          </div>

          <div className="highlight-card">
            <h3>Gov &amp; Defence</h3>
            <p>APCRDA, Indian Navy &amp; ESIC</p>
          </div>
        </div>
      </div>
    </Motion.section>
  );
}
