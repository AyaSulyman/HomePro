"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import styles from './Navbar.module.scss';
import logoImg from '@/assets/images/logo.png';

export default function Navbar(): React.JSX.Element {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  return (
    <header className={styles.header}>
      <div className={styles.navContainer}>
       
        <Link href="/" className={styles.logoLink}>
          <div className={styles.logoWrapper}>
            <Image 
              src={logoImg} 
              alt="HomePro Logo" 
              placeholder="blur"
              className={styles.logoImage}
            />
            <span className={styles.logoText}>HomePro</span>
          </div>
        </Link>

   
        {!isOpen && (
          <button 
            className={styles.menuButton} 
            onClick={toggleMenu}
            aria-label="Open navigation menu"
          >
            <span className={styles.hamburgerLine}></span>
            <span className={styles.hamburgerLine}></span>
            <span className={styles.hamburgerLine}></span>
          </button>
        )}

        {/* Full Responsive Slideout Drawer Panel */}
        <div className={`${styles.navMenuWrapper} ${isOpen ? styles.active : ''}`}>
          
       
          <div className={styles.drawerHeader}>
            <div className={styles.logoWrapper}>
              <Image 
                src={logoImg} 
                alt="HomePro Logo" 
                className={styles.logoImage}
              />
              <span className={styles.logoText}>HomePro</span>
            </div>
            <button 
              className={styles.closeButton} 
              onClick={toggleMenu}
              aria-label="Close navigation menu"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
              </svg>
            </button>
          </div>

          {/* Navigation Links Area */}
          <nav className={styles.navigation}>
            <Link href="/about" className={styles.navLink} onClick={() => setIsOpen(false)}>About Us</Link>
            <Link href="/services" className={styles.navLink} onClick={() => setIsOpen(false)}>Services</Link>
            <Link href="/blog" className={styles.navLink} onClick={() => setIsOpen(false)}>Our Blog</Link>
            <Link href="/contact" className={styles.navLink} onClick={() => setIsOpen(false)}>Contact</Link>
          </nav>

          {/* Bottom Docked Status Block Indicator */}
          <div className={styles.statusBadge}>
            <span className={styles.livePulseDot}></span>
            <span className={styles.statusText}>24 Hour Services</span>
          </div>
        </div>
      </div>
    </header>
  );
}