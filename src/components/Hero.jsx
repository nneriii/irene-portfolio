
import { ArrowDown, ArrowUpRight } from "lucide-react";
import "./Hero.css";

function Hero() {
  const goToProjects = () => {
    document.getElementById("projects")?.scrollIntoView({
      behavior: "smooth",
    });
  };

  return (
    <section className="hero" id="home">
      <div className="hero-grid">
        <div className="hero-content">
          <div className="hero-label">
            <span className="status-dot"></span>
            DATA ANALYTICS & DATABASE PORTFOLIO
          </div>

          <p className="hero-intro">Hello, I'm Irene Felicia.</p>

          <h1>
            Turning Data
            <br />
            Into <span>Meaningful</span>
            <br />
            Insights.
          </h1>

          <p className="hero-description">
            Computer Science student at BINUS University, specializing in Database Technology,
            with hands-on experience in SQL, PostgreSQL, Python, and data analytics. Interested
            in transforming raw data into meaningful insights through data analysis, database
            management, and problem-solving.
          </p>

          <div className="hero-actions">
            <button onClick={goToProjects} className="hero-primary">
              Explore My Work <ArrowUpRight size={18} />
            </button>

            <a href="#about" className="hero-secondary">
              Get to know me <ArrowDown size={16} />
            </a>
          </div>
        </div>

        <div className="hero-visual">
          <div className="visual-top">
            <span>ANALYTICAL THINKING</span>
            <span>01 / 06</span>
          </div>

          <div className="visual-chart">
            <div className="chart-label">DATA → INSIGHT</div>
            <div className="chart-bars">
              {[42, 56, 49, 70, 61, 84, 74, 96].map(
                (height, index) => (
                  <div
                    key={index}
                    className="chart-bar"
                    style={{ height: `${height}%` }}
                  />
                )
              )}
            </div>
            <div className="chart-bottom">
              <span>EXPLORE</span>
              <span>ANALYZE</span>
              <span>DISCOVER</span>
            </div>
          </div>

          <div className="visual-footer">
            <span>CURIOUS BY NATURE.</span>
            <span>DRIVEN BY DATA.</span>
          </div>
        </div>
      </div>

      <div className="hero-bottom">
        <span>BASED IN INDONESIA</span>
        <span>COMPUTER SCIENCE · BINUS UNIVERSITY</span>
        <span>SCROLL TO EXPLORE ↓</span>
      </div>
    </section>
  );
}

export default Hero;