import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Smartphone, Shield, PieChart, Menu, X, Zap, CreditCard, BarChart3 } from "lucide-react";
import "./LandingPage.css";

const LandingPage = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrollPosition, setScrollPosition] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrollPosition(window.scrollY);
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navbarClass = scrollPosition > 50 ? 'bank-navbar scrolled' : 'bank-navbar';

  return (
    <div className="modern-bank-app">
      {/* Navigation */}
      <nav className={navbarClass}>
        <div className="nav-container">
          <div className="bank-logo">
            <div className="logo-icon">
              <Zap size={28} />
            </div>
<span className="bank-namex">SilverBank</span>
          </div>
          
          <div className={`nav-links ${isMenuOpen ? 'active' : ''}`}>
            <Link to="/features" className="nav-item">Features</Link>
            <Link to="/pricing" className="nav-item">Pricing</Link>
            <Link to="/about" className="nav-item">About</Link>
            <div className="nav-actions">
              <Link to="/login" className="login-btn">Log in</Link>
              <Link to="/signup" className="primary-cta">
                Sign up <ArrowRight size={16} />
              </Link>
            </div>
          </div>
          
          <button 
            className="mobile-menu-toggle"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="bank-hero">
        <div className="hero-container">
          <div className="hero-content">
            <h1 className="hero-title">
              Banking <span className="highlight">reimagined</span> for the digital age
            </h1>
            <p className="hero-subtitle">
              Manage your finances effortlessly with our all-in-one banking solution. 
              Send, save, and spend smarter with cutting-edge technology.
            </p>
            <div className="hero-cta">
              <Link to="/signup" className="primary-cta">
                Get started for free
              </Link>
              <Link to="/demo" className="secondary-cta">
                See how it works
              </Link>
            </div>
            <div className="app-stats">
              <div className="stat-item">
                <strong>1M+</strong>
                <span>Happy customers</span>
              </div>
              <div className="stat-item">
                <strong>24/7</strong>
                <span>Customer support</span>
              </div>
              <div className="stat-item">
                <strong>99.9%</strong>
                <span>Uptime guarantee</span>
              </div>
            </div>
          </div>
          <div className="hero-image">
            <div className="card-slider">
              <div className="card card-1">
                <div className="card-chip"></div>
                <div className="card-number">•••• •••• •••• 4679</div>
                <div className="card-info">
                  <div className="card-name">John Doe</div>
                  <div className="card-expiry">09/25</div>
                </div>
              </div>
              <div className="card card-2">
                <div className="card-chip"></div>
                <div className="card-number">•••• •••• •••• 1284</div>
                <div className="card-info">
                  <div className="card-name">John Doe</div>
                  <div className="card-expiry">11/26</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section">
        <div className="container">
          <div className="section-header">
            <h2>Why choose SilverBank?</h2>
            <p>Everything you need for modern banking in one secure platform</p>
          </div>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">
                <Smartphone size={32} />
              </div>
              <h3>Mobile-first banking</h3>
              <p>Full banking capabilities right from your smartphone, anywhere, anytime with our intuitive mobile app.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">
                <Shield size={32} />
              </div>
              <h3>Military-grade security</h3>
              <p>Your money is protected with bank-level encryption, biometric authentication, and real-time fraud monitoring.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">
                <PieChart size={32} />
              </div>
              <h3>Smart budgeting</h3>
              <p>Automated spending insights, saving recommendations, and financial forecasting tailored just for you.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonial Section */}
      <section className="testimonial-section">
        <div className="container">
          <div className="section-header">
            <h2>What our customers say</h2>
            <p>Join thousands of satisfied customers who trust SilverBank with their finances</p>
          </div>
          <div className="testimonials-grid">
            <div className="testimonial-card">
              <div className="testimonial-content">
                <p>"SilverBank has completely transformed how I manage my money. The budgeting tools are incredible!"</p>
              </div>
              <div className="testimonial-author">
                <div className="author-avatar"></div>
                <div className="author-info">
                  <h4>Sarah Johnson</h4>
                  <p>Marketing Director</p>
                </div>
              </div>
            </div>
            <div className="testimonial-card">
              <div className="testimonial-content">
                <p>"I've never felt more secure with my finances. The security features give me complete peace of mind."</p>
              </div>
              <div className="testimonial-author">
                <div className="author-avatar"></div>
                <div className="author-info">
                  <h4>Michael Chen</h4>
                  <p>Software Engineer</p>
                </div>
              </div>
            </div>
            <div className="testimonial-card">
              <div className="testimonial-content">
                <p>"The mobile app is so intuitive and easy to use. Banking has never been this convenient!"</p>
              </div>
              <div className="testimonial-author">
                <div className="author-avatar"></div>
                <div className="author-info">
                  <h4>Emily Rodriguez</h4>
                  <p>Freelance Designer</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="container">
          <div className="cta-content">
            <h2>Ready to revolutionize your banking?</h2>
            <p>Join thousands of customers who manage their money smarter with SilverBank.</p>
            <Link to="/signup" className="cta-button">
              Create account <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bank-footer">
        <div className="container">
          <div className="footer-content">
            <div className="footer-brand">
              <div className="bank-logo">
                <div className="logo-icon">
                  <Zap size={28} />
                </div>
<span className="bank-name">SilverBank</span>
              </div>
<p className="bank-tagline">Your money. Your power.</p>
            </div>
            <div className="footer-links">
              <div className="link-group">
                <h4>Product</h4>
                <Link to="/features">Features</Link>
                <Link to="/pricing">Pricing</Link>
                <Link to="/security">Security</Link>
              </div>
              <div className="link-group">
                <h4>Company</h4>
                <Link to="/about">About</Link>
                <Link to="/careers">Careers</Link>
                <Link to="/blog">Blog</Link>
              </div>
              <div className="link-group">
                <h4>Support</h4>
                <Link to="/help">Help Center</Link>
                <Link to="/contact">Contact Us</Link>
                <Link to="/faq">FAQs</Link>
              </div>
            </div>
          </div>
          <div className="footer-bottom">
            <p>© {new Date().getFullYear()} SilverBank. All rights reserved.</p>
            <div className="legal-links">
              <Link to="/privacy">Privacy Policy</Link>
              <Link to="/terms">Terms of Service</Link>
              <Link to="/cookies">Cookies</Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;