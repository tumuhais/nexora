import React from 'react';
import './Services.css'; 

const Services = () => {
  const servicesData = [
    {
      title: "Software Development",
      // Custom Inline Code Icon SVG
      icon: (
        <svg className="w-6 h-6 text-blue-500 service-icon-svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="16 18 22 12 16 6"></polyline>
          <polyline points="8 6 2 12 8 18"></polyline>
        </svg>
      ),
      items: ["Web applications", "Mobile applications", "Business management systems", "Database-driven applications", "Custom software solutions"]
    },
    {
      title: "Website Design & Development",
      // Custom Inline Globe Icon SVG
      icon: (
        <svg className="w-6 h-6 text-emerald-500 service-icon-svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10"></circle>
          <line x1="2" y1="12" x2="22" y2="12"></line>
          <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path>
        </svg>
      ),
      items: ["Business websites", "E-commerce platforms", "Portfolio websites", "Website maintenance & updates", "Search Engine Optimization"]
    },
    {
      title: "Networking Solutions",
      // Custom Inline Network Icon SVG
      icon: (
        <svg className="w-6 h-6 text-purple-500 service-icon-svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="16" y="16" width="6" height="6" rx="1"></rect>
          <rect x="2" y="16" width="6" height="6" rx="1"></rect>
          <rect x="9" y="2" width="6" height="6" rx="1"></rect>
          <path d="M12 8v8"></path>
          <path d="M12 12H5v4"></path>
          <path d="M12 12h7v4"></path>
        </svg>
      ),
      items: ["LAN/WAN setup", "Router & switch configuration", "Network troubleshooting", "Wireless network solutions", "Security improvements"]
    },
    {
      title: "IT Support & Maintenance",
      // Custom Inline Settings Icon SVG
      icon: (
        <svg className="w-6 h-6 text-amber-500 service-icon-svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="3"></circle>
          <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"></path>
        </svg>
      ),
      items: ["Computer maintenance", "Hardware & software troubleshooting", "System installation & upgrades", "Technical consultation", "Remote & on-site support"]
    },
    {
      title: "Cybersecurity Solutions",
      // Custom Inline Shield Icon SVG
      icon: (
        <svg className="w-6 h-6 text-red-500 service-icon-svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
        </svg>
      ),
      items: ["Security assessments", "Data protection solutions", "Access control systems", "Security awareness guidance", "System hardening"]
    },
    {
      title: "Digital Transformation Solutions",
      // Custom Inline Cpu Icon SVG
      icon: (
        <svg className="w-6 h-6 text-cyan-500 service-icon-svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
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
      items: ["Cloud solutions", "Business automation", "Digital workflow improvement", "Technology consulting"]
    }
  ];

  const objectives = [
    "To provide affordable and high-quality IT solutions to businesses and individuals.",
    "To help organizations improve efficiency through technology adoption.",
    "To develop secure and scalable digital systems.",
    "To support businesses in their journey toward digital transformation.",
    "To build long-term partnerships through trust and excellent service delivery."
  ];

  return (
    <div id="services" className="services-page-wrapper">
      {/* Service Grid Section */}
      <section className="services-section-top">
        <div className="services-container">
          <div className="services-header-box">
            <h2 className="services-title">Our Professional Services</h2>
            <p className="services-subtitle">Comprehensive technical capabilities configured for immediate operational value.</p>
          </div>

          <div className="services-grid">
            {servicesData.map((service, idx) => (
              <div key={idx} className="service-card">
                <div className="service-card-content">
                  <div className="service-icon-box">
                    {service.icon}
                  </div>
                  <h3 className="service-card-title">{service.title}</h3>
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

      {/* Strategic Objectives & Value Proposition Subdivision */}
      <section className="objectives-section">
        <div className="objectives-left-panel">
          <h2 className="objectives-heading">Our Strategic Objectives</h2>
          <div className="objectives-list">
            {objectives.map((obj, i) => (
              <div key={i} className="objective-item-row">
                {/* Custom Inline CheckCircle2 SVG */}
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
          <h3 className="value-prop-heading">Why Choose Nexora Tech?</h3>
          <ul className="value-prop-list">
            <li className="value-prop-item">
              <span className="value-prop-label">Professional & Innovative Solutions</span>
              <span className="value-prop-sub">Leveraging modern tech frameworks to keep your workflows streamlined.</span>
            </li>
            <li className="value-prop-item">
              <span className="value-prop-label">Customer-Focused Framework</span>
              <span className="value-prop-sub">We scale strictly based on structural and environmental operational data.</span>
            </li>
            <li className="value-prop-item">
              <span className="value-prop-label">Reliable Technical Support</span>
              <span className="value-prop-sub">Consistent infrastructure health monitoring and engineering consulting.</span>
            </li>
            <li className="value-prop-item">
              <span className="value-prop-label">Affordable & Scalable Architecture</span>
              <span className="value-prop-sub">High availability builds optimized to grow right alongside your operations.</span>
            </li>
          </ul>
        </div>
      </section>
    </div>
  );
};

export default Services;