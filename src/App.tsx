import { useState } from 'react';
import { Navigation } from './components/Navigation';
import { Hero } from './components/Hero';
import { AboutMe } from './components/AboutMe';
import { Services } from './components/Services';
import { Testimonials } from './components/Testimonials';
import { Pricing } from './components/Pricing';
import { FAQ } from './components/FAQ';
import { Contact } from './components/Contact';
import { BookingSystem } from './components/BookingSystem';
import { AdminPanel } from './components/AdminPanel';
import { Footer } from './components/Footer';

export default function App() {
  const [currentPage, setCurrentPage] = useState<'home' | 'about' | 'pricing' | 'contact' | 'faq' | 'admin'>('home');
  const [showBooking, setShowBooking] = useState(false);

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return (
          <>
            <Hero onBookAppointment={() => setShowBooking(true)} />
            <AboutMe />
            <Services />
            <Testimonials />
          </>
        );
      case 'about':
        return <AboutMe fullPage />;
      case 'pricing':
        return <Pricing />;
      case 'contact':
        return <Contact />;
      case 'faq':
        return <FAQ />;
      case 'admin':
        return <AdminPanel />;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <Navigation 
        currentPage={currentPage} 
        onNavigate={setCurrentPage}
        onBookAppointment={() => setShowBooking(true)}
      />
      
      {renderPage()}
      
      {currentPage !== 'admin' && <Footer onNavigate={setCurrentPage} />}
      
      {showBooking && (
        <BookingSystem onClose={() => setShowBooking(false)} />
      )}
    </div>
  );
}
