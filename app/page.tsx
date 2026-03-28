'use client';

import Navbar from './components/Navbar';
import Footer from './common/footer/page';
import Link from 'next/link';
import Image from 'next/image';

export default function Home() {
  return (
    <div className="bg-white text-gray-800 min-h-screen flex flex-col">

      <Navbar />

      {/* HERO SECTION */}
      <section className="pt-35 pb-16 px-4 bg-gradient-to-br from-blue-50 via-white to-purple-100">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-10">

          {/* LEFT */}
          <div className="w-full md:w-1/2 space-y-6 text-center md:text-left">
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold leading-tight">
              Create & Share Your Ideas with{' '}
              <span className="bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent">
                BlogApp 
              </span>
            </h1>

            <p className="text-gray-600 text-base sm:text-lg">
              Write blogs, share your thoughts, and connect with people around the world.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 justify-center md:justify-start">
              <Link
                href="/auth/sign-up"
                className="bg-gradient-to-r from-blue-500 to-purple-500 text-white px-6 py-3 rounded-lg font-semibold transition hover:scale-105 hover:shadow-lg text-center"
              >
                Get Started
              </Link>

              <Link
                href="/blog"
                className="border border-gray-300 px-6 py-3 rounded-lg hover:bg-gray-100 transition text-center"
              >
                Explore Blogs
              </Link>
            </div>
          </div>

          {/* RIGHT */}
          <div className="w-full md:w-1/2">
            <div className="relative w-full h-66 sm:h-64 md:h-80 bg-gradient-to-r from-blue-400 to-purple-500 rounded-2xl shadow-lg flex items-center justify-center text-white text-lg sm:text-xl font-semibold">
              <Image
               src='/assests/profile.jpg'
               fill
               alt='image'
               className='object-cover rounded'
              />
            </div>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="py-14 px-4 flex-grow">
        <div className="max-w-7xl mx-auto text-center mb-10">
          <h2 className="text-2xl sm:text-3xl font-bold">Why Choose Us?</h2>
          <p className="text-gray-500 mt-2 text-sm sm:text-base">
            Everything you need to grow your ideas
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 max-w-7xl mx-auto">

          <div className="p-6 rounded-xl border hover:shadow-lg transition hover:-translate-y-1">
            <h3 className="text-lg font-semibold mb-2">✍️ Easy Writing</h3>
            <p className="text-gray-600 text-sm">
              Write and publish blogs in seconds.
            </p>
          </div>

          <div className="p-6 rounded-xl border hover:shadow-lg transition hover:-translate-y-1">
            <h3 className="text-lg font-semibold mb-2">🌍 Global Reach</h3>
            <p className="text-gray-600 text-sm">
              Share your ideas with the world.
            </p>
          </div>

          <div className="p-6 rounded-xl border hover:shadow-lg transition hover:-translate-y-1">
            <h3 className="text-lg font-semibold mb-2">Fast & Secure</h3>
            <p className="text-gray-600 text-sm">
              Best performance with full security.
            </p>
          </div>

        </div>
      </section>

      <Footer />
    </div>
  );
}