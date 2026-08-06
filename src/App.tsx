import { useState, useEffect, ReactNode, Suspense } from 'react';
import { CartProvider } from './context/CartContext';
import Sidebar from './components/Sidebar';
import CartDrawer from './components/CartDrawer';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import MenuPage from './pages/MenuPage';
import GalleryPage from './pages/GalleryPage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import CheckoutPage from './pages/CheckoutPage';
import { Page } from './types';

// Fallback loader for suspense boundaries
function PageLoader() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-rice">
      <div className="w-12 h-12 border-2 border-charcoal/20 border-t-charcoal animate-spin rounded-full" />
    </div>
  );
}

function AppInner() {
  const [page, setPage] = useState<Page>('home');

  // Restore scroll position on popstate
  useEffect(() => {
    const handlePopState = () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Preload background images for smoother transitions
  useEffect(() => {
    // Preload key hero images
    const preloadImages = [
      'https://images.pexels.com/photos/3926133/pexels-photo-3926133.jpeg?auto=compress&cs=tinysrgb&w=1200',
      'https://images.pexels.com/photos/7625056/pexels-photo-7625056.jpeg?auto=compress&cs=tinysrgb&w=800',
    ];
    preloadImages.forEach(src => {
      const img = new Image();
      img.src = src;
    });
  }, []);

  const renderPage = () => {
    switch (page) {
      case 'home':     return <HomePage onNavigate={setPage} />;
      case 'menu':     return <MenuPage />;
      case 'gallery':  return <GalleryPage />;
      case 'about':    return <AboutPage />;
      case 'contact':  return <ContactPage />;
      case 'checkout': return <CheckoutPage onNavigate={setPage} />;
      default:         return <HomePage onNavigate={setPage} />;
    }
  };

  return (
    <div className="min-h-screen bg-rice font-sans text-charcoal overflow-x-hidden">
      <Sidebar currentPage={page} onNavigate={setPage} />
      <div className="flex-1 md:ml-20 transition-all duration-500">
        <main className="pt-16 md:pt-0">
          <Suspense fallback={<PageLoader />}>{renderPage()}</Suspense>
        </main>
        <Footer onNavigate={setPage} />
      </div>
      <CartDrawer onNavigate={setPage} />
    </div>
  );
}

export default function App() {
  return (
    <CartProvider>
      <AppInner />
    </CartProvider>
  );
}
