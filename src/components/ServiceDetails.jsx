import { useSpring, animated, useTrail } from '@react-spring/web'
import { useState, useEffect, useRef } from 'react'

const ServiceDetails = () => {
  const [isVisible, setIsVisible] = useState(false)
  const [activeService, setActiveService] = useState('managed-it')
  const sectionRef = useRef()

  const services = {
    'managed-it': {
      id: 'managed-it',
      title: 'Managed IT Services',
      icon: '🔧',
      subtitle: 'Complete IT infrastructure management for Oklahoma businesses',
      description: 'Our comprehensive managed IT services ensure your technology works seamlessly, allowing you to focus on growing your business. We monitor, maintain, and optimize your systems 24/7.',
      benefits: [
        'Proactive monitoring prevents issues before they impact your business',
        'Predictable monthly costs with no surprise IT expenses',
        'Access to enterprise-level technology and expertise',
        'Improved security and compliance posture',
        'Increased employee productivity and satisfaction'
      ],
      process: [
        { step: 1, title: 'Assessment', description: 'Comprehensive evaluation of your current IT infrastructure' },
        { step: 2, title: 'Strategy', description: 'Custom IT roadmap aligned with your business goals' },
        { step: 3, title: 'Implementation', description: 'Seamless deployment of solutions with minimal disruption' },
        { step: 4, title: 'Monitoring', description: '24/7 proactive monitoring and maintenance' },
        { step: 5, title: 'Optimization', description: 'Continuous improvement and strategic planning' }
      ],
      technologies: ['Microsoft 365', 'Azure', 'VMware', 'Cisco', 'Dell', 'SonicWall'],
      roi: {
        costSavings: '30-50%',
        uptimeImprovement: '99.9%',
        productivityGain: '25%',
        securityIncident: '85% reduction'
      },
      pricing: 'Starting at $149/user/month'
    },
    'cybersecurity': {
      id: 'cybersecurity',
      title: 'Cybersecurity Services',
      icon: '🛡️',
      subtitle: 'Comprehensive protection against cyber threats',
      description: 'Protect your Oklahoma business from evolving cyber threats with our multi-layered security approach. We provide 24/7 monitoring, threat detection, and incident response.',
      benefits: [
        'Advanced threat detection and prevention',
        '24/7 security operations center monitoring',
        'Compliance with industry regulations (HIPAA, PCI, SOX)',
        'Employee security awareness training',
        'Rapid incident response and recovery'
      ],
      process: [
        { step: 1, title: 'Security Assessment', description: 'Comprehensive vulnerability and risk assessment' },
        { step: 2, title: 'Security Architecture', description: 'Design multi-layered security framework' },
        { step: 3, title: 'Implementation', description: 'Deploy security tools and policies' },
        { step: 4, title: 'Monitoring', description: '24/7 threat monitoring and detection' },
        { step: 5, title: 'Response', description: 'Rapid incident response and remediation' }
      ],
      technologies: ['SonicWall', 'Microsoft Defender', 'CrowdStrike', 'Proofpoint', 'KnowBe4', 'Rapid7'],
      roi: {
        threatReduction: '95%',
        complianceScore: '100%',
        incidentResponse: '15 minutes',
        securityTraining: '90% completion'
      },
      pricing: 'Starting at $99/user/month'
    },
    'cloud-services': {
      id: 'cloud-services',
      title: 'Cloud Services',
      icon: '☁️',
      subtitle: 'Seamless cloud migration and management',
      description: 'Migrate to the cloud with confidence. Our cloud experts help Oklahoma businesses leverage the power of cloud computing for improved flexibility, scalability, and cost savings.',
      benefits: [
        'Reduced infrastructure costs and maintenance',
        'Improved scalability and flexibility',
        'Enhanced collaboration and remote work capabilities',
        'Automatic updates and security patches',
        'Disaster recovery and business continuity'
      ],
      process: [
        { step: 1, title: 'Cloud Readiness', description: 'Assess current infrastructure and cloud readiness' },
        { step: 2, title: 'Migration Planning', description: 'Develop comprehensive migration strategy' },
        { step: 3, title: 'Migration', description: 'Execute phased migration with minimal downtime' },
        { step: 4, title: 'Optimization', description: 'Optimize performance and costs' },
        { step: 5, title: 'Management', description: 'Ongoing cloud management and support' }
      ],
      technologies: ['Microsoft Azure', 'AWS', 'Google Cloud', 'Office 365', 'SharePoint', 'Teams'],
      roi: {
        costReduction: '40%',
        scalability: 'Unlimited',
        uptime: '99.99%',
        collaboration: '60% improvement'
      },
      pricing: 'Starting at $199/user/month'
    },
    'help-desk': {
      id: 'help-desk',
      title: 'Help Desk Support',
      icon: '📞',
      subtitle: 'Fast, friendly technical support when you need it',
      description: 'Our Oklahoma-based help desk team provides fast, friendly technical support to keep your employees productive. We resolve issues quickly and provide excellent customer service.',
      benefits: [
        'Local Oklahoma-based support team',
        'Fast response times and issue resolution',
        'Multi-channel support (phone, email, chat, remote)',
        'Comprehensive ticket tracking and reporting',
        'User training and technology adoption support'
      ],
      process: [
        { step: 1, title: 'Issue Reporting', description: 'Multiple ways to report issues and requests' },
        { step: 2, title: 'Triage', description: 'Prioritize and categorize support requests' },
        { step: 3, title: 'Resolution', description: 'Expert technicians resolve issues quickly' },
        { step: 4, title: 'Follow-up', description: 'Ensure satisfaction and prevent recurrence' },
        { step: 5, title: 'Reporting', description: 'Detailed reporting and trend analysis' }
      ],
      technologies: ['ConnectWise', 'TeamViewer', 'Microsoft Teams', 'ServiceNow', 'Zendesk', 'Slack'],
      roi: {
        responseTime: '< 15 minutes',
        resolutionRate: '95% first call',
        satisfaction: '98%',
        productivity: '30% increase'
      },
      pricing: 'Starting at $79/user/month'
    },
    'data-backup': {
      id: 'data-backup',
      title: 'Data Backup & Recovery',
      icon: '💾',
      subtitle: 'Secure your critical business data',
      description: 'Protect your Oklahoma business with comprehensive backup and disaster recovery solutions. We ensure your data is safe, secure, and quickly recoverable when you need it most.',
      benefits: [
        'Automated daily backups with monitoring',
        'Multiple backup locations (local and cloud)',
        'Fast recovery times with minimal downtime',
        'Compliance with data retention requirements',
        'Regular backup testing and validation'
      ],
      process: [
        { step: 1, title: 'Data Assessment', description: 'Identify critical data and recovery requirements' },
        { step: 2, title: 'Backup Strategy', description: 'Design comprehensive backup and recovery plan' },
        { step: 3, title: 'Implementation', description: 'Deploy backup solutions and configure monitoring' },
        { step: 4, title: 'Testing', description: 'Regular backup testing and recovery drills' },
        { step: 5, title: 'Monitoring', description: 'Continuous monitoring and optimization' }
      ],
      technologies: ['Veeam', 'Datto', 'Carbonite', 'Azure Backup', 'AWS Backup', 'Acronis'],
      roi: {
        dataProtection: '100%',
        recoveryTime: '< 4 hours',
        dataLoss: '< 15 minutes',
        compliance: '100%'
      },
      pricing: 'Starting at $59/user/month'
    },
    'network-management': {
      id: 'network-management',
      title: 'Network Management',
      icon: '🌐',
      subtitle: 'Optimize your network performance',
      description: 'Ensure optimal network performance with our professional network management services. We design, implement, and maintain networks that support your Oklahoma business growth.',
      benefits: [
        'Optimized network performance and reliability',
        'Proactive monitoring and issue prevention',
        'Scalable network architecture for growth',
        'Enhanced security and access controls',
        'Reduced network downtime and issues'
      ],
      process: [
        { step: 1, title: 'Network Assessment', description: 'Comprehensive network analysis and documentation' },
        { step: 2, title: 'Design', description: 'Optimal network architecture design' },
        { step: 3, title: 'Implementation', description: 'Professional installation and configuration' },
        { step: 4, title: 'Monitoring', description: '24/7 network monitoring and alerting' },
        { step: 5, title: 'Optimization', description: 'Continuous performance optimization' }
      ],
      technologies: ['Cisco', 'Meraki', 'Ubiquiti', 'SonicWall', 'Fortinet', 'Aruba'],
      roi: {
        performance: '50% improvement',
        downtime: '90% reduction',
        security: '99% threat blocking',
        scalability: 'Future-ready'
      },
      pricing: 'Starting at $129/user/month'
    }
  }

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

  const serviceNavSpring = useSpring({
    opacity: isVisible ? 1 : 0,
    transform: isVisible ? 'translateY(0px)' : 'translateY(20px)',
    delay: 200,
    config: { tension: 280, friction: 60 }
  })

  const contentSpring = useSpring({
    opacity: isVisible ? 1 : 0,
    transform: isVisible ? 'translateY(0px)' : 'translateY(30px)',
    delay: 400,
    config: { tension: 280, friction: 60 }
  })

  const currentService = services[activeService]
  const serviceKeys = Object.keys(services)

  return (
    <section ref={sectionRef} className="service-details" id="service-details">
      <div className="container">
        <animated.div style={titleSpring} className="section-header">
          <h2>Detailed Service Information</h2>
          <p>Learn more about our comprehensive IT services for Oklahoma businesses</p>
        </animated.div>

        <animated.div style={serviceNavSpring} className="service-nav">
          {serviceKeys.map(serviceKey => (
            <button
              key={serviceKey}
              className={`service-nav-btn ${activeService === serviceKey ? 'active' : ''}`}
              onClick={() => setActiveService(serviceKey)}
            >
              <span className="service-nav-icon">{services[serviceKey].icon}</span>
              {services[serviceKey].title}
            </button>
          ))}
        </animated.div>

        <animated.div style={contentSpring} className="service-content">
          <div className="service-header">
            <div className="service-icon">{currentService.icon}</div>
            <div className="service-info">
              <h3>{currentService.title}</h3>
              <p className="service-subtitle">{currentService.subtitle}</p>
              <p className="service-description">{currentService.description}</p>
              <div className="service-pricing">{currentService.pricing}</div>
            </div>
          </div>

          <div className="service-sections">
            <div className="service-section">
              <h4>Key Benefits</h4>
              <ul className="benefits-list">
                {currentService.benefits.map((benefit, index) => (
                  <li key={index}>
                    <span className="benefit-icon">✓</span>
                    {benefit}
                  </li>
                ))}
              </ul>
            </div>

            <div className="service-section">
              <h4>Our Process</h4>
              <div className="process-steps">
                {currentService.process.map((step, index) => (
                  <div key={index} className="process-step">
                    <div className="step-number">{step.step}</div>
                    <div className="step-content">
                      <h5>{step.title}</h5>
                      <p>{step.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="service-section">
              <h4>Technologies We Use</h4>
              <div className="technologies">
                {currentService.technologies.map((tech, index) => (
                  <span key={index} className="tech-badge">{tech}</span>
                ))}
              </div>
            </div>

            <div className="service-section">
              <h4>Expected Results</h4>
              <div className="roi-metrics">
                {Object.entries(currentService.roi).map(([key, value], index) => (
                  <div key={index} className="roi-metric">
                    <div className="roi-value">{value}</div>
                    <div className="roi-label">{key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="service-cta">
            <h4>Ready to get started with {currentService.title}?</h4>
            <p>Contact our Oklahoma team for a free consultation and customized quote.</p>
            <div className="cta-buttons">
              <button className="btn-primary">Get Free Quote</button>
              <button className="btn-secondary">Schedule Consultation</button>
            </div>
          </div>
        </animated.div>
      </div>
    </section>
  )
}

export default ServiceDetails
