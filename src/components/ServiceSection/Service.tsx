import React from 'react';
import Link from 'next/link';
import Image, { StaticImageData } from 'next/image'; 
import styles from './Service.module.scss';

import lock from '@/assets/images/lock.png';
import plumbing from '@/assets/images/plum.png';
import tree from '@/assets/images/tree.png';
import roof from '@/assets/images/roof.png';
import appliance from '@/assets/images/appliance.png';
import bathroom from '@/assets/images/path.png';
import mold from '@/assets/images/mold.png';

interface ServiceItem {
  id: number;
  title: string;
  description: string;
  imageSrc: StaticImageData | null; 
}

export default function OurServices(): React.JSX.Element {
  const services: ServiceItem[] = [
    {
      id: 1,
      title: 'Plumbing services',
      description: 'Drain pipe leaking, pipe clogged, replace the pipe line',
      imageSrc: plumbing
    },
    {
      id: 2,
      title: 'Roofing repair',
      description: 'Roof leaks, tile replacement, roof cleaning and maintenance',
      imageSrc: roof
    },
    {
      id: 3,
      title: 'Mold Removal',
      description: 'Removing and cleaning mildew, Restoration and Prevention',
      imageSrc: mold
    },
    {
      id: 4,
      title: 'Tree Trimming',
      description: 'Trimming and cleaning, Deadwood removal, Tree shaping',
      imageSrc: tree
    },
    {
      id: 5,
      title: 'Appliance Repair',
      description: 'repair of washing machines, refrigerators, Air conditioner, etc',
      imageSrc: appliance
    },
    {
      id: 6,
      title: 'Bathroom Remodeling',
      description: 'Design and Consulting, installation, Repairing, tile repair',
      imageSrc: bathroom
    },
    {
      id: 7,
      title: 'Locksmith',
      description: 'Lock Installation and Repair, Duplication, Lock Rekeying',
      imageSrc: lock
    },
  ];

  return (
    <section className={styles.servicesSection}>
      {/* Header Container */}
      <div className={styles.headerArea}>
        <h2 className={styles.sectionTitle}>Our Services</h2>
        <p className={styles.sectionSubtitle}>
          You have problems with leaking pipes, broken tiles, lost keys or <br />
          want to tidy up the trees around you, of course you need our help!
        </p>
      </div>

      {/* Responsive Grid Structure */}
      <div className={styles.servicesGrid}>
        {services.map((service) => (
          <div key={service.id} className={styles.serviceBox}>
            <div className={styles.iconContainer}>
              {service.imageSrc ? (
                <Image 
                  src={service.imageSrc} 
                  alt={service.title}
                  width={24}
                  height={24}
                  style={{ objectFit: 'contain' }}
                />
              ) : (
                
                <span style={{ fontSize: '0.8rem', color: '#fff' }}>Icon</span>
              )}
            </div>
            <h3 className={styles.serviceTitle}>{service.title}</h3>
            <p className={styles.serviceDescription}>{service.description}</p>
          </div>
        ))}

        <div className={styles.ctaCard}>
          <div className={styles.ctaContent}>
            <h4 className={styles.ctaTitle}>More service?</h4>
            <p className={styles.ctaText}>
              You can tell us what you need and we can help!
            </p>
            <Link href="/contact" className={styles.ctaButton}>
              Call Us Now
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}