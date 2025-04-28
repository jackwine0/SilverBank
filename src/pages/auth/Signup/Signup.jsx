import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { doc, setDoc, serverTimestamp } from "firebase/firestore";
import { FiLoader, FiEye, FiEyeOff } from "react-icons/fi";
import Swal from "sweetalert2";
import { auth, db } from "../../../firebase";
import "./Signup.css";

const Signup = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    address: "",
    dob: "",
    email: "",
    password: "",
    country: "",
  });

  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.firstName.trim()) newErrors.firstName = "First name is required";
    if (!formData.lastName.trim()) newErrors.lastName = "Last name is required";
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^\S+@\S+\.\S+$/.test(formData.email)) {
      newErrors.email = "Invalid email format";
    }
    if (!formData.password) {
      newErrors.password = "Password is required";
    } else if (formData.password.length < 8) {
      newErrors.password = "Minimum 8 characters required";
    }
    if (!formData.dob) newErrors.dob = "Date of birth is required";
    if (!formData.country) newErrors.country = "Country selection is required";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsLoading(true);

    try {
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        formData.email,
        formData.password
      );
      const { user } = userCredential;

      // Save user data to Firestore
      await setDoc(doc(db, "users", user.uid), {
        firstName: formData.firstName,
        lastName: formData.lastName,
        address: formData.address,
        email: formData.email,
        dob: formData.dob,
        country: formData.country,
        createdAt: serverTimestamp(),
        profileCompleted: false, // Future use
        uid: user.uid, // Save user's uid too
      });

      // Success alert
      await Swal.fire({
        title: "Account Created!",
        text: "Your account has been successfully created.",
        icon: "success",
        confirmButtonColor: "#6A0DAD",
        confirmButtonText: "Continue to Login",
        backdrop: "rgba(31,42,68,0.4)",
      });

      navigate("/login");

    } catch (error) {
      console.error(error);

      await Swal.fire({
        title: "Signup Failed",
        text: error.message || "Something went wrong",
        icon: "error",
        confirmButtonColor: "#1F2A44",
        confirmButtonText: "Try Again",
      });

      if (error.code === "auth/email-already-in-use") {
        setErrors((prev) => ({ ...prev, email: "Email already registered" }));
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="signup-page">
      <div className="signup-container">
        <div className="signup-form-section">
          {/* --- HEADER --- */}
          <div className="form-header">
            <div className="logo-brand">
              <img
                src="https://res.cloudinary.com/duicyr28v/image/upload/v1745851191/Bank_app_icon_iq4kjv.jpg"
                alt="SilverBank Logo"
                className="logo"
              />
              <h1 className="brand-name">SilverBank</h1>
            </div>
            <div className="header-text">
              <h2>Create Your Account</h2>
              <p>Join our financial platform to manage your money with ease</p>
            </div>
          </div>

          {/* --- FORM --- */}
          <form onSubmit={handleSubmit} className="signup-form">
            <div className="input-grid">
              {/* First Name */}
              <InputField
                label="First Name"
                name="firstName"
                value={formData.firstName}
                onChange={handleChange}
                error={errors.firstName}
                placeholder="John"
              />

              {/* Last Name */}
              <InputField
                label="Last Name"
                name="lastName"
                value={formData.lastName}
                onChange={handleChange}
                error={errors.lastName}
                placeholder="Doe"
              />

              {/* Email */}
              <InputField
                label="Email Address"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                error={errors.email}
                placeholder="john.doe@example.com"
                fullWidth
              />

              {/* Date of Birth */}
              <InputField
                label="Date of Birth"
                name="dob"
                type="date"
                value={formData.dob}
                onChange={handleChange}
                error={errors.dob}
              />

              {/* Country */}
              <div className="input-group">
                <label htmlFor="country">Country</label>
                <select
                  id="country"
                  name="country"
                  value={formData.country}
                  onChange={handleChange}
                  className={errors.country ? "error" : ""}
                >
                  <option value="">Select</option>
                  <option value="us">United States</option>
                  <option value="uk">United Kingdom</option>
                  <option value="ca">Canada</option>
                  <option value="ng">Nigeria</option>
                </select>
                {errors.country && <span className="error-message">{errors.country}</span>}
              </div>

              {/* Address */}
              <InputField
                label="Street Address"
                name="address"
                value={formData.address}
                onChange={handleChange}
                placeholder="123 Main St"
                fullWidth
              />

              {/* Password */}
              <div className="input-group full-width">
                <label htmlFor="password">Password</label>
                <div className="password-input">
                  <input
                    type={showPassword ? "text" : "password"}
                    id="password"
                    name="password"
                    placeholder="••••••••"
                    value={formData.password}
                    onChange={handleChange}
                    className={errors.password ? "error" : ""}
                  />
                  <button
                    type="button"
                    className="toggle-password"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label="Toggle password visibility"
                  >
                    {showPassword ? <FiEyeOff /> : <FiEye />}
                  </button>
                </div>
                {errors.password && <span className="error-message">{errors.password}</span>}
              </div>
            </div>

            {/* Submit Button */}
            <button type="submit" className="submit-btn" disabled={isLoading}>
              {isLoading ? (
                <>
                  <FiLoader className="spinner" />
                  Creating Account...
                </>
              ) : (
                "Create Account"
              )}
            </button>

            {/* Login Redirect */}
            <div className="login-redirect">
              Already have an account? <Link to="/login">Sign in</Link>
            </div>
          </form>
        </div>

        {/* --- HERO SECTION --- */}
        <div className="signup-hero-section">
          <div className="hero-content">
            <div className="hero-text">
              <h3>Welcome to SilverBank</h3>
              <p>Your trusted partner in financial growth and security</p>
            </div>
            <div className="hero-features">
              {["Secure transactions", "24/7 customer support", "Competitive interest rates"].map(
                (feature, idx) => (
                  <div className="feature" key={idx}>
                    <div className="feature-icon">✓</div>
                    <span>{feature}</span>
                  </div>
                )
              )}
            </div>
          </div>
          <div className="hero-gradient"></div>
        </div>
      </div>
    </div>
  );
};

// Small reusable input field component
const InputField = ({ label, name, type = "text", value, onChange, error, placeholder, fullWidth }) => (
  <div className={`input-group ${fullWidth ? "full-width" : ""}`}>
    <label htmlFor={name}>{label}</label>
    <input
      type={type}
      id={name}
      name={name}
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      className={error ? "error" : ""}
    />
    {error && <span className="error-message">{error}</span>}
  </div>
);

export default Signup;
