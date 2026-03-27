"use client";
import { HiOutlineBell, HiOutlineSearch } from "react-icons/hi";

export default function TopBar() {
  return (
    <header className="sticky top-0 z-30 bg-white/80 backdrop-blur-md border-b border-[#f3f4f6] px-6 py-3 flex items-center justify-between">
      {/* Search */}
      <div className="relative w-80">
        <HiOutlineSearch className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#9ca3af]" />
        <input
          type="text"
          placeholder="Search..."
          className="w-full pl-10 pr-4 py-2 bg-[#f9fafb] border border-[#e5e7eb] rounded-lg text-[14px] text-[#414042] outline-none focus:border-[#41bfb8] focus:shadow-[0_0_0_3px_rgba(65,191,184,0.1)] transition-all duration-200"
        />
      </div>

      {/* Right Side */}
      <div className="flex items-center gap-4">
        {/* Notification */}
        <button className="relative p-2 rounded-lg hover:bg-[#f3f4f6] transition-colors">
          <HiOutlineBell className="w-5 h-5 text-[#6b7280]" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-[#ef4444] rounded-full"></span>
        </button>

        {/* Date */}
        <div className="text-[13px] text-[#9ca3af] font-inter">
          {new Date().toLocaleDateString("bn-BD", {
            weekday: "long",
            year: "numeric",
            month: "long",
            day: "numeric",
          })}
        </div>
      </div>
    </header>
  );
}
