import React, { memo, useState } from "react";
import { useSelector } from "react-redux";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  // ✅ Get user from Redux
  const user = useSelector((state) => state.auth.user);
console.log("USER:", user);
  // ✅ Extract first letter safely
  const userInitial =
  user?.name?.[0]?.toUpperCase() ||
  user?.firstName?.[0]?.toUpperCase() ||
  "?";

  return (
    <header className="w-full sticky top-0 z-50 bg-white h-16 border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between">

        {/* LEFT LOGO */}
        <div className="flex items-center gap-2 cursor-pointer">
          <span className="text-xl font-bold text-indigo-600">
            LibraryHub
          </span>
        </div>

        {/* MIDDLE SEARCH */}
        <div className="hidden md:flex items-center gap-3 
                        bg-white border border-gray-200 shadow-sm 
                        rounded-full px-5 py-2 cursor-pointer
                        hover:shadow-md transition">
          <span className="text-sm font-medium text-gray-700">Anywhere</span>
          <span className="w-px h-4 bg-gray-300" />
          <span className="text-sm font-medium text-gray-700">Any week</span>
          <span className="w-px h-4 bg-gray-300" />
          <span className="text-sm text-gray-500">Add guests</span>
          <div className="ml-2 bg-indigo-600 text-white w-8 h-8 flex items-center justify-center rounded-full">
            🔍
          </div>
        </div>

        {/* RIGHT PROFILE */}
        <div className="hidden sm:flex items-center gap-4">
          <button className="text-sm font-medium text-gray-700 hover:bg-gray-100 px-3 py-2 rounded-full transition">
            Become a Host
          </button>

          <div className="flex items-center gap-3 border border-gray-300 
                          rounded-full px-3 py-1.5 cursor-pointer
                          hover:shadow-md transition">

            <span className="text-lg">☰</span>

            {/* ✅ Dynamic Avatar */}
            <div className="w-8 h-8 bg-indigo-600 text-white rounded-full flex items-center justify-center text-sm font-semibold">
              {userInitial}
            </div>
          </div>
        </div>

        {/* MOBILE MENU BUTTON */}
        <button
          className="sm:hidden p-2 border border-gray-300 rounded-lg 
                     hover:bg-gray-100 transition"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          ☰
        </button>
      </div>

      {/* MOBILE MENU */}
      {menuOpen && (
        <div className="sm:hidden bg-white border-t border-gray-200 shadow-md">
          <ul className="flex flex-col p-4 space-y-4">
            <li className="text-gray-700 text-base cursor-pointer">Anywhere</li>
            <li className="text-gray-700 text-base cursor-pointer">Any week</li>
            <li className="text-gray-700 text-base cursor-pointer">Become a Host</li>

            <li className="flex items-center gap-3 cursor-pointer">
              <div className="w-8 h-8 bg-indigo-600 text-white rounded-full flex items-center justify-center text-sm font-semibold">
                {userInitial}
              </div>
              <span className="text-gray-700 text-base">
                {user?.name || user?.firstName || "Profile"}
              </span>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}

export default memo(Navbar);