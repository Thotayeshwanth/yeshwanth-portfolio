'use client';

import React, { useState } from 'react';
import styles from './interactive-deck.module.css';

export default function InteractiveDeck() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [swipingIndex, setSwipingIndex] = useState(null);

  // Cards data
  const cards = [
    {
      id: "01",
      meta: "INTRODUCTION",
      title: "Myself",
      renderContent: () => (
        <div className={styles.myselfContainer}>
          <div className={styles.myselfSection}>
            <div className={styles.myselfLabel}>Myself</div>
            <p className={styles.myselfText}>
              I'm YESHWANTH, Highly motivated Generative AI Engineer and AI Full Stack Developer with a strong foundation in computer science and, Skilled in Generative AI, , AI Full-stack development, and collaborative project work through hackathons and team-based development. Strongly interested in AI, LLMs, Web Development, and problem-solving, with a commitment to continuous learning, innovation, and contributing to impactful projects.
            </p>
          </div>
          <div className={styles.myselfSection}>
            <div className={styles.myselfLabel}>Content Creation</div>
            <p className={styles.myselfText}>
              Running the Instagram page & Youtube Channel @yeshh.loop, where I share AI, Generative AI, coding, and tech content through insights, and creative learning resources.
            </p>
          </div>
          <div className={styles.mediaButtons}>
            <a
              href="https://www.instagram.com/yeshh.loop/"
              target="_blank"
              rel="noopener noreferrer"
              className={`${styles.mediaBtn} ${styles.instagramBtn}`}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
              </svg>
              Instagram
            </a>
            <a
              href="https://www.youtube.com/channel/UCxNuZae-t-0126iBf3WsPQQ"
              target="_blank"
              rel="noopener noreferrer"
              className={`${styles.mediaBtn} ${styles.youtubeBtn}`}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <path d="M23.498 6.163a3.003 3.003 0 0 0-2.11-2.11C19.517 3.545 12 3.545 12 3.545s-7.517 0-9.388.508a3.003 3.003 0 0 0-2.11 2.11C0 8.033 0 12 0 12s0 3.967.502 5.837a3.003 3.003 0 0 0 2.11 2.11c1.871.508 9.388.508 9.388.508s7.517 0 9.388-.508a3.003 3.003 0 0 0 2.11-2.11C24 15.967 24 12 24 12s0-3.967-.502-5.837zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
              </svg>
              Youtube
            </a>
          </div>
        </div>
      )
    },
    {
      id: "02",
      meta: "ACADEMIC JOURNEY",
      title: "Education",
      renderContent: () => (
        <div className={styles.timeline}>
          <div className={styles.timelineItem}>
            <div className={styles.timelineDot} />
            <div className={styles.timelinePeriod}>2024 – 2028</div>
            <div className={styles.timelineInstitution}>QIS College of Engineering and Technology, Ongole</div>
            <div className={styles.timelineDegree}>B.Tech – Artificial Intelligence & Data Science</div>
            <div className={styles.timelineGrade}>CGPA: 7.5</div>
          </div>
          <div className={styles.timelineItem}>
            <div className={styles.timelineDot} />
            <div className={styles.timelinePeriod}>2022 – 2024</div>
            <div className={styles.timelineInstitution}>Sri Chaitanya Junior College</div>
            <div className={styles.timelineDegree}>Intermediate (MPC)</div>
          </div>
          <div className={styles.timelineItem}>
            <div className={styles.timelineDot} />
            <div className={styles.timelinePeriod}>2021 – 2022</div>
            <div className={styles.timelineInstitution}>PVR Boys High School</div>
            <div className={styles.timelineDegree}>Secondary School Certificate (SSC)</div>
          </div>
        </div>
      )
    },
    {
      id: "03",
      meta: "TECHNICAL ARSENAL",
      title: "Technical Skills",
      renderContent: () => (
        <div className={styles.skillsContainer}>
          <div className={styles.skillsGroup}>
            <div className={styles.groupLabel}>Languages</div>
            <div className={styles.groupPills}>
              {["C#", "Java", "Python"].map((s) => (
                <span key={s} className={styles.pillBadge}>{s}</span>
              ))}
            </div>
          </div>

          <div className={styles.skillsGroup}>
            <div className={styles.groupLabel}>Web Technologies & Backend</div>
            <div className={styles.groupPills}>
              {["HTML", "CSS", "JavaScript", "TypeScript", "React", "Node.js", "FAST API"].map((s) => (
                <span key={s} className={styles.pillBadge}>{s}</span>
              ))}
            </div>
          </div>

          <div className={styles.skillsGroup}>
            <div className={styles.groupLabel}>Databases & Libraries</div>
            <div className={styles.groupPills}>
              {["MySQL", "PostgreSQL", "Oracle", "NumPy", "Pandas"].map((s) => (
                <span key={s} className={styles.pillBadge}>{s}</span>
              ))}
            </div>
          </div>

          <div className={styles.skillsGroup}>
            <div className={styles.groupLabel}>Tools & Core Competencies</div>
            <div className={styles.groupPills}>
              {["GitHub", "VS Code", "N8n", "Problem Solving", "Team Collaboration", "UI/UX Design"].map((s) => (
                <span key={s} className={styles.pillBadge}>{s}</span>
              ))}
            </div>
          </div>
        </div>
      )
    },
    {
      id: "04",
      meta: "BUILD & DEPLOY",
      title: "Featured Projects",
      renderContent: () => (
        <div className={styles.projectsContainer}>
          <div className={styles.projectCard}>
            <div>
              <div className={styles.projectTitle}>Career Navigator AI</div>
              <div className={styles.projectDesc}>
                Full-stack AI-powered career guidance platform using FastAPI & Node.js with Vite. Integrated Gemini API for intelligent career assessment and personalized roadmap generation.
              </div>
            </div>
            <span className={styles.projectLink} style={{ opacity: 0.6 }}>FastAPI · Gemini API · Tailwind</span>
          </div>

          <div className={styles.projectCard}>
            <div>
              <div className={styles.projectTitle}>Smart AI Student Chatbot</div>
              <div className={styles.projectDesc}>
                AI-powered chatbot to assist students with academic queries. Built using Python and Streamlit with Gemini API integration and accessible HTML/CSS UI.
              </div>
            </div>
            <span className={styles.projectLink} style={{ opacity: 0.6 }}>Python · Streamlit · Gemini API</span>
          </div>

          <div className={styles.projectCard}>
            <div>
              <div className={styles.projectTitle}>Online Banking System</div>
              <div className={styles.projectDesc}>
                Fully functional banking system leveraging OOP concepts in Java for account management, deposits, withdrawals, and secure balance tracking.
              </div>
            </div>
            <span className={styles.projectLink} style={{ opacity: 0.6 }}>Java Console App</span>
          </div>

          <div className={styles.projectCard}>
            <div>
              <div className={styles.projectTitle}>College Fest Website</div>
              <div className={styles.projectDesc}>
                Developed and deployed the official college fest website. Ensured cross-device compatibility and smooth navigation for event participants.
              </div>
            </div>
            <a
              href="https://www.qiscet.edu.in/qisfest2026/"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.projectLink}
            >
              Launch Website
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M2 10l8-8M10 2v7.5M10 2H2.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
          </div>
        </div>
      )
    },
    {
      id: "05",
      meta: "ACCOMPLISHMENTS",
      title: "Certifications & Prizes",
      renderContent: () => (
        <div className={styles.certificationsContainer}>
          <div>
            <div className={styles.groupLabel} style={{ marginBottom: '1rem' }}>Certifications</div>
            <div className={styles.certList}>
              {[
                "Web Development Bootcamp – CodeWithSwaroop",
                "CSS Certification – HackerRank",
                "IIT Bombay Workshop Participant",
                "Mind Sprint Hackathon Participant"
              ].map((cert, idx) => (
                <div key={idx} className={styles.certItem}>
                  <span className={styles.certBullet}>•</span>
                  <span>{cert}</span>
                </div>
              ))}
            </div>
          </div>

          <div>
            <div className={styles.groupLabel} style={{ marginBottom: '1rem' }}>Prizes & Awards</div>
            <div className={styles.awardsList}>
              <div className={styles.awardItem}>
                <span className={styles.awardBullet}>🏆</span>
                <div>
                  <strong>Best UI/UX Award</strong>
                  <div style={{ fontSize: '0.78rem', color: 'rgba(255, 255, 255, 0.6)', marginTop: '2px' }}>
                    SRM University Amaravati · Mission: Schrödinger's Cat Hackathon
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )
    },
    {
      id: "06",
      meta: "PROFESSIONAL EXPERIENCE",
      title: "Experience",
      renderContent: () => (
        <div className={styles.timeline}>
          <div className={styles.timelineItem}>
            <div className={styles.timelineDot} />
            <div className={styles.timelinePeriod}>Dec 2025 – Present (6 mos)</div>
            <div className={styles.timelineInstitution}>Aishwi Technologies · Internship · Remote</div>
            <div className={styles.timelineDegree}>Frontend Developer</div>
            <div className={styles.timelineBullets}>
              <div className={styles.timelineBulletItem}>• Worked as a Frontend Developer Intern, building and improving user interfaces for web applications.</div>
              <div className={styles.timelineBulletItem}>• Worked in 3 Real Projects, With Hands On Experience.</div>
              <div className={styles.timelineBulletItem}>• Developed responsive web applications using HTML, CSS, and JavaScript.</div>
              <div className={styles.timelineBulletItem}>• Improved UI/UX design and optimized frontend performance for better user experience.</div>
              <div className={styles.timelineBulletItem}>• Debugged and resolved frontend issues, enhancing application stability and usability.</div>
            </div>
          </div>
          <div className={styles.timelineItem}>
            <div className={styles.timelineDot} />
            <div className={styles.timelinePeriod}>Oct 2025 – Mar 2026 (6 mos)</div>
            <div className={styles.timelineInstitution}>Codeninjas Training LLP · Internship · Remote</div>
            <div className={styles.timelineDegree}>Frontend Developer & Backend Developer</div>
            <div className={styles.timelineBullets}>
              <div className={styles.timelineBulletItem}>• Gained hands-on experience in both frontend and backend development as part of a structured training internship.</div>
              <div className={styles.timelineBulletItem}>• Worked with JavaScript and Node.js to build and integrate web application features.</div>
            </div>
          </div>
        </div>
      )
    }
  ];

  const handleCardClick = (e, index) => {
    // If the click is on an anchor tag or button inside the card, don't trigger card swipe
    if (e.target.tagName === 'A' || e.target.closest('a')) {
      return;
    }

    // Only allow clicking the top card
    if (index !== activeIndex) return;
    if (swipingIndex !== null) return;

    // Start swiping animation
    setSwipingIndex(activeIndex);

    setTimeout(() => {
      setActiveIndex((prev) => (prev + 1) % cards.length);
      setSwipingIndex(null);
    }, 450); // Matches the CSS animation duration (0.45s)
  };

  // Stack calculation based on index
  const getStackClass = (index) => {
    if (index === swipingIndex) {
      return styles.swiping;
    }
    const diff = (index - activeIndex + cards.length) % cards.length;
    return styles[`stack${diff}`];
  };

  return (
    <div className={styles.deckSection}>
      <div className={styles.deckTitleContainer}>
        <span className={styles.deckSubtitle}>Interactive Showcase</span>
        <h2 className={styles.deckTitle}>About Me & Credentials</h2>
      </div>

      <div className={styles.deckContainer}>
        {cards.map((card, idx) => {
          const stackClass = getStackClass(idx);
          return (
            <div
              key={card.id}
              onClick={(e) => handleCardClick(e, idx)}
              className={`${styles.card} ${stackClass}`}
            >
              <div className={styles.cardHeader}>
                <div className={styles.headerMeta}>
                  <span className={styles.metaLabel}>{card.meta}</span>
                  <h3 className={styles.cardTitle}>{card.title}</h3>
                </div>
                <div className={styles.cardNumber}>{card.id}</div>
              </div>

              <div className={styles.cardBody}>
                {card.renderContent()}
              </div>

              <div className={styles.cardFooter}>
                <span>Tap Card to Cycle</span>
                <span className={styles.tapArrow}>→</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
