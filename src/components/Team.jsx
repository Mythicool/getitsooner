import { useSpring, animated, useTrail } from '@react-spring/web'
import { useState, useEffect, useRef } from 'react'

const Team = () => {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef()

  const teamMembers = [
    {
      id: 1,
      name: "Michael Thompson",
      title: "Chief Technology Officer",
      specialties: ["Network Architecture", "Cloud Strategy", "IT Leadership"],
      certifications: ["CISSP", "CCNP", "Azure Solutions Architect"],
      experience: "15+ years",
      bio: "Michael leads our technical vision and ensures our clients receive cutting-edge IT solutions. Born and raised in Oklahoma City, he understands the unique needs of local businesses.",
      avatar: "👨‍💼",
      oklahomaConnection: "Oklahoma City Native",
      favoriteQuote: "Technology should empower, not complicate your business."
    },
    {
      id: 2,
      name: "Sarah Rodriguez",
      title: "Cybersecurity Director",
      specialties: ["Threat Detection", "Compliance", "Security Training"],
      certifications: ["CISM", "CEH", "CompTIA Security+"],
      experience: "12+ years",
      bio: "Sarah protects our clients from cyber threats with proactive monitoring and comprehensive security strategies. She's passionate about educating Oklahoma businesses on cybersecurity best practices.",
      avatar: "👩‍💻",
      oklahomaConnection: "University of Oklahoma Graduate",
      favoriteQuote: "Security isn't a product, it's a process."
    },
    {
      id: 3,
      name: "David Chen",
      title: "Senior Systems Engineer",
      specialties: ["Server Management", "Virtualization", "Backup Solutions"],
      certifications: ["MCSE", "VMware VCP", "Veeam VMCE"],
      experience: "10+ years",
      bio: "David ensures our clients' systems run smoothly 24/7. His expertise in server management and disaster recovery has saved countless Oklahoma businesses from costly downtime.",
      avatar: "👨‍🔧",
      oklahomaConnection: "Tulsa Resident",
      favoriteQuote: "Uptime is everything in business."
    },
    {
      id: 4,
      name: "Jennifer Wilson",
      title: "Help Desk Manager",
      specialties: ["User Support", "Training", "Process Improvement"],
      certifications: ["CompTIA A+", "HDI Support Center Analyst", "ITIL Foundation"],
      experience: "8+ years",
      bio: "Jennifer leads our help desk team, ensuring every client receives fast, friendly support. Her Oklahoma hospitality shines through in every customer interaction.",
      avatar: "👩‍🎧",
      oklahomaConnection: "Oklahoma State University Graduate",
      favoriteQuote: "Every problem is an opportunity to help."
    },
    {
      id: 5,
      name: "Robert Martinez",
      title: "Cloud Solutions Architect",
      specialties: ["Cloud Migration", "Azure/AWS", "DevOps"],
      certifications: ["AWS Solutions Architect", "Azure Expert", "Google Cloud Professional"],
      experience: "11+ years",
      bio: "Robert helps Oklahoma businesses transition to the cloud seamlessly. His expertise ensures migrations are smooth, secure, and cost-effective.",
      avatar: "👨‍☁️",
      oklahomaConnection: "Norman Resident",
      favoriteQuote: "The cloud isn't just technology, it's transformation."
    },
    {
      id: 6,
      name: "Lisa Johnson",
      title: "Client Success Manager",
      specialties: ["Relationship Management", "Strategic Planning", "Business Analysis"],
      certifications: ["PMP", "ITIL Expert", "Customer Success Manager"],
      experience: "9+ years",
      bio: "Lisa ensures our clients achieve their business goals through technology. She builds lasting partnerships with Oklahoma businesses, understanding their unique challenges and opportunities.",
      avatar: "👩‍💼",
      oklahomaConnection: "Edmond Chamber of Commerce Member",
      favoriteQuote: "Success is measured by our clients' growth."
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

  const teamTrail = useTrail(teamMembers.length, {
    opacity: isVisible ? 1 : 0,
    transform: isVisible ? 'translateY(0px)' : 'translateY(50px)',
    delay: 200,
    config: { tension: 280, friction: 60 }
  })

  return (
    <section ref={sectionRef} className="team" id="team">
      <div className="container">
        <animated.div style={titleSpring} className="section-header">
          <h2>Meet Our Oklahoma IT Experts</h2>
          <p>Local professionals dedicated to your technology success</p>
        </animated.div>

        <div className="team-grid">
          {teamTrail.map((style, index) => {
            const member = teamMembers[index]
            return (
              <animated.div key={member.id} style={style} className="team-card">
                <div className="team-card-inner">
                  <div className="team-card-front">
                    <div className="member-avatar">{member.avatar}</div>
                    <h3>{member.name}</h3>
                    <h4>{member.title}</h4>
                    <div className="experience-badge">{member.experience}</div>
                    <div className="oklahoma-connection">
                      <span className="location-icon">📍</span>
                      {member.oklahomaConnection}
                    </div>
                    <div className="specialties">
                      {member.specialties.slice(0, 2).map((specialty, idx) => (
                        <span key={idx} className="specialty-tag">{specialty}</span>
                      ))}
                    </div>
                    <button className="learn-more-btn">Learn More</button>
                  </div>
                  
                  <div className="team-card-back">
                    <div className="member-bio">
                      <p>"{member.favoriteQuote}"</p>
                      <div className="bio-text">{member.bio}</div>
                    </div>
                    
                    <div className="certifications">
                      <h5>Certifications</h5>
                      <div className="cert-list">
                        {member.certifications.map((cert, idx) => (
                          <span key={idx} className="cert-badge">{cert}</span>
                        ))}
                      </div>
                    </div>
                    
                    <div className="all-specialties">
                      <h5>Specialties</h5>
                      <div className="specialty-list">
                        {member.specialties.map((specialty, idx) => (
                          <span key={idx} className="specialty-item">{specialty}</span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </animated.div>
            )
          })}
        </div>

        <div className="team-stats">
          <div className="stat">
            <h3>50+</h3>
            <p>Years Combined Experience</p>
          </div>
          <div className="stat">
            <h3>25+</h3>
            <p>Industry Certifications</p>
          </div>
          <div className="stat">
            <h3>100%</h3>
            <p>Oklahoma Based Team</p>
          </div>
        </div>

        <div className="team-cta">
          <h3>Ready to work with our team?</h3>
          <p>Our Oklahoma IT experts are standing by to help your business succeed.</p>
          <button className="btn-primary">Schedule a Consultation</button>
        </div>
      </div>
    </section>
  )
}

export default Team
