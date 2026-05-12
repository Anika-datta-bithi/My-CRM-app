import React from 'react';
import { MemoryRouter as Router } from 'react-router';
import * as Icons from 'react-icons/hi';
import data from '../../../public/ImpactData.json';

const EcosystemOverview = () => {
  const { title, subtitle, sectors } = data.useCases;

  const styles = {
    section: {
      padding: '80px 20px',
      backgroundColor: '#f9fafb',
      fontFamily: '"Inter", sans-serif',
      textAlign: 'center'
    },
    header: {
      marginBottom: '60px'
    },
    title: {
      fontSize: '2.5rem',
      fontWeight: '700',
      color: '#1a202c',
      marginBottom: '16px'
    },
    subtitle: {
      fontSize: '1.1rem',
      color: '#718096',
      maxWidth: '700px',
      margin: '0 auto',
      lineHeight: '1.5'
    },
    grid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
      gap: '24px',
      maxWidth: '1200px',
      margin: '0 auto'
    },
    card: {
      backgroundColor: '#ffffff',
      border: '1px solid #edf2f7',
      borderRadius: '16px',
      padding: '40px',
      textAlign: 'left',
      transition: 'transform 0.2s ease, box-shadow 0.2s ease',
      cursor: 'default'
    },
    iconWrapper: {
      width: '48px',
      height: '48px',
      backgroundColor: '#f0f7f7', // Light teal tint
      borderRadius: '12px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      marginBottom: '24px',
      color: '#1a535c' // Brand teal from image_ae5426.png
    },
    cardTitle: {
      fontSize: '1.25rem',
      fontWeight: '700',
      color: '#2d3748',
      marginBottom: '12px'
    },
    cardDescription: {
      fontSize: '1rem',
      color: '#718096',
      lineHeight: '1.6'
    }
  };

  return (
    <section style={styles.section}>
      <header style={styles.header}>
        {/* Title from image_ae451f.png */}
        <h2 style={styles.title}>{title}</h2>
        <p style={styles.subtitle}>{subtitle}</p>
      </header>

      <div style={styles.grid}>
        {sectors.map((sector) => {
          const IconComponent = Icons[sector.icon] || Icons.HiOutlineCube;
          return (
            <div key={sector.id} style={styles.card} className="ecosystem-card">
              <div style={styles.iconWrapper}>
                <IconComponent size={24} />
              </div>
              <h3 style={styles.cardTitle}>{sector.title}</h3>
              <p style={styles.cardDescription}>{sector.description}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default EcosystemOverview;