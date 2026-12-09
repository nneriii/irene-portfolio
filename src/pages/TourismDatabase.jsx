
import { useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  ExternalLink,
  Database,
  GitBranch,
  Table2,
  Code2,
} from "lucide-react";
import "./TourismDatabase.css";
import CaseStudyFooter from "../components/CaseStudyFooter";

const databaseGroups = [
  {
    number: "01",
    title: "Master Tables",
    count: "08 TABLES",
    description:
      "Store the main reference data used throughout the reservation process.",
    tables: [
      "msEMPLOYEE",
      "msCUSTOMER",
      "msPACKAGE",
      "msDESTINATION",
      "msHOTEL",
      "msROOMTYPE",
      "msPAYMENTMETHOD",
      "msSTATUS",
    ],
  },
  {
    number: "02",
    title: "Transaction Tables",
    count: "03 TABLES",
    description:
      "Record reservation activities, payment details, and customer feedback.",
    tables: ["trHEADER", "trPAYMENT", "trREVIEW"],
  },
  {
    number: "03",
    title: "Relationship Tables",
    count: "02 TABLES",
    description:
      "Resolve many-to-many relationships between packages, destinations, and accommodation options.",
    tables: ["rlPACKAGE_DEST", "rlDEST_HOTEL"],
  },
];

const normalizationSteps = [
  {
    number: "01",
    title: "Unnormalized Form",
    description:
      "The initial reservation structure combined customer, employee, package, destination, hotel, and payment information in a single data structure, resulting in repeated and non-atomic data.",
  },
  {
    number: "02",
    title: "First Normal Form (1NF)",
    description:
      "Organized the data to ensure that each attribute contains a single atomic value and that repeating groups are eliminated.",
  },
  {
    number: "03",
    title: "Second Normal Form (2NF)",
    description:
      "Separated attributes with partial dependencies so that non-key attributes depend on the entire primary key.",
  },
  {
    number: "04",
    title: "Third Normal Form (3NF)",
    description:
      "Separated attributes with transitive dependencies to ensure that non-key attributes depend only on the primary key.",
  },
];

const implementationFeatures = [
  {
    icon: Database,
    title: "Database Creation",
    description:
      "Created the Reservasi_paket_wisata database as the foundation for the tourism reservation system.",
  },
  {
    icon: Table2,
    title: "DDL & Table Structure",
    description:
      "Defined relational tables, attributes, primary keys, foreign keys, and constraints using SQL DDL statements.",
  },
  {
    icon: Code2,
    title: "DML & Sample Data",
    description:
      "Used SQL DML statements to insert sample records and support database implementation and testing.",
  },
  {
    icon: GitBranch,
    title: "Referential Integrity",
    description:
      "Established primary key and foreign key relationships to maintain consistency between related tables.",
  },
];

const projectDetails = [
  { label: "Project Type", value: "Relational Database Design" },
  { label: "Domain", value: "Tourism & Hospitality" },
  { label: "Database", value: "MySQL" },
  { label: "Focus", value: "Normalization & SQL" },
];

