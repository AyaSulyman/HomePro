import React from 'react';
import Image, { StaticImageData } from 'next/image';
import styles from './FeaturesSection.module.scss';

import satisfactionIcon from '@/assets/images/sat.png';
import freeQuotesIcon from '@/assets/images/quote.png';
import localProIcon from '@/assets/images/local.png';
import fastServiceIcon from '@/assets/images/hour.png';
import flexibleIcon from '@/assets/images/appo.png';
import commitmentIcon from '@/assets/images/commitment.png';

interface FeatureDetail {
  id: number;
  title: string;
  description: string;
  iconSrc: StaticImageData;
}

export default function FeaturesSection(): React.JSX.Element {
  const featureList: FeatureDetail[] = [
    {
      id: 1,
      title: 'Satisfaction Guarantee',
      description: "you don't need to worry about scams or our performance results. our company has been verified and strives for optimal results",
      iconSrc: satisfactionIcon,
    },
    {
      id: 2,
      title: 'Free Quotes',
      description: 'Get personalized cost estimates without any obligation. Experience transparency and peace of mind as you explore our service.',
      iconSrc: freeQuotesIcon,
    },
    {
      id: 3,
      title: 'Local Professionals',
      description: 'Our services cover the Nationwide, US area, including urban, suburban, and rural locations for both long and short term maintenance',
      iconSrc: localProIcon,
    },
    {
      id: 4,
      title: 'Fast 24-Hour Service',
      description: 'need fast handling for repairs to drains, leaks or something else? Our experts are available anytime to help you solve the problem',
      iconSrc: fastServiceIcon,
    },
    {
      id: 5,
      title: 'Flexible Appointments',
      description: 'We offer convenient appointment times that can accommodate your busy schedule, day or night, 7 days a week.',
      iconSrc: flexibleIcon,
    },
    {
      id: 6,
      title: '100% Commitment-Free',
      description: 'You are free to ask us about the problems you are facing. We offer a no-commitment approach to put your mind at ease',
      iconSrc: commitmentIcon,
    },
  ];

  return (
    <section className={styles.wrapper}>
      <div className={styles.container}>
        
        {/* Top Header Grid Section */}
        <div className={styles.headerGrid}>
          <h2 className={styles.mainHeading}>
            Fast, Friendly, and <br /> Satisfaction Guarantee
          </h2>
          <p className={styles.topDescription}>
            No matter how big or small your work is, whether it's for the interior or 
            exterior of your home, we are ready to serve and help you solve your 
            home problems.
          </p>
        </div>

        {/* Bottom Features Matrix */}
        <div className={styles.featuresGrid}>
          {featureList.map((item) => (
            <div key={item.id} className={styles.featureCard}>
              <div className={styles.iconWrapper}>
                <Image 
                  src={item.iconSrc} 
                  alt={item.title} 
                  width={48} 
                  height={48}
                  className={styles.iconImage}
                />
              </div>
              <div className={styles.textContent}>
                <h3 className={item.id % 2 === 0 ? styles.titleRight : styles.titleLeft}>
                  {item.title}
                </h3>
                <p className={styles.featureDescription}>
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* REUSABLE VECTOR BOUNDARY MASK FOR ROUNDED CORNER NOTCHES */}
      <svg width="0" height="0" style={{ position: 'absolute', pointerEvents: 'none' }}>
        <defs>
          <clipPath id="smooth-notch-mask" clipPathUnits="objectBoundingBox">
            <path d="
              M 0.02,0 
              L 0.98,0 
              Q 1,0 1,0.02 
              L 1,0.15 
              Q 1,0.165 0.985,0.165 
              L 0.985,0.165 
              Q 0.98,0.165 0.98,0.18 
              L 0.98,0.82 
              Q 0.98,0.835 0.985,0.835 
              L 0.985,0.835 
              Q 1,0.835 1,0.85 
              L 1,0.98 
              Q 1,1 0.98,1 
              L 0.02,1 
              Q 0,1 0,0.98 
              L 0,0.85 
              Q 0,0.835 0.015,0.835 
              L 0.015,0.835 
              Q 0.02,0.835 0.02,0.82 
              L 0.02,0.18 
              Q 0.02,0.165 0.015,0.165 
              L 0.015,0.165 
              Q 0,0.165 0,0.15 
              L 0,0.02 
              Q 0,0 0.02,0 Z
            " />
          </clipPath>
        </defs>
      </svg>
    </section>
  );
}