import VideoIntro from '../components/VideoIntro';
import InteractiveDeck from '../components/InteractiveDeck';
import ContactSection from '../components/ContactSection';

export default function Home() {
  return (
    <main style={{ minHeight: '200vh', backgroundColor: '#06080c', overflowX: 'hidden' }}>
      {/* Cinematic Hero Section */}
      <VideoIntro />

      {/* About Me & Credentials Section */}
      <section 
        id="next-section" 
        style={{
          minHeight: '100vh',
          padding: '8rem 5%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          backgroundColor: '#0a0d14',
          backgroundImage: 'radial-gradient(circle at 50% 0%, #111827 0%, #06080c 100%)',
          color: '#ffffff',
          position: 'relative',
          zIndex: 4,
          boxShadow: '0 -20px 40px rgba(0,0,0,0.5)'
        }}
      >
        <InteractiveDeck />
      </section>

      {/* Let's Talk Contact Section */}
      <ContactSection />

    </main>
  );
}
