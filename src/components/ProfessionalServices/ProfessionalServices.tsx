import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import styles from './ProfessionalServices.module.scss';
import serviceImage from '@/assets/images/service.jpg'

interface ServiceFeature {
  id: number;
  label: string;
}

export default function ProfessionalServices(): React.JSX.Element {
  const features: ServiceFeature[] = [
    { id: 1, label: 'Repair and Installation' },
    { id: 2, label: 'Plumbing' },
    { id: 3, label: 'Maintenance' },
    { id: 4, label: 'Budget-friendly' },
    { id: 5, label: 'Home Security Services' },
    { id: 6, label: 'Eco-friendly solutions' },
  ];

  return (
    <section className={styles.sectionContainer}>
      <div className={styles.gridContainer}>
        
        {/* --- LEFT CONTENT COLUMN --- */}
        <div className={styles.contentColumn}>
          <h2 className={styles.heading}>
            Professional for your<br />home services
          </h2>
          
          <p className={styles.description}>
            You need help for home care? We are home care professionals focused in the US region. 
            We provide several services that support home services
          </p>

          {/* Features Dual Matrix Grid */}
          <div className={styles.featuresGrid}>
            {features.map((feature) => (
              <div key={feature.id} className={styles.featureItem}>
                <svg className={styles.checkIcon} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
                <span>{feature.label}</span>
              </div>
            ))}
          </div>

          {/* Bottom Alert Badge Container */}
          <div className={styles.alertNoticeBar}>
            <p>
              We already 24 hours fast services to help you.<br />
              You can contact us at <Link href="tel:8886175894" className={styles.phoneLink}>(888) 617-5894</Link>
            </p>
          </div>
        </div>

        {/* --- RIGHT IMAGE COLUMN WITH HOUSE CLIP-PATH --- */}
        <div className={styles.imageColumn}>
          <div className={styles.houseMaskWrapper}>
            <Image 
              src={serviceImage}
              alt="Roofing service professionals working" 
              fill
              className={styles.backgroundImage}
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
        </div>

      </div>
    </section>
  );
}