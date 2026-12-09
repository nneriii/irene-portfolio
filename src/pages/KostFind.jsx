
import { useNavigate } from "react-router-dom";
import "./CafeSales.css";
import "./KostFind.css";
import {
  ArrowLeft,
  ArrowUpRight,
  ExternalLink,
  Search,
  CalendarCheck,
  CreditCard,
  LayoutDashboard,
  Database,
  Users,
  Store,
  ShieldCheck,
  Workflow,
  Code2,
} from "lucide-react";
import CaseStudyFooter from "../components/CaseStudyFooter";

const technologies = [
  "React.js",
  "Vite",
  "JavaScript",
  "HTML5",
  "CSS3",
  "Supabase",
  "PostgreSQL",
  "GitHub",
  "Vercel",
];

const projectDetails = [
  { label: "Program", value: "MBKM Universitas Udayana" },
  { label: "Domain", value: "Accommodation & Hospitality" },
  { label: "Database", value: "Supabase · PostgreSQL" },
  { label: "My Role", value: "Full-Stack & Database Developer" },
];

const features = [
  {
    icon: Search,
    title: "Kost Catalog & Search",
    description:
      "Displays boarding house listings with location, pricing, and availability information, including location filters and price sorting.",
  },
  {
    icon: CalendarCheck,
    title: "Survey Booking",
    description:
      "Allows users to select up to three properties within one area, submit their personal information, and schedule property visits.",
  },
  {
    icon: CreditCard,
    title: "Payment & Transaction Tracking",
    description:
      "Enables users to upload payment receipts and track transaction statuses and survey progress.",
  },
  {
    icon: Store,
    title: "Local Business Partner Directory",
    description:
      "Provides a directory of supporting local businesses and services for students and workers in the surrounding area.",
  },
  {
    icon: LayoutDashboard,
    title: "Admin Dashboard",
    description:
      "Provides centralized management of property listings, customers, payments, survey schedules, statuses, business partners, and reports.",
  },
  {
    icon: ShieldCheck,
    title: "Admin Authentication & Settings",
    description:
      "Supports administrator authentication and access to operational settings through the backend system.",
  },
];

const databaseTables = [
  {
    name: "kosts",
    description: "Stores boarding house listings and property information.",
  },
  {
    name: "profiles",
    description: "Stores user profile information.",
  },
  {
    name: "partners",
    description: "Stores registered KostFind partner information.",
  },
  {
    name: "reviews",
    description: "Stores reviews associated with the platform.",
  },
  {
    name: "survey_transactions",
    description: "Stores survey booking and transaction records.",
  },
  {
    name: "survey_transaction_details",
    description:
      "Stores detailed information associated with survey transactions.",
  },
  {
    name: "admin_settings",
    description: "Stores administrative configuration data.",
  },
];

const processSteps = [
  {
    number: "01",
    title: "Planning & Requirement Analysis",
    description:
      "Identified user and administrator requirements and defined workflows for property searches, survey requests, payments, and data management.",
  },
  {
    number: "02",
    title: "UI Development",
    description:
      "Developed the user-facing property search portal and admin dashboard using React.js, JavaScript, HTML, and CSS.",
  },
  {
    number: "03",
    title: "Database & Backend Integration",
    description:
      "Implemented Supabase and PostgreSQL to support data storage, authentication, and application data management.",
  },
  {
    number: "04",
    title: "Testing & Deployment",
    description:
      "Tested application workflows, managed source code using GitHub, and deployed the website through Vercel.",
  },
];

const screenshots = [
  {
    number: "01",
    title: "Survey Booking",
    description:
      "The survey request process allows users to select properties, submit their information, and arrange property visits.",
    image: "/images/projects/kostfind-survey.png",
  },
  {
    number: "02",
    title: "Property Details",
    description:
      "Provides detailed information about each property, helping users review accommodation options and facilities.",
    image: "/images/projects/kostfind-property-detail.png",
  },
  {
    number: "03",
    title: "Local Business Partners",
    description:
      "Presents a directory of local businesses and supporting services available around the platform's target areas.",
    image: "/images/projects/kostfind-partners.png",
  },
  {
    number: "04",
    title: "Transaction Monitoring",
    description:
      "Allows users to monitor payment and survey transaction progress through the platform.",
    image: "/images/projects/kostfind-transactions.png",
  },
];

