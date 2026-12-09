
import "./DataLab.css";
import { ArrowUpRight } from "lucide-react";
import { useNavigate } from "react-router-dom";

const projects = [
  {
    number: "01",
    category: "DATA ANALYTICS",
    title: "Cafe Sales Analysis",
    description:
      "Analyzing sales performance, customer behavior, and revenue patterns through data cleaning, exploratory analysis, and visualization.",
    tools: ["Python", "Tableau"],
    image: "/images/projects/cafe-sales.png",
    path: "/projects/cafe-sales",
  },
  {
    number: "02",
    category: "DATA ENGINEERING & BUSINESS INTELLIGENCE",
    title: "Global Food Waste Analytics",
    description:
      "Analyzing global food waste data through ETL processes, data cleaning, database modeling, and interactive Power BI dashboards.",
    tools: ["Pentaho", "MySQL", "Power BI"],
    image: "/images/projects/food-waste.png",
    path: "/projects/food-waste",
  },
  {
    number: "03",
    category: "BIG DATA & MACHINE LEARNING",
    title: "Lending Club Loan Risk Analytics",
    description:
      "Analyzing loan data through distributed processing, machine learning, and clustering to identify patterns in borrower characteristics and credit risk profiles.",
    tools: ["HDFS", "PySpark", "Power BI"],
    image: "/images/projects/lending-club.png",
    path: "/projects/lending-club",
  },
  {
    number: "04",
    category: "DATABASE DESIGN",
    title: "Tourism & Hospitality Database",
    description:
      "Designing a relational database structure for managing travel packages and reservation data, with a focus on normalization and SQL.",
    tools: ["SQL", "Database Design"],
    image: "/images/projects/tourism-database.png",
    path: "/projects/tourism-database",
  },
  {
    number: "05",
    category: "WEB & DATABASE SYSTEM",
    title: "KostFind",
    description:
      "Developing a student accommodation platform with property listings, search features, survey scheduling, and transaction management.",
    tools: ["React", "Supabase", "PostgreSQL"],
    image: "/images/projects/kostfind.png",
    path: "/projects/kostfind",
  },
];

function DataLab() {
  const navigate = useNavigate();

  return (
    <section className="data-lab" id="projects">
      <div className="data-lab-topline">
        <span>03 — SELECTED WORK</span>
        <span>PROJECTS & CASE STUDIES</span>
      </div>

      <div className="section-heading">
        <div>
          <span className="eyebrow">SELECTED WORK / 2026</span>
          <h2>
            Data Lab<span>.</span>
          </h2>
        </div>

        <p>
          A collection of analytical projects, database solutions,
          and experiments turning raw data into meaningful insights.
        </p>
      </div>

      <div className="project-list">
        {projects.map((project) => (
          <article className="project-card" key={project.number}>
            <div className="project-image">
              <img
                src={project.image}
                alt={`${project.title} preview`}
                onError={(event) => {
                  event.currentTarget.style.display = "none";
                }}
              />
              <span className="project-number">{project.number}</span>
            </div>

            <div className="project-content">
              <span className="project-category">
                {project.category}
              </span>

              <h3>{project.title}</h3>
              <p>{project.description}</p>

              <div className="project-tools">
                {project.tools.map((tool) => (
                  <span key={tool}>{tool}</span>
                ))}
              </div>

              <button
                className="project-link"
                onClick={() => navigate(project.path)}
              >
                View Case Study <ArrowUpRight size={16} />
              </button>
            </div>
          </article>
        ))}
      </div>

      <div className="data-lab-footer">
        <span>ANALYTICS / DATABASE / VISUALIZATION</span>
        <span>05 SELECTED PROJECTS</span>
      </div>
    </section>
  );
}

export default DataLab;