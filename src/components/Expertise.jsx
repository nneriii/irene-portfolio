
import {
  Database,
  ChartNoAxesCombined,
  Workflow,
  BrainCircuit,
  ArrowUpRight,
} from "lucide-react";
import "./Expertise.css";

const expertiseData = [
  {
    number: "01",
    title: "Database Management",
    description:
      "Organizing, structuring, and managing relational data to build reliable database foundations.",
    tools: ["SQL", "MySQL", "PostgreSQL", "Supabase"],
    focus: "DATABASE SYSTEMS",
    icon: Database,
  },
  {
    number: "02",
    title: "Data Analytics",
    description:
      "Exploring datasets, identifying patterns, and extracting meaningful information through analysis.",
    tools: [
      "Python",
      "Pandas",
      "Data Cleaning",
      "EDA",
      "Statistical Analysis",
      "Feature Engineering",
    ],
    focus: "ANALYTICAL METHODS",
    icon: ChartNoAxesCombined,
  },
  {
    number: "03",
    title: "Business Intelligence & Visualization",
    description:
      "Presenting analytical findings through dashboards, reports, and clear data visualizations.",
    tools: ["Power BI", "Tableau", "Looker Studio", "Matplotlib", "Seaborn"],
    focus: "DATA COMMUNICATION",
    icon: Workflow,
  },
  {
    number: "04",
    title: "Data Engineering & Machine Learning",
    description:
      "Processing and transforming large datasets while applying machine learning techniques to identify patterns and support data-driven insights.",
    tools: [
      "Pentaho",
      "Apache Spark",
      "PySpark",
      "HDFS",
      "K-Means Clustering",
      "Linear & Logistic Regression",
    ],
    focus: "ADVANCED DATA PROCESSING",
    icon: BrainCircuit,
  },
];

function Expertise() {
  return (
    <section id="skills" className="expertise-section">
      <div className="expertise-topline">
        <span>02 — MY EXPERTISE</span>
        <span>TOOLS & CAPABILITIES</span>
      </div>

      <div className="expertise-heading">
        <div>
          <p className="expertise-eyebrow">WHAT I BRING TO THE TABLE</p>
          <h2>
            A toolkit
            <br />
            built around <em>data.</em>
          </h2>
        </div>

        <p className="expertise-intro">
          Combining database knowledge, analytical thinking, and visualization
          skills to turn information into meaningful insights.
        </p>
      </div>

      <div className="expertise-grid">
        {expertiseData.map((item) => {
          const Icon = item.icon;

          return (
            <article className="expertise-card" key={item.number}>
              <div className="expertise-card-top">
                <span>{item.number}</span>
                <Icon size={25} strokeWidth={1.5} />
              </div>

              <div className="expertise-card-content">
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>

              <div className="expertise-tools">
                {item.tools.map((tool) => (
                  <span key={tool}>{tool}</span>
                ))}
              </div>

              <div className="expertise-card-bottom">
                <span>{item.focus}</span>
                <ArrowUpRight size={18} />
              </div>
            </article>
          );
        })}
      </div>

      <div className="expertise-footer">
        <span>ALWAYS LEARNING. ALWAYS EXPLORING.</span>
        <span>04 AREAS OF EXPERTISE</span>
      </div>
    </section>
  );
}

export default Expertise;