"use client";

import React, { useState } from 'react';
import Image, { StaticImageData } from 'next/image';
import Link from 'next/link';
import styles from './BlogAndFaqSection.module.scss';
import phoneImg from '@/assets/images/phone.png';
import workImg from '@/assets/images/work.png';
import paintingImg from '@/assets/images/paint.png';

interface BlogPost {
  id: number;
  image: StaticImageData; // Changed to StaticImageData for imported images
  date: string;
  title: string;
  description: string;
  tags: string[];
}

interface FaqItem {
  id: number;
  question: string;
  answer: string;
}

export default function BlogAndFaqSection(): React.JSX.Element {
  const [openFaqId, setOpenFaqId] = useState<number | null>(1);

  const blogPosts: BlogPost[] = [
    {
      id: 1,
      image: phoneImg, // Assigned static import
      date: '19 Jan 2023',
      title: 'Understanding Smart Home Systems & Maintenance',
      description: 'Discover the ultimate guide to troubleshooting common smart home issues in our latest blog post. From connectivity problems to device malfunctions...',
      tags: ['Plumbing', 'Architecture', 'Maintenance']
    },
    {
      id: 2,
      image: workImg, // Assigned static import
      date: '19 Jan 2023',
      title: 'The Ultimate Guide to Home Repairs and Renovations',
      description: 'Discover the ultimate guide to troubleshooting common smart home issues in our latest blog post. From connectivity problems to device malfunctions...',
      tags: ['Plumbing', 'Architecture', 'Maintenance']
    },
    {
      id: 3,
      image: paintingImg, // Assigned static import
      date: '19 Jan 2023',
      title: 'Painting Techniques for a Kitchen Refresh',
      description: 'Discover the ultimate guide to troubleshooting common smart home issues in our latest blog post. From connectivity problems to device malfunctions...',
      tags: ['Plumbing', 'Architecture', 'Maintenance']
    }
  ];

  const faqs: FaqItem[] = [
    {
      id: 1,
      question: 'What is HomePro?',
      answer: 'HomePro is a home care platform that connects homeowners with professional service providers offering a wide range of home services, including repairs, maintenance, cleaning, and more.'
    },
    {
      id: 2,
      question: 'Are the service providers on HomePro reliable and qualified?',
      answer: 'Yes, all professionals undergo background checks and license verifications to ensure top-tier service compliance and reliability.'
    },
    {
      id: 3,
      question: 'What if I have an issue or complaint about a service provider?',
      answer: 'Our dedicated support team is available 24/7 to resolve disputes, issue refunds, or dispatch alternative professionals if required.'
    },
    {
      id: 4,
      question: 'How are payments handled on HomePro?',
      answer: 'Payments are handled securely inside the platform. You are only charged once the service milestones are fully completed and approved by you.'
    },
    {
      id: 5,
      question: 'How do I leave a review for a service provider?',
      answer: 'After a job is marked completed, a prompt will automatically appear in your dashboard allowing you to rate and review your technician.'
    }
  ];

  const toggleFaq = (id: number) => {
    setOpenFaqId(openFaqId === id ? null : id);
  };

  return (
    <div className={styles.wrapper}>
      {/* --- BLOG SECTION --- */}
      <section className={styles.blogSection}>
        <h2 className={styles.sectionTitle}>Explore Insights in Our Blog</h2>
        <p className={styles.sectionSubtitle}>
          Find lots of insights and information on our blog. Explore,<br/> learn, and get inspired today.
        </p>

        <div className={styles.blogGrid}>
          {blogPosts.map((post) => (
            <article key={post.id} className={styles.blogCard}>
              <div className={styles.imageContainer}>
                <Image 
                  src={post.image} 
                  alt={post.title} 
                  width={380} 
                  height={240} 
                  className={styles.blogImage}
                  placeholder="blur" // Optional: Adds smooth blur loading for static assets
                />
              </div>
              <div className={styles.blogContent}>
                <span className={styles.blogDate}>{post.date}</span>
                <h3 className={styles.blogTitle}>{post.title}</h3>
                <p className={styles.blogDescription}>{post.description}</p>
                <div className={styles.tagList}>
                  {post.tags.map((tag, index) => (
                    <span key={index} className={styles.tag}>{tag}</span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className={styles.viewMoreWrapper}>
          <Link href="/blog" className={styles.viewMoreLink}>
            View More 
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </div>
      </section>

      {/* --- FAQ SECTION --- */}
      <section className={styles.faqSection}>
        <div className={styles.faqLayoutGrid}>
          <div className={styles.faqHeaderColumn}>
            <h2 className={styles.faqHeading}>Frequently Asked Questions</h2>
            <p className={styles.helpText}>
              Still need help? <Link href="/contact" className={styles.helpLink}>Get Help Now</Link>
            </p>
          </div>

          <div className={styles.accordionColumn}>
            {faqs.map((faq) => {
              const isOpen = openFaqId === faq.id;
              return (
                <div 
                  key={faq.id} 
                  className={`${styles.accordionItem} ${isOpen ? styles.itemOpen : ''}`}
                >
                  <button 
                    className={styles.accordionHeader} 
                    onClick={() => toggleFaq(faq.id)}
                    aria-expanded={isOpen}
                  >
                    <span>{faq.question}</span>
                    <svg 
                      className={styles.arrowIcon} 
                      width={18} 
                      height={18} 
                      viewBox="0 0 24 24" 
                      fill="none" 
                      stroke="currentColor" 
                      strokeWidth="2"
                    >
                      <path d={isOpen ? "M18 15l-6-6-6 6" : "M6 9l6 6 6-6"} />
                    </svg>
                  </button>
                  <div className={styles.accordionBody}>
                    <p>{faq.answer}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}