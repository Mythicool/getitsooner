import { useSpring, animated } from '@react-spring/web'
import { useState, useEffect, useRef } from 'react'

const Contact = () => {
  const [isVisible, setIsVisible] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    phone: '',
    service: '',
    urgency: 'normal',
    message: '',
    preferredContact: 'email',
    callbackTime: ''
  })
  const [showCallbackForm, setShowCallbackForm] = useState(false)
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
    transform: isVisible ? 'translateX(0px)' : 'translateX(-50px)',
    config: { tension: 280, friction: 60 }
  })

  const rightSlide = useSpring({
    opacity: isVisible ? 1 : 0,
    transform: isVisible ? 'translateX(0px)' : 'translateX(50px)',
    delay: 200,
    config: { tension: 280, friction: 60 }
  })

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    // Handle form submission here
    console.log('Form submitted:', formData)
    const urgencyMessage = formData.urgency === 'emergency'
      ? 'Emergency request received! We\'ll contact you within 15 minutes.'
      : 'Thank you for your message! We\'ll get back to you soon.'
    alert(urgencyMessage)
    setFormData({
      name: '', email: '', company: '', phone: '', service: '',
      urgency: 'normal', message: '', preferredContact: 'email', callbackTime: ''
    })
  }

  const handleCallbackRequest = (e) => {
    e.preventDefault()
    console.log('Callback requested:', formData)
    alert('Callback request received! We\'ll call you at your preferred time.')
    setShowCallbackForm(false)
    setFormData({
      name: '', email: '', company: '', phone: '', service: '',
      urgency: 'normal', message: '', preferredContact: 'email', callbackTime: ''
    })
  }

  return (
    <section ref={sectionRef} className="contact" id="contact">
      <div className="container">
        <div className="section-header">
          <h2>Get in Touch</h2>
          <p>Ready to improve your IT infrastructure? Let's talk!</p>
        </div>

        <div className="emergency-banner">
          <div className="emergency-content">
            <span className="emergency-icon">🚨</span>
            <div className="emergency-text">
              <h3>IT Emergency?</h3>
              <p>Critical system down? Call our emergency hotline now!</p>
            </div>
            <a href="tel:+14055558324" className="emergency-btn">
              📞 (405) 555-TECH
            </a>
          </div>
        </div>

        <div className="contact-methods">
          <div className="contact-method">
            <div className="method-icon">💬</div>
            <h4>Live Chat</h4>
            <p>Chat with our support team</p>
            <button className="method-btn">Start Chat</button>
          </div>
          <div className="contact-method">
            <div className="method-icon">📞</div>
            <h4>Request Callback</h4>
            <p>We'll call you at your convenience</p>
            <button className="method-btn" onClick={() => setShowCallbackForm(true)}>
              Request Callback
            </button>
          </div>
          <div className="contact-method">
            <div className="method-icon">📧</div>
            <h4>Email Support</h4>
            <p>Send us a detailed message</p>
            <a href="mailto:support@getitsooner.com" className="method-btn">Send Email</a>
          </div>
          <div className="contact-method">
            <div className="method-icon">📅</div>
            <h4>Schedule Meeting</h4>
            <p>Book a consultation</p>
            <button className="method-btn">Schedule Now</button>
          </div>
        </div>
        
        <div className="contact-content">
          <animated.div style={leftSlide} className="contact-info">
            <h3>Contact Information</h3>
            
            <div className="contact-item">
              <div className="contact-icon">📍</div>
              <div>
                <h4>Location</h4>
                <p>Oklahoma City, OK<br />Serving all of Oklahoma</p>
              </div>
            </div>
            
            <div className="contact-item">
              <div className="contact-icon">📞</div>
              <div>
                <h4>Phone</h4>
                <p>(405) 555-TECH<br />(405) 555-8324</p>
              </div>
            </div>
            
            <div className="contact-item">
              <div className="contact-icon">✉️</div>
              <div>
                <h4>Email</h4>
                <p>info@getitsooner.com<br />support@getitsooner.com</p>
              </div>
            </div>
            
            <div className="contact-item">
              <div className="contact-icon">🕒</div>
              <div>
                <h4>Business Hours</h4>
                <p>Monday - Friday: 8:00 AM - 6:00 PM<br />
                   24/7 Emergency Support Available</p>
              </div>
            </div>
            
            <div className="service-areas">
              <h4>Service Areas</h4>
              <p>Oklahoma City • Tulsa • Norman • Edmond • Broken Arrow • Lawton • Moore • Midwest City</p>
            </div>
          </animated.div>
          
          <animated.div style={rightSlide} className="contact-form">
            {!showCallbackForm ? (
              <>
                <h3>Send us a Message</h3>
                <form onSubmit={handleSubmit}>
                  <div className="form-row">
                    <div className="form-group">
                      <input
                        type="text"
                        name="name"
                        placeholder="Your Name *"
                        value={formData.name}
                        onChange={handleInputChange}
                        required
                      />
                    </div>
                    <div className="form-group">
                      <input
                        type="email"
                        name="email"
                        placeholder="Your Email *"
                        value={formData.email}
                        onChange={handleInputChange}
                        required
                      />
                    </div>
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <input
                        type="text"
                        name="company"
                        placeholder="Company Name"
                        value={formData.company}
                        onChange={handleInputChange}
                      />
                    </div>
                    <div className="form-group">
                      <input
                        type="tel"
                        name="phone"
                        placeholder="Phone Number"
                        value={formData.phone}
                        onChange={handleInputChange}
                      />
                    </div>
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <select
                        name="service"
                        value={formData.service}
                        onChange={handleInputChange}
                      >
                        <option value="">Select Service Interest</option>
                        <option value="managed-it">Managed IT Services</option>
                        <option value="cybersecurity">Cybersecurity</option>
                        <option value="cloud-services">Cloud Services</option>
                        <option value="help-desk">Help Desk Support</option>
                        <option value="data-backup">Data Backup & Recovery</option>
                        <option value="network-management">Network Management</option>
                        <option value="consultation">Free Consultation</option>
                      </select>
                    </div>
                    <div className="form-group">
                      <select
                        name="urgency"
                        value={formData.urgency}
                        onChange={handleInputChange}
                      >
                        <option value="normal">Normal Priority</option>
                        <option value="high">High Priority</option>
                        <option value="emergency">Emergency</option>
                      </select>
                    </div>
                  </div>

                  <div className="form-group">
                    <label>Preferred Contact Method:</label>
                    <div className="radio-group">
                      <label>
                        <input
                          type="radio"
                          name="preferredContact"
                          value="email"
                          checked={formData.preferredContact === 'email'}
                          onChange={handleInputChange}
                        />
                        Email
                      </label>
                      <label>
                        <input
                          type="radio"
                          name="preferredContact"
                          value="phone"
                          checked={formData.preferredContact === 'phone'}
                          onChange={handleInputChange}
                        />
                        Phone
                      </label>
                      <label>
                        <input
                          type="radio"
                          name="preferredContact"
                          value="either"
                          checked={formData.preferredContact === 'either'}
                          onChange={handleInputChange}
                        />
                        Either
                      </label>
                    </div>
                  </div>

                  <div className="form-group">
                    <textarea
                      name="message"
                      placeholder="Tell us about your IT needs..."
                      rows="4"
                      value={formData.message}
                      onChange={handleInputChange}
                      required
                    ></textarea>
                  </div>

                  <button type="submit" className="btn-primary">Send Message</button>
                </form>
              </>
            ) : (
              <>
                <h3>Request a Callback</h3>
                <p>Fill out this form and we'll call you at your preferred time.</p>
                <form onSubmit={handleCallbackRequest}>
                  <div className="form-group">
                    <input
                      type="text"
                      name="name"
                      placeholder="Your Name *"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <input
                      type="tel"
                      name="phone"
                      placeholder="Phone Number *"
                      value={formData.phone}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <input
                      type="text"
                      name="company"
                      placeholder="Company Name"
                      value={formData.company}
                      onChange={handleInputChange}
                    />
                  </div>
                  <div className="form-group">
                    <select
                      name="callbackTime"
                      value={formData.callbackTime}
                      onChange={handleInputChange}
                      required
                    >
                      <option value="">Preferred Callback Time</option>
                      <option value="morning">Morning (8 AM - 12 PM)</option>
                      <option value="afternoon">Afternoon (12 PM - 5 PM)</option>
                      <option value="evening">Evening (5 PM - 7 PM)</option>
                      <option value="asap">As Soon As Possible</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <textarea
                      name="message"
                      placeholder="Brief description of what you'd like to discuss..."
                      rows="3"
                      value={formData.message}
                      onChange={handleInputChange}
                    ></textarea>
                  </div>
                  <div className="callback-buttons">
                    <button type="submit" className="btn-primary">Request Callback</button>
                    <button
                      type="button"
                      className="btn-secondary"
                      onClick={() => setShowCallbackForm(false)}
                    >
                      Back to Contact Form
                    </button>
                  </div>
                </form>
              </>
            )}
          </animated.div>
        </div>
      </div>
    </section>
  )
}

export default Contact
