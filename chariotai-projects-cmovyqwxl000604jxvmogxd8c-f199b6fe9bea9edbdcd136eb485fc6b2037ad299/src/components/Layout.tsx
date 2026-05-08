import React, { useState, useEffect } from "react";
import { Link, Outlet, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { ShoppingBag, Menu, X, Mail } from "lucide-react";
import { FaInstagram, FaFacebook, FaXTwitter } from "react-icons/fa6";
import { useCart } from "../context/CartContext";

const Layout = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const { cartCount } = useCart();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location]);

  return (
    <div className="min-h-screen bg-[#111111] text-[#F5F5F5] font-sans selection:bg-[#C8A96B] selection:text-[#111111]">
      {/* Navigation */}
      <nav
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
          isScrolled ? "bg-[#111111]/90 backdrop-blur-md py-4 shadow-xl" : "bg-transparent py-8"
        }`}
      >
        <div className="container mx-auto px-6 flex justify-between items-center">
          <Link to="/" className="flex items-center space-x-3 group">
            <img src="/luminara-logo.jpg" alt="Luminara Logo" className="w-8 h-8 object-cover rounded-sm border border-[#C8A96B]/30" />
            <span className="text-2xl font-serif tracking-widest uppercase group-hover:text-[#C8A96B] transition-colors">
              Luminara
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-12">
            <Link to="/shop" className="text-sm tracking-widest uppercase hover:text-[#C8A96B] transition-colors">Shop</Link>
            <Link to="/rituals" className="text-sm tracking-widest uppercase hover:text-[#C8A96B] transition-colors">Rituals</Link>
            <Link to="/about" className="text-sm tracking-widest uppercase hover:text-[#C8A96B] transition-colors">About</Link>
            <Link to="/contact" className="text-sm tracking-widest uppercase hover:text-[#C8A96B] transition-colors">Contact</Link>
          </div>

          <div className="flex items-center space-x-6">
            <Link to="/cart" className="relative group">
              <ShoppingBag className="w-6 h-6 group-hover:text-[#C8A96B] transition-colors" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-[#C8A96B] text-[#111111] text-[10px] font-bold w-4 h-4 flex items-center justify-center rounded-full">
                  {cartCount}
                </span>
              )}
            </Link>
            <button 
              className="md:hidden"
              onClick={() => setIsMobileMenuOpen(true)}
            >
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed inset-0 z-[60] bg-[#111111] flex flex-col p-8"
          >
            <div className="flex justify-end">
              <button onClick={() => setIsMobileMenuOpen(false)}>
                <X className="w-8 h-8" />
              </button>
            </div>
            <div className="flex flex-col items-center justify-center flex-grow space-y-8">
              <Link to="/shop" className="text-3xl font-serif tracking-widest uppercase">Shop</Link>
              <Link to="/rituals" className="text-3xl font-serif tracking-widest uppercase">Rituals</Link>
              <Link to="/about" className="text-3xl font-serif tracking-widest uppercase">About</Link>
              <Link to="/contact" className="text-3xl font-serif tracking-widest uppercase">Contact</Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <main className="pt-0">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="bg-[#1A1A1A] pt-24 pb-12 px-6 border-t border-[#C8A96B]/10">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-24">
            <div className="md:col-span-1">
              <Link to="/" className="flex items-center space-x-3 mb-6 block">
                <img src="/luminara-logo.jpg" alt="Luminara Logo" className="w-10 h-10 object-cover rounded-sm border border-[#C8A96B]/30" />
                <span className="text-3xl font-serif tracking-widest uppercase">
                  Luminara
                </span>
              </Link>
              <p className="text-gray-400 text-sm leading-relaxed max-w-xs">
                Premium scented candles designed to trigger habits, routines, and intentional daily actions. Turn routines into rituals.
              </p>
            </div>
            
            <div>
              <h4 className="font-serif text-lg mb-6 text-[#C8A96B]">Shop</h4>
              <ul className="space-y-4 text-sm text-gray-400">
                <li><Link to="/shop" className="hover:text-white transition-colors">Morning Rituals</Link></li>
                <li><Link to="/shop" className="hover:text-white transition-colors">Deep Work Focus</Link></li>
                <li><Link to="/shop" className="hover:text-white transition-colors">Evening Calm</Link></li>
                <li><Link to="/shop" className="hover:text-white transition-colors">New Arrivals</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="font-serif text-lg mb-6 text-[#C8A96B]">The Brand</h4>
              <ul className="space-y-4 text-sm text-gray-400">
                <li><Link to="/about" className="hover:text-white transition-colors">Our Philosophy</Link></li>
                <li><Link to="/rituals" className="hover:text-white transition-colors">Ritual Guide</Link></li>
                <li><Link to="/contact" className="hover:text-white transition-colors">Contact Us</Link></li>
                <li><Link to="#" className="hover:text-white transition-colors">Stockists</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="font-serif text-lg mb-6 text-[#C8A96B]">Newsletter</h4>
              <p className="text-sm text-gray-400 mb-6">Receive intentional living tips and early access to new rituals.</p>
              <form className="relative">
                <input 
                  type="email" 
                  placeholder="Your email address" 
                  className="w-full bg-transparent border-b border-[#C8A96B]/30 py-3 text-sm focus:outline-none focus:border-[#C8A96B] transition-colors pr-10"
                />
                <button type="submit" className="absolute right-0 bottom-3">
                  <Mail className="w-5 h-5 text-[#C8A96B]" />
                </button>
              </form>
            </div>
          </div>

          <div className="flex flex-col md:flex-row justify-between items-center pt-12 border-t border-[#C8A96B]/10">
            <div className="flex space-x-6 mb-8 md:mb-0">
              <a href="#" className="text-gray-400 hover:text-[#C8A96B] transition-colors"><FaInstagram className="w-5 h-5" /></a>
              <a href="#" className="text-gray-400 hover:text-[#C8A96B] transition-colors"><FaXTwitter className="w-5 h-5" /></a>
              <a href="#" className="text-gray-400 hover:text-[#C8A96B] transition-colors"><FaFacebook className="w-5 h-5" /></a>
            </div>
            <div className="text-[10px] tracking-widest uppercase text-gray-500">
              © {new Date().getFullYear()} Luminara. All Rights Reserved.
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;