import { useSpring, animated, useTrail } from '@react-spring/web'
import { useState, useEffect, useRef } from 'react'

const Pricing = () => {
  const [isVisible, setIsVisible] = useState(false)
  const [billingCycle, setBillingCycle] = useState('monthly')
  const sectionRef = useRef()

  const pricingTiers = [
    {
      id: 'essential',
      name: 'Essential',
      subtitle: 'Perfect for small businesses',
      icon: '🏢',
      monthlyPrice: 149,
      annualPrice: 129,
      userRange: '5-15 users',
      popular: false,
      features: [
        '24/7 Network Monitoring',
        'Help Desk Support (Business Hours)',
        'Basic Antivirus Protection',
        'Email Support',
        'Monthly System Updates',
        'Basic Data Backup',
        'Remote Support',
        'Oklahoma-based Support Team'
      ],
      notIncluded: [
        'Advanced Cybersecurity',
        'Cloud Migration Services',
        'On-site Support',
        'Compliance Reporting'
      ]
    },
    {
      id: 'professional',
      name: 'Professional',
      subtitle: 'Most popular for growing businesses',
      icon: '🚀',
      monthlyPrice: 299,
      annualPrice: 259,
      userRange: '15-50 users',
      popular: true,
      features: [
        'Everything in Essential',
        'Advanced Cybersecurity Suite',
        'Cloud Services & Migration',
        'Priority Help Desk Support',
        'Quarterly On-site Visits',
        'Advanced Data Backup & Recovery',
        'Compliance Monitoring',
        'Strategic IT Planning',
        'Phone & Email Support',
        'Proactive System Optimization'
      ],
      notIncluded: [
        'Dedicated Account Manager',
        'Custom Integrations',
        'Advanced Reporting Dashboard'
      ]
    },
    {
      id: 'enterprise',
      name: 'Enterprise',
      subtitle: 'Complete IT management solution',
      icon: '🏆',
      monthlyPrice: 599,
      annualPrice: 519,
      userRange: '50+ users',
      popular: false,
      features: [
        'Everything in Professional',
        'Dedicated Account Manager',
        'Custom IT Strategy & Roadmap',
        'Advanced Security Operations Center',
        'Unlimited On-site Support',
        'Custom Software Integrations',
        'Executive IT Reporting',
        'Disaster Recovery Planning',
        '24/7 Emergency Response',
        'Vendor Management',
        'IT Budget Planning & Forecasting',
        'White-glove Migration Services'
      ],
      notIncluded: []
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

  const toggleSpring = useSpring({
    opacity: isVisible ? 1 : 0,
    transform: isVisible ? 'translateY(0px)' : 'translateY(20px)',
    delay: 200,
    config: { tension: 280, friction: 60 }
  })

  const pricingTrail = useTrail(pricingTiers.length, {
    opacity: isVisible ? 1 : 0,
    transform: isVisible ? 'translateY(0px)' : 'translateY(50px)',
    delay: 400,
    config: { tension: 280, friction: 60 }
  })

  const getCurrentPrice = (tier) => {
    return billingCycle === 'monthly' ? tier.monthlyPrice : tier.annualPrice
  }

  const getSavings = (tier) => {
    const monthlyCost = tier.monthlyPrice * 12
    const annualCost = tier.annualPrice * 12
    return monthlyCost - annualCost
  }

  return (
    <section ref={sectionRef} className="pricing" id="pricing">
      <div className="container">
        <animated.div style={titleSpring} className="section-header">
          <h2>Transparent IT Service Pricing</h2>
          <p>Choose the perfect plan for your Oklahoma business</p>
        </animated.div>

        <animated.div style={toggleSpring} className="billing-toggle">
          <span className={billingCycle === 'monthly' ? 'active' : ''}>Monthly</span>
          <button 
            className={`toggle-switch ${billingCycle === 'annual' ? 'annual' : ''}`}
            onClick={() => setBillingCycle(billingCycle === 'monthly' ? 'annual' : 'monthly')}
          >
            <div className="toggle-slider"></div>
          </button>
          <span className={billingCycle === 'annual' ? 'active' : ''}>
            Annual <span className="savings-badge">Save up to $1,000</span>
          </span>
        </animated.div>

        <div className="pricing-grid">
          {pricingTrail.map((style, index) => {
            const tier = pricingTiers[index]
            const currentPrice = getCurrentPrice(tier)
            const savings = getSavings(tier)
            
            return (
              <animated.div 
                key={tier.id} 
                style={style} 
                className={`pricing-card ${tier.popular ? 'popular' : ''}`}
              >
                {tier.popular && <div className="popular-badge">Most Popular</div>}
                
                <div className="pricing-header">
                  <div className="tier-icon">{tier.icon}</div>
                  <h3>{tier.name}</h3>
                  <p className="tier-subtitle">{tier.subtitle}</p>
                  <div className="price-display">
                    <span className="price">${currentPrice}</span>
                    <span className="period">per user/month</span>
                  </div>
                  {billingCycle === 'annual' && savings > 0 && (
                    <div className="annual-savings">Save ${savings}/year</div>
                  )}
                  <div className="user-range">{tier.userRange}</div>
                </div>

                <div className="features-list">
                  <h4>What's Included:</h4>
                  <ul>
                    {tier.features.map((feature, idx) => (
                      <li key={idx} className="included">
                        <span className="check-icon">✓</span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                  
                  {tier.notIncluded.length > 0 && (
                    <>
                      <h4>Not Included:</h4>
                      <ul>
                        {tier.notIncluded.map((feature, idx) => (
                          <li key={idx} className="not-included">
                            <span className="x-icon">✗</span>
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </>
                  )}
                </div>

                <div className="pricing-footer">
                  <button className={`btn-pricing ${tier.popular ? 'btn-primary' : 'btn-secondary'}`}>
                    Get Started
                  </button>
                  <p className="pricing-note">No setup fees • Cancel anytime</p>
                </div>
              </animated.div>
            )
          })}
        </div>

        <div className="pricing-features-comparison">
          <h3>Need something custom?</h3>
          <p>Every Oklahoma business is unique. We offer customized solutions tailored to your specific needs, industry requirements, and budget.</p>
          <div className="custom-options">
            <div className="custom-option">
              <h4>🏥 Healthcare & HIPAA Compliance</h4>
              <p>Specialized solutions for medical practices and healthcare organizations</p>
            </div>
            <div className="custom-option">
              <h4>⚖️ Legal & Professional Services</h4>
              <p>Secure, compliant IT for law firms and professional service providers</p>
            </div>
            <div className="custom-option">
              <h4>🏭 Manufacturing & Industrial</h4>
              <p>Robust solutions for manufacturing and industrial operations</p>
            </div>
          </div>
          <button className="btn-primary">Request Custom Quote</button>
        </div>

        <div className="pricing-guarantee">
          <h3>Our Oklahoma Promise</h3>
          <div className="guarantee-items">
            <div className="guarantee-item">
              <span className="guarantee-icon">🛡️</span>
              <h4>99.9% Uptime Guarantee</h4>
              <p>We stand behind our service with a money-back guarantee</p>
            </div>
            <div className="guarantee-item">
              <span className="guarantee-icon">📞</span>
              <h4>Local Oklahoma Support</h4>
              <p>Real people, based in Oklahoma, who understand your business</p>
            </div>
            <div className="guarantee-item">
              <span className="guarantee-icon">⚡</span>
              <h4>Rapid Response Times</h4>
              <p>Critical issues resolved within 15 minutes, guaranteed</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Pricing
