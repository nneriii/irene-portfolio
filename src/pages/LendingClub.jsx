import "./LendingClub.css";
import { ArrowLeft, ArrowUpRight, ExternalLink } from "lucide-react";
import { useNavigate } from "react-router-dom";
import CaseStudyFooter from "../components/CaseStudyFooter";

const notebookImages = [
  {
    number: "01",
    title: "Data Ingestion",
    description:
      "Loading the Lending Club dataset into a PySpark DataFrame and verifying the initial dataset containing 10,000 records.",
    image: "/images/projects/lending-club-ingestion.png",
  },
  {
    number: "02",
    title: "Data Cleaning & Preprocessing",
    description:
      "Removing irrelevant columns and duplicate records, handling missing values through zero imputation or row deletion based on missing-value counts, converting selected data types, and filtering extreme annual income values. The final dataset contains 9,976 records across 52 columns.",
    image: "/images/projects/lending-club-cleaning.png",
  },
  {
    number: "03",
    title: "Exploratory Data Analysis",
    description:
      "Exploring loan status distribution, interest rates by loan grade, annual income distribution, homeownership status, and correlations between numerical variables.",
    image: "/images/projects/lending-club-eda.png",
  },
  {
    number: "04",
    title: "Feature Engineering & Descriptive Analytics",
    description:
      "Creating a loan-to-income ratio feature, examining descriptive statistics, and aggregating loan information based on homeownership status.",
    image: "/images/projects/lending-club-feature-engineering.png",
  },
  {
    number: "05",
    title: "Machine Learning & Model Evaluation",
    description:
      "Applying Linear Regression to predict interest rates and Logistic Regression to classify borrower risk, then evaluating model performance using RMSE, R², and ROC AUC.",
    image: "/images/projects/lending-club-ml.png",
  },
];

