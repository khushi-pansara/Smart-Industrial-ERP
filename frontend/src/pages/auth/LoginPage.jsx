import {
  BarChart3,
  Eye,
  EyeOff,
  Lock,
  ShieldCheck,
  User,
  Users,
} from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import brandConfig from "../../config/brandConfig";
import "../../styles/login.css";

function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const handleForgotClick = (e) => {
    e.preventDefault();
    navigate("/forgot-password");
  };

  return (

<motion.main
  className="login-page"
  initial={{ x: "100%" }}
  animate={{ x: 0 }}
  exit={{ x: "-100%" }}
  transition={{
    duration: 0.9,
    ease: [0.22, 1, 0.36, 1],
  }}
>
      <section className="brand-section">
        <div className="brand-content">
          <div className="top-icons">
            <div className="shield-box">
              <ShieldCheck size={34} />
            </div>
          </div>
          <h1>{brandConfig.software.name}</h1>

          <div className="green-line"></div>

          <h2>Engineering Excellence, Delivering Results.</h2>

          <p>
            A secure business portal for inventory, production, sales, orders,
            and operations.
          </p>

          <div className="features">
            <div className="feature-pill">
              <Users size={18} />
              Role-based access
            </div>

            <div className="feature-pill">
              <ShieldCheck size={18} />
              Secure business control
            </div>

            <div className="feature-pill">
              <BarChart3 size={18} />
              Real-time operations
            </div>
          </div>

          <div className="placeholder-row">
            <div className="placeholder-box green"></div>
            <div className="placeholder-box white"></div>
            <div className="placeholder-box green"></div>
            <div className="placeholder-box white"></div>
          </div>
        </div>
      </section>

      <section className="login-section">
        <div className="dot-pattern"></div>

        <div className="login-card">
          <div className="login-header">
            <div className="user-icon">
              <User size={30} />
            </div>

            <div>
              <h3>Welcome Back</h3>
              <p>Login with your username and password</p>
            </div>
          </div>

          <form>
            <label>Username</label>
            <div className="input-box">
              <User size={21} />
              <input type="text" placeholder="Enter username" />
            </div>

            <label>Password</label>
            <div className="input-box">
              <Lock size={21} />
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Enter password"
              />

              <button
  type="button"
  className="eye-button"
  onClick={() => setShowPassword(!showPassword)}
>
  {showPassword ? (
    <EyeOff size={22} />
  ) : (
    <Eye size={22} />
  )}
</button>
            </div>

            <div className="login-options">
              <label className="remember">
                <input type="checkbox" />
                Remember me
              </label>

              <a href="/forgot-password" onClick={handleForgotClick}>Forgot password?</a>
            </div>

            <button type="submit" className="secure-login-button">
              <Lock size={21} />
              Secure Login
            </button>
          </form>

          <div className="divider">
            <span>
              <ShieldCheck size={18} />
            </span>
          </div>

          <p className="protected-text">
            Protected access for authorized company users only.
          </p>
        </div>

        <footer className="footer-info">
          <span>www.companywebsite.com</span>
          <span>info@company.com</span>
          <span>+91 XXXXX XXXXX</span>
        </footer>
      </section>
    </motion.main>
  );
}

export default LoginPage;