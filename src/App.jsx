import "./App.css";
import { CartProvider } from "./context/CartContext.jsx";
import { LanguageProvider } from "./i18n/LanguageContext.jsx";
import ScrollProgress from "./components/ScrollProgress.jsx";
import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import BestJuices from "./components/BestJuices.jsx";
import Offers from "./components/Offers.jsx";
import Menu from "./components/Menu.jsx";
import Catering from "./components/Catering.jsx";
import Gallery from "./components/Gallery.jsx";
import About from "./components/About.jsx";
import Testimonials from "./components/Testimonials.jsx";
import RateUs from "./components/RateUs.jsx";
import Contact from "./components/Contact.jsx";
import Footer from "./components/Footer.jsx";
import CartBar from "./components/CartBar.jsx";
import CartDrawer from "./components/CartDrawer.jsx";
import WhatsAppFab from "./components/WhatsAppFab.jsx";
import BackToTop from "./components/BackToTop.jsx";

export default function App() {
  return (
    <LanguageProvider>
      <CartProvider>
        <ScrollProgress />
        <Navbar />
        <div className="snap-container">
          <div className="snap-page">
            <Hero />
          </div>
          <div className="snap-page snap-page-group">
            <BestJuices />
            <Offers />
          </div>
        </div>
        <Menu />
        <Catering />
        <Gallery />
        <About />
        <Testimonials />
        <RateUs />
        <Contact />
        <Footer />
        <CartBar />
        <CartDrawer />
        <WhatsAppFab />
        <BackToTop />
      </CartProvider>
    </LanguageProvider>
  );
}
