import { useCallback, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { PageRoute, PropertyCategory, PropertyItem } from './types/property';
import { PROPERTIES } from './data/properties';
import { BrandPreloader } from './components/BrandPreloader';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { BackToTop } from './components/BackToTop';
import { CinematicVideoModal, VideoChapter } from './components/CinematicVideoModal';
import { HomePage } from './pages/HomePage';
import { PropertiesPage } from './pages/PropertiesPage';
import { PropertyDetailsPage } from './pages/PropertyDetailsPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';

const DEFAULT_REEL_CHAPTERS: VideoChapter[] = [
  {
    time: '00:00',
    title: 'Aerial Twilight Approach',
    caption: 'Multi-volume contemporary residential estate glowing beneath the dusk sky.',
    image: './images/aerial-estate-twilight.jpg',
  },
  {
    time: '00:12',
    title: 'Exterior Architectural Reveal',
    caption: 'Cantilevered slate overhang, warm cedar soffit, and turquoise reflection pool.',
    image: './images/hero-villa-dusk.jpg',
  },
  {
    time: '00:24',
    title: 'Grand Living Sanctuary',
    caption: 'White-veined book-matched marble paired with fluted walnut and herringbone oak.',
    image: './images/interior-living.jpg',
  },
  {
    time: '00:36',
    title: 'Double-Height Dining & Kitchen',
    caption: 'Honed dark stone island beneath warm brass linear architectural lighting.',
    image: './images/interior-dining-kitchen.jpg',
  },
  {
    time: '00:48',
    title: 'Four-Level Spatial Cutaway',
    caption: 'From sheltered parking and ground studio to duplex living and sky terrace.',
    image: './images/architectural-cutaway.jpg',
  },
];

export function App() {
  const [preloaderDone, setPreloaderDone] = useState(false);
  const [route, setRoute] = useState<PageRoute>('home');
  const [selectedProperty, setSelectedProperty] = useState<PropertyItem>(PROPERTIES[0]);
  const [initialCategory, setInitialCategory] = useState<PropertyCategory>('All');
  const [contactSubject, setContactSubject] = useState('');

  // Cinematic reel modal state
  const [reelOpen, setReelOpen] = useState(false);
  const [reelTitle, setReelTitle] = useState('Baba Farid Real Estate');
  const [reelChapters, setReelChapters] = useState<VideoChapter[]>(DEFAULT_REEL_CHAPTERS);

  const navigate = useCallback((target: PageRoute, category?: PropertyCategory) => {
    if (category) {
      setInitialCategory(category);
    } else if (target === 'properties') {
      setInitialCategory('All');
    }
    setRoute(target);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleSelectProperty = useCallback((property: PropertyItem) => {
    setSelectedProperty(property);
    setRoute('details');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleQuickEnquire = useCallback((subject: string) => {
    setContactSubject(subject);
    setRoute('contact');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleOpenBrandReel = useCallback(() => {
    setReelTitle('Baba Farid Real Estate');
    setReelChapters(DEFAULT_REEL_CHAPTERS);
    setReelOpen(true);
  }, []);

  const handlePlayPropertyReel = useCallback((property: PropertyItem) => {
    setReelTitle(property.title);
    setReelChapters(
      property.videoChapters.length ? property.videoChapters : DEFAULT_REEL_CHAPTERS
    );
    setReelOpen(true);
  }, []);

  return (
    <div className="relative min-h-screen bg-[#080B10] text-[#F5F3EE] overflow-x-clip">
      {!preloaderDone && <BrandPreloader onComplete={() => setPreloaderDone(true)} />}

      <Navbar route={route} onNavigate={(r) => navigate(r)} />

      <main>
        <AnimatePresence mode="wait">
          <motion.div
            key={`${route}-${route === 'details' ? selectedProperty.id : ''}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            {route === 'home' && (
              <HomePage
                onNavigate={navigate}
                onSelectProperty={handleSelectProperty}
                onOpenReel={handleOpenBrandReel}
                onQuickEnquire={handleQuickEnquire}
              />
            )}
            {route === 'properties' && (
              <PropertiesPage
                initialCategory={initialCategory}
                onSelectProperty={handleSelectProperty}
              />
            )}
            {route === 'details' && (
              <PropertyDetailsPage
                property={selectedProperty}
                onBack={() => navigate('properties')}
                onPlayReel={handlePlayPropertyReel}
              />
            )}
            {route === 'about' && <AboutPage onNavigate={(r) => navigate(r)} />}
            {route === 'contact' && <ContactPage defaultSubject={contactSubject} />}
          </motion.div>
        </AnimatePresence>
      </main>

      <Footer onNavigate={(r) => navigate(r)} />
      <BackToTop />

      <CinematicVideoModal
        open={reelOpen}
        onClose={() => setReelOpen(false)}
        title={reelTitle}
        chapters={reelChapters}
      />
    </div>
  );
}

export default App;
