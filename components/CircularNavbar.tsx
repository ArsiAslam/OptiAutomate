"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";

export default function NavbarAlt() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[95%] max-w-5xl">
      <div className="flex items-center justify-between px-6 py-3 rounded-full
                      bg-white/5 backdrop-blur-xl border border-white/10 shadow-lg">
        
        {/* Logo */}
        <Link href="/" className="font-semibold text-white text-sm">
          Opti<span className="text-cyan-400">Autom8</span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-6 text-sm text-gray-300">
          <Link href="/" className="hover:text-white transition">
            Home
          </Link>
          <Link href="/services" className="hover:text-white transition">
            Services
          </Link>
          <Link href="/contact" className="hover:text-white transition">
            Contact
          </Link>
        </nav>

        {/* Right CTA */}
        <div className="hidden md:block">
          <Link
            href="/signin"
            className="px-4 py-1.5 rounded-full bg-cyan-500 text-black text-sm font-semibold hover:bg-cyan-400 transition"
          >
            Sign In
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-white"
          aria-label="Toggle Menu"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {open && (
        <div className="mt-3 rounded-2xl bg-black/90 backdrop-blur border border-white/10 shadow-xl md:hidden">
          <nav className="flex flex-col px-6 py-5 space-y-4 text-sm text-gray-300">
            <Link href="/" onClick={() => setOpen(false)} className="hover:text-cyan-400">
              Home
            </Link>
            <Link href="/services" onClick={() => setOpen(false)} className="hover:text-cyan-400">
              Services
            </Link>
            <Link href="/contact" onClick={() => setOpen(false)} className="hover:text-cyan-400">
              Contact
            </Link>
            <Link
              href="/signin"
              onClick={() => setOpen(false)}
              className="mt-2 text-center px-4 py-2 rounded-lg bg-cyan-500 text-black font-semibold"
            >
              Sign In
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
