import {
  ArrowLeft,
  Building2,
  Headphones,
  Lock,
  Mail,
  Send,
  ShieldCheck,
  UserRoundCheck,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import "../../styles/forgotPassword.css";

function ForgotPasswordPage() {
  const navigate = useNavigate();

  const handleBackToLogin = () => {
    navigate("/login");
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Backend API will be connected later.
    console.log("Reset password request submitted");
  };

  return (
    <motion.main
      className="forgot-page"
      initial={{ x: "100%" }}
      animate={{ x: 0 }}
      exit={{ x: "-100%" }}
      transition={{
        duration: 0.9,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      <section className="forgot-left">
        <div className="forgot-left-overlay"></div>

        <div className="forgot-brand">
          <div className="forgot-logo">
            <ShieldCheck size={28} />
          </div>

          <h3>
            Industrial <span>ERP</span>
          </h3>
        </div>

        <div className="forgot-left-content">
          <h1>
            Reset Your Password,
            <br />
            <span>Regain Access!</span>
          </h1>

          <p>
            No worries! Enter your registered email or username and we’ll send
            you secure instructions to reset your password.
          </p>
        </div>

        <div className="forgot-industry-art">
          <div className="factory-base"></div>
          <div className="factory-building one"></div>
          <div className="factory-building two"></div>
          <div className="factory-tower one"></div>
          <div className="factory-tower two"></div>
          <div className="factory-truck"></div>
          <div className="factory-cloud one"></div>
          <div className="factory-cloud two"></div>
        </div>

        <div className="forgot-support">
          <div className="forgot-support-icon">
            <Headphones size={30} />
          </div>

          <div>
            <h5>Need Help?</h5>
            <p>Contact our support team</p>
            <span>support@industrialerp.com</span>
          </div>
        </div>
      </section>

      <section className="forgot-right">
        <button className="forgot-back-link" onClick={handleBackToLogin}>
          <ArrowLeft size={19} />
          Back to Login
        </button>

        <div className="forgot-dots"></div>

        <div className="forgot-card">
          <div className="forgot-card-icon">
            <Lock size={42} />
          </div>

          <h2>Forgot Password?</h2>

          <p className="forgot-card-subtitle">
            Enter your registered email or username and we will send you a link
            to reset your password.
          </p>

          <form onSubmit={handleSubmit}>
            <label>Email or Username</label>

            <div className="forgot-input">
              <Mail size={22} />
              <input
                type="text"
                name="identifier"
                placeholder="Enter your email or username"
              />
            </div>

            <p className="forgot-helper">
              Provide the email address or username associated with your
              account.
            </p>

            <button type="submit" className="forgot-submit">
              <Send size={19} />
              Send Reset Link
            </button>
          </form>

          <div className="forgot-divider">
            <span>OR</span>
          </div>

          <button type="button" className="forgot-company-code">
            <Building2 size={20} />
            Reset using Company Code
          </button>

          <button className="forgot-login-link" onClick={handleBackToLogin}>
            Back to Login
          </button>
        </div>

        <div className="forgot-features">
          <div>
            <ShieldCheck size={30} />
            <h4>Secure & Safe</h4>
            <p>Your data is protected with industry-grade security.</p>
          </div>

          <div>
            <Mail size={30} />
            <h4>Quick Recovery</h4>
            <p>Get back to your account in just a few simple steps.</p>
          </div>

          <div>
            <Lock size={30} />
            <h4>Account Protection</h4>
            <p>We ensure only you can reset your password securely.</p>
          </div>

          <div>
            <UserRoundCheck size={30} />
            <h4>Authorized Access</h4>
            <p>Designed only for verified company users.</p>
          </div>
        </div>

        <div className="forgot-copyright">
          © 2026 Industrial ERP. All rights reserved.
        </div>
      </section>
    </motion.main>
  );
}

export default ForgotPasswordPage;