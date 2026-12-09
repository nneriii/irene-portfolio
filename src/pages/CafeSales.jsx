
import { useNavigate } from "react-router-dom";
import "./CafeSales.css";
import { ArrowLeft, ArrowUpRight, ExternalLink } from "lucide-react";
import CaseStudyFooter from "../components/CaseStudyFooter";

const dashboards = [
  {
    number: "01",
    title: "Business Overview",
    description:
      "Presents the overall cafe business performance through total revenue, transaction volume, top-selling items, revenue per item, monthly trends, and payment method distribution.",
    image: "/images/projects/cafe-sales.png",
  },
  {
    number: "02",
    title: "Customer Behavior Analysis",
    description:
      "Explores customer purchasing patterns by comparing product categories, order status, weekday and weekend activity, purchase sizes, spending levels, and payment methods.",
    image: "/images/projects/cafe-sales1.png",
  },
  {
    number: "03",
    title: "Sales Performance Analysis",
    description:
      "Evaluates sales performance through product category quantities, revenue contribution by purchase size, and revenue distribution across spending levels.",
    image: "/images/projects/cafe-sales2.png",
  },
];

const projectDetails = [
  { label: "Dataset", value: "Cafe Sales Analysis Dataset" },
  { label: "Records", value: "7,562 cleaned transactions" },
  { label: "Tools", value: "Python · Tableau" },
  { label: "Focus", value: "Data Analytics & Visualization" },
];

const processSteps = [
  {
    number: "01",
    title: "Data Cleaning & Preparation",
    description:
      "Inspected the original 10,000 record dataset and addressed missing values, invalid entries, and data inconsistencies. The cleaning process resulted in 7,562 retained transactions with no missing values or duplicate rows in the final dataset.",
  },
  {
    number: "02",
    title: "Exploratory Data Analysis",
    description:
      "Used Python to explore dataset structure, descriptive statistics, data distributions, product performance, and transaction characteristics before conducting deeper analysis.",
  },
  {
    number: "03",
    title: "Feature Engineering",
    description:
      "Derived additional analytical features, including Month, Day Type, Day Name, and Order Status, to support time-based analysis and comparisons of customer purchasing behavior.",
  },
  {
    number: "04",
    title: "Relationship & Revenue Analysis",
    description:
      "Applied crosstabulation, percentage distributions, multivariate analysis, and revenue aggregation to examine relationships between purchasing behavior, order status, day type, payment methods, and spending segments.",
  },
  {
    number: "05",
    title: "Data Visualization",
    description:
      "Used Tableau to transform the analytical results into three interactive dashboards covering business overview, customer behavior, and sales performance.",
  },
];

const analyticalAreas = [
  {
    title: "Product & Order Analysis",
    description:
      "Compared Beverage and Food purchases across In-store and To-Go orders, including weekday and weekend patterns.",
  },
  {
    title: "Customer Segmentation",
    description:
      "Examined how Purchase Size and Spending Level relate to payment method preferences and product categories.",
  },
  {
    title: "Revenue Contribution",
    description:
      "Measured revenue contribution across Product Category, Purchase Size, and Spending Level to identify important revenue segments.",
  },
];

const pythonShowcase = [
  {
    number: "01",
    title: "Data Quality Assessment",
    description:
      "Reviewed dataset structure, data types, missing values, duplicate records, and numerical values to assess the quality of the cleaned transaction data.",
    image: "/images/projects/cafe-python-01.png",
  },
  {
    number: "02",
    title: "Feature Engineering",
    description:
      "Created Product Category, Purchase Size, and Spending Level features to support deeper analysis of customer purchasing patterns.",
    image: "/images/projects/cafe-python-02.png",
  },
  {
    number: "03",
    title: "Relationship Analysis",
    description:
      "Used crosstabulation and percentage distributions to examine relationships between product categories, payment methods, order status, and purchasing behavior.",
    image: "/images/projects/cafe-python-03.png",
  },
  {
    number: "04",
    title: "Revenue Contribution Analysis",
    description:
      "Measured revenue contribution across product categories, purchase sizes, and spending levels to identify the segments contributing to cafe revenue.",
    image: "/images/projects/cafe-python-04.png",
  },
  {
    number: "05",
    title: "Evaluation & Insights",
    description:
      "Evaluated the resulting feature distributions and interpreted customer purchasing patterns to develop business recommendations.",
    image: "/images/projects/cafe-python-05.png",
  },
];

