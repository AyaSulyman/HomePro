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
        {/* Left Side: Logo Section */}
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

        {/* Mobile Hamburger Toggle Button */}
        <button 
          className={`${styles.menuButton} ${isOpen ? styles.menuOpen : ''}`} 
          onClick={toggleMenu}
          aria-label="Toggle navigation menu"
        >
          <span className={styles.hamburgerLine}></span>
          <span className={styles.hamburgerLine}></span>
          <span className={styles.hamburgerLine}></span>
        </button>

        {/* Center Links and Right Side Status Wrapper */}
        <div className={`${styles.navMenuWrapper} ${isOpen ? styles.active : ''}`}>
          <nav className={styles.navigation}>
            <Link href="/about" className={styles.navLink} onClick={() => setIsOpen(false)}>About Us</Link>
            <Link href="/services" className={styles.navLink} onClick={() => setIsOpen(false)}>Services</Link>
            <Link href="/blog" className={styles.navLink} onClick={() => setIsOpen(false)}>Our Blog</Link>
            <Link href="/contact" className={styles.navLink} onClick={() => setIsOpen(false)}>Contact</Link>
          </nav>

          {/* Right Side: Status Indicator */}
          <div className={styles.statusBadge}>
            <span className={styles.livePulseDot}></span>
            <span className={styles.statusText}>24 Hour Services</span>
          </div>
        </div>
      </div>
    </header>
  );
}