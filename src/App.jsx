import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { FaWhatsapp } from 'react-icons/fa6';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import BookAppointment from './pages/BookAppointment';
import Contact from './pages/Contact';
import Register from './pages/Register';

function App() {
  return (
    <Router>
      <ScrollToTop />
      <div className="flex flex-col min-h-screen">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/services" element={<Services />} />
            <Route path="/book-appointment" element={<BookAppointment />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/register" element={<Register />} />
          </Routes>
        </main>
        <Footer />

        {/* Global WhatsApp Floating Button */}
        <a 
          href="https://wa.me/260977714754?text=Hello%20Family%20Care%20Dental%20Surgery%2C%20I%20would%20like%20to%20inquire%20about%20an%20appointment." 
          target="_blank" 
          rel="noopener noreferrer"
          aria-label="Chat with Family Care Dental Surgery on WhatsApp"
          className="fixed bottom-6 right-6 flex items-center gap-2 bg-green-500 text-white rounded-full shadow-lg shadow-green-400/40 
                     hover:bg-green-600 hover:scale-105 transition-all z-50 px-4 py-3 sm:px-5 sm:py-3.5"
        >
          <FaWhatsapp size={24} />
          <span className="hidden sm:inline font-semibold text-sm">Chat on WhatsApp</span>
        </a>
      </div>
    </Router>
  );
}

export default App;