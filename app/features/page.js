"use client"
import { useEffect, useState } from "react"
import Link from "next/link"
import { Clipboard } from "lucide-react"

export default function Page() {
  const [URL, setURL] = useState("")
  const [newURL, setNewURL] = useState("")
  const [urls, setUrls] = useState([])

  useEffect(() => {
    fetch("/api/get-urls")
      .then(res => res.json())
      .then(data => setUrls(data.urls || []))
      .catch(err => console.error(err))
  }, [])

  const handleClick = async (e) => {
    e.preventDefault()
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url: URL, shorturl: newURL })
      })

      const result = await res.json()
      if (result.success) {
        setUrls(prev => [...prev, { url: URL, shorturl: newURL }])
        setURL("")
        setNewURL("")
      }
      alert(result.message)
    } catch (error) {
      console.error(error)
    }
  }

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text)
    alert("Copied to clipboard ✅")
  }

  return (
    <div className="flex justify-center px-4 py-10 bg-slate-900 min-h-screen overflow-x-hidden">
      <div className="w-full max-w-2xl bg-slate-800 border border-slate-700 rounded-2xl p-8 shadow-xl">
        {/* Header */}
        <h1 className="text-2xl font-bold text-slate-100 text-center">Shorten your URLs</h1>
        <p className="text-slate-400 text-center mt-2">Fast • Secure • Always Online</p>

        {/* Form */}
        <form onSubmit={handleClick} className="mt-6 flex flex-col sm:flex-row gap-3">
          <input
            type="text"
            placeholder="Enter your URL"
            value={URL}
            onChange={(e) => setURL(e.target.value)}
            required
            className="flex-1 px-4 py-3 rounded-lg bg-slate-900 border border-slate-700 text-slate-100 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
          />
          <input
            type="text"
            placeholder="Custom short URL"
            value={newURL}
            onChange={(e) => setNewURL(e.target.value)}
            className="flex-1 px-4 py-3 rounded-lg bg-slate-900 border border-slate-700 text-slate-100 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
          />
          <button
            type="submit"
            className="px-6 py-3 rounded-lg font-semibold text-white bg-gradient-to-r from-pink-500 to-purple-600 hover:opacity-90 active:scale-95 transition"
          >
            Generate
          </button>
        </form>

        {/* Result URLs */}
        <div className="mt-8 flex flex-col gap-4">
          {urls.length === 0 && (
            <p className="text-slate-500 text-center text-sm">No URLs generated yet</p>
          )}

          {urls.map((u, i) => (
            <div
              key={i}
              className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 bg-slate-900 border border-slate-700 px-4 py-3 rounded-lg"
            >
              <div className="flex flex-col overflow-hidden break-words">
                <span className="text-sm text-slate-400 break-all">{u.url}</span>
                <Link
                  href={`${process.env.NEXT_PUBLIC_HOST}/${u.shorturl}`}
                  target="_blank"
                  className="text-pink-400 font-semibold hover:text-pink-300 transition break-all"
                >
                  {process.env.NEXT_PUBLIC_HOST}/{u.shorturl}
                </Link>
              </div>
              <button
                onClick={() =>
                  copyToClipboard(`${process.env.NEXT_PUBLIC_HOST}/${u.shorturl}`)
                }
                className="flex items-center gap-2 px-3 py-2 rounded-lg bg-slate-700 hover:bg-slate-600 text-sm transition w-full sm:w-auto justify-center"
              >
                <Clipboard size={16} /> Copy
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
