import { FcGoogle } from "react-icons/fc";
import { FaFacebookF, FaApple } from "react-icons/fa";
import { useState } from "react";

const SignUp = () => {
  const handleSubmit = (e) => {
    e.preventDefault();
  };

  return (
    <div className="flex items-center justify-center w-full">
      <div className="bg-white shadow-lg rounded-xl p-8 max-w-sm w-full border border-[#e0d8c8]">
        <h1 className="text-3xl font-semibold text-center mb-6 text-[#4a3f35] tracking-wide">
          Create Account
        </h1>

        <form onSubmit={handleSubmit} className="space-y-4">

          <div>
            <label className="block mb-1 text-sm text-[#4a3f35]">
              Full Name
            </label>
            <input
              type="text"
              className="w-full px-3 py-2 rounded-md border border-[#d5cdbf] bg-[#faf7f2] focus:outline-none focus:ring-2 focus:ring-[#c39a6b]"
              placeholder="Enter your name"
            />
          </div>

          <div>
            <label className="block mb-1 text-sm text-[#4a3f35]">
              Email
            </label>
            <input
              type="email"
              className="w-full px-3 py-2 rounded-md border border-[#d5cdbf] bg-[#faf7f2] focus:outline-none focus:ring-2 focus:ring-[#c39a6b]"
              placeholder="Enter your email"
            />
          </div>

          <div>
            <label className="block mb-1 text-sm text-[#4a3f35]">
              Password
            </label>
            <input
              type="password"
              className="w-full px-3 py-2 rounded-md border border-[#d5cdbf] bg-[#faf7f2] focus:outline-none focus:ring-2 focus:ring-[#c39a6b]"
              placeholder="Enter your password"
            />
          </div>

          <button
            type="submit"
            className="w-full py-2 bg-[#c39a6b] hover:bg-[#a47e53] transition rounded-md font-medium text-white"
          >
            Sign Up
          </button>
        </form>

        <br />
        <div className="flex items-center gap-3 mb-6">
          <hr className="border-[#d5cdbf] w-full" />
          <span className="text-[#4a3f35] text-sm">or</span>
          <hr className="border-[#d5cdbf] w-full" />
        </div>

        <div className="space-y-3 mb-6">
          <button className="w-full flex items-center justify-center gap-2 py-2 border border-[#d5cdbf] rounded-md bg-white hover:bg-[#faf7f2] transition">
            <FcGoogle size={20} />
            <span className="text-sm font-medium text-[#4a3f35]">
              Sign Up with Google
            </span>
          </button>

          <button className="w-full flex items-center justify-center gap-2 py-2 border border-[#d5cdbf] rounded-md bg-white hover:bg-[#faf7f2] transition">
            <FaFacebookF size={20} className="text-[#1877f2]" />
            <span className="text-sm font-medium text-[#4a3f35]">
              Sign Up with Facebook
            </span>
          </button>

          <button className="w-full flex items-center justify-center gap-2 py-2 border border-[#d5cdbf] rounded-md bg-white hover:bg-[#faf7f2] transition">
            <FaApple size={20} />
            <span className="text-sm font-medium text-[#4a3f35]">
              Sign Up with Apple
            </span>
          </button>
        </div>

      </div>
    </div>
  );
};

export default SignUp;
