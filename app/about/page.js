"use client"
import React from "react"
import Link from "next/link"
import { FaGithub, FaLinkedin, FaInstagram, FaXTwitter } from "react-icons/fa6"

const socials = [
  {
    name: "GitHub",
    icon: <FaGithub size={28} />,
    href: "https://github.com/YaqoobDeve/",
    description:
      "Explore my open-source projects, follow my code contributions, and collaborate with me on GitHub.",
  },
  {
    name: "LinkedIn",
    icon: <FaLinkedin size={28} />,
    href: "https://www.linkedin.com/in/yaqoobdeve/",
    description:
      "Let’s connect professionally on LinkedIn – whether for collaborations, career opportunities, or networking.",
  },
  {
    name: "X (Twitter)",
    icon: <FaXTwitter size={28} />,
    href: "https://x.com/me_yaqoob/",
    description:
      "Stay updated with my latest insights, thoughts, and daily work posts on X (formerly Twitter).",
  },
  {
    name: "Instagram",
    icon: <FaInstagram size={28} />,
    href: "https://instagram.com/me_yaqoob/",
    description:
      "Catch a lighter side of me on Instagram – where I share personal moments and creative posts.",
  },
]

export default function Page() {
  return (
    <main className="bg-slate-900 text-slate-100 px-6 flex items-center justify-center">
      <section
        className="max-w-4xl w-full space-y-6"
        style={{
          minHeight: "65vh", 
          maxHeight: "100vh",
        }}
      >
        <h1 className="text-3xl font-bold text-center my-6">
          Connect With Me
        </h1>

        <ul className="grid sm:grid-cols-2 gap-6">
          {socials.map((s, i) => (
            <li key={i}>
              <Link
                href={s.href}
                target="_blank"
                className="flex items-start gap-4 p-6 rounded-xl bg-slate-800 border border-slate-700 hover:border-pink-500 hover:shadow-lg hover:shadow-pink-500/20 transition"
              >
                <div className="text-pink-400">{s.icon}</div>
                <div>
                  <h2 className="text-xl font-semibold text-white">{s.name}</h2>
                  <p className="text-slate-400 text-sm mt-1">{s.description}</p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </main>
  )
}
