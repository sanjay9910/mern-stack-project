'use client';

import { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useSelector, useDispatch } from 'react-redux';
import { logout, getProfile } from '@/app/redux/features/authSlice';
import { useRouter } from 'next/navigation';
import type { AppDispatch } from '@/app/redux/store'; 

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  const desktopRef = useRef<HTMLDivElement | null>(null);
  const mobileRef = useRef<HTMLDivElement | null>(null);

  const dispatch = useDispatch<AppDispatch>(); 
  const router = useRouter();

  const user = useSelector((state: any) => state.auth.user);
  const token = useSelector((state: any) => state.auth.token);

  // 🔥 PROFILE FETCH (MOST IMPORTANT)
  useEffect(() => {
    if (token) {
      dispatch(getProfile());
    }
  }, [dispatch, token]);

  // 🔥 close dropdown
  useEffect(() => {
    function handleClick(e: any) {
      if (
        desktopRef.current &&
        !desktopRef.current.contains(e.target) &&
        mobileRef.current &&
        !mobileRef.current.contains(e.target)
      ) {
        setProfileOpen(false);
      }
    }

    document.addEventListener('click', handleClick);
    return () => document.removeEventListener('click', handleClick);
  }, []);

  // 🔥 logout
  const handleLogout = () => {
    dispatch(logout());
    router.push('/auth/login');
  };

  return (
    <nav className="bg-white/80 backdrop-blur border-b-2 border-blue-700 fixed w-full z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">

        {/* Logo */}
        <Link href="/">
          <h1 className="text-xl sm:text-2xl font-bold bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent">
            Eslop
          </h1>
        </Link>

        {/* Desktop */}
        <div className="hidden md:flex items-center gap-6">
          <Link href="/">Home</Link>
          <Link href="/blog">Blogs</Link>

          {/* ❌ NOT LOGIN */}
          {!token && (
            <>
              <Link href="/auth/login">Login</Link>
              <Link
                href="/auth/sign-up"
                className="bg-gradient-to-r from-blue-500 to-purple-500 text-white px-5 py-2 rounded-full"
              >
                Signup
              </Link>
            </>
          )}

          {/* ✅ LOGIN */}
          {token && (
            <div className="relative" ref={desktopRef}>
              <button onClick={() => setProfileOpen(!profileOpen)}>
                <Image
                  src="/assests/profile.jpg"
                  alt="profile"
                  width={50}
                  height={50}
                  className="rounded-full"
                />
              </button>

              {profileOpen && (
                <div className="absolute right-0 mt-4 w-64 bg-white rounded-xl shadow-xl border p-2">

                  <div className="flex items-center gap-3 border-b pb-3">
                    <Image
                      src="/assests/profile.jpg"
                      width={40}
                      height={40}
                      className="rounded-full"
                      alt="profile"
                    />
                    <div>
                      <p className="font-semibold">
                        {user?.name || "User"}
                      </p>
                      {/* <p className="text-xs text-gray-500">
                        {user?.email}
                      </p> */}
                    </div>
                  </div>

                  <div className="mt-3 space-y-2 text-sm">
                    <Link href="/components/profile" className="block px-3 py-2 hover:bg-gray-100">
                      👤 My Profile
                    </Link>

                    <Link href="/components/createBlog" className="block px-3 py-2 hover:bg-gray-100">
                      ✍️ Create Blog
                    </Link>

                    <button
                      onClick={handleLogout}
                      className="w-full text-left px-3 py-2 hover:bg-red-100 text-red-500"
                    >
                      🚪 Logout
                    </button>
                  </div>

                </div>
              )}
            </div>
          )}
        </div>

        {/* Mobile */}
        <div className="flex items-center gap-3 md:hidden">

          {token && (
            <div className="relative" ref={mobileRef}>
              <button onClick={() => setProfileOpen(!profileOpen)}>
                <Image
                  src="/assests/profile.jpg"
                  alt="profile"
                  width={35}
                  height={35}
                  className="rounded-full"
                />
              </button>

              {profileOpen && (
                <div className="absolute right-0 mt-3 w-56 bg-white rounded-xl shadow-lg border p-3 text-sm">
                  <p className="font-semibold">{user?.name}</p>

                  <Link href="/profile" className="block py-2">👤 Profile</Link>
                  <Link href="/blog/create" className="block py-2">✍️ Create</Link>

                  <button onClick={handleLogout} className="block py-2 text-red-500">
                    Logout
                  </button>
                </div>
              )}
            </div>
          )}

          <button onClick={() => setMenuOpen(!menuOpen)}>☰</button>
        </div>

      </div>

      {/* Mobile Menu */}
      {menuOpen && !token && (
        <div className="md:hidden bg-white border-t p-2 flex flex-col items-center gap-4">
          <Link href="/">Home</Link>
          <Link href="/blog">Blogs</Link>
          <Link href="/auth/login">Login</Link>

          <Link
            href="/auth/sign-up"
            className="bg-gradient-to-r from-blue-500 to-purple-500 text-white px-6 py-2 rounded-full"
          >
            Signup
          </Link>
        </div>
      )}
    </nav>
  );
}