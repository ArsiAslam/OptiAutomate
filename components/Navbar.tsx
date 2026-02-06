"use client";

import Link from "next/link";
import { motion } from "framer-motion";

export default function Navbar() {
  return (
    <motion.nav
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="fixed top-0 left-0 w-full z-50 bg-black/70 backdrop-blur border-b border-white/10"
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link href="/" className="text-xl font-bold">
     <span className="text-orange-500">Opti</span><span className="text-cyan-400">Autom8</span>
        </Link>

        <div className="hidden md:flex gap-8 text-gray-300">
          <Link href="/" className="hover:text-cyan-400 transition">
            Home
          </Link>
          <Link href="/services" className="hover:text-cyan-400 transition">
            Services
          </Link>
           <Link href="/projects" className="hover:text-cyan-400 transition">
            Projects
          </Link>
          <Link href="/contact" className=" text-orange-400">
            Contact
          </Link>
        </div>

        <Link
          href="/contact"
          className="px-4 py-2 rounded-xl bg-cyan-500 text-black font-semibold hover:bg-cyan-400 transition"
        >
          Contact Us
        </Link>
      </div>
    </motion.nav>
  );
}
