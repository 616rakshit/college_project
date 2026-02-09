import React, { useState } from 'react';
import { SITE_DATA } from '../data/mock';
import { Link } from 'react-router-dom';
import { Check } from 'lucide-react';

const Membership = () => {
  const [selectedPlan, setSelectedPlan] = useState(null);

  return (
    <div style={styles.page}>
      {/* Hero Section */}
      <section style={styles.hero}>
        <div style={styles.container}>
          <h1 className="heading-1" style={styles.pageTitle}>
            MEMBERSHIP PLANS
          </h1>
          <p className="body-large" style={styles.heroText}>
            Choose the plan that fits your fitness journey
          </p>
        </div>
      </section>

      {/* Pricing Section */}
      <section style={styles.pricingSection}>
        <div style={styles.container}>
          <div style={styles.plansGrid}>
            {SITE_DATA.membershipPlans.map((plan) => (
              <div
                key={plan.id}
                style={{
                  ...styles.planCard,
                  ...(plan.popular ? styles.planCardPopular : {}),
                  ...(selectedPlan === plan.id ? styles.planCardSelected : {})
                }}
                onClick={() => setSelectedPlan(plan.id)}
              >
                {plan.popular && (
                  <div style={styles.popularBadge}>MOST POPULAR</div>
                )}
                
                <div style={styles.planHeader}>
                  <h2 className="heading-3" style={styles.planName}>
                    {plan.name}
                  </h2>
                  <div style={styles.planPricing}>
                    <span style={styles.priceAmount}>{plan.price}</span>
                    <span style={styles.priceDuration}>/{plan.duration}</span>
                  </div>
                </div>

                <ul style={styles.featuresList}>
                  {plan.features.map((feature, idx) => (
                    <li key={idx} style={styles.featureItem}>
                      <Check size={20} color="#d9fb06" style={styles.checkIcon} />
                      <span style={styles.featureText}>{feature}</span>
                    </li>
                  ))}
                </ul>

                <Link
                  to="/contact"
                  className={plan.popular ? "btn-primary" : "btn-secondary"}
                  style={{ width: '100%' }}
                >
                  ENQUIRE NOW
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section style={styles.benefitsSection}>
        <div style={styles.container}>
          <h2 className="heading-2" style={styles.sectionTitle}>
            ALL MEMBERSHIPS INCLUDE
          </h2>
          <div style={styles.benefitsGrid}>
            <div style={styles.benefitCard}>
              <h3 className="heading-4" style={styles.benefitTitle}>
                24/7 ACCESS
              </h3>
              <p className="body-small" style={styles.benefitText}>
                Work out on your schedule with round-the-clock gym access
              </p>
            </div>
            <div style={styles.benefitCard}>
              <h3 className="heading-4" style={styles.benefitTitle}>
                GROUP CLASSES
              </h3>
              <p className="body-small" style={styles.benefitText}>
                Join unlimited group fitness classes included with all plans
              </p>
            </div>
            <div style={styles.benefitCard}>
              <h3 className="heading-4" style={styles.benefitTitle}>
                FREE WIFI
              </h3>
              <p className="body-small" style={styles.benefitText}>
                Stay connected with high-speed internet throughout the facility
              </p>
            </div>
            <div style={styles.benefitCard}>
              <h3 className="heading-4" style={styles.benefitTitle}>
                PARKING
              </h3>
              <p className="body-small" style={styles.benefitText}>
                Complimentary parking for all members
              </p>
            </div>
            <div style={styles.benefitCard}>
              <h3 className="heading-4" style={styles.benefitTitle}>
                LOCKERS
              </h3>
              <p className="body-small" style={styles.benefitText}>
                Secure storage for your belongings during workouts
              </p>
            </div>
            <div style={styles.benefitCard}>
              <h3 className="heading-4" style={styles.benefitTitle}>
                SHOWERS
              </h3>
              <p className="body-small" style={styles.benefitText}>
                Clean, modern shower facilities with complimentary towels
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section style={styles.faqSection}>
        <div style={styles.container}>
          <h2 className="heading-2" style={styles.sectionTitle}>
            FREQUENTLY ASKED QUESTIONS
          </h2>
          <div style={styles.faqGrid}>
            <div style={styles.faqItem}>
              <h3 className="heading-5" style={styles.faqQuestion}>
                Can I freeze my membership?
              </h3>
              <p className="body-small" style={styles.faqAnswer}>
                Yes, you can freeze your membership for up to 2 months per year with advance notice.
              </p>
            </div>
            <div style={styles.faqItem}>
              <h3 className="heading-5" style={styles.faqQuestion}>
                Is there a joining fee?
              </h3>
              <p className="body-small" style={styles.faqAnswer}>
                No joining fees! Just pay for your chosen membership plan and start immediately.
              </p>
            </div>
            <div style={styles.faqItem}>
              <h3 className="heading-5" style={styles.faqQuestion}>
                Can I upgrade my plan?
              </h3>
              <p className="body-small" style={styles.faqAnswer}>
                Absolutely! You can upgrade anytime and pay only the difference.
              </p>
            </div>
            <div style={styles.faqItem}>
              <h3 className="heading-5" style={styles.faqQuestion}>
                Do you offer student discounts?
              </h3>
              <p className="body-small" style={styles.faqAnswer}>
                Yes, students get 15% off with valid student ID. Contact us for details.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

const styles = {
  page: {
    minHeight: '100vh'
  },
  hero: {
    padding: '120px 0 80px',
    backgroundColor: '#1a1c1b',
    textAlign: 'center'
  },
  container: {
    maxWidth: '1400px',
    margin: '0 auto',
    padding: '0 40px'
  },
  pageTitle: {
    marginBottom: '24px'
  },
  heroText: {
    color: '#888680',
    maxWidth: '700px',
    margin: '0 auto'
  },
  pricingSection: {
    padding: '96px 0',
    backgroundColor: '#302f2c'
  },
  plansGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
    gap: '40px',
    alignItems: 'stretch'
  },
  planCard: {
    backgroundColor: '#1a1c1b',
    padding: '48px 40px',
    borderRadius: '12px',
    border: '2px solid rgba(63, 72, 22, 0.5)',
    position: 'relative',
    transition: 'transform 0.3s ease, border-color 0.3s ease',
    cursor: 'pointer',
    display: 'flex',
    flexDirection: 'column'
  },
  planCardPopular: {
    borderColor: '#d9fb06',
    transform: 'scale(1.05)'
  },
  planCardSelected: {
    borderColor: '#d9fb06',
    backgroundColor: '#302f2c'
  },
  popularBadge: {
    position: 'absolute',
    top: '-16px',
    left: '50%',
    transform: 'translateX(-50%)',
    backgroundColor: '#d9fb06',
    color: '#1a1c1b',
    padding: '6px 20px',
    borderRadius: '20px',
    fontSize: '0.75rem',
    fontWeight: 700,
    letterSpacing: '0.1em'
  },
  planHeader: {
    marginBottom: '32px'
  },
  planName: {
    marginBottom: '16px',
    color: '#d9fb06'
  },
  planPricing: {
    display: 'flex',
    alignItems: 'baseline',
    gap: '8px'
  },
  priceAmount: {
    fontSize: '3.5rem',
    fontWeight: 900,
    color: '#d9fb06',
    lineHeight: 1
  },
  priceDuration: {
    fontSize: '1rem',
    color: '#888680'
  },
  featuresList: {
    listStyle: 'none',
    marginBottom: '40px',
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    gap: '16px'
  },
  featureItem: {
    display: 'flex',
    alignItems: 'flex-start',
    gap: '12px'
  },
  checkIcon: {
    flexShrink: 0,
    marginTop: '2px'
  },
  featureText: {
    color: '#dfddd6',
    fontSize: '1rem',
    lineHeight: 1.5
  },
  benefitsSection: {
    padding: '96px 0',
    backgroundColor: '#1a1c1b'
  },
  sectionTitle: {
    textAlign: 'center',
    marginBottom: '60px',
    color: '#d9fb06'
  },
  benefitsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
    gap: '32px'
  },
  benefitCard: {
    padding: '32px',
    backgroundColor: '#302f2c',
    borderRadius: '8px',
    border: '1px solid rgba(63, 72, 22, 0.5)',
    transition: 'transform 0.3s ease, background-color 0.3s ease'
  },
  benefitTitle: {
    marginBottom: '12px',
    color: '#d9fb06'
  },
  benefitText: {
    color: '#888680',
    lineHeight: 1.6
  },
  faqSection: {
    padding: '96px 0',
    backgroundColor: '#302f2c'
  },
  faqGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))',
    gap: '32px'
  },
  faqItem: {
    padding: '32px',
    backgroundColor: '#1a1c1b',
    borderRadius: '8px',
    border: '1px solid rgba(63, 72, 22, 0.5)'
  },
  faqQuestion: {
    marginBottom: '16px',
    color: '#d9fb06'
  },
  faqAnswer: {
    color: '#888680',
    lineHeight: 1.6
  }
};

// Hover effects
if (typeof document !== 'undefined') {
  const hoverStyles = `
    @media (min-width: 769px) {
      .plan-card:hover {
        transform: scale(1.05);
        border-color: #d9fb06;
      }
      .benefit-card:hover {
        transform: translateY(-8px);
        background-color: #3f4816;
      }
    }
    @media (max-width: 768px) {
      .plans-grid {
        grid-template-columns: 1fr !important;
      }
      .faq-grid {
        grid-template-columns: 1fr !important;
      }
    }
  `;
  const styleSheet = document.createElement('style');
  styleSheet.textContent = hoverStyles;
  document.head.appendChild(styleSheet);
}

// Apply classes
if (typeof document !== 'undefined') {
  setTimeout(() => {
    document.querySelectorAll('[style*="planCard"]').forEach(el => el.classList.add('plan-card'));
    document.querySelectorAll('[style*="benefitCard"]').forEach(el => el.classList.add('benefit-card'));
    document.querySelectorAll('[style*="plansGrid"]').forEach(el => el.classList.add('plans-grid'));
    document.querySelectorAll('[style*="faqGrid"]').forEach(el => el.classList.add('faq-grid'));
  }, 100);
}

export default Membership;
