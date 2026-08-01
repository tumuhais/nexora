import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

// Reusable Smooth Count-Up Counter Component
const AnimatedCounter = ({ target, duration = 1500, suffix = "" }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let startTimestamp = null;
    const step = (timestamp) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      
      // Smooth out the animation using easeOutQuad
      const easeProgress = progress * (2 - progress);
      const currentCount = easeProgress * target;
      
      setCount(currentCount);

      if (progress < 1) {
        window.requestAnimationFrame(step);
      } else {
        setCount(target); // Ensure it lands exactly on the target
      }
    };

    window.requestAnimationFrame(step);
  }, [target, duration]);

  // Format decimal values (e.g. 99.99) with decimals, otherwise round to whole numbers
  const displayValue = Number.isInteger(target) 
    ? Math.floor(count).toLocaleString() 
    : count.toFixed(2);

  return <span className="stat-number">{displayValue}{suffix}</span>;
};

const Home = () => {
  // State for interactive FAQ Section
  const [openFaq, setOpenFaq] = useState(null);

  const toggleFaq = (index) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const faqs = [
    {
      question: "How does AnsoTech ensure enterprise-grade network security?",
      answer: "We implement Zero-Trust Network Access (ZTNA), end-to-end AES-256 encryption, continuous threat monitoring with automated incident mitigation, and regular penetration testing."
    },
    {
      question: "Can AnsoTech help migrate our legacy systems to the Cloud?",
      answer: "Yes, our cloud engineering teams specialize in seamless refactoring and re-platforming using AWS, Azure, and Google Cloud, ensuring zero downtime during migration."
    },
    {
      question: "What SLA response times does AnsoTech guarantee?",
      answer: "We offer round-the-clock 24/7/365 managed support with sub-15-minute response guarantees for critical infrastructure threats."
    }
  ];

  return (
    <div className="home-page-wrapper">
      
      {/* 1. HERO SECTION */}
      <header id="home" className="home-hero">
        <div className="home-container">
          
          {/* Left Column: Copy & CTAs */}
          <div className="home-content-left">
            <div className="home-badge">
              <span className="badge-dot"></span>
              <span>Innovative IT Solutions</span>
            </div>
            
            <h1 className="home-heading">
              Engineering a <span className="text-highlight">Smarter</span> Digital Future
            </h1>
            
            <p className="home-description">
              AnsoTech provides bespoke software development, resilient networking infrastructures, and advanced cybersecurity designed to solve high-stakes enterprise challenges.
            </p>
            
            <div className="home-cta-group">
              <Link to="/services" className="btn-primary">
                <span>Explore Services</span>
                {/* SVG Arrow */}
                <svg className="btn-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="5" y1="12" x2="19" y2="12"></line>
                  <polyline points="12 5 19 12 12 19"></polyline>
                </svg>
              </Link>
              <Link to="/about" className="btn-secondary">
                Learn About Us
              </Link>
            </div>

            {/* Micro-Trust Indicators */}
            <div className="trust-indicators">
              <div className="trust-item">
                <svg className="trust-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
                </svg>
                <span>Secure Systems</span>
              </div>
              <div className="trust-item">
                <svg className="trust-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"></polyline>
                </svg>
                <span>99.9% Uptime</span>
              </div>
              <div className="trust-item">
                <svg className="trust-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="4 17 10 11 4 5"></polyline>
                  <line x1="12" y1="19" x2="20" y2="19"></line>
                </svg>
                <span>API First</span>
              </div>
            </div>
          </div>

          {/* Right Column: Code Window Graphic */}
          <div className="home-content-right">
            <div className="graphic-wrapper">
              <div className="glowing-orb"></div>
              <div className="tech-card glass-panel">
                <div className="terminal-header">
                  <span className="dot red"></span>
                  <span className="dot yellow"></span>
                  <span className="dot green"></span>
                </div>
                <pre className="terminal-code">
                  <code>
{`// AnsoTech Core Initialization
const system = new AnsoEngine();
await system.deployInfrastructure({
  security: "AES-256-GCM",
  scaling: "Auto-Kubernetes",
  monitoring: "Active-AI"
});`}
                  </code>
                </pre>
              </div>
            </div>
          </div>

        </div>
      </header>

      {/* 2. CORE FEATURES SECTION */}
      <section className="features-section">
        <div className="section-container">
          <div className="section-header">
            <span className="section-subtitle">What We Excel At</span>
            <h2 className="section-title">Engineered for Performance & Security</h2>
            <p className="section-desc">At AnsoTech, we build enterprise-grade foundations that empower your business to scale dynamically without compromising on security.</p>
          </div>

          <div className="features-grid">
            {/* Feature 1 */}
            <div className="feature-card">
              <div className="feature-icon-wrapper">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polygon points="12 2 2 7 12 12 22 7 12 2"></polygon>
                  <polyline points="2 17 12 22 22 17"></polyline>
                  <polyline points="2 12 12 17 22 12"></polyline>
                </svg>
              </div>
              <h3>Full-Stack Systems</h3>
              <p>Scalable web applications engineered with modern framework architectures, optimized for rapid rendering and fluid user experiences.</p>
            </div>

            {/* Feature 2 */}
            <div className="feature-card">
              <div className="feature-icon-wrapper">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="2" width="20" height="8" rx="2" ry="2"></rect>
                  <rect x="2" y="14" width="20" height="8" rx="2" ry="2"></rect>
                  <line x1="6" y1="6" x2="6.01" y2="6"></line>
                  <line x1="6" y1="18" x2="6.01" y2="18"></line>
                </svg>
              </div>
              <h3>Resilient Networking</h3>
              <p>Tailored routing layouts, secure subnet configurations, and topology design engineered to guarantee zero-loss communication channels.</p>
            </div>

            {/* Feature 3 */}
            <div className="feature-card">
              <div className="feature-icon-wrapper">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
                </svg>
              </div>
              <h3>Advanced Cybersecurity</h3>
              <p>Military-grade network defense mechanisms, end-to-end data encryption protocols, and continuous vulnerability vector patching.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. NEW SECTION: EXTENDED SOLUTIONS SHOWCASE */}
      <section className="solutions-section">
        <div className="section-container">
          <div className="section-header">
            <span className="section-subtitle">Enterprise Scale</span>
            <h2 className="section-title">End-to-End Solutions by AnsoTech</h2>
            <p className="section-desc">From legacy modernization to real-time telemetry, we power complex technical infrastructures.</p>
          </div>

          <div className="solutions-grid">
            <div className="solution-card">
              <h3>Cloud & DevOps Engineering</h3>
              <p>Automated CI/CD pipelines, IaC deployment via Terraform, and multi-region microservice clusters built on AWS and Azure.</p>
            </div>
            <div className="solution-card">
              <h3>24/7 Managed IT Support</h3>
              <p>Proactive NOC monitoring, automated alert triage, and direct intervention to resolve infrastructure anomalies before outages occur.</p>
            </div>
            <div className="solution-card">
              <h3>AI & Data Pipelines</h3>
              <p>High-throughput data streaming pipelines and ML inference integration built to turn operational datasets into actionable intelligence.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. PERFORMANCE STATS SECTION (ANIMATED) */}
      <section className="stats-section">
        <div className="section-container">
          <div className="stats-grid">
            
            <div className="stat-card">
              <AnimatedCounter target={99.99} duration={2000} suffix="%" />
              <div className="stat-label">System Architecture Uptime</div>
            </div>
            
            <div className="stat-card">
              <AnimatedCounter target={10} duration={1800} suffix="M+" />
              <div className="stat-label">API Requests Handled Daily</div>
            </div>
            
            <div className="stat-card">
              <AnimatedCounter target={100} duration={1500} suffix="%" />
              <div className="stat-label">Secure Subnet Encryption</div>
            </div>
            
          </div>
        </div>
      </section>

      {/* 5. NEW SECTION: CLIENT IMPACT & TESTIMONIALS */}
      <section className="testimonials-section">
        <div className="section-container">
          <div className="section-header">
            <span className="section-subtitle">Client Success</span>
            <h2 className="section-title">Trusted by Tech Leaders</h2>
          </div>

          <div className="testimonials-grid">
            <div className="testimonial-card">
              <p className="quote">"AnsoTech completely transformed our microservices architecture. Our system uptime hit 99.99% within the first month of deployment."</p>
              <div className="author-info">
                <strong>Alex Turner</strong>
                <span>CTO, FinTech Global</span>
              </div>
            </div>
            <div className="testimonial-card">
              <p className="quote">"The network resiliency and cybersecurity protocols designed by AnsoTech gave us complete confidence during our rapid scale-up."</p>
              <div className="author-info">
                <strong>Sarah Jenkins</strong>
                <span>VP of Infrastructure, CloudScale Inc.</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. NEW SECTION: FAQ ACCORDION */}
      <section className="faq-section">
        <div className="section-container">
          <div className="section-header">
            <span className="section-subtitle">Got Questions?</span>
            <h2 className="section-title">Frequently Asked Questions</h2>
          </div>

          <div className="faq-wrapper">
            {faqs.map((faq, index) => (
              <div 
                key={index} 
                className={`faq-item ${openFaq === index ? 'active' : ''}`}
                onClick={() => toggleFaq(index)}
              >
                <div className="faq-question">
                  <h3>{faq.question}</h3>
                  <span className="faq-icon">{openFaq === index ? '−' : '+'}</span>
                </div>
                {openFaq === index && (
                  <div className="faq-answer">
                    <p>{faq.answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. WORK WITH US CTA */}
      <section className="action-banner">
        <div className="banner-container">
          <div className="banner-content">
            <h2>Ready to Transform Your IT Infrastructure with AnsoTech?</h2>
            <p>Get in touch with our solutions engineering team today for a comprehensive architectural assessment.</p>
          </div>
          <Link to="/contact" className="banner-btn">
            <span>Get Started</span>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="5" y1="12" x2="19" y2="12"></line>
              <polyline points="12 5 19 12 12 19"></polyline>
            </svg>
          </Link>
        </div>
      </section>

    </div>
  );
};

export default Home;