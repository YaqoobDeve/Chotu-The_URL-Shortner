import React from 'react'
import Link from 'next/link'
const Navbar = () => {
    return (
        <nav className="w-full overflow-hidden bg-gray-900 border-b border-gray-800 shadow-lg">
            <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">

                <Link href="/"><div className="text-2xl font-bold text-white flex items-center gap-2 cursor-pointer hover:opacity-90 transition">
                    🔗 <span className="tracking-tight">Chotu</span>
                </div></Link>
                <div>
                    <ul className="flex space-x-8 text-gray-300 font-medium">
                        <li>
                            <Link
                                href="/"
                                className="hover:text-white transition duration-200 relative after:absolute after:-bottom-1 after:left-0 after:h-[2px] after:w-0 after:bg-indigo-500 hover:after:w-full after:transition-all after:duration-300"
                            >
                                Home
                            </Link>
                        </li>
                        <li>
                            <Link
                                href="/features"
                                className="hover:text-white transition duration-200 relative after:absolute after:-bottom-1 after:left-0 after:h-[2px] after:w-0 after:bg-indigo-500 hover:after:w-full after:transition-all after:duration-300"
                            >
                                Features
                            </Link>
                        </li>
                        <li>
                            <Link
                                href="/pricing"
                                className="hover:text-white transition duration-200 relative after:absolute after:-bottom-1 after:left-0 after:h-[2px] after:w-0 after:bg-indigo-500 hover:after:w-full after:transition-all after:duration-300"
                            >
                                Pricing
                            </Link>
                        </li>
                        <li>
                            <Link
                                href="/about"
                                className="hover:text-white transition duration-200 relative after:absolute after:-bottom-1 after:left-0 after:h-[2px] after:w-0 after:bg-indigo-500 hover:after:w-full after:transition-all after:duration-300"
                            >
                                About
                            </Link>
                        </li>
                    </ul>
                </div>

            </div>
        </nav>
    )
}

export default Navbar
