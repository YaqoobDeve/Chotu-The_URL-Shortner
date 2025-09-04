import React from "react"
import Link from "next/link"
import { FaGithub, FaLinkedin, FaInstagram, FaXTwitter } from "react-icons/fa6"

const Footer = () => {
  return (
    <footer className="bg-slate-900 overflow-hidden text-slate-400 border-t border-slate-700">
      <div className="max-w-6xl mx-auto px-6 py-2 grid md:grid-cols-3 gap-10">
        
      
        <div>
          <h2 className="text-2xl font-bold text-white mb-3">🔗 Chotu</h2>
          <p className="text-sm leading-relaxed">
            Chotu is a minimal, fast, and secure URL shortener built for modern
            web users. Hassle-free link management with a beautiful interface.
          </p>
        </div>

        <div>
          <h3 className="text-lg font-semibold text-white mb-3">Quick Links</h3>
          <ul className="space-y-2 text-sm">
            <li>
              <Link href="/" className="hover:text-pink-400 transition">
                Home
              </Link>
            </li>
            <li>
              <Link href="/features" className="hover:text-pink-400 transition">
                Features
              </Link>
            </li>
            <li>
              <Link href="/pricing" className="hover:text-pink-400 transition">
                Pricing
              </Link>
            </li>
            
          </ul>
        </div>

       
        <div>
          <h3 className="text-lg font-semibold text-white mb-3">Connect</h3>
          <div className="flex gap-4 text-xl">
            <Link
              href="https://github.com/yourusername"
              target="_blank"
              className="hover:text-pink-400 transition"
            >
              <FaGithub />
            </Link>
            <Link
              href="https://linkedin.com/in/yourusername"
              target="_blank"
              className="hover:text-pink-400 transition"
            >
              <FaLinkedin />
            </Link>
            <Link
              href="https://x.com/yourusername"
              target="_blank"
              className="hover:text-pink-400 transition"
            >
              <FaXTwitter />
            </Link>
            <Link
              href="https://instagram.com/yourusername"
              target="_blank"
              className="hover:text-pink-400 transition"
            >
              <FaInstagram />
            </Link>
          </div>
        </div>
      </div>

      <div className="border-t border-slate-700 py-4 text-center text-xs text-slate-500">
        © {new Date().getFullYear()} Chotu. All rights reserved. | Built with ❤️
        using Next.js & Tailwind CSS.
      </div>
    </footer>
  )
}

export default Footer
