import React from 'react';
import './AboutUs.css'; 

// Import team photos
import AnselmImg from './assets/Anselm.png';
import ComfortImg from './assets/comfort.jpeg';
import anselmImg from './assets/anselm 1.jpg';
import sarahImg from './assets/sarah.png';
import camera3Img from './assets/camera (3).jpeg';

const AboutUs = () => {
  const values = [
    { title: "Innovation", desc: "We continuously explore new technologies and creative approaches to deliver better solutions." },
    { title: "Reliability", desc: "We build dependable systems and provide consistent support our clients can trust." },
    { title: "Customer Focus", desc: "We prioritize understanding our clients' needs and delivering solutions that create real value." },
    { title: "Excellence", desc: "We are committed to quality, professionalism, and continuous improvement." },
    { title: "Integrity", desc: "We operate with honesty, transparency, and respect in all our engagements." },
    { title: "Agility", desc: "We adapt rapidly to evolving tech landscapes to keep your systems ahead of the curve." }
  ];

  const team = [
    { name: "Tumuhaise Anselm", role: "Lead Solutions Architect", bio: "Enterprise Systems & UI Strategy", img: AnselmImg },
    { name: "Nyangoma Comfort", role: "Senior Network Engineer", bio: "University & Campus LAN Design", img: ComfortImg },
    { name: "Nampeera Sarah", role: "Full-Stack Developer", bio: "React & Database Integrations", img: sarahImg },
    { name: "Anselm T.", role: "Cybersecurity Analyst", bio: "Infrastructure Threat Assessment", img: anselmImg },
    { name: "Okune C.", role: "Cloud Systems Administrator", bio: "Multi-tenant Scaling & Automation", img: camera3Img }
  ];

  const stats = [
    { value: "150+", label: "Projects Delivered" },
    { value: "99.99%", label: "Uptime SLA" },
    { value: "24/7", label: "Incident Support" },
    { value: "100%", label: "Client Satisfaction" }
  ];

  const organizationalStructure = [
    {
      title: "Executive Leadership & Strategy",
      lead: "Lead Solutions Architect",
      focus: "Drives corporate strategy, client advisory, technology roadmaps, and enterprise architecture decisions."
    },
    {
      title: "Network Infrastructure & Telecoms",
      lead: "Senior Network Engineer",
      focus: "Manages campus LAN/WAN design, fiber deployments, router optimization, and hardware maintenance."
    },
    {
      title: "Software & Cloud Engineering",
      lead: "Full-Stack Development Team",
      focus: "Engineers custom web applications, multi-tenant databases, cloud APIs, and automated integration pipelines."
    },
    {
      title: "Cybersecurity & Quality Assurance",
      lead: "Cybersecurity Analyst",
      focus: "Performs penetration testing, threat modeling, zero-trust implementation, and continuous vulnerability monitoring."
    }
  ];

  return (
    <section id="about" className="about-section">
      <div className="about-container">
        
        {/* Left Column - Intro and Quote */}
        <div className="about-grid">
          <div className="about-left-col">
            <span className="about-badge">Who We Are</span>
            <h2 className="about-heading">About AnsoTech</h2>
            <p className="about-text">
              AnsoTech is an innovative Information Technology solutions company dedicated to helping businesses, organizations, and individuals leverage technology to improve efficiency, security, and digital growth.
            </p>
            <p className="about-text">
              We provide reliable, modern, and scalable IT solutions designed to solve real-world enterprise challenges through bespoke software development, resilient networking infrastructures, advanced cybersecurity, and proactive digital transformation services.
            </p>
            <blockquote className="about-quote">
              "At AnsoTech, we believe technology should be simple, accessible, and powerful. Our goal is to deliver solutions that help our clients operate smarter, connect better, and achieve sustainable growth."
            </blockquote>
          </div>
          
          {/* Right Column - Vision & Mission Cards */}
          <div className="about-right-col">
            <div className="vision-mission-card">
              <div className="card-header blue-text">
                <svg className="card-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
                  <circle cx="12" cy="12" r="3"></circle>
                </svg>
                <h3 className="card-title">Our Vision</h3>
              </div>
              <p className="card-desc">
                To become a leading technology solutions provider recognized globally for innovation, reliability, and excellence in delivering digital systems that transform organizations and communities.
              </p>
            </div>
            
            <div className="vision-mission-card">
              <div className="card-header emerald-text">
                <svg className="card-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10"></circle>
                  <circle cx="12" cy="12" r="6"></circle>
                  <circle cx="12" cy="12" r="2"></circle>
                </svg>
                <h3 className="card-title">Our Mission</h3>
              </div>
              <p className="card-desc">
                To provide high-quality, affordable, and innovative IT solutions that empower businesses and individuals through technology, while maintaining uncompromised professionalism, zero-trust security, and complete customer satisfaction.
              </p>
            </div>
          </div>
        </div>

        {/* --- ORGANIZATIONAL BACKGROUND --- */}
        <div className="org-background-section" style={{ marginTop: '3.5rem', marginBottom: '3.5rem' }}>
          <div className="values-title-group">
            <svg className="values-main-icon" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
              <polyline points="9 22 9 12 15 12 15 22"></polyline>
            </svg>
            <h3 className="values-main-title">Organizational Background</h3>
          </div>
          <div style={{ background: 'rgba(30, 41, 59, 0.4)', border: '1px solid rgba(255, 255, 255, 0.08)', borderRadius: '12px', padding: '2rem', lineHeight: '1.7', color: '#cbd5e1' }}>
            <p style={{ marginBottom: '1rem' }}>
              Founded with the objective of bridging the gap between legacy infrastructure and rapid modern digital transformation, <strong>AnsoTech</strong> has grown into a multi-disciplinary technology firm. What started as an agile IT consultancy focusing on campus network design and local server deployments has evolved into a full-suite enterprise architecture provider.
            </p>
            <p>
              Today, AnsoTech serves educational institutions, commercial enterprises, and rising startups. By combining localized technical hands-on deployment with international cloud standards, our operations deliver end-to-end reliability—from laying physical fiber topologies to engineering zero-downtime microservices.
            </p>
          </div>
        </div>

        {/* --- STATS COUNTER STRIP --- */}
        <div className="about-stats-strip">
          {stats.map((item, idx) => (
            <div key={idx} className="about-stat-item">
              <span className="stat-number">{item.value}</span>
              <span className="stat-label">{item.label}</span>
            </div>
          ))}
        </div>

        {/* --- COMPANY STRUCTURE SECTION --- */}
        <div className="company-structure-section" style={{ marginTop: '3.5rem', marginBottom: '3.5rem' }}>
          <div className="values-title-group">
            <svg className="values-main-icon" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="2" y="7" width="20" height="14" rx="2" ry="2"></rect>
              <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path>
            </svg>
            <h3 className="values-main-title">Company Structure</h3>
          </div>
          <div className="why-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))' }}>
            {organizationalStructure.map((dept, idx) => (
              <div key={idx} className="why-card" style={{ borderTop: '3px solid #0284c7' }}>
                <h4 style={{ color: '#f8fafc', fontSize: '1.1rem', marginBottom: '0.4rem' }}>{dept.title}</h4>
                <span style={{ display: 'inline-block', fontSize: '0.8rem', color: '#38bdf8', fontWeight: '600', marginBottom: '0.8rem' }}>
                  Lead: {dept.lead}
                </span>
                <p style={{ color: '#94a3b8', fontSize: '0.9rem' }}>{dept.focus}</p>
              </div>
            ))}
          </div>
        </div>

        {/* --- WHY CHOOSE ANSOTECH --- */}
        <div className="why-choose-section">
          <div className="values-title-group">
            <svg className="values-main-icon" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="22 11.08 22 12 12 22 2 12 2 11.08"></polyline>
              <path d="M22 4L12 14 2 4"></path>
            </svg>
            <h3 className="values-main-title">Why Choose AnsoTech</h3>
          </div>
          <div className="why-grid">
            <div className="why-card">
              <h4>Tailored Solutions</h4>
              <p>We build architectures tailored strictly to your operational goals rather than forcing generic templates.</p>
            </div>
            <div className="why-card">
              <h4>Zero-Trust Security</h4>
              <p>Every system we deploy follows strict encryption and threat mitigation standards to protect your sensitive data.</p>
            </div>
            <div className="why-card">
              <h4>Proactive Engineering</h4>
              <p>Our continuous monitoring approach catches bottleneck vulnerabilities before they interrupt your live users.</p>
            </div>
          </div>
        </div>

        {/* --- EXPERT TEAM MARQUEE SECTION --- */}
        <div className="team-marquee-section">
          <div className="values-title-group team-title-group">
            <svg className="values-main-icon" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
              <circle cx="9" cy="7" r="4"></circle>
              <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
              <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
            </svg>
            <h3 className="values-main-title">Meet Our Experts</h3>
          </div>

          <div className="marquee-wrapper">
            <div className="marquee-track">
              {/* Set 1 */}
              {team.map((member, i) => (
                <div key={`set1-${i}`} className="expert-card">
                  <img src={member.img} alt={member.name} className="expert-photo-img" />
                  <div className="expert-info">
                    <h4 className="expert-name">{member.name}</h4>
                    <span className="expert-role">{member.role}</span>
                    <p className="expert-bio">{member.bio}</p>
                  </div>
                </div>
              ))}
              {/* Set 2 (Duplicate for seamless loop) */}
              {team.map((member, i) => (
                <div key={`set2-${i}`} className="expert-card" aria-hidden="true">
                  <img src={member.img} alt={member.name} className="expert-photo-img" />
                  <div className="expert-info">
                    <h4 className="expert-name">{member.name}</h4>
                    <span className="expert-role">{member.role}</span>
                    <p className="expert-bio">{member.bio}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* --- CORE VALUES --- */}
        <div className="values-container">
          <div className="values-title-group">
            <svg className="values-main-icon" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A5 5 0 0 0 8 8c0 1 .3 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"></path>
              <line x1="9" y1="18" x2="15" y2="18"></line>
              <line x1="10" y1="22" x2="14" y2="22"></line>
            </svg>
            <h3 className="values-main-title">Our Core Values</h3>
          </div>
          
          <div className="values-grid">
            {values.map((v, i) => (
              <div key={i} className="value-card">
                <h4 className="value-card-title">{v.title}</h4>
                <p className="value-card-desc">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default AboutUs;