"use client";
import { useState } from 'react';
import Link from 'next/link';

const Header = () => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  return (
    <header className="fixed w-full top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-100">
      <nav className="max-w-7xl mx-auto px-6 h-20 flex justify-between items-center">
        {/* Logo linking back home */}
        <Link
          href="/"
          className="text-2xl font-bold text-[#00b09b] tracking-tight"
        >
          MainCrafts
        </Link>

        {/* Navigation Links */}
        <ul className="hidden md:flex gap-8 items-center font-medium text-slate-600">
          <li>
            <Link href="/" className="hover:text-[#00b09b] transition">
              Home
            </Link>
          </li>
          <li>
            <Link href="/about" className="hover:text-[#00b09b] transition">
              About
            </Link>
          </li>

          <li
            className="relative group py-2"
            onMouseEnter={() => setIsDropdownOpen(true)}
            onMouseLeave={() => setIsDropdownOpen(false)}
          >
            <button className="flex items-center gap-1 hover:text-[#00b09b] transition">
              Services
            </button>
            {isDropdownOpen && (
              <ul className="absolute top-full left-0 w-48 bg-white border border-slate-100 shadow-xl rounded-lg py-2 animate-in fade-in slide-in-from-top-2">
                <li>
                  <Link
                    href="/#features"
                    className="block px-4 py-2 hover:bg-slate-50"
                  >
                    Web Design
                  </Link>
                </li>
                <li>
                  <Link
                    href="/#features"
                    className="block px-4 py-2 hover:bg-slate-50"
                  >
                    App Development
                  </Link>
                </li>
              </ul>
            )}
          </li>

          <li>
            <Link href="/contact" className="hover:text-[#00b09b] transition">
              Contact
            </Link>
          </li>
        </ul>

        <Link
          href="/contact"
          className="bg-[#00b09b] text-white px-6 py-2.5 rounded-full font-semibold hover:shadow-lg hover:bg-[#009483] transition"
        >
          Apply Now
        </Link>
      </nav>
    </header>
  );
};

export default Header;
