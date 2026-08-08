import { motion } from "framer-motion";
import {
  ArrowLeft,
  Mail,
  Phone,
  User,
  ShieldCheck,
  Lock,
  KeyRound,
  Camera,
} from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

import "../../styles/requestAccess.css";

function RequestAccessPage() {
  const navigate = useNavigate();

  const [photo, setPhoto] = useState(null);

  return (
    <motion.main
      className="request-page"
      initial={{ x: "100%" }}
      animate={{ x: 0 }}
      exit={{ x: "100%" }}
      transition={{
        duration: 0.8,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      <section className="request-card">
        <button className="back-button" onClick={() => navigate("/")}>
          <ArrowLeft size={20} />
          Back
        </button>

        <div className="request-icon">
          <ShieldCheck size={34} />
        </div>

        <h1>Request Access</h1>
        <p>
          Fill in your details. Your company admin will review and approve your
          account.
        </p>

        <form className="request-form">
          <div className="request-input">
            <User size={20} />
            <input type="text" placeholder="Full name" />
          </div>

          <div className="request-input">
            <Mail size={20} />
            <input type="email" placeholder="Official email" />
          </div>

<div className="request-input">
  <KeyRound size={20} />
  <input type="text" placeholder="Company Access Code" />
</div>

          <div className="request-input">
            <Phone size={20} />
            <input type="tel" placeholder="Phone number" />
          </div>

<div className="request-input">
  <Lock size={20} />
  <input type="password" placeholder="Create Password" />
</div>

<div className="request-input">
  <Lock size={20} />
  <input type="password" placeholder="Confirm Password" />
</div>

<div className="request-upload">
  {photo ? (
    <>
      <img
        src={URL.createObjectURL(photo)}
        alt="Employee"
        className="photo-preview"
      />

      <label htmlFor="employee-photo" className="change-photo">
        Change Photo
      </label>
    </>
  ) : (
    <>
      <Camera size={38} />

      <h4>Upload Employee Photo</h4>

      <p>Click here to upload</p>

      <small>JPG, PNG • Max 5 MB</small>

      <label htmlFor="employee-photo" className="upload-button">
        Select Photo
      </label>
    </>
  )}

  <input
    id="employee-photo"
    type="file"
    accept="image/*"
    onChange={(e) => setPhoto(e.target.files[0])}
  />
</div>

          <button className="request-submit" type="submit">
            Request Secure Access
          </button>
        </form>
      </section>
    </motion.main>
  );
}

export default RequestAccessPage;