function KostFind() {
  const navigate = useNavigate();

  return (
    <main className="cafe-case kf-case">
      {/* HERO */}
      <section className="case-hero">
        <button className="case-back" onClick={() => navigate("/")}>
          <ArrowLeft size={16} />
          Back to Portfolio
        </button>

        <div className="case-hero-content">
          <span className="case-eyebrow">
            FULL-STACK DEVELOPMENT / PROJECT 05
          </span>

          <h1>
            KostFind
            <br />
            <em>Platform.</em>
          </h1>

          <p>
            Building a web-based boarding house platform that connects
            property discovery, survey booking, payment monitoring, and
            administrative operations through an integrated website and
            relational database.
          </p>

          <div className="case-tags">
            <span>React.js</span>
            <span>JavaScript</span>
            <span>Supabase</span>
            <span>PostgreSQL</span>
            <span>Database Design</span>
            <span>Database Development</span>
            <span>Full-Stack Development</span>
          </div>

          <a
            className="kf-live-link"
            href="https://kost-find-indol.vercel.app/"
            target="_blank"
            rel="noreferrer"
          >
            View KostFind <ArrowUpRight size={16} />
          </a>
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
            Connecting the
            <br />
            <em>rental journey</em>
            <br />
            through technology.
          </h2>

          <div className="case-overview-text">
            <p>
              KostFind is a web-based boarding house platform developed
              through an MBKM initiative at Universitas Udayana, with
              funding support from the university. The platform helps
              students and workers discover accommodation in Denpasar
              and Jimbaran, Bali.
            </p>

            <p>
              Beyond property discovery, KostFind provides an integrated
              system for managing property information, survey bookings,
              payment submissions, transaction status, and administrative
              operations. I independently handled the website and database
              development as a paid development partner.
            </p>
          </div>
        </div>

        <div className="case-stats kf-stats">
          <div>
            <strong>07</strong>
            <span>Documented Database Tables</span>
          </div>
          <div>
            <strong>06</strong>
            <span>Core Platform Features</span>
          </div>
          <div>
            <strong>02</strong>
            <span>Main Interfaces</span>
          </div>
        </div>
      </section>

      {/* CHALLENGE & APPROACH */}
      <section className="case-process case-process-section">
        <div className="case-section-label">
          <span>02 — CHALLENGE & APPROACH</span>
          <span>UNDERSTANDING THE PROBLEM</span>
        </div>

        <h2>
          Organizing the rental process
          <br />
          <em>into one connected system.</em>
        </h2>

        <div className="kf-challenge-grid">
          <article>
            <span>THE CHALLENGE</span>
            <h3>Scattered Information & Manual Coordination</h3>
            <p>
              Finding accommodation can involve comparing multiple
              listings and coordinating directly with property owners.
              Survey scheduling, payment confirmation, and status
              updates can also become difficult to track when handled
              separately.
            </p>
          </article>

          <article>
            <span>THE APPROACH</span>
            <h3>An Integrated Platform</h3>
            <p>
              KostFind brings property discovery, survey requests,
              payment proof submission, transaction monitoring, and
              administrative management into a connected web application.
            </p>
          </article>
        </div>
      </section>

      {/* KEY FEATURES */}
      <section className="case-overview kf-features-section">
        <div className="case-section-label">
          <span>03 — KEY FEATURES</span>
          <span>PLATFORM FUNCTIONALITIES</span>
        </div>

        <div className="case-dashboard-heading">
          <h2>
            One platform,
            <br />
            <em>multiple capabilities.</em>
          </h2>

          <p>
            The platform combines user-facing features and administrative
            tools to support the property discovery and rental survey
            process.
          </p>
        </div>

        <div className="kf-feature-grid">
          {features.map((feature, index) => {
            const Icon = feature.icon;

            return (
              <article className="kf-feature-card" key={feature.title}>
                <div className="kf-feature-top">
                  <span>0{index + 1} / FEATURE</span>
                  <Icon size={19} />
                </div>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </article>
            );
          })}
        </div>
      </section>

      {/* DATABASE DEVELOPMENT */}
      <section className="python-analysis-section kf-database-section">
        <div className="case-section-label">
          <span>04 — DATABASE DEVELOPMENT</span>
          <span>RELATIONAL DATABASE DESIGN</span>
        </div>

        <div className="python-analysis-heading">
          <h2>
            Structuring the data
            <br />
            <em>behind KostFind.</em>
          </h2>

          <p>
            PostgreSQL, accessed through Supabase, was used to organize
            the platform's property information, user profiles, partner
            records, reviews, and survey transactions.
          </p>
        </div>

        <div className="kf-database-intro">
          <p>
            The database supports data operations across the user portal
            and admin dashboard. Its tables store and retrieve information
            required by different platform features, connecting property
            data, user information, and transaction records within one
            system.
          </p>
        </div>

        <div className="kf-db-grid">
          {databaseTables.map((table, index) => (
            <article className="kf-db-card" key={table.name}>
              <div className="kf-db-card-top">
                <span>TABLE {String(index + 1).padStart(2, "0")}</span>
                <Database size={17} />
              </div>
              <h3>{table.name}</h3>
              <p>{table.description}</p>
            </article>
          ))}
        </div>

        <div className="kf-database-image">
          <a
            href="/images/projects/kostfind-database.png"
            target="_blank"
            rel="noreferrer"
          >
            <img
              src="/images/projects/kostfind-database.png"
              alt="KostFind PostgreSQL database tables managed through Supabase"
            />
            <span><ExternalLink size={16} /></span>
          </a>
          <p>PostgreSQL database tables managed through Supabase</p>
        </div>
      </section>

      {/* USER EXPERIENCE */}
      <section className="case-dashboards case-dashboard-section">
        <div className="case-section-label">
          <span>05 — USER EXPERIENCE</span>
          <span>PLATFORM INTERFACES</span>
        </div>

        <div className="case-dashboard-heading">
          <h2>
            Designed for
            <br />
            <em>users and admins.</em>
          </h2>

          <p>
            Two connected interfaces support property seekers and
            internal administrators, each with features designed around
            their respective workflows.
          </p>
        </div>

        <div className="kf-interface-list">
          <article className="kf-interface-card">
            <div className="case-dashboard-top">
              <span>01 / USER PORTAL</span>
              <span>PROPERTY DISCOVERY</span>
            </div>
            <a
              className="case-dashboard-image"
              href="/images/projects/kostfind-portal.png"
              target="_blank"
              rel="noreferrer"
            >
              <img
                src="/images/projects/kostfind-portal.png"
                alt="KostFind user portal and property catalog"
              />
              <span className="case-image-open">
                <ExternalLink size={17} />
              </span>
            </a>
            <div className="case-dashboard-info">
              <div>
                <h3>Explore Properties & Arrange Surveys</h3>
                <p>
                  The user portal allows visitors to explore accommodation,
                  review property details, select properties for a survey,
                  submit their information, and monitor transaction progress.
                </p>
              </div>
            </div>
          </article>

          <article className="kf-interface-card">
            <div className="case-dashboard-top">
              <span>02 / ADMIN DASHBOARD</span>
              <span>OPERATIONAL MANAGEMENT</span>
            </div>
            <a
              className="case-dashboard-image"
              href="/images/projects/kostfind-admin-dashboard.png"
              target="_blank"
              rel="noreferrer"
            >
              <img
                src="/images/projects/kostfind-admin-dashboard.png"
                alt="KostFind admin dashboard"
              />
              <span className="case-image-open">
                <ExternalLink size={17} />
              </span>
            </a>
            <div className="case-dashboard-info">
              <div>
                <h3>Manage Operations in One Place</h3>
                <p>
                  The admin interface provides dedicated sections for
                  managing customers, payments, survey schedules, property
                  availability, partner businesses, deals, and revenue reports.
                </p>
              </div>
            </div>
          </article>
        </div>

        <div className="kf-screenshot-heading">
          <span className="case-eyebrow">ADDITIONAL INTERFACES</span>
          <h3>
            A closer look at
            <br />
            <em>the platform.</em>
          </h3>
        </div>

        <div className="kf-screenshot-grid">
          {screenshots.map((item) => (
            <article className="kf-screenshot-card" key={item.number}>
              <div className="python-showcase-top">
                <span>{item.number} / 04</span>
                <span>KOSTFIND INTERFACE</span>
              </div>
              <a
                className="kf-screenshot-image"
                href={item.image}
                target="_blank"
                rel="noreferrer"
              >
                <img src={item.image} alt={item.title} />
                <span><ExternalLink size={16} /></span>
              </a>
              <div className="python-showcase-info">
                <h4>{item.title}</h4>
                <p>{item.description}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* DEVELOPMENT PROCESS */}
      <section className="case-process case-implications">
        <div className="case-section-label">
          <span>06 — DEVELOPMENT PROCESS</span>
          <span>FROM PLANNING TO DEPLOYMENT</span>
        </div>

        <h2>
          Building the platform
          <br />
          <em>step by step.</em>
        </h2>

        <div className="case-process-grid kf-process-grid">
          {processSteps.map((item) => (
            <article key={item.number}>
              <span>{item.number}</span>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </article>
          ))}
        </div>
      </section>

      {/* MY CONTRIBUTION */}
      <section className="case-findings case-findings-section">
        <div className="case-section-label">
          <span>07 — MY CONTRIBUTION</span>
          <span>INDIVIDUAL RESPONSIBILITIES</span>
        </div>

        <h2>
          Taking ownership
          <br />
          <em>from start to finish.</em>
        </h2>

        <div className="kf-contribution-content">
          <div className="kf-contribution-copy">
            <p>
              I was selected as a paid development partner for the
              MBKM-funded KostFind project at Universitas Udayana.
              I independently handled the end-to-end technical
              development of the project, building the website and
              implementing its database system from the ground up.
            </p>
            <p>
              My responsibilities covered the user portal, admin
              dashboard, PostgreSQL database implementation through
              Supabase, application workflows, testing, and deployment.
            </p>
          </div>

          <div className="kf-contribution-list">
            <span><Code2 size={17} /> End-to-End Website Development</span>
            <span><Database size={17} /> PostgreSQL Database Design & Implementation</span>
            <span><Workflow size={17} /> Backend Integration & Application Logic</span>
            <span><LayoutDashboard size={17} /> Admin Dashboard Development</span>
            <span><Users size={17} /> User Portal Development</span>
            <span><ShieldCheck size={17} /> Authentication Integration</span>
          </div>
        </div>
      </section>

      {/* TECHNOLOGY STACK */}
      <section className="case-overview kf-technology-section">
        <div className="case-section-label">
          <span>08 — TECHNOLOGY STACK</span>
          <span>TOOLS & TECHNOLOGIES</span>
        </div>

        <div className="case-dashboard-heading">
          <h2>
            The tools behind
            <br />
            <em>the development.</em>
          </h2>
          <p>
            Technologies used to build the user interface, manage
            application data, integrate backend services, and deploy
            the KostFind platform.
          </p>
        </div>

        <div className="case-tags kf-technology-tags">
          {technologies.map((tech) => (
            <span key={tech}>{tech}</span>
          ))}
        </div>
      </section>

      {/* CONCLUSION */}
      <section className="case-conclusion case-conclusion-section">
        <div className="case-section-label">
          <span>09 — PROJECT OUTCOME</span>
          <span>PROJECT REFLECTION</span>
        </div>

        <div className="case-conclusion-content">
          <div>
            <h2>
              One platform,
              <br />
              <em>connected workflows.</em>
            </h2>
          </div>

          <div className="case-conclusion-text">
            <p>
              KostFind brings property discovery, survey coordination,
              payment monitoring, and administrative operations together
              in a single web-based platform. The project demonstrates
              the development of a connected application supported by
              a relational database.
            </p>

            <p>
              Through this project, I gained hands-on experience in
              independently managing end-to-end website development,
              implementing a PostgreSQL database, integrating application
              workflows, and delivering a deployed platform as a paid
              development partner.
            </p>

            <a
              className="kf-conclusion-link"
              href="https://kost-find-indol.vercel.app/"
              target="_blank"
              rel="noreferrer"
            >
              Explore KostFind <ArrowUpRight size={17} />
            </a>
          </div>
        </div>

        <div className="case-conclusion-bottom">
          <span>REACT.JS · VITE · JAVASCRIPT · SUPABASE · POSTGRESQL · GITHUB · VERCEL</span>
          <span>PROJECT 05</span>
        </div>
      </section>

      <CaseStudyFooter />
    </main>
  );
}

export default KostFind;