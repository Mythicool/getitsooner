import { useSpring, animated, useTrail } from '@react-spring/web'
import { useState, useEffect, useRef } from 'react'

const FAQ = () => {
  const [isVisible, setIsVisible] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const [activeCategory, setActiveCategory] = useState('all')
  const [openItems, setOpenItems] = useState(new Set())
  const sectionRef = useRef()

  const faqData = [
    {
      id: 1,
      category: 'general',
      question: "What is a Managed Service Provider (MSP)?",
      answer: "A Managed Service Provider (MSP) is a company that remotely manages a customer's IT infrastructure and end-user systems. We proactively monitor, maintain, and support your technology so you can focus on running your business."
    },
    {
      id: 2,
      category: 'services',
      question: "What services does Get IT Sooner provide?",
      answer: "We offer comprehensive IT services including managed IT support, cybersecurity, cloud services, help desk support, data backup & recovery, and network management. All services are tailored to Oklahoma businesses."
    },
    {
      id: 3,
      category: 'pricing',
      question: "How much do your services cost?",
      answer: "Our pricing varies based on your specific needs, number of users, and services required. We offer three main tiers: Essential, Professional, and Enterprise. Contact us for a free assessment and customized quote."
    },
    {
      id: 4,
      category: 'support',
      question: "Do you provide 24/7 support?",
      answer: "Yes! We provide 24/7 monitoring and emergency support for critical issues. Our standard help desk support is available during business hours (8 AM - 6 PM, Monday-Friday), with after-hours emergency support available."
    },
    {
      id: 5,
      category: 'security',
      question: "How do you protect our business from cyber threats?",
      answer: "We implement multi-layered security including firewalls, antivirus, email security, employee training, regular security assessments, and 24/7 monitoring. We also provide incident response and recovery services."
    },
    {
      id: 6,
      category: 'general',
      question: "Do you only serve Oklahoma businesses?",
      answer: "While we're based in Oklahoma and specialize in serving Oklahoma businesses, we can provide remote services to clients in surrounding states. Our local presence allows us to provide on-site support throughout Oklahoma."
    },
    {
      id: 7,
      category: 'services',
      question: "Can you help us migrate to the cloud?",
      answer: "Absolutely! We provide complete cloud migration services including assessment, planning, migration, and ongoing management. We work with major cloud providers like Microsoft Azure, AWS, and Google Cloud."
    },
    {
      id: 8,
      category: 'support',
      question: "How quickly do you respond to support requests?",
      answer: "Critical issues receive immediate response (within 15 minutes). High priority issues are addressed within 2 hours, and standard requests within 4 business hours. We prioritize based on business impact."
    },
    {
      id: 9,
      category: 'pricing',
      question: "Do you offer month-to-month contracts?",
      answer: "We offer flexible contract terms including month-to-month options. However, annual contracts provide better value and allow us to invest more in your long-term IT strategy and improvements."
    },
    {
      id: 10,
      category: 'security',
      question: "Are you compliant with industry regulations?",
      answer: "Yes, we help businesses maintain compliance with various regulations including HIPAA, PCI DSS, and SOX. We provide documentation, monitoring, and reporting to support your compliance requirements."
    },
    {
      id: 11,
      category: 'services',
      question: "Do you provide data backup and disaster recovery?",
      answer: "Yes, we provide comprehensive backup solutions with both local and cloud-based options. Our disaster recovery services ensure your business can quickly recover from any data loss or system failure."
    },
    {
      id: 12,
      category: 'general',
      question: "How do we get started with Get IT Sooner?",
      answer: "Getting started is easy! Contact us for a free IT assessment. We'll evaluate your current setup, identify areas for improvement, and provide a customized proposal for your business needs."
    }
  ]

  const categories = [
    { id: 'all', name: 'All Questions', icon: '📋' },
    { id: 'general', name: 'General', icon: '❓' },
    { id: 'services', name: 'Services', icon: '🔧' },
    { id: 'pricing', name: 'Pricing', icon: '💰' },
    { id: 'support', name: 'Support', icon: '🎧' },
    { id: 'security', name: 'Security', icon: '🛡️' }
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

  const filteredFAQs = faqData.filter(faq => {
    const matchesCategory = activeCategory === 'all' || faq.category === activeCategory
    const matchesSearch = faq.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         faq.answer.toLowerCase().includes(searchTerm.toLowerCase())
    return matchesCategory && matchesSearch
  })

  const titleSpring = useSpring({
    opacity: isVisible ? 1 : 0,
    transform: isVisible ? 'translateY(0px)' : 'translateY(-30px)',
    config: { tension: 280, friction: 60 }
  })

  const searchSpring = useSpring({
    opacity: isVisible ? 1 : 0,
    transform: isVisible ? 'translateY(0px)' : 'translateY(30px)',
    delay: 200,
    config: { tension: 280, friction: 60 }
  })

  const categoryTrail = useTrail(categories.length, {
    opacity: isVisible ? 1 : 0,
    transform: isVisible ? 'translateY(0px)' : 'translateY(20px)',
    delay: 400,
    config: { tension: 280, friction: 60 }
  })

  const faqTrail = useTrail(filteredFAQs.length, {
    opacity: isVisible ? 1 : 0,
    transform: isVisible ? 'translateY(0px)' : 'translateY(30px)',
    delay: 600,
    config: { tension: 280, friction: 60 }
  })

  const toggleFAQ = (id) => {
    const newOpenItems = new Set(openItems)
    if (newOpenItems.has(id)) {
      newOpenItems.delete(id)
    } else {
      newOpenItems.add(id)
    }
    setOpenItems(newOpenItems)
  }

  return (
    <section ref={sectionRef} className="faq" id="faq">
      <div className="container">
        <animated.div style={titleSpring} className="section-header">
          <h2>Frequently Asked Questions</h2>
          <p>Get answers to common questions about our IT services</p>
        </animated.div>

        <animated.div style={searchSpring} className="faq-search">
          <div className="search-box">
            <span className="search-icon">🔍</span>
            <input
              type="text"
              placeholder="Search questions..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </animated.div>

        <div className="faq-categories">
          {categoryTrail.map((style, index) => (
            <animated.button
              key={categories[index].id}
              style={style}
              className={`category-btn ${activeCategory === categories[index].id ? 'active' : ''}`}
              onClick={() => setActiveCategory(categories[index].id)}
            >
              <span className="category-icon">{categories[index].icon}</span>
              {categories[index].name}
            </animated.button>
          ))}
        </div>

        <div className="faq-list">
          {faqTrail.map((style, index) => {
            const faq = filteredFAQs[index]
            if (!faq) return null
            
            const isOpen = openItems.has(faq.id)
            
            return (
              <animated.div key={faq.id} style={style} className="faq-item">
                <button
                  className={`faq-question ${isOpen ? 'open' : ''}`}
                  onClick={() => toggleFAQ(faq.id)}
                >
                  <span>{faq.question}</span>
                  <span className="faq-toggle">{isOpen ? '−' : '+'}</span>
                </button>
                <div className={`faq-answer ${isOpen ? 'open' : ''}`}>
                  <p>{faq.answer}</p>
                </div>
              </animated.div>
            )
          })}
        </div>

        {filteredFAQs.length === 0 && (
          <div className="no-results">
            <p>No questions found matching your search. Try a different term or category.</p>
          </div>
        )}

        <div className="faq-cta">
          <h3>Still have questions?</h3>
          <p>Our Oklahoma-based team is here to help with any questions about your IT needs.</p>
          <button className="btn-primary">Contact Us Today</button>
        </div>
      </div>
    </section>
  )
}

export default FAQ
