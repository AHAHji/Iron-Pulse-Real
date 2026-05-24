import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Page } from './types';

// Custom Modules
import CustomCursor from './components/CustomCursor';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import JoinModal from './components/JoinModal';
import AmbientBackground from './components/AmbientBackground';
import LenisScroll from './components/LenisScroll';

// Pages
import HomeView from './components/HomeView';
import AboutView from './components/AboutView';
import ProgramsView from './components/ProgramsView';
import TrainersView from './components/TrainersView';
import MembershipView from './components/MembershipView';
import TransformationsView from './components/TransformationsView';
import BlogView from './components/BlogView';
import ContactView from './components/ContactView';

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [selectedTierId, setSelectedTierId] = useState<string>('tier_pro');
  const [isJoinModalOpen, setIsJoinModalOpen] = useState(false);

  // Smooth scroll reset to top whenever user changes page state
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as any });
  }, [currentPage]);

  const renderActiveView = () => {
    switch (currentPage) {
      case 'home':
        return (
          <HomeView
            setCurrentPage={setCurrentPage}
            onJoinClick={() => setIsJoinModalOpen(true)}
            setSelectedTierId={setSelectedTierId}
          />
        );
      case 'about':
        return <AboutView />;
      case 'programs':
        return <ProgramsView />;
      case 'trainers':
        return <TrainersView />;
      case 'membership':
        return (
          <MembershipView
            onJoinClick={() => setIsJoinModalOpen(true)}
            selectedTierId={selectedTierId}
            setSelectedTierId={setSelectedTierId}
          />
        );
      case 'transformations':
        return <TransformationsView />;
      case 'blog':
        return <BlogView />;
      case 'contact':
        return <ContactView />;
      default:
        return (
          <HomeView
            setCurrentPage={setCurrentPage}
            onJoinClick={() => setIsJoinModalOpen(true)}
            setSelectedTierId={setSelectedTierId}
          />
        );
    }
  };

  return (
    <div className="min-h-screen flex flex-col justify-between selection:bg-cyan-400 selection:text-black outline-none relative bg-luxury-black">
      {/* GLOBAL KINETIC SMOOTH SCROLL */}
      <LenisScroll currentPage={currentPage} />

      {/* GLOBAL AMBIENT ART ANIMATED TEXTURES */}
      <AmbientBackground />

      {/* MAGNIFICENT DYNAMIC PHYSICS CUSTOM CURSOR */}
      <CustomCursor />

      {/* FLOATING GLASSMORPHIC NAVIGATION BAR */}
      <Navbar
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
        onJoinClick={() => setIsJoinModalOpen(true)}
      />

      {/* CORE ROUTING SECTION WITH SLICK SWIPE TRANSITIONS */}
      <main className="flex-grow">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentPage}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          >
            {renderActiveView()}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* SECURED REGISTRATION BIOMETRIC MODAL DIALOG */}
      <JoinModal
        isOpen={isJoinModalOpen}
        onClose={() => setIsJoinModalOpen(false)}
        selectedTierId={selectedTierId}
      />

      {/* HIGH-END GLOW DIVIDER FOOTER */}
      <Footer
        setCurrentPage={setCurrentPage}
        onJoinClick={() => setIsJoinModalOpen(true)}
      />
    </div>
  );
}
