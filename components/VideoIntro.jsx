'use client';

import React, { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import CinematicLayer from './CinematicLayer';
import styles from './video-intro.module.css';

export default function VideoIntro() {
  const containerRef = useRef(null);
  const ambientVideoRef = useRef(null);
  const foregroundVideoRef = useRef(null);

  // Element Refs for GSAP
  const badgeRef = useRef(null);
  const nameRef = useRef(null);
  const roleRef = useRef(null);
  const tagsRef = useRef(null);
  const actionsRef = useRef(null);
  const videoWrapperRef = useRef(null);
  const scrollRef = useRef(null);
  const muteButtonRef = useRef(null);

  const [isVideoLoaded, setIsVideoLoaded] = useState(false);
  const [isMuted, setIsMuted] = useState(true);

  const wasUnmutedByUserRef = useRef(false);

  // Sync ambient video time to foreground (only if severely out of sync to avoid seeking stutters)
  useEffect(() => {
    const fg = foregroundVideoRef.current;
    const bg = ambientVideoRef.current;
    if (!fg || !bg) return;
    const handleTimeSync = () => {
      if (Math.abs(fg.currentTime - bg.currentTime) > 1.5) {
        bg.currentTime = fg.currentTime;
      }
    };
    fg.addEventListener('timeupdate', handleTimeSync);
    return () => fg.removeEventListener('timeupdate', handleTimeSync);
  }, [isVideoLoaded]);

  // Toggle mute/unmute
  const handleMuteToggle = () => {
    const fg = foregroundVideoRef.current;
    if (!fg) return;
    const next = !isMuted;
    fg.muted = next;
    setIsMuted(next);
    wasUnmutedByUserRef.current = !next; // remember user preference
  };

  const hasScrolledAwayRef = useRef(false);

  // Auto-mute on scroll down, auto-unmute on scroll up
  useEffect(() => {
    const fg = foregroundVideoRef.current;
    const bg = ambientVideoRef.current;
    if (!fg) return;

    const handleScrollAndMute = () => {
      const rect = containerRef.current?.getBoundingClientRect();
      if (!rect) return;

      const isInView = rect.bottom > 150;

      if (!isInView) {
        // Scrolled down (out of view)
        if (!hasScrolledAwayRef.current) {
          hasScrolledAwayRef.current = true;
          fg.muted = true;
          setIsMuted(true);
        }
      } else {
        // Scrolled back up (in view)
        if (hasScrolledAwayRef.current) {
          hasScrolledAwayRef.current = false;
          
          // Sync ambient video to foreground video once when returning
          if (bg) {
            bg.currentTime = fg.currentTime;
          }

          // Only unmute if the user had previously enabled sound (prevents browser locking)
          if (wasUnmutedByUserRef.current) {
            fg.muted = false;
            setIsMuted(false);
          }
        }
      }
    };

    window.addEventListener('scroll', handleScrollAndMute, { passive: true });
    // Run once initially to sync state
    handleScrollAndMute();

    return () => {
      window.removeEventListener('scroll', handleScrollAndMute);
    };
  }, [isVideoLoaded]);

  // GSAP Entrance Animations
  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });

      tl.to(ambientVideoRef.current, { opacity: 0.35, duration: 2.0 })
        .to(videoWrapperRef.current, { opacity: 1, duration: 1.8 }, '-=1.6')
        .to(badgeRef.current, { opacity: 1, y: 0, duration: 0.9 }, '-=1.2')
        .to(nameRef.current, { opacity: 1, y: 0, duration: 1.1 }, '-=0.9')
        .to(roleRef.current, { opacity: 1, y: 0, duration: 1.1 }, '-=0.9')
        .to(tagsRef.current, { opacity: 1, y: 0, duration: 1.1 }, '-=0.9')
        .to(actionsRef.current, { opacity: 1, y: 0, duration: 1.1 }, '-=0.9')
        .to(scrollRef.current, { opacity: 1, y: 0, duration: 1.0 }, '-=0.7');
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const handleScrollClick = () => {
    const nextSection = document.getElementById('next-section');
    if (nextSection) {
      nextSection.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.scrollTo({ top: window.innerHeight, behavior: 'smooth' });
    }
  };

  const handleVideoLoaded = () => {
    setIsVideoLoaded(true);
    foregroundVideoRef.current?.play().catch(() => {});
    ambientVideoRef.current?.play().catch(() => {});
  };

  const skillTags = ["C#", "JAVA", "PYTHON", "FAST API", "MYSQL"];

  return (
    <section ref={containerRef} className={styles.heroContainer}>
      {/* 1. Ambient Blurred Background Video */}
      <div className={styles.ambientBackground}>
        <video
          ref={ambientVideoRef}
          className={`${styles.blurredVideo} ${isVideoLoaded ? styles.videoLoaded : ''}`}
          src="/intro-video.mp4"
          loop
          muted
          playsInline
          autoPlay
        />
      </div>

      {/* 2. Three.js Particle Layer */}
      <CinematicLayer />

      {/* 3. Split Column Layout */}
      <div className={styles.splitLayoutWrapper}>
        {/* Left Typography Column */}
        <div className={styles.leftContentColumn}>
          <div ref={badgeRef} className={styles.badgeOpenToWork}>
            <span className={styles.badgeDot} />
            Open to work
          </div>

          <h1 ref={nameRef} className={styles.titleName}>
            YESHWANTH
          </h1>

          <h2 ref={roleRef} className={styles.subtitleRole}>
            AI Full Stack Developer · AI Generative Engineer
          </h2>

          <div ref={tagsRef} className={styles.tagsRow}>
            {skillTags.map((tag, idx) => (
              <span key={idx} className={styles.tagCapsule}>{tag}</span>
            ))}
          </div>

          <div ref={actionsRef} className={styles.actionsRow}>
            <a
              href="https://www.linkedin.com/in/thota-yeshwanth140306"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.primaryPillButton}
              style={{ textDecoration: 'none', display: 'inline-block' }}
            >
              Linkedin
            </a>
            <a
              href="https://github.com/Thotayeshwanth"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.secondaryTextLink}
            >
              Github
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="2" style={{ transform: 'translateY(-1px)' }}>
                <path d="M2 10l8-8M10 2v7.5M10 2H2.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </a>
          </div>
        </div>

        {/* Right Video Column */}
        <div ref={videoWrapperRef} className={styles.rightVideoColumn} style={{ opacity: 0 }}>
          <video
            ref={foregroundVideoRef}
            className={styles.foregroundVideo}
            src="/intro-video.mp4"
            loop
            muted
            playsInline
            autoPlay
            onCanPlay={handleVideoLoaded}
          />
          <div className={styles.gradientMask} />
        </div>
      </div>

      {/* 4. Mute / Unmute button — bottom right corner */}
      <button
        ref={muteButtonRef}
        onClick={handleMuteToggle}
        className={styles.muteButton}
        aria-label={isMuted ? 'Unmute audio' : 'Mute audio'}
      >
        {isMuted ? (
          /* Muted icon */
          <svg width="18" height="16" viewBox="0 0 22 20" fill="currentColor">
            <path d="M10.5 2.143L5.586 7H2.5A1.5 1.5 0 0 0 1 8.5v3A1.5 1.5 0 0 0 2.5 13h3.086l4.914 4.857A1 1 0 0 0 12 17V3a1 1 0 0 0-1.5-.857z"/>
            <line x1="15" y1="7" x2="21" y2="13" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
            <line x1="21" y1="7" x2="15" y2="13" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
          </svg>
        ) : (
          /* Unmuted icon */
          <svg width="18" height="16" viewBox="0 0 22 20" fill="currentColor">
            <path d="M10.5 2.143L5.586 7H2.5A1.5 1.5 0 0 0 1 8.5v3A1.5 1.5 0 0 0 2.5 13h3.086l4.914 4.857A1 1 0 0 0 12 17V3a1 1 0 0 0-1.5-.857z"/>
            <path d="M15.5 5.5a5.5 5.5 0 0 1 0 9M18.5 3a9 9 0 0 1 0 14" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" fill="none"/>
          </svg>
        )}
      </button>

      {/* 5. Scroll Down Indicator */}
      <div ref={scrollRef} onClick={handleScrollClick} className={styles.scrollIndicator} style={{ opacity: 0 }}>
        <span className={styles.scrollText}>Scroll Deep</span>
        <div className={styles.scrollLineContainer}>
          <div className={styles.scrollLinePulse} />
        </div>
      </div>
    </section>
  );
}
