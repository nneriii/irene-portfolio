
import "./FoodWaste.css";
import {
  ArrowLeft,
  ArrowUpRight,
  ExternalLink,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import CaseStudyFooter from "../components/CaseStudyFooter";

const projectImages = {
  etlMain: "/images/projects/food-waste-etl-main.png",
  etlFact: "/images/projects/food-waste-etl-fact.png",
  etlJob: "/images/projects/food-waste-etl-job.png",
  schema: "/images/projects/food-waste-schema.png",
};

const dashboards = [
  {
    number: "01",
    title: "Global Food Waste Overview",
    description:
      "An overview of global food waste indicators, including total food waste, economic loss, country rankings, food category contributions, and yearly trends from 2018 to 2024.",
    image: "/images/projects/food-waste.png",
  },
  {
    number: "02",
    title: "Detailed Food Waste Analysis",
    description:
      "A deeper analysis of food waste composition, economic loss by category, waste per capita across countries, and the relationship between total food waste and economic loss.",
    image: "/images/projects/food-waste1.png",
  },
];

const etlShowcase = [
  {
    label: "MAIN TRANSFORMATION",
    title: "Data Cleaning Workflow",
    description:
      "Processing raw CSV data through column selection, standardization, filtering, sorting, duplicate removal, and country-level aggregation.",
    image: projectImages.etlMain,
  },
  {
    label: "FACT TABLE",
    title: "Fact Table Loading",
    description:
      "Retrieving country, year, and food category keys through database lookups before loading the records into the fact table.",
    image: projectImages.etlFact,
  },
  {
    label: "JOB ORCHESTRATION",
    title: "Automated ETL Workflow",
    description:
      "Connecting the individual transformations in sequence, from the initial execution to successful completion.",
    image: projectImages.etlJob,
  },
];

const projectDetails = [
  { label: "Dataset", value: "Global Food Wastage Dataset" },
  { label: "Period", value: "2018–2024" },
  { label: "ETL Tool", value: "Pentaho Data Integration" },
  { label: "Database & BI", value: "MySQL · Power BI" },
];

const processSteps = [
  {
    number: "01",
    title: "Data Extraction",
    description:
      "Importing the Global Food Wastage Dataset (2018–2024) from Kaggle in CSV format into Pentaho Data Integration.",
  },
  {
    number: "02",
    title: "Data Cleaning",
    description:
      "Selecting relevant attributes, standardizing formats, filtering invalid records, and removing duplicate data.",
  },
  {
    number: "03",
    title: "Data Transformation",
    description:
      "Aggregating food waste data by country and preparing country, year, food category, and fact table records.",
  },
  {
    number: "04",
    title: "Data Loading",
    description:
      "Loading the cleaned and transformed records into MySQL tables for structured analysis and Power BI reporting.",
  },
];

const findings = [
  {
    number: "01",
    label: "COUNTRY COMPARISON",
    title: "Turkey records the highest total food waste.",
    description:
      "Turkey ranks first with approximately 13.8M in total food waste. Meanwhile, Spain records the highest economic loss at approximately 13.7M.",
  },
  {
    number: "02",
    label: "FOOD CATEGORY",
    title: "Prepared Food contributes the largest share of waste.",
    description:
      "Prepared Food accounts for 35.86M of total food waste, representing 14.31% of the total. It is followed by Beverages and Bakery Items.",
  },
  {
    number: "03",
    label: "YEARLY TREND",
    title: "Global food waste fluctuates between 2018 and 2024.",
    description:
      "Food waste decreased in 2022, reached its highest level in 2023, and slightly declined again in 2024.",
  },
];

function ImageShowcase({ image, title, description, label }) {
  return (
    <article className="fw-image-showcase">
      <div className="fw-showcase-top">
        <span>{label}</span>
        <span>PENTAHO DATA INTEGRATION</span>
      </div>

      <a
        className="fw-showcase-image"
        href={image}
        target="_blank"
        rel="noreferrer"
        aria-label={`Open ${title} image`}
      >
        <img src={image} alt={title} loading="lazy" />
        <span className="fw-image-open">
          <ExternalLink size={17} />
        </span>
      </a>

      <div className="fw-showcase-caption">
        <h3>{title}</h3>
        <p>{description}</p>
      </div>
    </article>
  );
}

function FoodWaste() {
  const navigate = useNavigate();

  return (
    <main className="foodwaste-case">
      <section className="fw-hero">
        <button className="fw-back" onClick={() => navigate("/")}>
          <ArrowLeft size={16} />
          Back to Portfolio
        </button>

        <div className="fw-hero-content">
          <span className="fw-eyebrow">
            DATA ENGINEERING / PROJECT 02
          </span>

          <h1>
            Global Food
            <br />
            <em>Waste Analytics.</em>
          </h1>

          <p>
            Building an ETL pipeline to clean, transform, and structure
            global food waste data before turning it into meaningful
            insights through Power BI dashboards.
          </p>

          <div className="fw-tags">
              <span>Pentaho Data Integration</span>
              <span>ETL Pipeline</span>
              <span>MySQL</span>
              <span>Star Schema</span>
              <span>Power BI</span>
              <span>Data Engineering</span>
          </div>
        </div>

        <div className="fw-project-meta">
          {projectDetails.map((item) => (
            <div className="fw-meta-item" key={item.label}>
              <span>{item.label}</span>
              <strong>{item.value}</strong>
            </div>
          ))}
        </div>
      </section>

      <section className="fw-overview">
        <div className="fw-section-label">
          <span>01 — PROJECT OVERVIEW</span>
          <span>THE CONTEXT</span>
        </div>

        <div className="fw-overview-grid">
          <h2>
            Making food waste
            <br />
            data more
            <br />
            <em>reliable and useful.</em>
          </h2>

          <div className="fw-overview-text">
            <p>
              Food waste is a global issue with environmental and
              economic consequences. This project uses the Global
              Food Wastage Dataset (2018–2024) to explore food waste
              patterns across countries, years, and food categories.
            </p>

            <p>
              The main focus is developing an ETL workflow using
              Pentaho Data Integration to clean and transform raw
              data, organizing the processed data in MySQL, and
              presenting the results through Power BI.
            </p>
          </div>
        </div>

        <div className="fw-stats">
          <div>
            <strong>250.62M</strong>
            <span>Total Food Waste (Tons)</span>
          </div>
          <div>
            <strong>250.40M</strong>
            <span>Total Economic Loss (Million)</span>
          </div>
          <div>
            <strong>109.46</strong>
            <span>Avg. Waste Per Capita (Kg)</span>
          </div>
          <div>
            <strong>50.06</strong>
            <span>Avg. Household Waste (%)</span>
          </div>
        </div>

        <p className="fw-stats-note">
          KPI values are presented as shown in the final Power BI dashboard.
        </p>
      </section>

      <section className="fw-process">
        <div className="fw-section-label">
          <span>02 — ETL PIPELINE</span>
          <span>PENTAHO DATA INTEGRATION</span>
        </div>

        <div className="fw-section-heading">
          <h2>
            From raw data
            <br />
            to <em>structured information.</em>
          </h2>

          <p>
            The ETL workflow prepares the original dataset through
            extraction, cleaning, transformation, and loading stages.
          </p>
        </div>

        <div className="fw-process-grid">
          {processSteps.map((step) => (
            <article key={step.number}>
              <span className="fw-step-number">{step.number}</span>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </article>
          ))}
        </div>

        <div className="fw-process-note">
          <span>WORKFLOW AUTOMATION</span>
          <p>
            A Pentaho Job connects the transformation steps and
            executes them in sequence, helping make the ETL workflow
            repeatable and consistent.
          </p>
        </div>

        <div className="fw-technical-showcase">
          <div className="fw-subsection-heading">
            <span>PENTAHO IMPLEMENTATION</span>
            <h3>
              The workflow in <em>action.</em>
            </h3>
            <p>
              The following screenshots show how the ETL process
              was implemented using Pentaho Data Integration.
            </p>
          </div>

          <div className="fw-image-showcase-list">
            {etlShowcase.map((item) => (
              <ImageShowcase
                key={item.label}
                label={item.label}
                title={item.title}
                description={item.description}
                image={item.image}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="fw-database">
        <div className="fw-section-label">
          <span>03 — DATABASE DESIGN</span>
          <span>STAR SCHEMA / MYSQL</span>
        </div>

        <div className="fw-database-grid">
          <div>
            <span className="fw-eyebrow">DATA MODELING / MYSQL</span>
            <h2>
              Structured for
              <br />
              <em>analytical queries.</em>
            </h2>
          </div>

          <div className="fw-database-text">
            <p>
              The database is designed using a Star Schema to organize the processed food waste
              data for analytical purposes. The model separates measurable indicators from
              descriptive attributes, making the dataset easier to analyze across different
              dimensions.
            </p>

            <p>
              The schema consists of one central fact table, Fact_Food_Waste, connected to
              three dimension tables: Dim_Country, Dim_Year, and Dim_Food_Category.
            </p>
          </div>
        </div>

        <div className="fw-schema-image-wrap">
          <a
            href={projectImages.schema}
            target="_blank"
            rel="noreferrer"
            className="fw-schema-image"
            aria-label="Open original Star Schema diagram"
          >
            <img
              src={projectImages.schema}
              alt="Global Food Waste Star Schema showing Fact_Food_Waste and its three dimension tables"
              loading="lazy"
            />
            <span className="fw-image-open">
              <ExternalLink size={17} />
            </span>
          </a>

          <div className="fw-schema-image-caption">
            <div>
              <span>DATABASE MODEL</span>
              <h3>Global Food Waste — Star Schema</h3>
            </div>
            <p>
              The fact table uses country_id, year_id, and category_id as foreign keys to
              connect with their respective dimension tables. These relationships provide the
              foundation for analyzing food waste by country, year, and food category.
            </p>
          </div>
        </div>

        <div className="fw-schema-summary">
          <article>
            <span>FACT TABLE</span>
            <h3>Fact_Food_Waste</h3>
            <p>
              Stores measurable indicators, including total food waste, economic loss,
              population, average waste per capita, and household waste percentage.
            </p>
          </article>

          <article>
            <span>DIMENSION 01</span>
            <h3>Dim_Country</h3>
            <p>
              Provides country identifiers and names for comparing food waste across
              countries.
            </p>
          </article>

          <article>
            <span>DIMENSION 02</span>
            <h3>Dim_Year</h3>
            <p>
              Stores year identifiers and values to support time-based analysis.
            </p>
          </article>

          <article>
            <span>DIMENSION 03</span>
            <h3>Dim_Food_Category</h3>
            <p>
              Provides food category identifiers and names for analyzing waste across
              different food types.
            </p>
          </article>
        </div>
      </section>

      <section className="fw-dashboards">
        <div className="fw-section-label">
          <span>04 — DASHBOARD SHOWCASE</span>
          <span>POWER BI VISUALIZATION</span>
        </div>

        <div className="fw-section-heading">
          <h2>
            Exploring global
            <br />
            <em>food waste patterns.</em>
          </h2>

          <p>
            Two dashboard views designed to explore overall food waste
            indicators and more detailed analytical comparisons.
          </p>
        </div>

        <div className="fw-dashboard-list">
          {dashboards.map((dashboard) => (
            <article className="fw-dashboard-card" key={dashboard.number}>
              <div className="fw-dashboard-top">
                <span>{dashboard.number} / 02</span>
                <span>POWER BI DASHBOARD</span>
              </div>

              <a
                className="fw-dashboard-image"
                href={dashboard.image}
                target="_blank"
                rel="noreferrer"
                aria-label={`View ${dashboard.title} dashboard`}
              >
                <img
                  src={dashboard.image}
                  alt={dashboard.title}
                  loading="lazy"
                />
                <span className="fw-image-open">
                  <ExternalLink size={17} />
                </span>
              </a>

              <div className="fw-dashboard-info">
                <div>
                  <h3>{dashboard.title}</h3>
                  <p>{dashboard.description}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="fw-findings">
        <div className="fw-section-label">
          <span>05 — KEY FINDINGS</span>
          <span>ANALYTICAL INSIGHTS</span>
        </div>

        <h2>
          What the data
          <br />
          <em>reveals.</em>
        </h2>

        <div className="fw-findings-grid">
          {findings.map((finding) => (
            <article key={finding.number}>
              <span>{finding.number} / {finding.label}</span>
              <h3>{finding.title}</h3>
              <p>{finding.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="fw-conclusion">
        <div className="fw-section-label">
          <span>06 — CONCLUSION</span>
          <span>PROJECT REFLECTION</span>
        </div>

        <div className="fw-conclusion-grid">
          <h2>
            Better data.
            <br />
            <em>Better insights.</em>
          </h2>

          <div>
            <p>
              This project demonstrates how an ETL pipeline can help
              turn raw food waste data into a more consistent and
              structured dataset for analysis.
            </p>

            <p>
              By combining Pentaho Data Integration, MySQL database
              modeling, and Power BI, the workflow connects data
              preparation with analytical reporting.
            </p>

            <p>
              Through this project, I gained practical experience in
              data cleaning, ETL workflow development, relational
              data modeling, and communicating analytical findings
              through dashboards.
            </p>
          </div>
        </div>

        <div className="fw-conclusion-bottom">
          <span>PENTAHO DATA INTEGRATION · MYSQL · POWER BI</span>
          <span>PROJECT 02</span>
        </div>
      </section>

      <CaseStudyFooter />
    </main>
  );
}

export default FoodWaste;