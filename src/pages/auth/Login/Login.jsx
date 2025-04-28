import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FiLoader, FiEye, FiEyeOff } from "react-icons/fi";
import "./Login.css";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../../../firebase";
import Swal from "sweetalert2";

const Login = () => {
  const [formData, setFormData] = useState({ 
    email: "", 
    password: "" 
  });
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^\S+@\S+\.\S+$/.test(formData.email)) {
      newErrors.email = 'Invalid email format';
    }
    if (!formData.password) {
      newErrors.password = 'Password is required';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsLoading(true);

    try {
      await signInWithEmailAndPassword(auth, formData.email, formData.password);
      
      await Swal.fire({
        title: 'Login Successful!',
        text: 'You are being redirected to your dashboard',
        icon: 'success',
        confirmButtonColor: '#6A0DAD',
        timer: 2000,
        timerProgressBar: true,
        showConfirmButton: false
      });
      
      navigate("/dashboard");

    } catch (error) {
      console.error("Login error:", error);
      
      let errorMessage = error.message;
      if (error.code === 'auth/user-not-found') {
        errorMessage = 'No account found with this email';
      } else if (error.code === 'auth/wrong-password') {
        errorMessage = 'Incorrect password';
      } else if (error.code === 'auth/too-many-requests') {
        errorMessage = 'Account temporarily locked due to many failed attempts';
      }

      await Swal.fire({
        title: 'Login Failed',
        text: errorMessage,
        icon: 'error',
        confirmButtonColor: '#1F2A44',
        confirmButtonText: 'Try Again'
      });
      
    } finally {
      setIsLoading(false);
    }
  };

  const handleSignupNavigation = () => {
    navigate("/signup");
  };

  // Forgot password handler
  const handleForgotPassword = (e) => {
    e.preventDefault();
    Swal.fire({
      title: 'Reset Password',
      html: `
        <p>Enter your email to receive a password reset link</p>
        <input type="email" id="email" class="swal2-input" placeholder="Your email">
      `,
      confirmButtonColor: '#6A0DAD',
      showCancelButton: true,
      confirmButtonText: 'Send Link',
      preConfirm: () => {
        const email = Swal.getPopup().querySelector('#email').value;
        if (!email || !/^\S+@\S+\.\S+$/.test(email)) {
          Swal.showValidationMessage('Please enter a valid email');
        }
        return { email: email };
      }
    }).then((result) => {
      if (result.isConfirmed) {
        // Here you would typically send the reset email
        Swal.fire(
          'Email Sent!',
          'Check your inbox for the password reset link',
          'success'
        );
      }
    });
  };

  return (
    <div className="login-page">
      <div className="login-container">
        <div className="login-form-section">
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
              <h2>Welcome Back</h2>
              <p>Sign in to access your financial dashboard</p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="login-form">
            <div className="input-group">
              <label htmlFor="email">Email Address</label>
              <input
                type="email"
                id="email"
                name="email"
                placeholder="your@email.com"
                value={formData.email}
                onChange={handleChange}
                className={errors.email ? 'error' : ''}
              />
              {errors.email && <span className="error-message">{errors.email}</span>}
            </div>

            <div className="input-group">
              <label htmlFor="password">Password</label>
              <div className="password-input">
                <input
                  type={showPassword ? "text" : "password"}
                  id="password"
                  name="password"
                  placeholder="••••••••"
                  value={formData.password}
                  onChange={handleChange}
                  className={errors.password ? 'error' : ''}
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

            <div className="form-options">
              <a href="#forgot-password" className="forgot-password" onClick={handleForgotPassword}>
                Forgot password?
              </a>
            </div>

            <button type="submit" className="submit-btn" disabled={isLoading}>
              {isLoading ? (
                <>
                  <FiLoader className="spinner" />
                  Signing In...
                </>
              ) : (
                "Sign In"
              )}
            </button>

            <div className="signup-redirect">
              Don't have an account?{" "}
              <button 
                type="button" 
                className="signup-link"
                onClick={handleSignupNavigation}
              >
                Create account
              </button>
            </div>
          </form>
        </div>

        <div className="login-hero-section">
          <div className="hero-content">
            <div className="hero-text">
              <h3>Your Financial Freedom Starts Here</h3>
              <p>Access world-class banking services with SilverBank</p>
            </div>
            <div className="hero-features">
              <div className="feature">
                <div className="feature-icon">✓</div>
                <span>Secure 256-bit encryption</span>
              </div>
              <div className="feature">
                <div className="feature-icon">✓</div>
                <span>Real-time transaction alerts</span>
              </div>
              <div className="feature">
                <div className="feature-icon">✓</div>
                <span>24/7 customer support</span>
              </div>
            </div>
          </div>
          <div className="hero-gradient"></div>
        </div>
      </div>
    </div>
  );
};

export default Login;