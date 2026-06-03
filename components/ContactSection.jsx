'use client';

import styles from './contact-section.module.css';

export default function ContactSection() {
  const contacts = [
    {
      label: 'Gmail',
      value: 'Thotayeshwanth052@gmail.com',
      href: 'mailto:Thotayeshwanth052@gmail.com',
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <rect x="2" y="4" width="20" height="16" rx="2" />
          <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
        </svg>
      ),
    },
    {
      label: 'Phone',
      value: '+91 9059713520',
      href: 'tel:+919059713520',
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.15 12a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.1 1.11h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.09 8.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 21 16l.92.92z" />
        </svg>
      ),
    },
    {
      label: 'Collaborations',
      value: 'yeshhloop@gmail.com',
      href: 'mailto:yeshhloop@gmail.com',
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
          <circle cx="9" cy="7" r="4" />
          <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
          <path d="M16 3.13a4 4 0 0 1 0 7.75" />
        </svg>
      ),
    },
  ];

  return (
    <section className={styles.contactSection} id="contact">
      {/* Ambient glow orbs */}
      <div className={styles.glowOrbLeft} />
      <div className={styles.glowOrbRight} />

      <div className={styles.inner}>
        {/* Header */}
        <div className={styles.header}>
          <span className={styles.eyebrow}>— Let's talk</span>
          <h2 className={styles.headline}>Let's make something <span className={styles.accentWord}>real.</span></h2>
          <p className={styles.subtext}>
            Ready to collaborate on the next big innovation? Drop me a line.
          </p>
        </div>

        {/* Contact Cards */}
        <div className={styles.cardsGrid}>
          {contacts.map((c) => (
            <a
              key={c.label}
              href={c.href}
              className={styles.contactCard}
              target={c.href.startsWith('mailto') ? '_blank' : undefined}
              rel="noopener noreferrer"
            >
              <div className={styles.cardIconWrap}>
                {c.icon}
              </div>
              <div className={styles.cardContent}>
                <span className={styles.cardLabel}>{c.label}</span>
                <span className={styles.cardValue}>{c.value}</span>
              </div>
              <div className={styles.cardArrow}>
                <svg width="14" height="14" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M2 10l8-8M10 2v7.5M10 2H2.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              {/* Card shine effect */}
              <div className={styles.cardShine} />
            </a>
          ))}
        </div>

        {/* Bottom divider */}
        <div className={styles.footer}>
          <div className={styles.footerLine} />
          <span className={styles.footerText}>Yeshwanth · Open to Work</span>
          <div className={styles.footerLine} />
        </div>
      </div>
    </section>
  );
}
