import { useSpring, animated, useTrail } from '@react-spring/web'
import { useState, useEffect, useRef } from 'react'

const Testimonials = () => {
  const [isVisible, setIsVisible] = useState(false)
  const [currentTestimonial, setCurrentTestimonial] = useState(0)
  const sectionRef = useRef()

  const testimonials = [
    {
      id: 1,
      name: "Sarah Johnson",
      title: "IT Director",
      company: "Oklahoma Medical Center",
      location: "Oklahoma City, OK",
      quote: "Get IT Sooner transformed our entire IT infrastructure. Their proactive monitoring caught issues before they became problems, saving us thousands in potential downtime costs.",
      rating: 5,
      logo: "🏥",
      metrics: "Reduced downtime by 85%"
    },
    {
      id: 2,
      name: "Mike Rodriguez",
      title: "CEO",
      company: "Tulsa Manufacturing Co.",
      location: "Tulsa, OK",
      quote: "The cybersecurity solutions from Get IT Sooner gave us peace of mind. Their 24/7 monitoring and rapid response team is exactly what our business needed.",
      rating: 5,
      logo: "🏭",
      metrics: "Zero security incidents in 2 years"
    },
    {
      id: 3,
      name: "Jennifer Davis",
      title: "Practice Manager",
      company: "Norman Legal Group",
      location: "Norman, OK",
      quote: "Their cloud migration service was seamless. We went from outdated servers to a modern, secure cloud infrastructure without any business interruption.",
      rating: 5,
      logo: "⚖️",
      metrics: "Saved $50K annually on IT costs"
    },
    {
      id: 4,
      name: "Robert Thompson",
      title: "Operations Manager",
      company: "Edmond Retail Solutions",
      location: "Edmond, OK",
      quote: "The help desk support is outstanding. Our employees get fast, friendly assistance that keeps them productive. It's like having an IT department without the overhead.",
      rating: 5,
      logo: "🛍️",
      metrics: "99.9% user satisfaction rate"
    },
    {
      id: 5,
      name: "Lisa Chen",
      title: "CFO",
      company: "Broken Arrow Financial",
      location: "Broken Arrow, OK",
      quote: "Get IT Sooner's managed services allowed us to focus on growing our business instead of worrying about technology. Their expertise is unmatched in Oklahoma.",
      rating: 5,
      logo: "💰",
      metrics: "30% increase in productivity"
    },
    {
      id: 6,
      name: "David Wilson",
      title: "Principal",
      company: "Moore Educational Services",
      location: "Moore, OK",
      quote: "Their data backup and recovery solutions saved us when we had a hardware failure. Everything was restored quickly with zero data loss. Absolutely reliable.",
      rating: 5,
      logo: "🎓",
      metrics: "100% data recovery success"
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

  // Auto-rotate testimonials
  useEffect(() => {
    if (isVisible) {
      const interval = setInterval(() => {
        setCurrentTestimonial((prev) => (prev + 1) % testimonials.length)
      }, 5000)
      return () => clearInterval(interval)
    }
  }, [isVisible, testimonials.length])

  const titleSpring = useSpring({
    opacity: isVisible ? 1 : 0,
    transform: isVisible ? 'translateY(0px)' : 'translateY(-30px)',
    config: { tension: 280, friction: 60 }
  })

  const testimonialSpring = useSpring({
    opacity: isVisible ? 1 : 0,
    transform: isVisible ? 'translateY(0px)' : 'translateY(50px)',
    delay: 200,
    config: { tension: 280, friction: 60 }
  })

  const statsTrail = useTrail(3, {
    opacity: isVisible ? 1 : 0,
    transform: isVisible ? 'translateY(0px)' : 'translateY(30px)',
    delay: 400,
    config: { tension: 280, friction: 60 }
  })

  const stats = [
    { number: "50+", label: "Happy Clients" },
    { number: "99.9%", label: "Uptime Achieved" },
    { number: "24/7", label: "Support Available" }
  ]

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, i) => (
      <span key={i} className={`star ${i < rating ? 'filled' : ''}`}>
        ⭐
      </span>
    ))
  }

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length)
  }

  const prevTestimonial = () => {
    setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }

  const currentTestimonialData = testimonials[currentTestimonial]

  return (
    <section ref={sectionRef} className="testimonials" id="testimonials">
      <div className="container">
        <animated.div style={titleSpring} className="section-header">
          <h2>What Our Oklahoma Clients Say</h2>
          <p>Real stories from real businesses across Oklahoma</p>
        </animated.div>

        <animated.div style={testimonialSpring} className="testimonial-showcase">
          <div className="testimonial-main">
            <div className="testimonial-content">
              <div className="company-info">
                <div className="company-logo">{currentTestimonialData.logo}</div>
                <div className="company-details">
                  <h4>{currentTestimonialData.company}</h4>
                  <p>{currentTestimonialData.location}</p>
                </div>
              </div>
              
              <blockquote>
                "{currentTestimonialData.quote}"
              </blockquote>
              
              <div className="testimonial-footer">
                <div className="client-info">
                  <h5>{currentTestimonialData.name}</h5>
                  <p>{currentTestimonialData.title}</p>
                  <div className="rating">
                    {renderStars(currentTestimonialData.rating)}
                  </div>
                </div>
                <div className="metrics">
                  <span className="metric-badge">{currentTestimonialData.metrics}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="testimonial-controls">
            <button onClick={prevTestimonial} className="testimonial-nav prev">‹</button>
            <div className="testimonial-dots">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentTestimonial(index)}
                  className={`dot ${index === currentTestimonial ? 'active' : ''}`}
                />
              ))}
            </div>
            <button onClick={nextTestimonial} className="testimonial-nav next">›</button>
          </div>
        </animated.div>

        <div className="testimonial-stats">
          {statsTrail.map((style, index) => (
            <animated.div key={index} style={style} className="stat-item">
              <h3>{stats[index].number}</h3>
              <p>{stats[index].label}</p>
            </animated.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Testimonials
