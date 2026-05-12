import React from 'react';
import { MemoryRouter as Router } from 'react-router';
import { HiCheckCircle, HiOutlineClock, HiOutlinePresentationChartBar, HiOutlineUsers } from 'react-icons/hi';

const ReasonHero = () => {
  // Stats data from image_ae5422.png
  const stats = [
    { value: "20+", label: "Hours saved monthly per staff member", icon: <HiOutlineClock /> },
    { value: "40%", label: "Faster reporting speed", icon: <HiOutlinePresentationChartBar /> },
    { value: "3x", label: "More clients served without adding staff", icon: <HiOutlineUsers /> },
  ];

  // List data from the new hero image
  const journeyFeatures = [
    "Intake forms and assessments",
    "Service plans and goals",
    "Progress notes and case notes",
    "Referrals and external services"
  ];

  const styles = {
    section: { padding: '80px 20px', maxWidth: '1200px', margin: '0 auto', fontFamily: '"Inter", sans-serif' },
    heroFlex: { display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '60px', marginBottom: '100px' },
    contentSide: { flex: '1', minWidth: '320px' },
    imageSide: { flex: '1', minWidth: '320px' },
    title: { fontSize: '3rem', fontWeight: '800', color: '#1a202c', lineHeight: '1.1', marginBottom: '24px' },
    description: { fontSize: '1.15rem', color: '#4a5568', lineHeight: '1.6', marginBottom: '32px' },
    list: { listStyle: 'none', padding: 0 },
    listItem: { display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px', fontSize: '1.1rem', color: '#2d3748', fontWeight: '500' },
    checkIcon: { color: '#1a535c', fontSize: '1.5rem' },
    heroImage: { width: '100%', borderRadius: '24px', boxShadow: '0 20px 40px rgba(0,0,0,0.1)' },
    statsGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '24px' },
    statCard: { padding: '40px 20px', textAlign: 'center', borderRadius: '16px', border: '1px solid #edf2f7', background: '#fff' },
    statValue: { fontSize: '2.5rem', fontWeight: 'bold', color: '#1a535c', marginBottom: '8px' },
    statLabel: { color: '#718096', fontSize: '0.95rem', lineHeight: '1.4' }
  };

  return (
    <div style={styles.section}>
      {/* Hero Section */}
      <div style={styles.heroFlex}>
        <div style={styles.contentSide}>
          <h1 style={styles.title}>Track Every Client's Journey</h1>
          <p style={styles.description}>
            From intake to successful exit, keep a complete record of every service, interaction, and milestone. 
            Your team always knows where each client stands and what they need next.
          </p>
          <ul style={styles.list}>
            {journeyFeatures.map((item, index) => (
              <li key={index} style={styles.listItem}>
                <HiCheckCircle style={styles.checkIcon} /> {item}
              </li>
            ))}
          </ul>
        </div>
        
        <div style={styles.imageSide}>
          <img 
            src="https://images.unsplash.com/photo-1581092921461-eab62e92c731?auto=format&fit=crop&q=80&w=800" 
            alt="Tablet showing client tracking software" 
            style={styles.heroImage} 
          />
        </div>
      </div>

      {/* Impact Stats from image_ae5422.png */}
      <div style={styles.statsGrid}>
        {stats.map((stat, index) => (
          <div key={index} style={styles.statCard}>
            <div style={styles.statValue}>{stat.value}</div>
            <p style={styles.statLabel}>{stat.label}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ReasonHero;