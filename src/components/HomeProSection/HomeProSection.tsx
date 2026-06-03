import React from 'react';
import Image from 'next/image';
import styles from './HomeProSection.module.scss';

// Your designated asset file imports
import workerImg from '@/assets/images/worker.png'; 
import bgImg from '@/assets/images/bg.png'; // Handled directly from your assets folder

interface StepItem {
  number: string;
  title: string;
  description: string;
}

export default function HowItWorks(): React.JSX.Element {
  const steps: StepItem[] = [
    {
      number: '1.',
      title: 'Call us anytime 24/7',
      description: 'You can contact us directly, we will quickly put you in touch with our home care professionals who are ready anytime'
    },
    {
      number: '2.',
      title: 'Schedule Service',
      description: 'After connecting your call, our home care experts will answer your questions and provide flexible appointment times'
    },
    {
      number: '3.',
      title: 'Your request is completed',
      description: 'Once your technician arrives, he will diagnose the problem and provide an estimate. If you decide to continue, the technician will get to work'
    }
  ];

  return (
    <section className={styles.sectionWrapper}>
      <div className={styles.contentContainer}>
        
        {/* Left Side: Customized Cropped Image Panel with your exact bg.png passed in */}
        <div className={styles.imageColumn}>
          <div 
            className={styles.imageFrame} 
            style={{ '--bg-image': `url(${bgImg.src})` } as React.CSSProperties}
          >
            <Image 
              src={workerImg} 
              alt="HomePro Technician" 
              fill
              priority
              sizes="(max-width: 768px) 100vw, 50vw"
              className={styles.actualImage}
            />
            {/* Blue Verification Badge Overlay */}
            <div className={styles.badgeOverlay}>
              <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 2L14.4 4.5L17.8 3.9L18.8 7.1L22 8.5L20.8 11.7L22 15L18.8 16.4L17.8 19.6L14.4 19L12 21.5L9.6 19L6.2 19.6L5.2 16.4L2 15L3.2 11.7L2 8.5L5.2 7.1L6.2 3.9L9.6 4.5L12 2Z" fill="#15b2f5"/>
                <path d="M9 11.5L11 13.5L15 9.5" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
          </div>
        </div>

        {/* Right Side: Step Content Area */}
        <div className={styles.textColumn}>
          <h2 className={styles.mainTitle}>
            How HomePro <br /> works?
          </h2>

          <div className={styles.stepsList}>
            {steps.map((step, idx) => (
              <div key={idx} className={styles.stepRow}>
                <div className={styles.stepNumber}>{step.number}</div>
                <div className={styles.stepBody}>
                  <h3 className={styles.stepTitle}>{step.title}</h3>
                  <p className={styles.stepDescription}>{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}