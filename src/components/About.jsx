
import { ArrowUpRight } from "lucide-react";
import "./About.css";

const highlights = [
  {
    number: "01",
    title: "Database Technology",
    description: "Building structured data foundations through database design, SQL, and data management.",
  },
  {
    number: "02",
    title: "Data Analytics",
    description: "Exploring datasets, identifying patterns, and turning raw information into useful insights.",
  },
  {
    number: "03",
    title: "Data Visualization",
    description: "Communicating analytical findings through dashboards, reports, and visual storytelling.",
  },
];

function About() {
  return (
    <section id="about" className="about-section">
      <div className="about-topline">
        <span>01 — THE ANALYST</span>
        <span>A LITTLE ABOUT ME</span>
      </div>

      <div className="about-layout">
        <div className="about-intro">
          <p className="about-eyebrow">BEYOND THE NUMBERS</p>

          <h2>
            Every dataset
            <br />
            has a <em>story</em> to tell.
          </h2>

          <p className="about-description">
            I'm Irene Felicia, a Computer Science student at BINUS University
            specializing in Database Technology. I'm interested in exploring
            data, understanding how information connects, and transforming
            complex datasets into meaningful insights.
          </p>

          <p className="about-description">
            Through academic projects and internship experience, I have gained practical
            experience in data preparation, exploratory data analysis, SQL-based database
            management, and dashboard development. I enjoy working with data to identify
            patterns, solve problems, and communicate findings through meaningful
            visualizations.
          </p>

          <a href="#projects" className="about-link">
            Explore my work <ArrowUpRight size={17} />
          </a>
        </div>

        <div className="about-highlights">
          <div className="about-card-heading">
            <span>AREAS OF INTEREST & EXPERTISE</span>
            <span>01 / 03</span>
          </div>

          {highlights.map((item) => (
            <article className="about-highlight" key={item.number}>
              <span className="highlight-number">{item.number}</span>

              <div className="highlight-content">
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>

              <ArrowUpRight className="highlight-arrow" size={20} />
            </article>
          ))}

          <div className="about-note">
            <span>CURIOUS BY NATURE.</span>
            <span>DRIVEN BY DATA.</span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;