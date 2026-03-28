'use client';

import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-gradient-to-br from-blue-50 via-white to-purple-100 border-t border-gray-200 mt-20">

      <div className="max-w-7xl mx-auto px-4 py-14 grid gap-10 sm:grid-cols-2 md:grid-cols-4">

        {/* Logo + About */}
        <div className="space-y-4">
          <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent">
            Eslop 
          </h1>
          <p className="text-gray-600 text-sm leading-relaxed">
            Share your ideas with the world. Create blogs, inspire people, and grow your audience.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="font-semibold mb-4 text-gray-800">Quick Links</h3>
          <ul className="space-y-3 text-gray-600 text-sm">
            <li><Link href="/" className="hover:text-blue-500 transition">Home</Link></li>
            <li><Link href="/blog" className="hover:text-blue-500 transition">Blogs</Link></li>
            <li><Link href="/auth/login" className="hover:text-blue-500 transition">Login</Link></li>
            <li><Link href="/auth/signup" className="hover:text-blue-500 transition">Signup</Link></li>
          </ul>
        </div>

        {/* Resources */}
        <div>
          <h3 className="font-semibold mb-4 text-gray-800">Resources</h3>
          <ul className="space-y-3 text-gray-600 text-sm">
            <li><a href="#" className="hover:text-purple-500 transition">Privacy Policy</a></li>
            <li><a href="#" className="hover:text-purple-500 transition">Terms & Conditions</a></li>
            <li><a href="#" className="hover:text-purple-500 transition">Help Center</a></li>
          </ul>
        </div>

        {/* Newsletter */}
        <div className="space-y-4">
          <h3 className="font-semibold text-gray-800">Subscribe</h3>
          <p className="text-gray-600 text-sm">
            Get latest updates & blogs
          </p>

          <div className="flex overflow-hidden rounded-lg border border-gray-300 focus-within:ring-2 focus-within:ring-blue-400 transition">
            <input
              type="email"
              placeholder="Enter email"
              className="flex-1 px-3 py-2 outline-none text-sm"
            />
            <button className="bg-gradient-to-r from-blue-500 to-purple-500 text-white px-4 hover:opacity-90 transition">
              Go
            </button>
          </div>
        </div>

      </div>

      {/* Divider */}
      <div className="max-w-7xl mx-auto px-4">
        <div className="h-px bg-gray-200"></div>
      </div>

      {/* Bottom */}
      <div className="text-center py-5 text-gray-500 text-sm animate-fadeIn">
        © {new Date().getFullYear()} eslop. All rights reserved.
      </div>

      {/* Animation */}
      <style jsx>{`
        .animate-fadeIn {
          animation: fadeIn 0.8s ease-in-out;
        }

        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </footer>
  );
}