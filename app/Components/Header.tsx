"use client";
import { useState } from 'react';
import Link from 'next/link';

const Header = () => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  return (
    <header className="fixed w-full top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-100">
      <nav className="max-w-7xl mx-auto px-6 h-20 flex justify-between items-center">
        <Link href="/" className="text-2xl font-bold text-[#00b09b] tracking-tight">
          MainCrafts
        </Link>

        <ul className="hidden md:flex gap-8 items-center font-medium text-slate-600">
          <li><Link href="/" className="hover:text-[#00b09b] transition">Home</Link></li>
          <li><Link href="/about" className="hover:text-[#00b09b] transition">About</Link></li>
          <li><Link href="/submissions" className="hover:text-[#00b09b] transition">Submissions</Link></li>
          <li><Link href="/contact" className="hover:text-[#00b09b] transition">Contact</Link></li>
        </ul>

        <Link href="/contact" className="bg-[#00b09b] text-white px-6 py-2.5 rounded-full font-semibold hover:shadow-lg hover:bg-[#009483] transition">
          Apply Now
        </Link>
      </nav>
    </header>
  );
};

export default Header;