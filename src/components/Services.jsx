import { useSpring, animated, useTrail } from '@react-spring/web'
import { useState, useEffect, useRef } from 'react'

const Services = () => {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef()

  const services = [
    {
      icon: '🔧',
      title: 'Managed IT Services',
      description: 'Complete IT infrastructure management for Oklahoma businesses. We monitor, maintain, and optimize your systems 24/7.'
    },
    {
      icon: '🛡️',
      title: 'Cybersecurity',
      description: 'Protect your business from cyber threats with our comprehensive security solutions and monitoring services.'
    },
    {
      icon: '☁️',
      title: 'Cloud Services',
      description: 'Migrate to the cloud with confidence. We provide cloud strategy, migration, and ongoing management services.'
    },
    {
      icon: '📞',
      title: 'Help Desk Support',
      description: 'Fast, friendly technical support when you need it. Our Oklahoma-based team is here to help your employees stay productive.'
    },
    {
      icon: '💾',
      title: 'Data Backup & Recovery',
      description: 'Secure your critical business data with automated backups and reliable disaster recovery solutions.'
    },
    {
      icon: '🌐',
      title: 'Network Management',
      description: 'Optimize your network performance with professional setup, monitoring, and maintenance services.'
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

  const trail = useTrail(services.length, {
    opacity: isVisible ? 1 : 0,
    transform: isVisible ? 'translateY(0px)' : 'translateY(50px)',
    config: { tension: 280, friction: 60 }
  })

  const titleSpring = useSpring({
    opacity: isVisible ? 1 : 0,
    transform: isVisible ? 'translateY(0px)' : 'translateY(-30px)',
    config: { tension: 280, friction: 60 }
  })

  return (
    <section ref={sectionRef} className="services" id="services">
      <div className="container">
        <animated.div style={titleSpring} className="section-header">
          <h2>Our IT Services</h2>
          <p>Comprehensive technology solutions for Oklahoma businesses</p>
        </animated.div>
        
        <div className="services-grid">
          {trail.map((style, index) => (
            <animated.div key={index} style={style} className="service-card">
              <div className="service-icon">{services[index].icon}</div>
              <h3>{services[index].title}</h3>
              <p>{services[index].description}</p>
              <button className="service-btn">Learn More</button>
            </animated.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Services
