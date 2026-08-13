import {
  ArrowRight,
  BarChart3,
  Box,
  Building2,
  Cloud,
  Headphones,
  Lock,
  ShieldCheck,
  ShoppingCart,
  User,
  Users,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import brandConfig from "../../config/brandConfig";
import "../../styles/welcome.css";

function WelcomePage() {
  const navigate = useNavigate();

  const handleLoginClick = () => {
    navigate("/login");
  };

const handleRequestAccessClick = () => {
  navigate("/request-access");
};

  return (
<motion.main
  className="welcome-page"
  initial={{ x: 0 }}
  animate={{ x: 0 }}
  exit={{ x: "-100%" }}
  transition={{
    duration: 0.9,
    ease: [0.22, 1, 0.36, 1],
  }}
>
      <section className="welcome-left">
        <div className="welcome-left-overlay"></div>

        <div className="welcome-brand">
          <div className="welcome-logo">
            <ShieldCheck size={34} />
          </div>

          <div>
            <h3>{brandConfig.software.name}</h3>
            <p>{brandConfig.software.descriptor}</p>
          </div>
        </div>

        <div className="welcome-main-content">
          <h2>Welcome to</h2>

          <h1>{brandConfig.software.name}</h1>

          <div className="welcome-green-line"></div>

          <h4>One Platform. Total Control.</h4>

          <p>
            Manage your entire business operations — inventory, production,
            sales, orders, and employees — from a single, secure platform.
          </p>

          <div className="welcome-modules">
            <div className="welcome-module-card">
              <Building2 size={36} />
              <span>Production Management</span>
            </div>

            <div className="welcome-module-card">
              <Box size={36} />
              <span>Inventory Control</span>
            </div>

            <div className="welcome-module-card">
              <ShoppingCart size={36} />
              <span>Sales & Orders</span>
            </div>

            <div className="welcome-module-card">
              <Users size={36} />
              <span>Employee Management</span>
            </div>
          </div>
        </div>

        <div className="welcome-trusted">
          <div className="welcome-trusted-icon">
            <ShieldCheck size={30} />
          </div>

          <div>
            <h5>Trusted by Industry Leaders</h5>
            <p>Built for performance. Designed for growth.</p>
          </div>
        </div>

        <div className="welcome-security-note">
          <Lock size={16} />
          <span>
            Your data is safe with us. End-to-end encrypted & role-based access.
          </span>
        </div>
      </section>
    <svg
  className="s-divider"
  viewBox="0 0 220 900"
  preserveAspectRatio="none"
>
  <path
    d="M160 0 
       C105 105 40 150 75 255
       C110 360 180 365 135 470
       C90 575 40 640 95 745
       C135 820 95 875 65 900
       L220 900 
       L220 0 
       Z"
  />
</svg>
      <section className="welcome-right">
        <div className="welcome-dots"></div>
        <div className="outline-diamond one"></div>
        <div className="outline-diamond two"></div>

        <div className="secure-portal-label">
          <ShieldCheck size={32} />
          <span>
            Secure Enterprise
            <br />
            Business Portal
          </span>
        </div>

        <div className="welcome-actions">
          <div className="welcome-action-card">
            <div className="welcome-action-icon">
              <User size={44} />
            </div>

            <h3>Login</h3>

            <p>Welcome back! Please login to continue.</p>

            <button className="welcome-dark-button" onClick={handleLoginClick}>
              Login to Dashboard
              <ArrowRight size={22} />
            </button>
          </div>

          <div className="welcome-action-card">
            <div className="welcome-action-icon">
              <Users size={44} />
            </div>

            <h3>Request Access</h3>

            <p>New here? Request access and our team will review your request.</p>

            <button
              className="welcome-green-button"
              onClick={handleRequestAccessClick}
            >
              Create Account Request
              <ArrowRight size={22} />
            </button>
          </div>
        </div>

        <div className="welcome-right-features">
          <div>
            <ShieldCheck size={28} />
            <span>
              Secure
              <br />
              & Reliable
            </span>
          </div>

          <div>
            <BarChart3 size={28} />
            <span>
              Real-time
              <br />
              Insights
            </span>
          </div>

          <div>
            <Cloud size={28} />
            <span>
              Cloud
              <br />
              Powered
            </span>
          </div>

          <div>
            <Headphones size={28} />
            <span>
              24/7
              <br />
              Support
            </span>
          </div>
        </div>

        <div className="welcome-copyright">
          © 2026 PlantAura. All rights reserved.
        </div>
      </section>
    </motion.main>
  );
}

export default WelcomePage;
