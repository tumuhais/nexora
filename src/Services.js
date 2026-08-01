import React from 'react';
import './Services.css'; 

// Example Local Image Imports (place your real images in src/assets/ or keep external links)
// import SoftwareDevImg from './assets/software-dev.jpg';
// import WebDevImg from './assets/web-dev.jpg';
// import NetworkImg from './assets/network.jpg';
// import SupportImg from './assets/support.jpg';
// import CyberImg from './assets/cybersecurity.jpg';
// import CloudImg from './assets/cloud.jpg';
// import DevOpsImg from './assets/devops.jpg';

const Services = () => {
  const servicesData = [
    {
      title: "Software Development",
      // Swap out URL with imported variable (e.g., img: SoftwareDevImg)
      img: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=800&auto=format&fit=crop",
      icon: (
        <svg className="service-icon-svg text-blue-500" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="16 18 22 12 16 6"></polyline>
          <polyline points="8 6 2 12 8 18"></polyline>
        </svg>
      ),
      items: [
        "Full-stack Web Applications", 
        "Cross-platform Mobile Apps", 
        "Enterprise ERP Systems", 
        "Database Architecture & Design", 
        "REST & GraphQL API Integration"
      ]
    },
    {
      title: "Website Design & Development",
      img: "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?q=80&w=800&auto=format&fit=crop",
      icon: (
        <svg className="service-icon-svg text-emerald-500" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10"></circle>
          <line x1="2" y1="12" x2="22" y2="12"></line>
          <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path>
        </svg>
      ),
      items: [
        "Corporate & Business Portals", 
        "High-Conversion E-commerce Stores", 
        "UI/UX Design & Prototyping", 
        "Speed & Performance Optimization", 
        "Technical SEO & Content Strategy"
      ]
    },
    {
      title: "Networking Solutions",
      img: "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?q=80&w=800&auto=format&fit=crop",
      icon: (
        <svg className="service-icon-svg text-purple-500" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="16" y="16" width="6" height="6" rx="1"></rect>
          <rect x="2" y="16" width="6" height="6" rx="1"></rect>
          <rect x="9" y="2" width="6" height="6" rx="1"></rect>
          <path d="M12 8v8"></path>
          <path d="M12 12H5v4"></path>
          <path d="M12 12h7v4"></path>
        </svg>
      ),
      items: [
        "Campus-wide LAN/WAN Design", 
        "Enterprise Router & Switch Setup", 
        "Mesh Wireless Networks", 
        "VPN & Remote Connectivity", 
        "Network Bandwidth Optimization"
      ]
    },
    {
      title: "IT Support & Maintenance",
      img: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?q=80&w=800&auto=format&fit=crop",
      icon: (
        <svg className="service-icon-svg text-amber-500" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="3"></circle>
          <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"></path>
        </svg>
      ),
      items: [
        "Hardware Diagnostics & Repairs", 
        "OS & Software Lifecycle Updates", 
        "SLA-Backed Help Desk Support", 
        "24/7 Remote Monitoring", 
        "Preventative Maintenance Audits"
      ]
    },
    {
      title: "Cybersecurity Solutions",
      img: "https://images.unsplash.com/photo-1563986768609-322da13575f3?q=80&w=800&auto=format&fit=crop",
      icon: (
        <svg className="service-icon-svg text-red-500" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
        </svg>
      ),
      items: [
        "Vulnerability Assessments & Testing", 
        "Data Protection & Encryption", 
        "Identity & Access Governance", 
        "Employee Security Awareness Training", 
        "Firewall & Zero-Trust Enforcement"
      ]
    },
    {
      title: "Cloud & Digital Transformation",
      img: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=800&auto=format&fit=crop",
      icon: (
        <svg className="service-icon-svg text-cyan-500" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="4" y="4" width="16" height="16" rx="2" ry="2"></rect>
          <rect x="9" y="9" width="6" height="6"></rect>
          <line x1="9" y1="1" x2="9" y2="4"></line>
          <line x1="15" y1="1" x2="15" y2="4"></line>
          <line x1="9" y1="20" x2="9" y2="23"></line>
          <line x1="15" y1="20" x2="15" y2="23"></line>
          <line x1="20" y1="9" x2="23" y2="9"></line>
          <line x1="20" y1="15" x2="23" y2="15"></line>
          <line x1="1" y1="9" x2="4" y2="9"></line>
          <line x1="1" y1="15" x2="4" y2="15"></line>
        </svg>
      ),
      items: [
        "AWS & Azure Migration", 
        "Workflow Automation Tools", 
        "Paperless Digital Office Systems", 
        "Cloud Cost Optimization", 
        "Legacy Code Refactoring"
      ]
    },
    {
      title: "DevOps & Infrastructure",
      img: "https://images.unsplash.com/photo-1618401471353-b98afee0b2eb?q=80&w=800&auto=format&fit=crop",
      icon: (
        <svg className="service-icon-svg text-indigo-500" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z"></path>
        </svg>
      ),
      items: [
        "CI/CD Pipeline Construction", 
        "Docker & Kubernetes Management", 
        "Infrastructure as Code (Terraform)", 
        "Log Aggregation & Monitoring", 
        "High Availability Clustering"
      ]
    }
  ];

  const objectives = [
    "Provide affordable, enterprise-grade IT solutions to emerging and established organizations.",
    "Streamline business operational workflows through reliable automation and software.",
    "Engineer zero-trust security postures that safeguard vital digital data assets.",
    "Accelerate technological adoption with hands-on technical guidance.",
    "Establish enduring partnerships built on integrity, continuous uptime, and service excellence."
  ];

  return (
    <div id="services" className="services-page-wrapper">
      {/* Service Grid Section */}
      <section className="services-section-top">
        <div className="services-container">
          <div className="services-header-box">
            <span className="services-badge">Engineered Solutions</span>
            <h2 className="services-title">Our Technical Services</h2>
            <p className="services-subtitle">
              Scalable, high-availability technical capabilities configured to bring immediate operational efficiency to your organization.
            </p>
          </div>

          <div className="services-grid">
            {servicesData.map((service, idx) => (
              <div key={idx} className="service-card">
                
                {/* --- NEW CARD IMAGE CONTAINER --- */}
                {service.img && (
                  <div className="service-image-box">
                    <img src={service.img} alt={service.title} className="service-card-img" />
                    <div className="service-image-overlay"></div>
                  </div>
                )}

                <div className="service-card-content">
                  <div className="service-header-row">
                    <div className="service-icon-box">
                      {service.icon}
                    </div>
                    <h3 className="service-card-title">{service.title}</h3>
                  </div>

                  <ul className="service-item-list">
                    {service.items.map((item, i) => (
                      <li key={i} className="service-list-item">
                        <span className="service-bullet-dot"></span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Strategic Objectives & Value Proposition Section */}
      <section className="objectives-section">
        <div className="objectives-container">
          
          <div className="objectives-left-panel">
            <h2 className="objectives-heading">Our Strategic Objectives</h2>
            <div className="objectives-list">
              {objectives.map((obj, i) => (
                <div key={i} className="objective-item-row">
                  <svg className="objective-check-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#22d3ee" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                    <polyline points="22 4 12 14.01 9 11.01"></polyline>
                  </svg>
                  <p className="objective-text">{obj}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="value-prop-card">
            <h3 className="value-prop-heading">Why Choose AnsoTech?</h3>
            <ul className="value-prop-list">
              <li className="value-prop-item">
                <span className="value-prop-label">Modern & Battle-Tested Stack</span>
                <span className="value-prop-sub">We leverage scalable tech frameworks that ensure high speed and stability.</span>
              </li>
              <li className="value-prop-item">
                <span className="value-prop-label">Client-Centric Framework</span>
                <span className="value-prop-sub">Solutions engineered specifically around your organizational data and environment.</span>
              </li>
              <li className="value-prop-item">
                <span className="value-prop-label">Proactive Technical Support</span>
                <span className="value-prop-sub">Continuous monitoring and expert consulting to eliminate downtime before it happens.</span>
              </li>
              <li className="value-prop-item">
                <span className="value-prop-label">Transparent & Scalable Cost Model</span>
                <span className="value-prop-sub">Modular systems built to expand naturally alongside your business growth.</span>
              </li>
            </ul>
          </div>

        </div>
      </section>

      {/* Call To Action Callout */}
      <section className="services-cta-section">
        <div className="cta-content">
          <h3>Ready to transform your IT infrastructure?</h3>
          <p>Let's build a customized technology roadmap tailored to your specific goals.</p>
          <a href="#contact" className="cta-button">Consult Our Engineers</a>
        </div>
      </section>
    </div>
  );
};

export default Services;