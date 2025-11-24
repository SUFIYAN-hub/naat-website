import React from "react";
import Link from "next/link";
import { Facebook, Twitter, Instagram, Youtube, Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-gray-300 pt-12 pb-6">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* About Section */}
          <div>
            <h3 className="text-islamic-gold font-bold text-xl mb-4">
              🕌 Naat Sharif
            </h3>
            <p className="text-sm text-gray-400">
              Your trusted source for authentic Islamic Naats and Kalams
              following Ahle Sunnat Wal Jamaat tradition.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  href="/naats"
                  className="hover:text-islamic-gold transition"
                >
                  Browse Naats
                </Link>
              </li>
              <li>
                <Link
                  href="/artists"
                  className="hover:text-islamic-gold transition"
                >
                  Naat Khawan
                </Link>
              </li>
              <li>
                <Link
                  href="/categories"
                  className="hover:text-islamic-gold transition"
                >
                  Categories
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="hover:text-islamic-gold transition"
                >
                  About Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h4 className="text-white font-semibold mb-4">Categories</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  href="/categories/hamd"
                  className="hover:text-islamic-gold transition"
                >
                  Hamd
                </Link>
              </li>
              <li>
                <Link
                  href="/categories/naat"
                  className="hover:text-islamic-gold transition"
                >
                  Naat
                </Link>
              </li>
              <li>
                <Link
                  href="/categories/manqabat"
                  className="hover:text-islamic-gold transition"
                >
                  Manqabat
                </Link>
              </li>
              <li>
                <Link
                  href="/categories/kalam"
                  className="hover:text-islamic-gold transition"
                >
                  Kalam-e-Ala Hazrat
                </Link>
              </li>
            </ul>
          </div>

          {/* Connect */}
          <div>
            <h4 className="text-white font-semibold mb-4">Connect With Us</h4>
            <div className="flex space-x-4 mb-4">
              <a href="#" className="hover:text-islamic-gold transition">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="hover:text-islamic-gold transition">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="hover:text-islamic-gold transition">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="hover:text-islamic-gold transition">
                <Youtube className="w-5 h-5" />
              </a>
            </div>
            <div className="flex items-center space-x-2 text-sm">
              <Mail className="w-4 h-4" />
              <a
                href="mailto:contact@naatsharif.com"
                className="hover:text-islamic-gold transition"
              >
                contact@naatsharif.com
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 pt-6 flex flex-col md:flex-row justify-between items-center text-sm">
          <p className="text-gray-500">
            © 2024 Naat Sharif. All rights reserved. | All content legally
            licensed.
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <Link
              href="/privacy"
              className="hover:text-islamic-gold transition"
            >
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-islamic-gold transition">
              Terms of Service
            </Link>
            <Link
              href="/dmca"
              className="hover:text-islamic-gold transition text-red-400"
            >
              DMCA
            </Link>
            <Link
              href="/contact"
              className="hover:text-islamic-gold transition"
            >
              Contact
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