function TourismDatabase() {
  const navigate = useNavigate();

  return (
    <main className="tourism-case">
      {/* HERO */}
      <section className="td-hero">
        <button className="td-back" onClick={() => navigate("/")}>
          <ArrowLeft size={16} />
          Back to Portfolio
        </button>

        <div className="td-hero-content">
          <span className="td-eyebrow">
            DATABASE TECHNOLOGY / PROJECT 04
          </span>

          <h1>
            Tourism &
            <br />
            <em>Hospitality.</em>
            <br />
            Database.
          </h1>

          <p>
            Designing a structured relational database for a tourism
            reservation system through database normalization, entity
            relationships, and SQL implementation.
          </p>

          <div className="td-tags">
            <span>MySQL</span>
            <span>SQL</span>
            <span>DDL & DML</span>
            <span>Database Design</span>
            <span>Normalization</span>
            <span>ERD</span>
          </div>
        </div>

        <div className="td-meta">
          {projectDetails.map((item) => (
            <div className="td-meta-item" key={item.label}>
              <span>{item.label}</span>
              <strong>{item.value}</strong>
            </div>
          ))}
        </div>
      </section>

      {/* OVERVIEW */}
      <section className="td-overview">
        <div className="td-section-label">
          <span>01 — PROJECT OVERVIEW</span>
          <span>THE CONTEXT</span>
        </div>

        <div className="td-overview-grid">
          <h2>
            Organizing data
            <br />
            <em>behind every</em>
            <br />
            reservation.
          </h2>

          <div className="td-overview-text">
            <p>
              This project focuses on designing a relational database
              for a travel agency operating in the tourism and
              hospitality sector. The system is intended to manage
              customer reservations for travel packages, including
              destinations, accommodation, employees, and payment
              information.
            </p>

            <p>
              The initial data structure contained multiple entities
              and repeating information in a single reservation
              record. The project addresses these issues through
              normalization and the implementation of a refined
              relational database using SQL.
            </p>
          </div>
        </div>

        <div className="td-stats">
          <div>
            <strong>13</strong>
            <span>Refined Database Tables</span>
          </div>
          <div>
            <strong>03</strong>
            <span>Table Groups</span>
          </div>
          <div>
            <strong>3NF</strong>
            <span>Normalization Target</span>
          </div>
        </div>
      </section>

      {/* DATABASE CHALLENGE */}
      <section className="td-challenge">
        <div className="td-section-label">
          <span>02 — DATABASE CHALLENGE</span>
          <span>IDENTIFYING THE PROBLEM</span>
        </div>

        <div className="td-challenge-heading">
          <h2>
            When everything
            <br />
            <em>lives in one table.</em>
          </h2>

          <p>
            The initial unnormalized structure combined information
            from several entities in a single transaction record.
            This made the data difficult to maintain and increased
            the risk of inconsistencies.
          </p>
        </div>

        <div className="td-anomaly-grid">
          <article>
            <span>01 / INSERT ANOMALY</span>
            <h3>Difficulty adding new data</h3>
            <p>
              New customer or package information could not be
              stored independently without first having a related
              transaction.
            </p>
          </article>

          <article>
            <span>02 / UPDATE ANOMALY</span>
            <h3>Repeated data updates</h3>
            <p>
              Changes to duplicated customer, employee, or package
              information could require updates across multiple
              transaction records.
            </p>
          </article>

          <article>
            <span>03 / DELETE ANOMALY</span>
            <h3>Unintended data loss</h3>
            <p>
              Removing a transaction could also remove important
              customer or package information stored in the same
              record.
            </p>
          </article>
        </div>
      </section>

      {/* NORMALIZATION */}
      <section className="td-normalization">
        <div className="td-section-label">
          <span>03 — DATABASE NORMALIZATION</span>
          <span>FROM UNF TO 3NF</span>
        </div>

        <div className="td-normalization-heading">
          <h2>
            Structuring data
            <br />
            <em>step by step.</em>
          </h2>

          <p>
            Normalization was applied to organize the initial
            reservation data into a more structured relational
            format and reduce unnecessary data repetition.
          </p>
        </div>

        <div className="td-normalization-list">
          {normalizationSteps.map((step) => (
            <article key={step.number}>
              <span className="td-step-number">{step.number}</span>
              <div>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </div>
              <span className="td-step-mark">
                {step.number === "04" ? "FINAL" : "PROCESS"}
              </span>
            </article>
          ))}
        </div>
      </section>

      {/* DATABASE STRUCTURE */}
      <section className="td-structure">
        <div className="td-section-label">
          <span>04 — REFINED DATABASE STRUCTURE</span>
          <span>13 RELATIONAL TABLES</span>
        </div>

        <div className="td-structure-heading">
          <h2>
            A clearer way
            <br />
            <em>to connect data.</em>
          </h2>

          <p>
            The refined database is organized into three entity
            groups. Each group has a specific role in supporting
            the travel reservation process.
          </p>
        </div>

        <div className="td-groups">
          {databaseGroups.map((group) => (
            <article className="td-group-card" key={group.number}>
              <div className="td-group-top">
                <span>{group.number} / DATABASE GROUP</span>
                <span>{group.count}</span>
              </div>

              <h3>{group.title}</h3>
              <p>{group.description}</p>

              <div className="td-table-list">
                {group.tables.map((table) => (
                  <span key={table}>{table}</span>
                ))}
              </div>
            </article>
          ))}
        </div>

        <div className="td-erd-showcase">
          <div className="td-erd-top">
            <span>RELATIONAL DATABASE DESIGN</span>
            <span>ENTITY RELATIONSHIP DIAGRAM</span>
          </div>

          <a
            href="/images/projects/tourism-database.png"
            target="_blank"
            rel="noreferrer"
            className="td-erd-image"
          >
            <img
              src="/images/projects/tourism-database.png"
              alt="Tourism and Hospitality refined database ERD"
            />
            <span>
              <ExternalLink size={16} />
            </span>
          </a>

          <p>
            The ERD illustrates the relationships between master,
            transaction, and relationship tables through primary
            and foreign key connections.
          </p>
        </div>
      </section>

      {/* SQL IMPLEMENTATION */}
      <section className="td-implementation">
        <div className="td-section-label">
          <span>05 — SQL IMPLEMENTATION</span>
          <span>BUILDING THE DATABASE</span>
        </div>

        <div className="td-implementation-heading">
          <h2>
            From database
            <br />
            <em>design to SQL.</em>
          </h2>

          <p>
            The refined relational structure was implemented using
            SQL, including database creation, table definitions,
            constraints, and sample data insertion.
          </p>
        </div>

        <div className="td-implementation-grid">
          {implementationFeatures.map((feature) => {
            const Icon = feature.icon;

            return (
              <article key={feature.title}>
                <div className="td-feature-icon">
                  <Icon size={20} />
                </div>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </article>
            );
          })}
        </div>

        <div className="td-sql-showcase">
          <div className="td-sql-heading">
            <span>SQL DOCUMENTATION</span>
            <span>DDL · DML · CONSTRAINTS</span>
          </div>

          <a
            href="/images/projects/tourism-sql.png"
            target="_blank"
            rel="noreferrer"
            className="td-sql-image"
          >
            <img
              src="/images/projects/tourism-sql.png"
              alt="Tourism database SQL implementation"
            />
            <span>
              <ExternalLink size={16} />
            </span>
          </a>
        </div>
      </section>

      {/* TAKEAWAYS */}
      <section className="td-takeaways">
        <div className="td-section-label">
          <span>06 — KEY TAKEAWAYS</span>
          <span>PROJECT OUTCOME</span>
        </div>

        <h2>
          What the database
          <br />
          <em>design achieves.</em>
        </h2>

        <div className="td-takeaway-grid">
          <article>
            <span>01 / STRUCTURE</span>
            <h3>Organized relational data</h3>
            <p>
              Separated customer, employee, package, destination,
              accommodation, and transaction information into
              dedicated tables.
            </p>
          </article>

          <article>
            <span>02 / CONSISTENCY</span>
            <h3>Reduced data redundancy</h3>
            <p>
              Used normalization and relationship tables to reduce
              repeated information and support consistent records.
            </p>
          </article>

          <article>
            <span>03 / INTEGRITY</span>
            <h3>Connected database entities</h3>
            <p>
              Applied primary and foreign keys to define relationships
              and maintain referential integrity between tables.
            </p>
          </article>
        </div>
      </section>

      {/* CONCLUSION */}
      <section className="td-conclusion">
        <div className="td-section-label">
          <span>07 — CONCLUSION</span>
          <span>PROJECT REFLECTION</span>
        </div>

        <div className="td-conclusion-content">
          <h2>
            Better structure.
            <br />
            <em>Better data management.</em>
          </h2>

          <div>
            <p>
              This project demonstrates the process of designing
              a relational database for a tourism reservation
              system, starting from identifying problems in an
              unnormalized structure to developing a refined
              database design.
            </p>

            <p>
              Through normalization, ERD development, and SQL
              implementation, I strengthened my understanding
              of relational database design, data dependencies,
              primary and foreign keys, and referential integrity.
            </p>
          </div>
        </div>

        <div className="td-conclusion-bottom">
          <span>MYSQL · SQL · DDL & DML · ERD · NORMALIZATION</span>
          <span>PROJECT 04</span>
        </div>
      </section>

      <CaseStudyFooter />
    </main>
  );
}

export default TourismDatabase;