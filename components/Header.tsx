'use client';

import Link from 'next/link';
import { useState } from 'react';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinks = [
    { href: '/', label: 'Home' },
    { href: '#founder', label: 'Our Founder' },
    { href: '#education', label: 'Educational Support' },
    { href: '#impact', label: 'Emevor Impact' },
    { href: '/gallery', label: 'Gallery' },
    { href: '/donate', label: 'Donate', highlight: true },
    { href: '#contact', label: 'Contact' },
  ];

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="#home" className="flex-shrink-0">
            <h1 className="text-xl md:text-2xl font-bold text-primary">
              J.I. Emerhana Foundation
            </h1>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={link.highlight
                  ? "bg-secondary text-neutral-gray px-4 py-2 rounded-lg font-semibold hover:bg-secondary-light transition-colors duration-200 shadow-sm"
                  : "text-neutral-gray hover:text-primary transition-colors duration-200 font-medium"
                }
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Mobile menu button */}
          <button
            className="md:hidden p-2 rounded-md text-neutral-gray hover:text-primary focus:outline-none"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              {isMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav className="md:hidden pb-4 space-y-2">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={link.highlight
                  ? "block py-2 px-4 bg-secondary text-neutral-gray rounded-lg font-semibold text-center hover:bg-secondary-light transition-colors duration-200"
                  : "block py-2 text-neutral-gray hover:text-primary transition-colors duration-200 font-medium"
                }
                onClick={() => setIsMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}
          </nav>
        )}
      </div>
    </header>
  );
}