import { useSpring, animated } from '@react-spring/web'

const Footer = () => {
  const fadeIn = useSpring({
    from: { opacity: 0 },
    to: { opacity: 1 },
    config: { tension: 280, friction: 60 }
  })

  return (
    <animated.footer style={fadeIn} className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <h3>Get IT Sooner</h3>
            <p>Oklahoma's trusted Managed Service Provider, delivering reliable IT solutions for local businesses.</p>
            <div className="social-links">
              <a href="#" aria-label="Facebook">📘</a>
              <a href="#" aria-label="LinkedIn">💼</a>
              <a href="#" aria-label="Twitter">🐦</a>
            </div>
          </div>
          
          <div className="footer-section">
            <h4>Services</h4>
            <ul>
              <li><a href="#services">Managed IT Services</a></li>
              <li><a href="#services">Cybersecurity</a></li>
              <li><a href="#services">Cloud Services</a></li>
              <li><a href="#services">Help Desk Support</a></li>
              <li><a href="#services">Data Backup & Recovery</a></li>
            </ul>
          </div>
          
          <div className="footer-section">
            <h4>Company</h4>
            <ul>
              <li><a href="#about">About Us</a></li>
              <li><a href="#contact">Contact</a></li>
              <li><a href="#">Careers</a></li>
              <li><a href="#">Privacy Policy</a></li>
              <li><a href="#">Terms of Service</a></li>
            </ul>
          </div>
          
          <div className="footer-section">
            <h4>Contact Info</h4>
            <div className="contact-info">
              <p>📍 Oklahoma City, OK</p>
              <p>📞 (405) 555-TECH</p>
              <p>✉️ info@getitsooner.com</p>
              <p>🕒 24/7 Emergency Support</p>
            </div>
          </div>
        </div>
        
        <div className="footer-bottom">
          <div className="footer-divider"></div>
          <div className="footer-bottom-content">
            <p>&copy; 2025 Get IT Sooner. All rights reserved.</p>
            <p>Proudly serving Oklahoma businesses with exceptional IT services.</p>
          </div>
        </div>
      </div>
    </animated.footer>
  )
}

export default Footer
