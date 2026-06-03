"use client";

import React, { FormEvent, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import styles from './FooterSection.module.scss';
import houseOverlay from '@/assets/images/home.png';
import manPointing from '@/assets/images/men.png';
import homeIcon from '@/assets/images/homeIcon.png';

export default function FooterSection(): React.JSX.Element {
  const [email, setEmail] = useState('');

  const handleSubscribe = (e: FormEvent) => {
    e.preventDefault();
    console.log('Subscribed:', email);
    setEmail('');
  };

  return (
    <div className={styles.wrapper}>
      {/* --- CTA BANNER SECTION --- */}
      <section className={styles.ctaBanner}>
        <div className={styles.topNotch} />
        
        <div className={styles.ctaContainer}>
          <div className={styles.ctaContent}>
            <h2 className={styles.ctaTitle}>
              Already to improve<br />or repair your home?<br />Let’s Talk!
            </h2>
            
            <div className={styles.featuresRow}>
              <div className={styles.featureItem}>
                <svg className={styles.checkIcon} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
                <span>Free Quotes</span>
              </div>
              <div className={styles.featureItem}>
                <svg className={styles.checkIcon} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
                <span>100% Commitment-Free</span>
              </div>
            </div>

            <Link href="tel:+1234567890" className={styles.callButton}>
              <span>Call Us Now</span>
              <span className={styles.phoneCircle}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M20.01 15.38c-1.23 0-2.42-.2-3.53-.56a.977.977 0 0 0-1.01.24l-2.2 2.2a15.045 15.045 0 0 1-6.59-6.59l2.2-2.21a.96.96 0 0 0 .25-1A11.36 11.36 0 0 1 8.5 4c0-.55-.45-1-1-1H4c-.55 0-1 .45-1 1 0 9.39 7.61 17 17 17 .55 0 1-.45 1-1v-3.5c0-.55-.45-1-1-1z"/>
                </svg>
              </span>
            </Link>
          </div>

          <div className={styles.ctaImageColumn}>
            <div className={styles.imageComposition}>
              <Image 
                src={houseOverlay} 
                alt="Modern House Architecture" 
                className={styles.houseImg}
                priority
              />
              <Image 
                src={manPointing} 
                alt="Technician Pointing" 
                className={styles.manImg}
                priority
              />
            
              <div className={styles.floatingBadge}>
                <Image 
                  src={homeIcon}
                  alt="App Interface Badge"
                  width={36}
                  height={36}
                  
                  className={styles.appIconVisual}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- MAIN FOOTER --- */}
      <footer className={styles.footerMain}>
     
        <div className={styles.newsletterBar}>
          <div className={styles.newsletterLeft}>
            <h3>Stay Connected with Our Newsletter</h3>
            <p>Subscribe to our newsletter to get more news, promo, or news services</p>
          </div>
          <form onSubmit={handleSubscribe} className={styles.newsletterForm}>
            <input 
              type="email" 
              placeholder="Enter email address" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required 
              className={styles.emailInput}
            />
            <button type="submit" className={styles.subscribeBtn}>Subscribe</button>
          </form>
        </div>

        {/* Footer Links Blocks */}
        <div className={styles.footerGrid}>
          <div className={styles.brandColumn}>
            <div className={styles.logoRow}>
           
              <div className={styles.logoIcon} style={{ backgroundColor: "transparent" }}>
                <Image 
                  src={homeIcon} 
                  alt="HomePro Logo Icon" 
                
                  width={22} 
                  height={22}
                />
              </div>
              <h2>HomePro</h2>
            </div>
            <p className={styles.brandDesc}>
              HomePro is your premier destination for top-notch smart home service and repair.
            </p>
            <div className={styles.socials}>
              <Link href="#" aria-label="YouTube">
                <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
              </Link>
              <Link href="#" aria-label="Instagram">
                <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.051.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg>
              </Link>
              <Link href="#" aria-label="Facebook">
                <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24"><path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z"/></svg>
              </Link>
              <Link href="#" aria-label="Twitter">
                <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24"><path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/></svg>
              </Link>
              <Link href="#" aria-label="Email">
                <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>
              </Link>
            </div>
          </div>

          <div className={styles.linksGroup}>
            <h3>Company</h3>
            <Link href="#">About us</Link>
            <Link href="#">Services</Link>
            <Link href="#">Our Blog</Link>
            <Link href="#">Contact</Link>
          </div>

          <div className={styles.linksGroup}>
            <h3>Legal</h3>
            <Link href="#">Terms</Link>
            <Link href="#">Privacy</Link>
            <Link href="#">Cookies</Link>
            <Link href="#">License</Link>
          </div>
        </div>

        <div className={styles.copyright}>
          ©2023 HomePro . All rights reserved
        </div>
      </footer>
    </div>
  );
}