function LendingClub() {
  const navigate = useNavigate();

  return (
    <main className="lc-case">
      <section className="lc-hero">
        <button className="lc-back" onClick={() => navigate("/")}>
          <ArrowLeft size={16} />
          Back to Portfolio
        </button>

        <div className="lc-hero-content">
          <span className="lc-eyebrow">
            BIG DATA ANALYTICS / MACHINE LEARNING
          </span>

          <h1>
            Understanding
            <br />
            <em>borrower risk.</em>
          </h1>

          <p>
            An end-to-end loan data analysis project exploring borrower
            characteristics, credit patterns, and risk segmentation using
            big data technologies and machine learning.
          </p>

          <div className="lc-tags">
            <span>Apache Spark</span>
            <span>PySpark</span>
            <span>HDFS</span>
            <span>Python</span>
            <span>Power BI</span>
            <span>Machine Learning</span>
          </div>
        </div>

        <div className="lc-project-meta">
          <div>
            <span>Dataset</span>
            <strong>Lending Club Loan Dataset</strong>
          </div>

          <div>
            <span>Records</span>
            <strong>9,976 cleaned records</strong>
          </div>

          <div>
            <span>Tools</span>
            <strong>PySpark · HDFS · Power BI</strong>
          </div>

          <div>
            <span>Focus</span>
            <strong>Big Data Analytics & Credit Risk</strong>
          </div>
        </div>
      </section>

      <section className="lc-overview">
        <div className="lc-section-label">
          <span>01 — PROJECT OVERVIEW</span>
          <span>THE OBJECTIVE</span>
        </div>

        <div className="lc-overview-grid">
          <h2>
            Looking beyond
            <br />
            <em>loan grades.</em>
          </h2>

          <div>
            <p>
              This project analyzes Lending Club loan data to understand
              borrower profiles and identify patterns related to lending
              risk. The analysis combines data processing, exploratory
              analysis, machine learning, and clustering.
            </p>
            <p>
              By examining financial attributes and repayment behavior,
              the project aims to provide a more detailed view of borrower
              segments that can support credit risk analysis.
            </p>
          </div>
        </div>

        <div className="lc-stat-grid">
          <article>
            <strong>10,000</strong>
            <span>Initial records</span>
          </article>
          <article>
            <strong>9,976</strong>
            <span>Records after cleaning</span>
          </article>
          <article>
            <strong>52</strong>
            <span>Remaining columns</span>
          </article>
          <article>
            <strong>3</strong>
            <span>Borrower clusters</span>
          </article>
        </div>
      </section>

      <section className="lc-process">
        <div className="lc-section-label">
          <span>02 — DATA PROCESSING</span>
          <span>FROM RAW DATA TO ANALYSIS</span>
        </div>

        <div className="lc-section-heading">
          <h2>
            Building the
            <br />
            <em>data foundation.</em>
          </h2>
          <p>
            The dataset was processed through several stages before being
            used for exploratory analysis and machine learning.
          </p>
        </div>

        <div className="lc-process-grid">
          <article>
            <span>01 / INGESTION</span>
            <h3>Data Ingestion</h3>
            <p>
              Loading 10,000 loan records into a PySpark DataFrame
              to support distributed data processing.
            </p>
          </article>

          <article>
            <span>02 / CLEANING</span>
            <h3>Data Cleaning</h3>
            <p>
              Removing irrelevant columns and duplicate records,
              handling missing values, converting selected data
              types, and filtering extreme annual income values.
            </p>
          </article>

          <article>
            <span>03 / TRANSFORMATION</span>
            <h3>Feature Engineering</h3>
            <p>
              Creating a new Loan-to-Income Ratio feature by
              comparing loan amounts with borrowers' annual income.
            </p>
          </article>

          <article>
            <span>04 / ANALYSIS</span>
            <h3>Descriptive Analytics</h3>
            <p>
              Exploring statistical distributions, analyzing
              variable relationships, and aggregating loan
              information based on homeownership status.
            </p>
          </article>
        </div>

        <div className="lc-process-note">
          <span>PROCESSING RESULT</span>
          <p>
            After removing duplicate records and cleaning the dataset,
            9,976 records with 52 columns remained for further analysis.
          </p>
        </div>
      </section>

      <section className="lc-technical">
        <div className="lc-section-label">
          <span>03 — TECHNICAL IMPLEMENTATION</span>
          <span>PYSPARK NOTEBOOK</span>
        </div>

        <div className="lc-section-heading">
          <h2>
            Inside the
            <br />
            <em>analytical workflow.</em>
          </h2>
          <p>
            A closer look at the five stages of the project, from initial
            data ingestion and preprocessing to exploratory analysis,
            feature engineering, and machine learning.
          </p>
        </div>

        <div className="lc-notebook-list">
          {notebookImages.map((item) => (
            <article className="lc-notebook-card" key={item.number}>
              <div className="lc-notebook-top">
                <span>{item.number} / 05</span>
                <span>PYSPARK NOTEBOOK</span>
              </div>

              <a
                href={item.image}
                target="_blank"
                rel="noreferrer"
                className="lc-notebook-image"
                aria-label={`Open ${item.title} screenshot`}
              >
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                />
                <span className="lc-open-icon">
                  <ExternalLink size={17} />
                </span>
              </a>

              <div className="lc-notebook-caption">
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="lc-machine">
        <div className="lc-section-label">
          <span>04 — MACHINE LEARNING</span>
          <span>MODEL EVALUATION & CLUSTERING</span>
        </div>

        <div className="lc-overview-grid lc-machine-intro">
          <h2>
            Identifying
            <br />
            <em>borrower patterns.</em>
          </h2>
          <div>
            <p>
              Machine learning was used to explore borrower risk from
              different perspectives. Linear Regression was applied
              for interest rate prediction, while Logistic Regression
              was used for borrower risk classification.
            </p>
            <p>
              K-Means clustering was then used to group borrowers with
              similar financial characteristics.
            </p>
          </div>
        </div>

        <div className="lc-model-grid">
          <article>
            <span>MODEL 01</span>
            <h3>Linear Regression</h3>
            <strong>R² 0.0080</strong>
            <p>
              RMSE: 4.8980. The model showed low predictive
              performance, indicating that the selected financial
              features were not sufficient to explain interest
              rate variation.
            </p>
          </article>

          <article>
            <span>MODEL 02</span>
            <h3>Logistic Regression</h3>
            <strong>ROC AUC 0.7555</strong>
            <p>
              The model achieved a ROC AUC score of 0.7555,
              indicating a moderate ability to distinguish between
              the two borrower categories defined in the dataset.
            </p>
          </article>

          <article>
            <span>MODEL 03</span>
            <h3>K-Means Clustering</h3>
            <strong>3 Clusters</strong>
            <p>
              Borrowers were segmented into three groups to reveal
              different financial and credit risk characteristics.
            </p>
          </article>
        </div>

        <div className="lc-cluster-result">
          <div className="lc-cluster-heading">
            <span>CLUSTERING RESULT</span>
            <h3>Borrower segmentation</h3>
            <p>
              The clustering model produced three borrower groups
              with different segment sizes.
            </p>
          </div>

          <div className="lc-cluster-bars">
            <div className="lc-cluster-row">
              <div>
                <strong>Cluster 0</strong>
                <span>51.84%</span>
              </div>
              <div className="lc-bar-track">
                <span style={{ width: "51.84%" }} />
              </div>
            </div>

            <div className="lc-cluster-row">
              <div>
                <strong>Cluster 1</strong>
                <span>38.89%</span>
              </div>
              <div className="lc-bar-track">
                <span style={{ width: "38.89%" }} />
              </div>
            </div>

            <div className="lc-cluster-row">
              <div>
                <strong>Cluster 2</strong>
                <span>9.27%</span>
              </div>
              <div className="lc-bar-track">
                <span style={{ width: "9.27%" }} />
              </div>
            </div>
          </div>

          <div className="lc-silhouette">
            <span>SILHOUETTE SCORE</span>
            <strong>0.4914</strong>
          </div>
        </div>
      </section>

      <section className="lc-dashboard">
        <div className="lc-section-label">
          <span>05 — DASHBOARD SHOWCASE</span>
          <span>POWER BI VISUALIZATION</span>
        </div>

        <div className="lc-section-heading">
          <h2>
            Exploring loan
            <br />
            <em>and risk patterns.</em>
          </h2>
          <p>
            An interactive dashboard bringing together loan metrics,
            borrower distribution, loan status, and risk profile
            comparisons.
          </p>
        </div>

        <article className="lc-dashboard-card">
          <div className="lc-dashboard-top">
            <span>01 / POWER BI DASHBOARD</span>
            <span>LOAN ANALYSIS</span>
          </div>

          <a
            href="/images/projects/lending-club.png"
            target="_blank"
            rel="noreferrer"
            className="lc-dashboard-image"
            aria-label="Open Lending Club dashboard screenshot"
          >
            <img
              src="/images/projects/lending-club.png"
              alt="Lending Club Loan Analysis Power BI Dashboard"
              loading="lazy"
            />
            <span className="lc-open-icon">
              <ExternalLink size={17} />
            </span>
          </a>

          <div className="lc-dashboard-caption">
            <h3>Loan Portfolio & Risk Overview</h3>
            <p>
              Key performance indicators and visual comparisons of
              borrower grades, loan status, interest rates, and risk
              profiles across clusters.
            </p>
          </div>
        </article>
      </section>

      <section className="lc-findings">
        <div className="lc-section-label">
          <span>06 — KEY FINDINGS</span>
          <span>BUSINESS INSIGHTS</span>
        </div>

        <h2>
          What the data
          <br />
          <em>revealed.</em>
        </h2>

        <div className="lc-findings-grid">
          <article>
            <span>01 / LOAN STATUS</span>
            <h3>Most loans are currently active</h3>
            <p>
              The majority of borrowers in the dataset are categorized
              as Current, indicating that their loans are still active.
            </p>
          </article>

          <article>
            <span>02 / LOAN GRADE</span>
            <h3>Interest rates increase as loan grades decline</h3>
            <p>
              Average interest rates increase from 6.7% for Grade A
              to 30.8% for Grade G, showing a clear relationship
              between loan grades and borrowing costs.
            </p>
          </article>

          <article>
            <span>03 / BORROWER PROFILE</span>
            <h3>Annual income is concentrated in lower ranges</h3>
            <p>
              The annual income distribution is right-skewed, with most
              observations concentrated in the lower income ranges and
              fewer borrowers reporting very high annual incomes.
            </p>
          </article>

          <article>
            <span>04 / HOMEOWNERSHIP</span>
            <h3>Mortgage is the largest category</h3>
            <p>
              Mortgage ownership dominates the dataset, suggesting
              many borrowers have housing-related financial obligations.
            </p>
          </article>

          <article>
            <span>05 / FINANCIAL PATTERN</span>
            <h3>Income and loan amount move together</h3>
            <p>
              Annual income and loan amount show a positive correlation,
              indicating that higher-income borrowers tend to request
              larger loans.
            </p>
          </article>

          <article>
            <span>06 / SEGMENTATION</span>
            <h3>Borrowers form distinct segments</h3>
            <p>
              K-Means clustering provides an additional perspective
              for understanding borrower profiles beyond traditional
              loan grade categories.
            </p>
          </article>
        </div>
      </section>

      <section className="lc-conclusion">
        <div className="lc-section-label">
          <span>07 — CONCLUSION</span>
          <span>PROJECT TAKEAWAY</span>
        </div>

        <div className="lc-conclusion-grid">
          <h2>
            Turning loan data
            <br />
            into <em>insights.</em>
          </h2>

          <div>
            <p>
              This project demonstrates how big data processing and
              machine learning can be combined to explore lending
              patterns and borrower risk. PySpark supports data
              preparation and analysis, while machine learning helps
              identify patterns that are not immediately visible
              through traditional loan categories.
            </p>
            <p>
              The final dashboard presents these findings in a visual
              format, making the results easier to explore and interpret.
            </p>
          </div>
        </div>

        <div className="lc-conclusion-bottom">
          <span>BIG DATA · MACHINE LEARNING · CREDIT RISK</span>
          <span>PROJECT 03</span>
        </div>
      </section>

      <CaseStudyFooter />
    </main>
  );
}

export default LendingClub;