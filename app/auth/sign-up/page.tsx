'use client';

import Link from 'next/link';
import Navbar from '../../components/Navbar';
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { register } from "@/app/redux/features/authSlice";
import { useRouter } from "next/navigation";
import type { AppDispatch } from "@/app/redux/store";

export default function Signup() {
  const dispatch = useDispatch<AppDispatch>();
  const router = useRouter();

  const { loading, error } = useSelector((state: any) => state.auth);

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const handleSubmit = async (e: any) => {
    e.preventDefault();

    const res = await dispatch(register(form));

    if (res.meta.requestStatus === "fulfilled") {
      router.push("/blog"); 
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-blue-100">
      <Navbar />

      <div className="flex items-center justify-center min-h-screen px-4 pt-20">
        <div className="w-full max-w-md p-8 bg-white rounded-2xl shadow-xl border border-gray-200">

          <h2 className="text-3xl font-bold text-center mb-2 text-gray-800">
            Create Account ✨
          </h2>

          <p className="text-center text-gray-500 mb-6">
            Join us and start your journey
          </p>

          <form onSubmit={handleSubmit} className="space-y-5">

            {/* Name */}
            <input
              type="text"
              placeholder="Enter your name"
              className="w-full p-3 border rounded-lg"
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />

            {/* Email */}
            <input
              type="email"
              placeholder="Enter your email"
              className="w-full p-3 border rounded-lg"
              onChange={(e) => setForm({ ...form, email: e.target.value })}
            />

            {/* Password */}
            <input
              type="password"
              placeholder="Password"
              className="w-full p-3 border rounded-lg"
              onChange={(e) => setForm({ ...form, password: e.target.value })}
            />

            {/* Confirm Password */}
            <input
              type="password"
              placeholder="Confirm Password"
              className="w-full p-3 border rounded-lg"
              onChange={(e) =>
                setForm({ ...form, confirmPassword: e.target.value })
              }
            />

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-gradient-to-r from-purple-500 to-blue-500 text-white py-3 rounded-lg"
            >
              {loading ? "Creating..." : "Signup"}
            </button>

            {error && (
              <p className="text-red-500 text-center text-sm">{error}</p>
            )}

          </form>

          <p className="text-center text-sm text-gray-500 mt-6">
            Already have an account?{" "}
            <Link href="/auth/login" className="text-blue-600">
              Login
            </Link>
          </p>

        </div>
      </div>
    </div>
  );
}