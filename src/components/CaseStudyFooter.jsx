import { ArrowUpRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
import "./CaseStudyFooter.css";

function CaseStudyFooter() {
  const navigate = useNavigate();

  return (
    <footer className="case-footer">
      <span>© 2026 — PORTFOLIO IRENE FELICIA</span>

      <button onClick={() => navigate("/")}>
        Back to Portfolio
        <ArrowUpRight size={15} />
      </button>
    </footer>
  );
}

export default CaseStudyFooter;