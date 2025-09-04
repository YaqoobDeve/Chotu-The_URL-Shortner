import React from "react"
import Link from "next/link"
import Image from "next/image"

const Page = () => {
  return (
    <main className="bg-slate-900 text-slate-100 px-6">
      <section
        className="grid md:grid-cols-2 gap-8 max-w-6xl w-full mx-auto items-center"
        style={{
          minHeight: "65vh",
          maxHeight: "100vh",
        }}
      >
     
        <div className="flex justify-center">
          <Image
            src="/money.png"
            width={400}
            height={400}
            alt="Money Image"
            className="rounded-xl shadow-lg"
            priority
          />
        </div>

    
        <div className="space-y-4 text-center md:text-left">
          <h1 className="text-3xl md:text-4xl font-bold text-white">
            Chotu – The URL Shortener
          </h1>
          <p className="text-base md:text-lg text-slate-300">
            The owner and creator is truly generous 🚀
          </p>
          <p className="text-slate-400 max-w-md mx-auto md:mx-0">
            This app will always remain free for you all – simple, fast, and forever accessible.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 pt-3 justify-center md:justify-start">
            <Link
              href="/features"
              className="px-5 py-2.5 rounded-lg bg-gradient-to-r from-pink-500 to-purple-600 text-white font-semibold hover:opacity-90 active:scale-95 transition text-center"
            >
              Get Started
            </Link>
            <Link
              href="/about"
              className="px-5 py-2.5 rounded-lg bg-gradient-to-r from-purple-600 to-pink-500 text-white font-semibold hover:opacity-90 active:scale-95 transition text-center"
            >
              Say Thank-you
            </Link>
          </div>
        </div>
      </section>
    </main>
  )
}

export default Page
