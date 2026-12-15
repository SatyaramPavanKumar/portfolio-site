import "../../styles/contact.css";
import { motion as Motion } from "framer-motion";

export default function Contact() {
  return (
    <Motion.section
      id="contact"
      className="contact-section"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6 }}
    >
      <h2 className="contact-title">Let&apos;s Connect</h2>

      <div className="contact-card">
        <p>
          <strong>Phone / WhatsApp:</strong>{" "}
          <a href="tel:+918686164221">+91 8686164221</a>
        </p>

        <p>
          <strong>Email:</strong>{" "}
          <a href="mailto:satyaram.9021@gmail.com">satyaram.9021@gmail.com</a>
        </p>

        <p>
          <strong>Notice Period:</strong> 90 Days (Negotiable)
        </p>


        <div className="contact-links">
          <div>
            <strong>LinkedIn:</strong>
            <br />
            <a href="https://www.linkedin.com/in/satya-ram-5a0b7a1b8/"
              target="_blank" rel="noreferrer">
              View LinkedIn
            </a>
          </div>

          <div>
            <strong>Naukri:</strong>
            <br />
            <a href="https://www.naukri.com/mnjuser/profile?id=&altresid"
              target="_blank" rel="noreferrer">
              View Naukri Profile
            </a>
          </div>

          <div>
            <strong>GitHub:</strong>
            <br />
            <a href="https://github.com/SatyaramPavanKumar"
              target="_blank" rel="noreferrer">
              View GitHub
            </a>
          </div>
        </div>

      </div>
    </Motion.section>
  );
}
