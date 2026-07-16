import React from 'react';
import './AboutUs.css'; 

// Import your team photos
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
    { title: "Integrity", desc: "We operate with honesty, transparency, and respect in all our engagements." }
  ];

  // Your elite team of experts with local image paths
  const team = [
    { name: "Tumuhaise Anselm", role: "Lead Solutions Architect", bio: "Enterprise Systems & UI Strategy", img: AnselmImg },
    { name: "Nyangoma Comfort", role: "Senior Network Engineer", bio: "University & Campus LAN Design", img: ComfortImg },
    { name: "Nampeera sarah", role: "Full-Stack Developer", bio: "React & Database Integrations", img: sarahImg },
    { name: "anselm", role: "Cybersecurity Analyst", bio: "Infrastructure Threat Assessment", img: anselmImg },
    { name: "Okune camera3", role: "Cloud Systems Administrator", bio: "Multi-tenant Scaling & Automation", img: camera3Img }
  ];

  return (
    <section id="about" className="about-section">
      <div className="about-grid">
        {/* Left Column - Intro and Quote */}
        <div className="about-left-col">
          <span className="about-badge">Who We Are</span>
          <h2 className="about-heading">About Nexora Tech</h2>
          <p className="about-text">
            Nexora Tech is an innovative Information Technology solutions company dedicated to helping businesses, organizations, and individuals leverage technology to improve efficiency, security, and digital growth.
          </p>
          <p className="about-text">
            We provide reliable, modern, and scalable IT solutions designed to solve real-world challenges through software development, networking, cybersecurity, IT support, and digital transformation services.
          </p>
          <blockquote className="about-quote">
            "At Nexora Tech, we believe technology should be simple, accessible, and powerful. Our goal is to deliver solutions that help our clients operate smarter, connect better, and achieve sustainable growth."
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
              To become a leading technology solutions provider recognized for innovation, reliability, and excellence in delivering digital solutions that transform businesses and communities.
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
              To provide high-quality, affordable, and innovative IT solutions that empower businesses and individuals through technology, while maintaining professionalism, security, and customer satisfaction.
            </p>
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
            {/* First Set */}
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
            {/* Second Set (Duplicate for seamless infinite wrap) */}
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

      {/* Core Values Subdivision */}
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
    </section>
  );
};

export default AboutUs;