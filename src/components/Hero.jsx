import { useSpring, animated } from '@react-spring/web'
import { useState, useEffect } from 'react'

const Hero = () => {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  const fadeIn = useSpring({
    opacity: isVisible ? 1 : 0,
    transform: isVisible ? 'translateY(0px)' : 'translateY(50px)',
    config: { tension: 280, friction: 60 }
  })

  const slideIn = useSpring({
    transform: isVisible ? 'translateX(0px)' : 'translateX(-100px)',
    opacity: isVisible ? 1 : 0,
    delay: 300,
    config: { tension: 280, friction: 60 }
  })

  return (
    <section className="hero">
      <div className="hero-content">
        <animated.div style={slideIn} className="hero-text">
          <h1>Get IT Sooner</h1>
          <h2>Oklahoma's Premier Managed Service Provider</h2>
          <p>
            Reliable IT solutions for Oklahoma businesses. From network management 
            to cybersecurity, we keep your technology running smoothly so you can 
            focus on what matters most - growing your business.
          </p>
          <div className="hero-buttons">
            <button className="btn-primary hero-cta">
              <span className="cta-icon">🔍</span>
              Free IT Assessment
            </button>
            <button className="btn-secondary">Learn More</button>
          </div>
          <div className="hero-value-prop">
            <p>✓ No obligation • ✓ 30-minute consultation • ✓ Customized recommendations</p>
          </div>
        </animated.div>
        <animated.div style={fadeIn} className="hero-image">
          <div className="hero-graphic">
            <div className="server-icon">🖥️</div>
            <div className="network-lines"></div>
            <div className="security-shield">🛡️</div>
          </div>
        </animated.div>
      </div>
      <animated.div style={fadeIn} className="hero-stats">
        <div className="stat">
          <h3>50+</h3>
          <p>Oklahoma Businesses Served</p>
        </div>
        <div className="stat">
          <h3>24/7</h3>
          <p>IT Support Available</p>
        </div>
        <div className="stat">
          <h3>99.9%</h3>
          <p>Uptime Guarantee</p>
        </div>
      </animated.div>
    </section>
  )
}

export default Hero
