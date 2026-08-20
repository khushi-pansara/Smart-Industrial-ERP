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
import { useAuth } from "../../context/AuthContext";
import Loader from "../../components/ui/Loader";
import "../../styles/login.css";

function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  
  const { login, loading, isAuthenticated } = useAuth();
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const navigate = useNavigate();

  const handleForgotClick = (e) => {
    e.preventDefault();
    navigate("/forgot-password");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    
    if (!username || !password) {
      setError("Please enter both username and password.");
      return;
    }

    setIsSubmitting(true);
    const result = await login(username, password);
    setIsSubmitting(false);

    if (result.success) {
      navigate("/home");
    } else {
      setError(result.message);
    }
  };

  // Redirect if already logged in
  if (isAuthenticated) {
    navigate("/home");
    return null;
  }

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
    <div className="erp-badge">
        ERP
    </div>

    <div className="shield-box">
        <ShieldCheck size={34} />
    </div>
</div>
          <h1>
            Industrial <span>ERP</span>
          </h1>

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

          {error && (
            <div style={{ color: 'var(--erp-danger)', background: '#fee2e2', padding: '10px', borderRadius: '6px', marginBottom: '15px', fontSize: '14px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <ShieldCheck size={16} />
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <label>Username</label>
            <div className="input-box">
              <User size={21} />
              <input 
                type="text" 
                placeholder="Enter username" 
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                disabled={isSubmitting || loading}
              />
            </div>

            <label>Password</label>
            <div className="input-box">
              <Lock size={21} />
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Enter password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                disabled={isSubmitting || loading}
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

            <button 
              type="submit" 
              className="secure-login-button" 
              disabled={isSubmitting || loading}
            >
              {isSubmitting || loading ? (
                <>
                  <Loader /> Logging in...
                </>
              ) : (
                <>
                  <Lock size={21} /> Secure Login
                </>
              )}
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