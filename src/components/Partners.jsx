import { useSpring, animated, useTrail } from '@react-spring/web'
import { useState, useEffect, useRef } from 'react'

const Partners = () => {
  const [isVisible, setIsVisible] = useState(false)
  const [activeTab, setActiveTab] = useState('partners')
  const sectionRef = useRef()

  const technologyPartners = [
    {
      id: 1,
      name: 'Microsoft',
      logo: '🔷',
      description: 'Gold Partner for Azure, Office 365, and Windows Server solutions',
      specialties: ['Azure Cloud', 'Office 365', 'Windows Server', 'Active Directory'],
      partnerLevel: 'Gold Partner'
    },
    {
      id: 2,
      name: 'Cisco',
      logo: '🌐',
      description: 'Certified partner for networking, security, and collaboration solutions',
      specialties: ['Networking', 'Security', 'Meraki', 'Webex'],
      partnerLevel: 'Select Partner'
    },
    {
      id: 3,
      name: 'VMware',
      logo: '☁️',
      description: 'Authorized partner for virtualization and cloud infrastructure',
      specialties: ['vSphere', 'vCenter', 'NSX', 'vSAN'],
      partnerLevel: 'Authorized Partner'
    },
    {
      id: 4,
      name: 'Dell Technologies',
      logo: '💻',
      description: 'Premier partner for servers, storage, and workstation solutions',
      specialties: ['PowerEdge Servers', 'Storage Solutions', 'Workstations', 'Laptops'],
      partnerLevel: 'Premier Partner'
    },
    {
      id: 5,
      name: 'SonicWall',
      logo: '🛡️',
      description: 'Certified partner for next-generation firewall and security solutions',
      specialties: ['Firewalls', 'VPN', 'Email Security', 'Endpoint Protection'],
      partnerLevel: 'Certified Partner'
    },
    {
      id: 6,
      name: 'Veeam',
      logo: '💾',
      description: 'Gold partner for backup, recovery, and data management solutions',
      specialties: ['Backup & Recovery', 'Cloud Data Management', 'Disaster Recovery'],
      partnerLevel: 'Gold Partner'
    }
  ]

  const certifications = [
    {
      id: 1,
      name: 'CompTIA Security+',
      logo: '🔒',
      description: 'Industry-standard cybersecurity certification',
      category: 'Security'
    },
    {
      id: 2,
      name: 'Microsoft Certified',
      logo: '🔷',
      description: 'Azure Solutions Architect Expert',
      category: 'Cloud'
    },
    {
      id: 3,
      name: 'Cisco CCNP',
      logo: '🌐',
      description: 'Cisco Certified Network Professional',
      category: 'Networking'
    },
    {
      id: 4,
      name: 'VMware VCP',
      logo: '☁️',
      description: 'VMware Certified Professional',
      category: 'Virtualization'
    },
    {
      id: 5,
      name: 'CISSP',
      logo: '🛡️',
      description: 'Certified Information Systems Security Professional',
      category: 'Security'
    },
    {
      id: 6,
      name: 'ITIL Expert',
      logo: '⚙️',
      description: 'IT Infrastructure Library Expert Level',
      category: 'Management'
    }
  ]

  const complianceStandards = [
    {
      id: 1,
      name: 'SOC 2 Type II',
      logo: '📋',
      description: 'Service Organization Control 2 compliance for security and availability',
      category: 'Security'
    },
    {
      id: 2,
      name: 'HIPAA Compliant',
      logo: '🏥',
      description: 'Health Insurance Portability and Accountability Act compliance',
      category: 'Healthcare'
    },
    {
      id: 3,
      name: 'PCI DSS',
      logo: '💳',
      description: 'Payment Card Industry Data Security Standard compliance',
      category: 'Financial'
    },
    {
      id: 4,
      name: 'ISO 27001',
      logo: '🔐',
      description: 'International standard for information security management',
      category: 'Security'
    },
    {
      id: 5,
      name: 'NIST Framework',
      logo: '🏛️',
      description: 'National Institute of Standards and Technology cybersecurity framework',
      category: 'Government'
    },
    {
      id: 6,
      name: 'GDPR Ready',
      logo: '🌍',
      description: 'General Data Protection Regulation compliance assistance',
      category: 'Privacy'
    }
  ]

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  const titleSpring = useSpring({
    opacity: isVisible ? 1 : 0,
    transform: isVisible ? 'translateY(0px)' : 'translateY(-30px)',
    config: { tension: 280, friction: 60 }
  })

  const tabSpring = useSpring({
    opacity: isVisible ? 1 : 0,
    transform: isVisible ? 'translateY(0px)' : 'translateY(20px)',
    delay: 200,
    config: { tension: 280, friction: 60 }
  })

  const getCurrentData = () => {
    switch (activeTab) {
      case 'partners':
        return technologyPartners
      case 'certifications':
        return certifications
      case 'compliance':
        return complianceStandards
      default:
        return technologyPartners
    }
  }

  const contentTrail = useTrail(getCurrentData().length, {
    opacity: isVisible ? 1 : 0,
    transform: isVisible ? 'translateY(0px)' : 'translateY(30px)',
    delay: 400,
    config: { tension: 280, friction: 60 }
  })

  const tabs = [
    { id: 'partners', name: 'Technology Partners', icon: '🤝' },
    { id: 'certifications', name: 'Certifications', icon: '🏆' },
    { id: 'compliance', name: 'Compliance', icon: '✅' }
  ]

  return (
    <section ref={sectionRef} className="partners" id="partners">
      <div className="container">
        <animated.div style={titleSpring} className="section-header">
          <h2>Trusted Technology Partners</h2>
          <p>We work with industry leaders to deliver the best solutions for Oklahoma businesses</p>
        </animated.div>

        <animated.div style={tabSpring} className="partners-tabs">
          {tabs.map(tab => (
            <button
              key={tab.id}
              className={`tab-btn ${activeTab === tab.id ? 'active' : ''}`}
              onClick={() => setActiveTab(tab.id)}
            >
              <span className="tab-icon">{tab.icon}</span>
              {tab.name}
            </button>
          ))}
        </animated.div>

        <div className="partners-content">
          {activeTab === 'partners' && (
            <div className="partners-grid">
              {contentTrail.map((style, index) => {
                const partner = technologyPartners[index]
                if (!partner) return null
                
                return (
                  <animated.div key={partner.id} style={style} className="partner-card">
                    <div className="partner-header">
                      <div className="partner-logo">{partner.logo}</div>
                      <div className="partner-info">
                        <h3>{partner.name}</h3>
                        <span className="partner-level">{partner.partnerLevel}</span>
                      </div>
                    </div>
                    <p className="partner-description">{partner.description}</p>
                    <div className="partner-specialties">
                      {partner.specialties.map((specialty, idx) => (
                        <span key={idx} className="specialty-badge">{specialty}</span>
                      ))}
                    </div>
                  </animated.div>
                )
              })}
            </div>
          )}

          {activeTab === 'certifications' && (
            <div className="certifications-grid">
              {contentTrail.map((style, index) => {
                const cert = certifications[index]
                if (!cert) return null
                
                return (
                  <animated.div key={cert.id} style={style} className="certification-card">
                    <div className="cert-logo">{cert.logo}</div>
                    <h3>{cert.name}</h3>
                    <p>{cert.description}</p>
                    <span className="cert-category">{cert.category}</span>
                  </animated.div>
                )
              })}
            </div>
          )}

          {activeTab === 'compliance' && (
            <div className="compliance-grid">
              {contentTrail.map((style, index) => {
                const compliance = complianceStandards[index]
                if (!compliance) return null
                
                return (
                  <animated.div key={compliance.id} style={style} className="compliance-card">
                    <div className="compliance-logo">{compliance.logo}</div>
                    <h3>{compliance.name}</h3>
                    <p>{compliance.description}</p>
                    <span className="compliance-category">{compliance.category}</span>
                  </animated.div>
                )
              })}
            </div>
          )}
        </div>

        <div className="partners-cta">
          <h3>Ready to leverage enterprise-grade technology?</h3>
          <p>Our partnerships ensure you get the best solutions, support, and pricing available.</p>
          <button className="btn-primary">Schedule Technology Assessment</button>
        </div>
      </div>
    </section>
  )
}

export default Partners
