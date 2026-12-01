import { Link } from "react-router-dom";
import "@/styles/zerptix.css";

export const Footer = () => (
  <footer className="zx footer">
    <div className="wrap footer-inner">
      <Link className="brand brand-sm" to="/" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
        <span className="brand-mark">Z</span>
        <span className="brand-name">ZERPTIX</span>
      </Link>
      <div className="footer-links">
        <Link to="/contact">Contact</Link>
        <Link to="/terms-of-service">Terms of Service</Link>
        <Link to="/privacy-policy">Privacy Policy</Link>
        <span>&copy; {new Date().getFullYear()} Zerptix Marketing. All rights reserved.</span>
      </div>
    </div>
  </footer>
);
