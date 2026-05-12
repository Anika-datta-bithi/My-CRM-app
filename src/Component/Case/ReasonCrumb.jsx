import React from 'react';
import { useNavigate } from 'react-router';
import { 
  HiCheckCircle, 
  HiOutlineArrowRight, 
  HiOutlineClock, 
  HiOutlinePresentationChartBar, 
  HiOutlineUsers 
} from 'react-icons/hi';

const ReasonCrumb = () => {
  const navigate = useNavigate();

  const journeyFeatures = [
    "Intake forms and assessments",
    "Service plans and goals",
    "Progress notes and case notes",
    "Referrals and external services"
  ];

  const stats = [
    { value: "20+", label: "Hours saved monthly per staff member" },
    { value: "40%", label: "Faster reporting speed" },
    { value: "3x", label: "More clients served without adding staff" }
  ];

  const styles = {
    wrapper: { 
      maxWidth: '1200px', 
      margin: '0 auto', 
      padding: '80px 20px', 
      fontFamily: '"Inter", system-ui, sans-serif' 
    },
    // Section referencing image_ae4d01.jpg
    heroSection: { 
      display: 'flex', 
      flexWrap: 'wrap', 
      alignItems: 'center', 
      gap: '60px', 
      marginBottom: '100px' 
    },
    contentSide: { flex: '1', minWidth: '320px' },
    imageSide: { flex: '1', minWidth: '320px' },
    title: { 
      fontSize: '3rem', 
      fontWeight: '800', 
      color: '#1a202c', 
      lineHeight: '1.1', 
      marginBottom: '24px' 
    },
    description: { 
      fontSize: '1.15rem', 
      color: '#4a5568', 
      lineHeight: '1.6', 
      marginBottom: '32px' 
    },
    featureList: { listStyle: 'none', padding: 0 },
    featureItem: { 
      display: 'flex', 
      alignItems: 'center', 
      gap: '12px', 
      marginBottom: '16px', 
      fontSize: '1.1rem', 
      color: '#2d3748', 
      fontWeight: '500' 
    },
    heroImage: { 
      width: '100%', 
      borderRadius: '24px', 
      boxShadow: '0 20px 40px rgba(0,0,0,0.1)' 
    },
    
    // Stats Grid referencing image_ae5422.png
    statsGrid: { 
      display: 'grid', 
      gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', 
      gap: '24px', 
      marginBottom: '100px' 
    },
    statCard: { 
      padding: '40px 20px', 
      textAlign: 'center', 
      borderRadius: '16px', 
      border: '1px solid #edf2f7', 
      background: '#fff' 
    },
    statValue: { 
      fontSize: '2.5rem', 
      fontWeight: 'bold', 
      color: '#1a535c', 
      marginBottom: '8px' 
    },
    statLabel: { color: '#718096', fontSize: '0.95rem' },

    // CTA Banner referencing image_ae3a15.png
    ctaContainer: {
      backgroundColor: '#3a6d7a',
      borderRadius: '24px',
      padding: '60px 40px',
      textAlign: 'center',
      color: '#ffffff',
      boxShadow: '0 20px 40px rgba(0,0,0,0.15)'
    },
    ctaHeading: { fontSize: '2.25rem', fontWeight: 'bold', marginBottom: '16px' },
    ctaText: { fontSize: '1.1rem', opacity: '0.9', marginBottom: '32px', maxWidth: '600px', margin: '0 auto 32px' },
    ctaBtn: {
      backgroundColor: '#d95f33',
      color: '#fff',
      padding: '16px 32px',
      borderRadius: '12px',
      fontSize: '1.1rem',
      fontWeight: '600',
      border: 'none',
      cursor: 'pointer',
      display: 'inline-flex',
      alignItems: 'center',
      gap: '10px',
      transition: 'all 0.2s ease'
    }
  };

  return (
    <div style={styles.wrapper}>
      {/* Visual Journey Section */}
      <section style={styles.heroSection}>
        <div style={styles.contentSide}>
          <h1 style={styles.title}>Track Every Client's Journey</h1>
          <p style={styles.description}>
            From intake to successful exit, keep a complete record of every service, interaction, and milestone. 
            Your team always knows where each client stands and what they need next.
          </p>
          <ul style={styles.featureList}>
            {journeyFeatures.map((feature, idx) => (
              <li key={idx} style={styles.featureItem}>
                <HiCheckCircle style={{ color: '#1a535c', fontSize: '1.5rem' }} />
                {feature}
              </li>
            ))}
          </ul>
        </div>
        <div style={styles.imageSide}>
          <img 
            src="image_ae4d01.jpg" 
            alt="Software tracking on tablet" 
            style={styles.heroImage} 
          />
        </div>
      </section>

      {/* Numerical Impact Section */}
      <section style={styles.statsGrid}>
        {stats.map((stat, idx) => (
          <div key={idx} style={styles.statCard}>
            <div style={styles.statValue}>{stat.value}</div>
            <div style={styles.statLabel}>{stat.label}</div>
          </div>
        ))}
      </section>

      {/* Final Conversion Section */}
      <section style={styles.ctaContainer}>
        <h2 style={styles.ctaHeading}>Ready to Transform Your Case Management?</h2>
        <p style={styles.ctaText}>
          Join 400+ professionals using Untapped to save time, improve outcomes, and prove their impact.
        </p>
        <button 
          style={styles.ctaBtn}
          onClick={() => navigate('/book-demo')}
          onMouseOver={(e) => e.currentTarget.style.backgroundColor = '#c44d28'}
          onMouseOut={(e) => e.currentTarget.style.backgroundColor = '#d95f33'}
        >
          Book a Demo <HiOutlineArrowRight />
        </button>
      </section>
    </div>
  );
};

export default ReasonCrumb;