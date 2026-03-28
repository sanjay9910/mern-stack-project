'use client';

import { useState } from 'react';
import Link from 'next/link';
import Navbar from '../../components/Navbar';

export default function OtpVerify() {
  const [otp, setOtp] = useState(['', '', '', '']);

  const handleChange = (value: string, index: number) => {
    if (value.length > 1) return;

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    // Auto focus next
    if (value && index < 3) {
      const next = document.getElementById(`otp-${index + 1}`);
      next?.focus();
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-100">
      <Navbar />

      <div className="flex items-center justify-center min-h-screen px-4 pt-20">
        <div className="w-full max-w-md p-8 bg-white rounded-2xl shadow-xl border border-gray-200 animate-fadeIn text-center">

          {/* Heading */}
          <h2 className="text-3xl font-bold text-gray-800 mb-2">
            Verify OTP 
          </h2>
          <p className="text-gray-500 mb-6">
            Enter the 4-digit code sent to your email
          </p>

          {/* OTP Inputs */}
          <div className="flex justify-center gap-3 mb-6">
            {otp.map((digit, index) => (
              <input
                key={index}
                id={`otp-${index}`}
                type="text"
                maxLength={1}
                value={digit}
                onChange={(e) => handleChange(e.target.value, index)}
                className="w-12 h-12 text-center text-xl font-semibold border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-400 transition"
              />
            ))}
          </div>

          {/* Verify Button */}
          <button className="w-full bg-gradient-to-r from-purple-500 to-blue-500 text-white py-3 rounded-lg font-semibold transition transform hover:scale-105 hover:shadow-lg">
            Verify OTP
          </button>

          {/* Resend */}
          <p className="text-sm text-gray-500 mt-4">
            Didn't receive code?{' '}
            <span className="text-blue-600 cursor-pointer hover:underline">
              Resend
            </span>
          </p>

          {/* Back */}
          <div className="mt-4">
            <Link href="/auth/login" className="text-gray-600 hover:underline text-sm">
              Back to Login
            </Link>
          </div>
        </div>
      </div>

      {/* Animation */}
      <style jsx>{`
        .animate-fadeIn {
          animation: fadeIn 0.6s ease-in-out;
        }

        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(15px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </div>
  );
}