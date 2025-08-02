import { useSpring, animated } from '@react-spring/web'
import { useState, useEffect, useRef } from 'react'

const About = () => {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef()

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

  const leftSlide = useSpring({
    opacity: isVisible ? 1 : 0,
    transform: isVisible ? 'translateX(0px)' : 'translateX(-100px)',
    config: { tension: 280, friction: 60 }
  })

  const rightSlide = useSpring({
    opacity: isVisible ? 1 : 0,
    transform: isVisible ? 'translateX(0px)' : 'translateX(100px)',
    delay: 200,
    config: { tension: 280, friction: 60 }
  })

  const fadeIn = useSpring({
    opacity: isVisible ? 1 : 0,
    transform: isVisible ? 'translateY(0px)' : 'translateY(30px)',
    delay: 400,
    config: { tension: 280, friction: 60 }
  })

  return (
    <section ref={sectionRef} className="about" id="about">
      <div className="container">
        <div className="about-content">
          <animated.div style={leftSlide} className="about-text">
            <h2>About Get IT Sooner</h2>
            <p>
              Founded in the heart of Oklahoma, Get IT Sooner is your trusted local 
              Managed Service Provider dedicated to empowering businesses with reliable, 
              cutting-edge IT solutions.
            </p>
            <p>
              We understand the unique challenges facing Oklahoma businesses, from 
              small startups in Oklahoma City to established enterprises in Tulsa. 
              Our team of certified IT professionals brings years of experience and 
              a deep commitment to helping local businesses thrive in the digital age.
            </p>
            <div className="about-features">
              <div className="feature">
                <span className="feature-icon">✓</span>
                <span>Local Oklahoma team you can trust</span>
              </div>
              <div className="feature">
                <span className="feature-icon">✓</span>
                <span>Certified IT professionals</span>
              </div>
              <div className="feature">
                <span className="feature-icon">✓</span>
                <span>Proactive approach to IT management</span>
              </div>
              <div className="feature">
                <span className="feature-icon">✓</span>
                <span>Customized solutions for your business</span>
              </div>
            </div>
          </animated.div>
          
          <animated.div style={rightSlide} className="about-image">
            <div className="image-placeholder">
              <div className="oklahoma-graphic">
                <div className="state-outline">🏢</div>
                <div className="tech-icons">
                  <span>💻</span>
                  <span>🔒</span>
                  <span>☁️</span>
                  <span>📡</span>
                </div>
              </div>
            </div>
          </animated.div>
        </div>
        
        <animated.div style={fadeIn} className="mission-statement">
          <h3>Our Mission</h3>
          <p>
            To provide Oklahoma businesses with exceptional IT services that drive 
            growth, enhance security, and ensure operational excellence. We're not 
            just your IT provider – we're your technology partner.
          </p>
        </animated.div>
      </div>
    </section>
  )
}

export default About
