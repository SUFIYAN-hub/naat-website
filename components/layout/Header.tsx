'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Menu, X } from 'lucide-react';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Check if user is admin
  useEffect(() => {
    const checkAdminStatus = () => {
      const authStatus = sessionStorage.getItem('admin_authenticated');
      setIsAdmin(authStatus === 'true');
    };
    
    checkAdminStatus();
    
    // Check every second in case user logs in/out
    const interval = setInterval(checkAdminStatus, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-islamic-green shadow-lg' 
          : 'bg-transparent'
      }`}
    >
      <div className="container mx-auto px-6 py-4">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <Link href="/" className="text-2xl font-bold text-white hover:text-islamic-gold transition">
            🕌 Naat Sharif
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8">
            <Link href="/" className="text-white hover:text-islamic-gold transition font-medium">
              Home
            </Link>
            <Link href="/naats" className="text-white hover:text-islamic-gold transition font-medium">
              Naats
            </Link>
            <Link href="/artists" className="text-white hover:text-islamic-gold transition font-medium">
              Artists
            </Link>
            <Link href="/categories/naat" className="text-white hover:text-islamic-gold transition font-medium">
              Categories
            </Link>
            <Link href="/about" className="text-white hover:text-islamic-gold transition font-medium">
              About
            </Link>
            
            {/* Upload Link - Only visible to admin */}
            {isAdmin && (
              <Link 
                href="/admin/upload" 
                className="text-islamic-gold hover:text-white transition font-medium flex items-center"
              >
                🔒 Upload
              </Link>
            )}
          </nav>

          {/* Mobile Menu Button */}
          <button 
            className="md:hidden text-white"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <nav className="md:hidden mt-4 pb-4 space-y-4">
            <Link 
              href="/" 
              className="block text-white hover:text-islamic-gold transition font-medium"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Home
            </Link>
            <Link 
              href="/naats" 
              className="block text-white hover:text-islamic-gold transition font-medium"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Naats
            </Link>
            <Link 
              href="/artists" 
              className="block text-white hover:text-islamic-gold transition font-medium"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Artists
            </Link>
            <Link 
              href="/categories/naat" 
              className="block text-white hover:text-islamic-gold transition font-medium"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Categories
            </Link>
            <Link 
              href="/about" 
              className="block text-white hover:text-islamic-gold transition font-medium"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              About
            </Link>
            
            {/* Upload Link - Only visible to admin */}
            {isAdmin && (
              <Link 
                href="/admin/upload" 
                className="block text-islamic-gold hover:text-white transition font-medium"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                🔒 Upload (Admin)
              </Link>
            )}
          </nav>
        )}
      </div>
    </header>
  );
}