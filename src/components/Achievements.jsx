
import { Award, ArrowUpRight } from "lucide-react";
import "./Achievements.css";

const achievements = [
  {
    year: "2026",
    category: "NATIONAL ESSAY COMPETITION",
    title: "Young Innovators Competition 2026",
    recognition: "Semifinalist",
    essay:
      "Dari Sisa Menjadi Manfaat: Inovasi Aplikasi Digital Berbasis AI (SAFO) dalam Mengatasi Darurat Food Waste di Indonesia.",
    description:
      "Proposed SAFO (Smart AI for Food Optimization), an AI-powered digital ecosystem designed to reduce food waste across households, restaurants, and hotels. The concept integrates automated food data acquisition, smart inventory management, AI-based demand prediction, food safety screening, and urgency-based food redistribution to improve food utilization and minimize waste.",
  },
];

function Achievements() {
  return (
    <section className="achievements" id="achievements">
      <div className="achievements-topline">
        <span>06 — RECOGNITION</span>
        <span>ACHIEVEMENTS & AWARDS</span>
      </div>

      <div className="achievements-heading">
        <div>
          <span className="achievements-eyebrow">
            MILESTONES & RECOGNITION
          </span>
          <h2>
            Achievements<span>.</span>
          </h2>
        </div>

        <p>
          A collection of milestones that reflect my curiosity,
          initiative, and passion for developing new ideas.
        </p>
      </div>

      <div className="achievements-list">
        {achievements.map((item, index) => (
          <article className="achievement-card" key={item.title}>
            <div className="achievement-number">
              0{index + 1}
            </div>

            <div className="achievement-main">
              <div className="achievement-meta">
                <span>{item.year}</span>
                <span>{item.category}</span>
              </div>

              <h3>{item.title}</h3>

              <span className="achievement-recognition">
                <Award size={15} />
                {item.recognition}
              </span>

              <p className="achievement-essay">
                <strong>Essay:</strong> {item.essay}
              </p>

              <p className="achievement-description">
                {item.description}
              </p>

              <a
                href="/YIC2026_Essay_Teknologi dan Digitalisasi_SAFO untuk Mengatasi Food Waste.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="achievement-document-link"
              >
                View Essay
                <ArrowUpRight size={16} />
              </a>
            </div>

            <div className="achievement-icon">
              <Award size={30} strokeWidth={1.3} />
            </div>
          </article>
        ))}
      </div>

      <div className="achievements-footer">
        <span>IDEAS / RESEARCH / INNOVATION</span>
        <span>01 RECOGNITION</span>
      </div>
    </section>
  );
}

export default Achievements;