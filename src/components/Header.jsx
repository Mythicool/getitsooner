import { useSpring, animated } from '@react-spring/web'
import { useState, useEffect } from 'react'

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const headerSpring = useSpring({
    backgroundColor: isScrolled ? 'rgba(255, 255, 255, 0.95)' : 'rgba(255, 255, 255, 1)',
    boxShadow: isScrolled ? '0 2px 20px rgba(0, 0, 0, 0.1)' : '0 2px 20px rgba(0, 0, 0, 0)',
    config: { tension: 280, friction: 60 }
  })

  const mobileMenuSpring = useSpring({
    transform: isMobileMenuOpen ? 'translateX(0%)' : 'translateX(100%)',
    config: { tension: 280, friction: 60 }
  })

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
    setIsMobileMenuOpen(false)
  }

  return (
    <animated.header style={headerSpring} className="header">
      <div className="container">
        <div className="header-content">
          <div className="logo">
            <h1>Get IT Sooner</h1>
            <span className="tagline">Oklahoma MSP</span>
          </div>
          
          <nav className="nav">
            <ul>
              <li><a href="#home" onClick={() => scrollToSection('home')}>Home</a></li>
              <li><a href="#services" onClick={() => scrollToSection('services')}>Services</a></li>
              <li><a href="#about" onClick={() => scrollToSection('about')}>About</a></li>
              <li><a href="#contact" onClick={() => scrollToSection('contact')}>Contact</a></li>
            </ul>
          </nav>
          
          <div className="header-actions">
            <button className="btn-primary">Get Quote</button>
            <button 
              className="mobile-menu-toggle"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              ☰
            </button>
          </div>
        </div>
      </div>
      
      <animated.div style={mobileMenuSpring} className="mobile-menu">
        <div className="mobile-menu-content">
          <button 
            className="mobile-menu-close"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            ✕
          </button>
          <nav>
            <ul>
              <li><a href="#home" onClick={() => scrollToSection('home')}>Home</a></li>
              <li><a href="#services" onClick={() => scrollToSection('services')}>Services</a></li>
              <li><a href="#about" onClick={() => scrollToSection('about')}>About</a></li>
              <li><a href="#contact" onClick={() => scrollToSection('contact')}>Contact</a></li>
            </ul>
          </nav>
          <button className="btn-primary">Get Quote</button>
        </div>
      </animated.div>
    </animated.header>
  )
}

export default Header
