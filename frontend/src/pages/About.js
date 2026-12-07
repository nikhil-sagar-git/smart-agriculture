
import { Link, NavLink } from "react-router-dom";
import { useState } from "react";

import {
  Sprout,
  Leaf,
  ScanLine,
  FlaskConical,
  Bot,
  ArrowRight,
  Menu,
  X,
  BrainCircuit,
  Database,
  Code2,
  Server,
  Target,
  Eye,
  ShieldCheck,
  TrendingUp,
  CloudSun,
  Cpu,
  CheckCircle2,
  ExternalLink,
  Mail,
  Globe
} from "lucide-react";

import "./About.css";

// ==========================================
// PLATFORM FEATURES
// ==========================================

const features = [
  {
    icon: ScanLine,
    title: "Plant Disease Detection",
    description:
      "Identify plant diseases using deep learning and MobileNetV2 transfer learning. Upload a leaf image to receive an AI-powered health assessment.",
    tag: "Deep Learning"
  },
  {
    icon: Sprout,
    title: "Crop Recommendation",
    description:
      "Discover suitable crops based on soil nutrients, temperature, humidity, pH and rainfall using machine learning.",
    tag: "Machine Learning"
  },
  {
    icon: FlaskConical,
    title: "Fertilizer Recommendation",
    description:
      "Receive intelligent fertilizer recommendations based on crop type, soil conditions and nutrient requirements.",
    tag: "Machine Learning"
  },
  {
    icon: Bot,
    title: "AI Agriculture Assistant",
    description:
      "Get agricultural guidance, farming recommendations and model-based predictions through an intelligent conversational assistant.",
    tag: "Generative AI"
  },
  {
    icon: CloudSun,
    title: "Weather Information",
    description:
      "Access weather information to support informed agricultural planning and everyday farming decisions.",
    tag: "Weather API"
  },
  {
    icon: ShieldCheck,
    title: "Personalized Platform",
    description:
      "Access agricultural tools through a dedicated dashboard with user authentication and profile management.",
    tag: "Web Technology"
  }
];

// ==========================================
// TECHNOLOGY STACK
// ==========================================

const technologies = [
  {
    icon: Code2,
    name: "React JS",
    category: "Frontend",
    description: "Responsive and interactive user interfaces.",
    color: "#0891b2"
  },
  {
    icon: Server,
    name: "Node.js & Express",
    category: "Backend",
    description: "Authentication, APIs and application services.",
    color: "#16a34a"
  },
  {
    icon: Code2,
    name: "Python & Flask",
    category: "ML Backend",
    description: "Machine learning and prediction APIs.",
    color: "#2563eb"
  },
  {
    icon: Database,
    name: "MySQL",
    category: "Database",
    description: "Structured user and application data storage.",
    color: "#0369a1"
  },
  {
    icon: BrainCircuit,
    name: "TensorFlow",
    category: "Deep Learning",
    description: "MobileNetV2-based plant disease classification.",
    color: "#ea580c"
  },
  {
    icon: Cpu,
    name: "Scikit-learn",
    category: "Machine Learning",
    description: "Crop and fertilizer recommendation models.",
    color: "#ca8a04"
  },
  {
    icon: Bot,
    name: "Groq AI",
    category: "Generative AI",
    description: "LLM-powered agricultural assistant and tool calling.",
    color: "#9333ea"
  },
  {
    icon: Globe,
    name: "Cloud Deployment",
    category: "Infrastructure",
    description: "Vercel, Render and AWS RDS.",
    color: "#475569"
  }
];

// ==========================================
// HOW IT WORKS
// ==========================================

const steps = [
  {
    number: "01",
    icon: Leaf,
    title: "Provide Information",
    description:
      "Enter soil parameters, crop details or upload a plant leaf image."
  },
  {
    number: "02",
    icon: BrainCircuit,
    title: "AI Analysis",
    description:
      "Our trained machine learning and deep learning models process your inputs."
  },
  {
    number: "03",
    icon: CheckCircle2,
    title: "Receive Insights",
    description:
      "View intelligent predictions and recommendations to support farming decisions."
  }
];

// ==========================================
// ABOUT COMPONENT
// ==========================================

