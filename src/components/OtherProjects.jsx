
import { ArrowUpRight } from "lucide-react";
import "./OtherProjects.css";

const otherProjects = [
  {
    number: "01",
    category: "FRONTEND DEVELOPMENT & UI/UX DESIGN",
    title: "MR.COFFEE",
    description:
      "Designed and developed a responsive coffee shop website featuring product catalogs, interactive menu filtering, order forms with dynamic price calculations, and a customer rewards section.",
    tools: ["HTML", "CSS", "JavaScript", "Figma"],
    image: "/images/projects/mr-coffee.png",
    imageStyle: "cover",
    link: "https://www.figma.com/design/M1oxuApt5qHY29TomnZHSN/Untitled?node-id=24-47",
    linkText: "View Project",
  },
  {
    number: "02",
    category: "UI/UX DESIGN & USABILITY EVALUATION",
    title: "FindMe – Smart Keychain App Prototype",
    description:
      "Designed a mobile application prototype for tracking personal belongings, featuring item management, location tracking, and user account interfaces. Conducted usability evaluations using Nielsen's 10 Usability Heuristics to identify usability issues and assess their severity.",
    tools: [
      "Figma",
      "UI/UX Design",
      "Mobile App Prototype",
      "Nielsen's Heuristics",
      "Usability Evaluation",
    ],
    image: "/images/projects/findme.png",
    imageStyle: "contain findme-image",
    link: "https://www.figma.com/design/1rBsg4QyAOB1HSiLv3Q5Y6/Untitled?node-id=0-1",
    linkText: "View Project",
  },
  {
    number: "03",
    category: "WEB DEVELOPMENT & DIGITAL INNOVATION",
    title: "FoodCycle",
    description:
      "Developed a web-based marketplace that connects restaurants and food businesses with customers to sell surplus food at more affordable prices. The platform includes user authentication, product management, seller dashboards, inventory updates, and an integrated ordering and checkout process.",
    tools: ["React.js", "Supabase", "PostgreSQL", "GitHub", "Vercel"],
    image: "/images/projects/foodcycle.png",
    imageStyle: "contain foodcycle-image",
    link: "https://foodcycle-app.vercel.app/home",
    linkText: "View Project",
  },
];

function OtherProjects() {
  return (
    <section className="other-projects" id="other-projects">
      <div className="other-projects-topline">
        <span>04 — BEYOND DATA</span>
        <span>OTHER SELECTED PROJECTS</span>
      </div>

      <div className="other-projects-heading">
        <div>
          <span className="other-projects-eyebrow">
            EXPLORING DIFFERENT IDEAS
          </span>
          <h2>
            Other Projects<span>.</span>
          </h2>
        </div>

        <p>
          Beyond data, these projects reflect my interest in
          digital products, user experience, and technology-driven
          solutions.
        </p>
      </div>

      <div className="other-projects-grid">
        {otherProjects.map((project) => (
          <article className="other-project-card" key={project.number}>
            <div className="other-project-image">
              <img
                src={project.image}
                alt={`${project.title} preview`}
                className={project.imageStyle}
                loading="lazy"
                onError={(event) => {
                  event.currentTarget.style.display = "none";
                }}
              />
              <span>{project.number}</span>
            </div>

            <div className="other-project-content">
              <span className="other-project-category">
                {project.category}
              </span>

              <h3>{project.title}</h3>
              <p>{project.description}</p>

              <div className="other-project-tools">
                {project.tools.map((tool) => (
                  <span key={tool}>{tool}</span>
                ))}
              </div>

              {project.link && (
                <a
                  href={project.link}
                  target="_blank"
                  rel="noreferrer"
                  className="other-project-link"
                >
                  {project.linkText}
                  <ArrowUpRight size={16} />
                </a>
              )}
            </div>
          </article>
        ))}
      </div>

      <div className="other-projects-footer">
        <span>DESIGN / INNOVATION / TECHNOLOGY</span>
        <span>03 SELECTED PROJECTS</span>
      </div>
    </section>
  );
}

export default OtherProjects;