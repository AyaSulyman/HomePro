import React from 'react';
import Image from 'next/image';
import styles from './Hero.module.scss';
import satisfactionImg from '@/assets/images/satisfaction.png';
import appointmentImg from '@/assets/images/appoinment.png';
import rightImage from '@/assets/images/worker-right.jpg';
import leftImage from '@/assets/images/worker-left.jpg';

export default function HomeHero() {
  return (
    <section className={styles.heroContainer}>
      {/* Left Image Panel */}
      <div className={styles.imageWrapper}>
        <Image 
          src={rightImage}
          alt="Home repair fix door" 
          width={250} 
          height={450} 
          priority
        />
      </div>

      {/* Main Center Content */}
      <div className={styles.centerContent}>
        <p className={styles.topTags}>Maintenances &bull; Repairs &bull; Improvements</p>
        
        <h1 className={styles.mainHeading}>
          Need improvement <br /> or repair your home? <br /> we can help!
        </h1>

        <div className={styles.trustBadges}>
          <span>✓ Free Quotes</span>
          <span>✓ 100% Commitment-Free</span>
        </div>

        <button className={styles.ctaButton}>
          Call Us Now
          <span className={styles.iconCircle}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
              <path d="M20 15.5c-1.2 0-2.4-.2-3.6-.6-.3-.1-.7 0-1 .2l-2.2 2.2c-2.8-1.4-5.1-3.8-6.6-6.6l2.2-2.2c.3-.3.4-.7.2-1-.3-1.1-.5-2.3-.5-3.5 0-.6-.4-1-1-1H4c-.6 0-1 .4-1 1 0 9.4 7.6 17 17 17 .6 0 1-.4 1-1v-3.5c0-.6-.4-1-1-1z"/>
            </svg>
          </span>
        </button>

        {/* Footer Features Row */}
        <div className={styles.bottomFeatures}>
          <div className={styles.featureItem}>
            <div className={styles.featureIcon}>
              {/* Changed to satisfactionImg */}
              <Image 
                src={satisfactionImg} 
                alt="Satisfaction Guarantee" 
                width={24} 
                height={24} 
              />
            </div>
            <div className={styles.featureText}>
              <strong>Satisfaction</strong>
              <span>Guarantee</span>
            </div>
          </div>

          <div className={styles.featureItem}>
            <div className={styles.featureIcon}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
            </div>
            <div className={styles.featureText}>
              <strong>24H</strong>
              <span>Availability</span>
            </div>
          </div>

          <div className={styles.featureItem}>
            <div className={styles.featureIcon}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
            </div>
            <div className={styles.featureText}>
              <strong>Local US</strong>
              <span>Professional</span>
            </div>
          </div>

          <div className={styles.featureItem}>
            <div className={styles.featureIcon}>
              {/* Changed to appointmentImg */}
              <Image 
                src={appointmentImg} 
                alt="Flexible Appointments" 
                width={24} 
                height={24} 
              />
            </div>
            <div className={styles.featureText}>
              <strong>Flexible</strong>
              <span>Appointments</span>
            </div>
          </div>
        </div>
      </div>

      {/* Right Image Panel */}
      <div className={styles.imageWrapper}>
        <Image 
          src={leftImage}
          alt="Plumber fixing toilet" 
          width={250} 
          height={450} 
          priority
        />
      </div>
    </section>
  );
}