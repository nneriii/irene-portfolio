
import { ArrowUpRight, Download } from "lucide-react";
import "./Contact.css";

function Contact() {
  return (
    <section id="contact" className="contact-section">
      <div className="contact-label">
        <span>06 — CONTACT</span>
        <span>GET IN TOUCH</span>
      </div>

      <div className="contact-content">
        <div className="contact-heading">
          <div className="contact-title-group">
            <span className="contact-eyebrow">
              OPEN TO INTERNSHIP OPPORTUNITIES
            </span>

            <h2>
              Let's connect for
              <br />
              <em>future opportunities.</em>
            </h2>
          </div>

          <p>
            I'm currently seeking internship opportunities in Data Analytics, Database Technology, and related fields. I'm eager to apply my skills, gain practical experience, and contribute to meaningful projects.
          </p>
        </div>

        <div className="contact-email-block">
          <span className="contact-info-label">
            EMAIL ADDRESS
          </span>

          <a
            href="mailto:irenefelicia556@gmail.com"
            className="contact-email"
          >
            <span>irenefelicia556@gmail.com</span>
            <ArrowUpRight size={22} />
          </a>
        </div>

        <div className="contact-bottom">
          <div className="contact-socials">
            <span className="contact-info-label">
              PROFESSIONAL LINKS
            </span>

            <div className="contact-social-links">
              <a
                href="https://www.linkedin.com/in/irene-felicia-2778a5325/"
                target="_blank"
                rel="noopener noreferrer"
              >
                LinkedIn
                <ArrowUpRight size={15} />
              </a>

              <a
                href="https://github.com/nneriii/"
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub
                <ArrowUpRight size={15} />
              </a>
            </div>
          </div>

          <a
            href="/Curriculum Vitae_Irene Felicia.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="contact-cv"
          >
            <Download size={17} />
            Download CV
            <ArrowUpRight size={15} />
          </a>
        </div>
      </div>

      <footer className="contact-footer">
        <span>© 2026 — PORTFOLIO</span>
        <span>IRENE FELICIA</span>
      </footer>
    </section>
  );
}

export default Contact;