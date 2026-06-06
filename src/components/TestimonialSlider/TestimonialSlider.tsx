"use client";

import React, { useState } from 'react';
import Image, { StaticImageData } from 'next/image';
import styles from './TestimonialSlider.module.scss';
import imageLogo from '@/assets/images/imagelogo.png';
import imageLogo2 from '@/assets/images/images.png';

interface Testimonial {
  id: number;
  text: string;
  author: string;
  avatar: StaticImageData; 
  rating: number;
  platformLogo: StaticImageData; 
  platformAlt: string;
}

const testimonialsData: Testimonial[] = [
  {
    id: 1,
    text: "Roof repairs can be a real headache, but HomePro makes it easy! Their roofing team turned my leaky roof into a stockade. With their craftsmanship and the best materials, my house is now ready to weather any storm.",
    author: "Kende Attila",
    avatar: imageLogo2, 
    rating: 4,
    platformLogo: imageLogo,
    platformAlt: "Trustpilot"
  },
  {
    id: 2,
    text: "Excellent customer service and top-tier execution. The communication was seamless from start to finish, and the final inspection left no room for complaints. Highly recommend them for any exterior home work.",
    author: "Alex Morgan",
    avatar: imageLogo2, 
    rating: 5,
    platformLogo: imageLogo,
    platformAlt: "Trustpilot"
  }
];

export default function TestimonialSlider() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? testimonialsData.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === testimonialsData.length - 1 ? 0 : prev + 1));
  };

  const currentTestimonial = testimonialsData[currentIndex];

  return (
    <section className={styles.container}>
      <h2 className={styles.heading}>
        Here our original reviews <br /> from trusted platform
      </h2>

      <div className={styles.sliderWrapper}>
        {/* Desktop Only Navigation Left Arrow */}
        <button 
          onClick={handlePrev} 
          className={`${styles.navButton} ${styles.prev} ${styles.desktopNav}`}
          aria-label="Previous review"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <line x1="19" y1="12" x2="5" y2="12"></line>
            <polyline points="12 19 5 12 12 5"></polyline>
          </svg>
        </button>

        {/* Active Content Area */}
        <div className={styles.contentCard}>
          <div className={styles.platformLogo}>
            <Image 
              src={currentTestimonial.platformLogo} 
              alt={currentTestimonial.platformAlt}
              width={120} 
              height={30}
              priority
            />
          </div>

          <p className={styles.testimonialText}>
            “{currentTestimonial.text}”
          </p>

          <div className={styles.authorSection}>
            <div className={styles.avatarWrapper}>
              <Image 
                src={currentTestimonial.avatar} 
                alt={currentTestimonial.author}
                width={56}
                height={56}
                className={styles.avatar}
              />
            </div>
            
            <h4 className={styles.authorName}>{currentTestimonial.author}</h4>
            
            {/* Stars Generation */}
            <div className={styles.starsRow}>
              {[...Array(5)].map((_, index) => (
                <svg 
                  key={index} 
                  className={`${styles.star} ${index < currentTestimonial.rating ? styles.filled : styles.empty}`}
                  viewBox="0 0 24 24" 
                  fill="currentColor"
                >
                  <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/>
                </svg>
              ))}
            </div>
          </div>
        </div>

        {/* Desktop Only Navigation Right Arrow */}
        <button 
          onClick={handleNext} 
          className={`${styles.navButton} ${styles.next} ${styles.desktopNav}`}
          aria-label="Next review"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <line x1="5" y1="12" x2="19" y2="12"></line>
            <polyline points="12 5 19 12 12 19"></polyline>
          </svg>
        </button>
      </div>

      {/* Unified Mobile + Desktop Pagination Wrapper Container */}
      <div className={styles.controlsBar}>
        {/* Mobile Left Action Button */}
        <button 
          onClick={handlePrev} 
          className={`${styles.navButton} ${styles.prev} ${styles.mobileNav}`}
          aria-label="Previous review mobile"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <line x1="19" y1="12" x2="5" y2="12"></line>
            <polyline points="12 19 5 12 12 5"></polyline>
          </svg>
        </button>

        {/* Centered Pagination Indicators */}
        <div className={styles.pagination}>
          {testimonialsData.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={`${styles.dot} ${index === currentIndex ? styles.activeDot : ''}`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>

        {/* Mobile Right Action Button */}
        <button 
          onClick={handleNext} 
          className={`${styles.navButton} ${styles.next} ${styles.mobileNav}`}
          aria-label="Next review mobile"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <line x1="5" y1="12" x2="19" y2="12"></line>
            <polyline points="12 5 19 12 12 19"></polyline>
          </svg>
        </button>
      </div>
    </section>
  );
}