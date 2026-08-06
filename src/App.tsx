import { useState } from 'react';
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

function AppInner() {
  const [page, setPage] = useState<Page>('home');

  const renderPage = () => {
    switch (page) {
      case 'home': return <HomePage onNavigate={setPage} />;
      case 'menu': return <MenuPage />;
      case 'gallery': return <GalleryPage />;
      case 'about': return <AboutPage />;
      case 'contact': return <ContactPage />;
      case 'checkout': return <CheckoutPage onNavigate={setPage} />;
    }
  };

  return (
    <div className="min-h-screen bg-rice flex flex-col md:flex-row">
      <Sidebar currentPage={page} onNavigate={setPage} />
      <div className="flex-1 md:ml-20 transition-all duration-500">
        <main>{renderPage()}</main>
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