export default function About() {

  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="agabout-page">

      {/* =====================================
          NAVBAR
      ===================================== */}

      <header className="agabout-navbar">

        <div className="agabout-nav-inner">

          <Link to="/" className="agabout-brand">

            <div className="agabout-brand-icon">
              <Sprout size={27} />
            </div>

            <div>
              <span>AgriMind AI</span>
              <small>Intelligent Agriculture</small>
            </div>

          </Link>

          <nav
            className={`agabout-nav-links ${
              menuOpen ? "agabout-nav-open" : ""
            }`}
          >

            <NavLink
              to="/"
              end
              onClick={() => setMenuOpen(false)}
            >
              Home
            </NavLink>

            <NavLink
              to="/about"
              onClick={() => setMenuOpen(false)}
            >
              About
            </NavLink>

            <NavLink
              to="/contact"
              onClick={() => setMenuOpen(false)}
            >
              Contact
            </NavLink>

            <Link
              to="/login"
              className="agabout-nav-button"
              onClick={() => setMenuOpen(false)}
            >
              Get Started
              <ArrowRight size={16} />
            </Link>

          </nav>

          <button
            type="button"
            className="agabout-menu-button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation"
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X /> : <Menu />}
          </button>

        </div>

      </header>

      <main>

        {/* =====================================
            HERO SECTION
        ===================================== */}

        <section className="agabout-hero">

          <div className="agabout-hero-inner">

            <div className="agabout-hero-content">

              <div className="agabout-hero-badge">
                <Sprout size={16} />
                AI-Powered Agriculture Platform
              </div>

              <h1>
                Growing a smarter,
                <span> greener future.</span>
              </h1>

              <p>
                AgriMind AI brings artificial intelligence,
                machine learning and modern web technology
                together to empower farmers with intelligent
                agricultural insights and sustainable farming
                solutions.
              </p>

              <div className="agabout-hero-actions">

                <Link
                  to="/login"
                  className="agabout-primary-button"
                >
                  Explore Platform
                  <ArrowRight size={19} />
                </Link>

                <a
                  href="#agabout-features"
                  className="agabout-secondary-button"
                >
                  Learn More
                </a>

              </div>

              <div className="agabout-hero-benefits">

                <span>
                  <CheckCircle2 size={16} />
                  AI Powered
                </span>

                <span>
                  <CheckCircle2 size={16} />
                  Farmer Focused
                </span>

                <span>
                  <CheckCircle2 size={16} />
                  Data Driven
                </span>

              </div>

            </div>

            <div className="agabout-hero-visual">

              <img
                src="/images/agriculture-hero.jpg"
                alt="Green agricultural farmland"
                className="agabout-hero-image"
              />

              <div className="agabout-image-overlay"></div>

              <div className="agabout-floating-card">

                <div className="agabout-floating-icon">
                  <TrendingUp size={25} />
                </div>

                <div>
                  <strong>Smart Farming</strong>
                  <small>
                    Powered by Artificial Intelligence
                  </small>
                </div>

              </div>

            </div>

          </div>

        </section>

        {/* =====================================
            PLATFORM STATISTICS
        ===================================== */}

        <section className="agabout-stats">

          <div className="agabout-stat">
            <strong>6</strong>
            <span>Platform Features</span>
          </div>

          <div className="agabout-stat">
            <strong>3</strong>
            <span>Supported Plants</span>
          </div>

          <div className="agabout-stat">
            <strong>15</strong>
            <span>Plant Health Classes</span>
          </div>

          <div className="agabout-stat">
            <strong>AI</strong>
            <span>Intelligent Assistance</span>
          </div>

        </section>

        {/* =====================================
            ABOUT INTRODUCTION
        ===================================== */}

        <section className="agabout-section agabout-intro">

          <div className="agabout-intro-image">

            <img
              src="/images/agriculture-hero.jpg"
              alt="Sustainable agricultural environment"
              loading="lazy"
            />

          </div>

          <div className="agabout-intro-content">

            <span className="agabout-eyebrow">
              WHO WE ARE
            </span>

            <h2>
              Transforming agriculture through technology.
            </h2>

            <p>
              AgriMind AI is an intelligent agriculture
              platform designed to bridge the gap between
              traditional farming and modern artificial
              intelligence.
            </p>

            <p>
              Our platform combines machine learning,
              deep learning and generative AI to help farmers
              make informed decisions about crop selection,
              fertilizer usage, plant health and agricultural
              practices.
            </p>

            <div className="agabout-intro-points">

              <span>
                <CheckCircle2 size={20} />
                Intelligent crop and soil analysis
              </span>

              <span>
                <CheckCircle2 size={20} />
                AI-powered plant disease classification
              </span>

              <span>
                <CheckCircle2 size={20} />
                Accessible agricultural guidance
              </span>

              <span>
                <CheckCircle2 size={20} />
                Sustainable farming support
              </span>

            </div>

          </div>

        </section>

        {/* =====================================
            PLATFORM FEATURES
        ===================================== */}

        <section
          className="agabout-features-section"
          id="agabout-features"
        >

          <div className="agabout-section">

            <div className="agabout-section-heading">

              <span className="agabout-eyebrow">
                OUR SOLUTIONS
              </span>

              <h2>
                Intelligent solutions for modern farming
              </h2>

              <p>
                Explore the powerful AI-driven tools designed
                to simplify agricultural decision-making.
              </p>

            </div>

            <div className="agabout-feature-grid">

              {features.map((feature) => {

                const Icon = feature.icon;

                return (
                  <article
                    className="agabout-feature-card"
                    key={feature.title}
                  >

                    <div className="agabout-feature-top">

                      <div className="agabout-feature-icon">
                        <Icon size={28} />
                      </div>

                      <span className="agabout-feature-tag">
                        {feature.tag}
                      </span>

                    </div>

                    <h3>{feature.title}</h3>

                    <p>{feature.description}</p>

                  </article>
                );

              })}

            </div>

          </div>

        </section>

        {/* =====================================
            HOW IT WORKS
        ===================================== */}

        <section className="agabout-section">

          <div className="agabout-section-heading">

            <span className="agabout-eyebrow">
              SIMPLE AND INTELLIGENT
            </span>

            <h2>How AgriMind AI works</h2>

            <p>
              Get agricultural insights in three simple steps.
            </p>

          </div>

          <div className="agabout-steps-grid">

            {steps.map((step) => {

              const Icon = step.icon;

              return (
                <article
                  className="agabout-step-card"
                  key={step.number}
                >

                  <span className="agabout-step-number">
                    {step.number}
                  </span>

                  <div className="agabout-step-icon">
                    <Icon size={32} />
                  </div>

                  <h3>{step.title}</h3>

                  <p>{step.description}</p>

                </article>
              );

            })}

          </div>

        </section>

        {/* =====================================
            MISSION AND VISION
        ===================================== */}

        <section className="agabout-mission-section">

          <div className="agabout-section agabout-mission-grid">

            <article className="agabout-mission-card">

              <div className="agabout-mission-icon">
                <Target size={30} />
              </div>

              <h2>Our Mission</h2>

              <p>
                To make artificial intelligence accessible
                to farmers and provide intelligent tools
                that support productivity, informed decisions
                and sustainable agricultural practices.
              </p>

            </article>

            <article className="agabout-mission-card">

              <div className="agabout-mission-icon">
                <Eye size={30} />
              </div>

              <h2>Our Vision</h2>

              <p>
                To build a future where technology and
                agriculture work together, enabling smarter
                farming, responsible resource management
                and improved agricultural outcomes.
              </p>

            </article>

          </div>

        </section>

        {/* =====================================
            TECHNOLOGY STACK
        ===================================== */}

        <section className="agabout-section">

          <div className="agabout-section-heading">

            <span className="agabout-eyebrow">
              BUILT WITH INNOVATION
            </span>

            <h2>Powered by modern technology</h2>

            <p>
              A combination of web development, machine
              learning and cloud technologies.
            </p>

          </div>

          <div className="agabout-tech-grid">

            {technologies.map((tech) => {

              const Icon = tech.icon;

              return (
                <article
                  className="agabout-tech-card"
                  key={tech.name}
                >

                  <div
                    className="agabout-tech-icon"
                    style={{
                      color: tech.color,
                      backgroundColor: `${tech.color}12`
                    }}
                  >
                    <Icon size={28} />
                  </div>

                  <span className="agabout-tech-category">
                    {tech.category}
                  </span>

                  <h3>{tech.name}</h3>

                  <p>{tech.description}</p>

                </article>
              );

            })}

          </div>

        </section>

        {/* =====================================
            CALL TO ACTION
        ===================================== */}

        <section className="agabout-cta-wrapper">

          <div className="agabout-cta">

            <div className="agabout-cta-icon">
              <Sprout size={38} />
            </div>

            <h2>The future of farming starts here.</h2>

            <p>
              Discover how artificial intelligence can support
              smarter and more sustainable agricultural decisions.
            </p>

            <Link
              to="/login"
              className="agabout-cta-button"
            >
              Get Started with AgriMind AI
              <ArrowRight size={19} />
            </Link>

          </div>

        </section>

      </main>

      {/* =====================================
          FOOTER
      ===================================== */}

      <footer className="agabout-footer">

        <div className="agabout-footer-inner">

          <div className="agabout-footer-brand">

            <div className="agabout-footer-logo">

              <Sprout size={28} />

              <h3>AgriMind AI</h3>

            </div>

            <p>
              Empowering agriculture through artificial
              intelligence and intelligent technology.
            </p>

          </div>

          <div className="agabout-footer-links">

            <h4>Quick Links</h4>

            <Link to="/">Home</Link>

            <Link to="/about">About Us</Link>

            <Link to="/contact">Contact</Link>

            <Link to="/login">Get Started</Link>

          </div>

          <div className="agabout-footer-links">

            <h4>Connect With Us</h4>

            {/* FIXED GITHUB ICON */}

            <a
              href="https://github.com/nikhil-sagar-git/smart-agriculture"
              target="_blank"
              rel="noopener noreferrer"
            >
              <ExternalLink size={17} />
              GitHub Repository
            </a>

            <Link to="/contact">
              <Mail size={17} />
              Contact Us
            </Link>

          </div>

        </div>

        <div className="agabout-footer-bottom">

          <span>
            © {new Date().getFullYear()} AgriMind AI.
            All rights reserved.
          </span>

          <span>
            <Leaf size={15} />
            Technology for Sustainable Agriculture
          </span>

        </div>

      </footer>

    </div>
  );
}