function CafeSales() {
  const navigate = useNavigate();

  return (
    <main className="cafe-case">
      {/* HERO */}
      <section className="case-hero">
        <button className="case-back" onClick={() => navigate("/")}>
          <ArrowLeft size={16} />
          Back to Portfolio
        </button>

        <div className="case-hero-content">
          <span className="case-eyebrow">
            DATA ANALYTICS / PROJECT 01
          </span>

          <h1>
            Cafe Sales
            <br />
            <em>Analysis.</em>
          </h1>

          <p>
            Transforming cafe transaction data into business insights
            through Python-based data analysis, customer behavior
            exploration, revenue analysis, and interactive Tableau
            dashboards.
          </p>

          <div className="case-tags">
            <span>Python</span>
            <span>Pandas</span>
            <span>Matplotlib</span>
            <span>Seaborn</span>
            <span>Tableau</span>
            <span>Data Analytics</span>
          </div>
        </div>

        <div className="case-project-meta">
          {projectDetails.map((item) => (
            <div className="case-meta-item" key={item.label}>
              <span>{item.label}</span>
              <strong>{item.value}</strong>
            </div>
          ))}
        </div>
      </section>

      {/* PROJECT OVERVIEW */}
      <section className="case-overview">
        <div className="case-section-label">
          <span>01 — PROJECT OVERVIEW</span>
          <span>THE CONTEXT</span>
        </div>

        <div className="case-overview-grid">
          <h2>
            Understanding the
            <br />
            <em>business behind</em>
            <br />
            the numbers.
          </h2>

          <div className="case-overview-text">
            <p>
              This project analyzes cafe transaction data to understand
              customer purchasing patterns, product performance, payment
              preferences, and revenue contribution. The analysis uses
              the Cafe Sales Analysis Dataset obtained from Kaggle.
            </p>

            <p>
              The work combines Python for data preparation, exploratory
              data analysis, feature engineering, and relationship
              analysis, with Tableau for interactive data visualization.
              The objective is to turn transaction records into useful
              insights that can support business understanding and
              decision-making.
            </p>
          </div>
        </div>

        <div className="case-stats">
          <div>
            <strong>10,000</strong>
            <span>Initial Records</span>
          </div>
          <div>
            <strong>7,562</strong>
            <span>Cleaned Transactions</span>
          </div>
          <div>
            <strong>03</strong>
            <span>Tableau Dashboards</span>
          </div>
        </div>
      </section>

      {/* ANALYTICAL PROCESS */}
      <section className="case-process case-process-section">
        <div className="case-section-label">
          <span>02 — ANALYTICAL PROCESS</span>
          <span>FROM RAW DATA TO INSIGHTS</span>
        </div>

        <h2>
          How the analysis
          <br />
          <em>was approached.</em>
        </h2>

        <div className="case-process-grid">
          {processSteps.map((step) => (
            <article key={step.number}>
              <span>{step.number}</span>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </article>
          ))}
        </div>
      </section>

      {/* PYTHON ANALYSIS */}
      <section className="python-analysis-section">
        <div className="case-section-label">
          <span>03 — PYTHON ANALYSIS</span>
          <span>EXPLORATION & ANALYTICS</span>
        </div>

        <div className="python-analysis-heading">
          <h2>
            Exploring patterns
            <br />
            <em>through Python.</em>
          </h2>

          <p>
            Python was used to prepare the dataset, explore its
            characteristics, engineer analytical features, and examine
            relationships between transaction variables before the
            results were presented in Tableau.
          </p>
        </div>

        <div className="python-analysis-grid">
          {analyticalAreas.map((area, index) => (
            <article key={area.title}>
              <span>0{index + 1} / ANALYTICAL AREA</span>
              <h3>{area.title}</h3>
              <p>{area.description}</p>
            </article>
          ))}
        </div>

        <div className="python-analysis-details">
          <div>
            <span>TOOLS & LIBRARIES</span>
            <p>
              Python, Pandas, NumPy, Matplotlib, and Seaborn.
            </p>
          </div>

          <div>
            <span>ANALYTICAL METHODS</span>
            <p>
              Data quality assessment, descriptive statistics,
              data visualization, feature engineering,
              crosstabulation, percentage analysis, multivariate
              analysis, and revenue aggregation.
            </p>
          </div>
        </div>

        <div className="python-showcase">
          <div className="python-showcase-heading">
            <div>
              <span className="case-eyebrow">PYTHON DOCUMENTATION</span>
              <h3>
                Inside the
                <br />
                <em>analytical workflow.</em>
              </h3>
            </div>

            <p>
              A closer look at the Python workflow, from data quality
              assessment and feature engineering to relationship analysis
              and revenue evaluation.
            </p>
          </div>

          <div className="python-showcase-list">
            {pythonShowcase.map((item) => (
              <article className="python-showcase-card" key={item.number}>
                <div className="python-showcase-top">
                  <span>{item.number} / 05</span>
                  <span>PYTHON ANALYSIS</span>
                </div>

                <a
                  href={item.image}
                  target="_blank"
                  rel="noreferrer"
                  className="python-showcase-image"
                >
                  <img src={item.image} alt={item.title} />
                  <span>
                    <ExternalLink size={16} />
                  </span>
                </a>

                <div className="python-showcase-info">
                  <h4>{item.title}</h4>
                  <p>{item.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* TABLEAU DASHBOARDS */}
      <section className="case-dashboards case-dashboard-section">
        <div className="case-section-label">
          <span>04 — TABLEAU DASHBOARD SHOWCASE</span>
          <span>INTERACTIVE DATA VISUALIZATION</span>
        </div>

        <div className="case-dashboard-heading">
          <h2>
            Exploring the
            <br />
            <em>data visually.</em>
          </h2>

          <p>
            Three interactive dashboard perspectives designed to
            communicate business performance, customer behavior,
            and revenue results.
          </p>
        </div>

        <div className="case-dashboard-list">
          {dashboards.map((dashboard) => (
            <article
              className="case-dashboard-card"
              key={dashboard.number}
            >
              <div className="case-dashboard-top">
                <span>{dashboard.number} / 03</span>
                <span>TABLEAU DASHBOARD</span>
              </div>

              <a
                className="case-dashboard-image"
                href={dashboard.image}
                target="_blank"
                rel="noreferrer"
                aria-label={`View ${dashboard.title} dashboard`}
              >
                <img
                  src={dashboard.image}
                  alt={dashboard.title}
                />
                <span className="case-image-open">
                  <ExternalLink size={17} />
                </span>
              </a>

              <div className="case-dashboard-info">
                <div>
                  <h3>{dashboard.title}</h3>
                  <p>{dashboard.description}</p>
                </div>

                <span className="case-dashboard-arrow">
                  <ArrowUpRight size={20} />
                </span>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* KEY FINDINGS */}
      <section className="case-findings case-findings-section">
        <div className="case-section-label">
          <span>05 — KEY FINDINGS</span>
          <span>BUSINESS INSIGHTS</span>
        </div>

        <h2>
          What the numbers
          <br />
          <em>reveal.</em>
        </h2>

        <div className="case-findings-grid">
          <article>
            <span>01 / PRODUCT PERFORMANCE</span>
            <strong className="finding-metric">3,105</strong>
            <h3>Coffee leads product sales.</h3>
            <p>
              Coffee recorded the highest sales quantity with 3,105
              units, followed by Juice and Cake. This indicates that
              Coffee was the most frequently purchased item in the
              dataset.
            </p>
          </article>

          <article>
            <span>02 / PAYMENT PREFERENCE</span>
            <strong className="finding-metric">54.62%</strong>
            <h3>Digital Wallet leads payment usage.</h3>
            <p>
              Digital Wallet accounted for 54.62% of transactions,
              making it the most commonly used payment method among
              the customers represented in the dataset.
            </p>
          </article>

          <article>
            <span>03 / REVENUE DISTRIBUTION</span>
            <strong className="finding-metric">31,385</strong>
            <h3>Medium purchases generate the highest revenue.</h3>
            <p>
              Medium-sized purchases generated the highest revenue,
              followed by Large and Small purchases. This highlights
              the contribution of medium-sized transactions to total
              cafe revenue.
            </p>
          </article>

          <article>
            <span>04 / PRODUCT REVENUE</span>
            <strong className="finding-metric">11,680</strong>
            <h3>Sandwich leads item revenue.</h3>
            <p>
              Sandwich recorded the highest item revenue at 11,680,
              followed by Smoothie at 11,608. This shows that the item
              with the highest sales quantity is not necessarily the
              item generating the highest revenue.
            </p>
          </article>
        </div>
      </section>

      {/* BUSINESS IMPLICATIONS */}
      <section className="case-process case-implications">
        <div className="case-section-label">
          <span>06 — BUSINESS IMPLICATIONS</span>
          <span>FROM INSIGHTS TO ACTION</span>
        </div>

        <h2>
          Turning findings into
          <br />
          <em>business direction.</em>
        </h2>

        <div className="case-process-grid">
          <article>
            <span>01</span>
            <h3>Product Strategy</h3>
            <p>
              Maintain the availability of popular products such as
              Coffee, while also evaluating the revenue contribution
              of items such as Sandwich and Smoothie.
            </p>
          </article>

          <article>
            <span>02</span>
            <h3>Payment Experience</h3>
            <p>
              Continue supporting digital payment options, considering
              the high proportion of transactions made through
              Digital Wallet.
            </p>
          </article>

          <article>
            <span>03</span>
            <h3>Customer & Revenue Strategy</h3>
            <p>
              Use purchase size and spending level segments to
              understand customer needs and develop more relevant
              promotions and purchasing offers.
            </p>
          </article>
        </div>
      </section>

      {/* CONCLUSION */}
      <section className="case-conclusion case-conclusion-section">
        <div className="case-section-label">
          <span>07 — CONCLUSION</span>
          <span>PROJECT REFLECTION</span>
        </div>

        <div className="case-conclusion-content">
          <div>
            <h2>
              From raw data
              <br />
              to <em>business understanding.</em>
            </h2>
          </div>

          <div className="case-conclusion-text">
            <p>
              This project demonstrates an end-to-end data analytics
              workflow, starting from data quality assessment and
              preparation, followed by exploratory data analysis,
              feature engineering, relationship analysis, and revenue
              evaluation using Python.
            </p>

            <p>
              The analytical results were then translated into
              interactive Tableau dashboards to communicate business
              performance and customer purchasing patterns. Through
              this project, I strengthened my skills in data
              preparation, analytical thinking, data visualization,
              and translating findings into business insights.
            </p>
          </div>
        </div>

        <div className="case-conclusion-bottom">
          <span>PYTHON · PANDAS · NUMPY · TABLEAU</span>
          <span>PROJECT 01</span>
        </div>
      </section>

      <CaseStudyFooter />
    </main>
  );
}

export default CafeSales;