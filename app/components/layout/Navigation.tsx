"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Button from "../ui/Button";

export default function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu when route changes
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [pathname]);

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/menu", label: "Menu" },
    { href: "/about", label: "About" },
    { href: "/events", label: "Events" },
    { href: "/contact", label: "Contact" },
  ];

  return (
    <>
      <motion.nav
        className={`fixed top-0 left-0 right-0 z-sticky transition-all duration-500 ${
          isScrolled
            ? "py-3"
            : "bg-transparent py-6"
        }`}
        style={{
          background: isScrolled
            ? 'linear-gradient(180deg, rgba(10,10,10,0.95) 0%, rgba(10,10,10,0.85) 100%)'
            : 'transparent',
          borderBottom: isScrolled ? '1px solid rgba(255, 107, 157, 0.15)' : 'none',
          backdropFilter: isScrolled ? 'blur(30px)' : 'none',
          WebkitBackdropFilter: isScrolled ? 'blur(30px)' : 'none',
          boxShadow: isScrolled
            ? '0 2px 8px rgba(0, 0, 0, 0.12), 0 8px 32px rgba(255, 107, 157, 0.15), 0 16px 60px rgba(199, 125, 255, 0.1)'
            : 'none',
        }}
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
      >
        {/* Atmospheric glow effect when scrolled */}
        {isScrolled && (
          <motion.div
            className="absolute inset-0 pointer-events-none opacity-20"
            style={{
              background: 'radial-gradient(circle at 50% 0%, rgba(255, 107, 157, 0.08) 0%, rgba(199, 125, 255, 0.04) 50%, transparent 100%)',
            }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.2 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8 }}
          />
        )}

        <div className="container-custom">
          <div className="flex items-center justify-between">
            {/* Premium Logo */}
            <Link href="/" className="flex items-center group">
              <motion.div
                className="relative"
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.2 }}
              >
                {/* Logo atmospheric glow - pink/purple */}
                <motion.div
                  className="absolute inset-0 blur-2xl rounded-lg pointer-events-none"
                  style={{
                    background: 'radial-gradient(circle, rgba(255, 107, 157, 0.4) 0%, rgba(199, 125, 255, 0.3) 50%, transparent 70%)',
                  }}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileHover={{ opacity: 1, scale: 1.2 }}
                  transition={{ duration: 0.5 }}
                />

                <div className="relative">
                  <div className="font-heading font-bold leading-none">
                    <span
                      className={`block text-2xl md:text-3xl transition-colors duration-300 ${
                        isScrolled ? "text-white" : "text-white"
                      }`}
                    >
                      Oakhurst Grill
                    </span>
                    <span className="block text-sm md:text-base font-accent font-normal tracking-wide mt-0.5" style={{ color: '#C77DFF' }}>
                      & Whiskey 41 Lounge
                    </span>
                  </div>
                </div>
              </motion.div>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-2">
              {navLinks.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="relative px-4 py-2 group"
                  >
                    <span
                      className={`font-medium text-sm tracking-wide transition-colors duration-300 ${
                        isActive
                          ? "text-secondary"
                          : "text-white/90 group-hover:text-white"
                      }`}
                    >
                      {link.label}
                    </span>

                    {/* Underline animation - pink/purple gradient */}
                    <motion.span
                      className="absolute bottom-0 left-4 right-4 h-0.5 rounded-full"
                      style={{
                        background: 'linear-gradient(90deg, #FF6B9D 0%, #C77DFF 100%)',
                      }}
                      initial={{ scaleX: isActive ? 1 : 0 }}
                      animate={{ scaleX: isActive ? 1 : 0 }}
                      whileHover={{ scaleX: 1 }}
                      transition={{
                        duration: 0.3,
                        ease: [0.25, 0.46, 0.45, 0.94],
                      }}
                    />

                    {/* Hover background */}
                    <motion.div
                      className="absolute inset-0 bg-white/5 rounded-lg -z-10"
                      initial={{ opacity: 0 }}
                      whileHover={{ opacity: 1 }}
                      transition={{ duration: 0.2 }}
                    />
                  </Link>
                );
              })}

              {/* CTA Button */}
              <div className="ml-4 pl-4 border-l border-white/10">
                <Button variant="secondary" size="sm" href="tel:5596412477">
                  <svg
                    className="w-4 h-4"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                  </svg>
                  Call Now
                </Button>
              </div>
            </div>

            {/* Mobile Menu Button */}
            <motion.button
              className="lg:hidden relative w-10 h-10 flex items-center justify-center rounded-lg bg-white/10 backdrop-blur-sm border border-white/10"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              whileTap={{ scale: 0.95 }}
              aria-label="Toggle menu"
            >
              <div className="w-5 h-4 flex flex-col justify-between">
                <motion.span
                  className="w-full h-0.5 bg-white rounded-full"
                  animate={
                    isMobileMenuOpen
                      ? { rotate: 45, y: 7 }
                      : { rotate: 0, y: 0 }
                  }
                  transition={{ duration: 0.3 }}
                />
                <motion.span
                  className="w-full h-0.5 bg-white rounded-full"
                  animate={isMobileMenuOpen ? { opacity: 0 } : { opacity: 1 }}
                  transition={{ duration: 0.2 }}
                />
                <motion.span
                  className="w-full h-0.5 bg-white rounded-full"
                  animate={
                    isMobileMenuOpen
                      ? { rotate: -45, y: -7 }
                      : { rotate: 0, y: 0 }
                  }
                  transition={{ duration: 0.3 }}
                />
              </div>
            </motion.button>
          </div>
        </div>
      </motion.nav>

      {/* Premium Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-fixed lg:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              onClick={() => setIsMobileMenuOpen(false)}
            />

            {/* Mobile Menu Panel */}
            <motion.div
              className="fixed top-0 right-0 bottom-0 w-full max-w-sm bg-neutral-950 z-modal lg:hidden overflow-y-auto"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
            >
              {/* Mobile Menu Header */}
              <div className="sticky top-0 bg-neutral-950/95 backdrop-blur-xl border-b border-white/10 p-6">
                <div className="flex items-center justify-between">
                  <div className="font-heading font-bold">
                    <span className="block text-xl text-white">
                      Oakhurst Grill
                    </span>
                    <span className="block text-sm font-accent font-normal text-secondary">
                      & Whiskey 41 Lounge
                    </span>
                  </div>
                  <button
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="w-10 h-10 flex items-center justify-center rounded-lg bg-white/10 hover:bg-white/20 transition-colors"
                    aria-label="Close menu"
                  >
                    <svg
                      className="w-6 h-6 text-white"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M6 18L18 6M6 6l12 12"
                      />
                    </svg>
                  </button>
                </div>
              </div>

              {/* Mobile Menu Links */}
              <div className="p-6 space-y-2">
                {navLinks.map((link, index) => {
                  const isActive = pathname === link.href;
                  return (
                    <motion.div
                      key={link.href}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.3, delay: index * 0.05 }}
                    >
                      <Link
                        href={link.href}
                        className={`block px-6 py-4 rounded-xl font-medium text-lg transition-all duration-300 ${
                          isActive
                            ? "text-white shadow-lg"
                            : "text-white/80 hover:text-white hover:bg-white/5"
                        }`}
                        style={isActive ? {
                          background: 'linear-gradient(135deg, #FF6B9D 0%, #C77DFF 100%)',
                        } : {}}
                        onClick={() => setIsMobileMenuOpen(false)}
                      >
                        {link.label}
                      </Link>
                    </motion.div>
                  );
                })}
              </div>

              {/* Mobile Menu CTA */}
              <div className="p-6 border-t border-white/10 mt-auto">
                <Button
                  variant="secondary"
                  size="lg"
                  href="tel:5596412477"
                  fullWidth
                  className="mb-4"
                >
                  <svg
                    className="w-5 h-5"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                  </svg>
                  (559) 641-2477
                </Button>

                {/* Contact Info */}
                <div className="text-center text-sm text-white/60 space-y-1">
                  <p>40530 Highway 41</p>
                  <p>Oakhurst, CA 93644</p>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
