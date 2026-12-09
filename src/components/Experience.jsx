
import {
  ArrowUpRight,
  BriefcaseBusiness,
  Award,
  Users,
} from "lucide-react";
import "./Experience.css";

const experiences = [
  {
    number: "01",
    category: "PAID DEVELOPMENT PARTNER",
    role: "Full-Stack & Database Developer",
    organization: "KostFind — MBKM Universitas Udayana",
    period: "MBKM PROJECT",
    description:
      "Independently developed a web-based boarding house platform from planning to deployment, covering the user portal, admin dashboard, PostgreSQL database implementation, application workflows, testing, and deployment.",
    technologies: [
      "React.js",
      "JavaScript",
      "Supabase",
      "PostgreSQL",
      "Vercel",
    ],
    link: "https://kost-find-indol.vercel.app/",
    linkText: "View Project",
    icon: BriefcaseBusiness,
  },
  {
    number: "02",
    category: "INTERNSHIP",
    role: "Junior Data Analyst Intern",
    organization: "PT Vinix Seven Aurum",
    period: "23 AUGUST — 30 NOVEMBER 2026",
    description:
      "Worked on data preparation, exploratory data analysis, statistical analysis, and data visualization through various analytical assignments. Explored AI-based sentiment analysis using the Gemini API to extract customer insights from unstructured review data and translated analytical findings into actionable business recommendations.",
    technologies: [
      "Python",
      "Tableau",
      "Looker Studio",
      "Gemini API",
      "Data  Analysis"
    ],
    link: "/certificates/data-analyst-internship.pdf",
    linkText: "View Certificate",
    icon: Award,
    external: true,
  },
  {
    number: "03",
    category: "VOLUNTEER EXPERIENCE",
    role: "Volunteer Team Leader",
    organization: "Fun Learning — PAUD Pelangi",
    period: "9 FEBRUARY — 3 MARCH 2026",
    description:
      "Led a student volunteer team in organizing and conducting interactive learning activities for early childhood students. Coordinated team responsibilities, arranged activity timelines, and facilitated learning sessions through educational games, creative activities, and learning through play.",
    technologies: [
      "Team Leadership",
      "Project Coordination",
      "Timeline Planning",
      "Communication",
      "Community Engagement",
    ],
    link: "https://drive.google.com/drive/folders/1yJA01K0uDxHmsz2SNis1ZHl2OJBC2MiZ",
    linkText: "View Documentation",
    icon: Users,
    external: true,
  },
];

function Experience() {
  return (
    <section id="experience" className="experience-section">
      <div className="experience-label">
        <span>05 — EXPERIENCE</span>
        <span>PROFESSIONAL JOURNEY</span>
      </div>

      <div className="experience-heading">
        <h2>
          Where learning
          <br />
          <em>meets experience.</em>
        </h2>

        <p>
          Professional and community experiences that have allowed me to
          apply my technical knowledge, take responsibility,
          and develop practical skills.
        </p>
      </div>

      <div className="experience-list">
        {experiences.map((item) => {
          const Icon = item.icon;

          return (
            <article
              className="experience-card"
              key={item.number}
            >
              <div className="experience-card-top">
                <span>
                  {item.number} / {item.category}
                </span>
                <span>{item.period}</span>
              </div>

              <div className="experience-card-content">
                <div className="experience-card-main">
                  <div className="experience-icon">
                    <Icon size={20} />
                  </div>

                  <h3>{item.role}</h3>
                  <h4>{item.organization}</h4>

                  <p>{item.description}</p>

                  <div className="experience-tags">
                    {item.technologies.map((tech) => (
                      <span key={tech}>{tech}</span>
                    ))}
                  </div>
                </div>

                {item.link && (
                  <a
                    href={item.link}
                    target={item.external ? "_blank" : undefined}
                    rel={
                      item.external
                        ? "noopener noreferrer"
                        : undefined
                    }
                    className="experience-link"
                  >
                    {item.linkText}
                    <ArrowUpRight size={17} />
                  </a>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

export default Experience;