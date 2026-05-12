import React from 'react';
import { useNavigate } from 'react-router';
import { HiOutlineArrowRight, HiHeart } from 'react-icons/hi';

const EmployeeOverview = () => {
  const navigate = useNavigate();

  const styles = {
    heroContainer: {
      padding: '100px 20px',
      textAlign: 'center',
      backgroundColor: '#f9fafb',
      fontFamily: '"Inter", system-ui, sans-serif',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center'
    },
    badge: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: '8px',
      backgroundColor: '#f0f7f7',
      padding: '8px 20px',
      borderRadius: '50px',
      fontSize: '0.9rem',
      fontWeight: '500',
      color: '#1a535c',
      border: '1px solid #e2e8f0',
      marginBottom: '40px'
    },
    heartIcon: {
      color: '#d95f33',
      fontSize: '1rem'
    },
    headline: {
      fontSize: '4.5rem',
      fontWeight: '800',
      lineHeight: '1.1',
      color: '#1a202c',
      maxWidth: '900px',
      margin: '0 auto 30px'
    },
    highlightText: {
      display: 'block',
      background: 'linear-gradient(to right, #d95f33, #e89b4d)',
      WebkitBackgroundClip: 'text',
      WebkitTextFillColor: 'transparent'
    },
    subtext: {
      fontSize: '1.25rem',
      color: '#718096',
      maxWidth: '700px',
      lineHeight: '1.6',
      marginBottom: '50px'
    },
    buttonGroup: {
      display: 'flex',
      gap: '20px',
      justifyContent: 'center'
    },
    primaryBtn: {
      backgroundColor: '#d95f33',
      color: '#fff',
      padding: '18px 36px',
      borderRadius: '16px',
      fontSize: '1.1rem',
      fontWeight: '600',
      border: 'none',
      cursor: 'pointer',
      display: 'flex',
      alignItems: 'center',
      gap: '10px',
      boxShadow: '0 10px 15px -3px rgba(217, 95, 51, 0.3)',
      transition: 'transform 0.2s ease'
    },
    secondaryBtn: {
      backgroundColor: '#fff',
      color: '#1a535c',
      padding: '18px 36px',
      borderRadius: '16px',
      fontSize: '1.1rem',
      fontWeight: '600',
      border: '1px solid #e2e8f0',
      cursor: 'pointer',
      transition: 'background-color 0.2s ease'
    }
  };

  return (
    <section style={styles.heroContainer}>
      {/* Badge from top of image */}
      <div style={styles.badge}>
        <HiHeart style={styles.heartIcon} />
        Fair-Chance Hiring Made Simple
      </div>

      {/* Main Headline */}
      <h1 style={styles.headline}>
        Hire Untapped Talent.
        <span style={styles.highlightText}>Build a Stronger Workforce.</span>
      </h1>

      {/* Supporting Text */}
      <p style={styles.subtext}>
        Connect with work-ready candidates referred by nonprofit and workforce 
        development partners. Pre-screened, trained, and supported — 
        so you hire with confidence.
      </p>

      {/* CTA Actions */}
      <div style={styles.buttonGroup}>
        <button 
          style={styles.primaryBtn}
          onClick={() => navigate('/get-started')}
          onMouseOver={(e) => e.currentTarget.style.transform = 'translateY(-2px)'}
          onMouseOut={(e) => e.currentTarget.style.transform = 'translateY(0)'}
        >
          Get Started Free <HiOutlineArrowRight />
        </button>
        
        <button 
          style={styles.secondaryBtn}
          onClick={() => navigate('/demo')}
          onMouseOver={(e) => e.currentTarget.style.backgroundColor = '#f8fafc'}
          onMouseOut={(e) => e.currentTarget.style.backgroundColor = '#fff'}
        >
          Schedule a Demo
        </button>
      </div>
    </section>
  );
};

export default EmployeeOverview;