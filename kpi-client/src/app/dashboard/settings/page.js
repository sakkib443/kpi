"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { HiOutlineCog, HiOutlineOfficeBuilding, HiOutlineSave, HiOutlineTrash, HiPlus } from "react-icons/hi";

const container = { hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.06 } } };
const item = { hidden: { opacity: 0, y: 15 }, show: { opacity: 1, y: 0 } };

export default function SettingsPage() {
  const [company, setCompany] = useState({
    name: "BDCalling Academy",
    type: "IT Training Institute",
    yearlyTarget: 14400000,
    monthlyTarget: 1200000,
  });

  const [courses, setCourses] = useState([
    { id: 1, name: "Offline", color: "#3b82f6", icon: "🏢" },
    { id: 2, name: "Online", color: "#10b981", icon: "💻" },
    { id: 3, name: "Recorded", color: "#f59e0b", icon: "🎥" },
  ]);

  const [sources, setSources] = useState([
    { id: 1, name: "Paid Campaign", icon: "📢" },
    { id: 2, name: "Seminar/Event", icon: "🎤" },
    { id: 3, name: "University Program", icon: "🎓" },
    { id: 4, name: "Re-enrollment", icon: "🔄" },
  ]);

  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <motion.div variants={container} initial="hidden" animate="show">
      <motion.div variants={item} className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-semibold text-[#111827]">Settings</h1>
          <p className="text-[#6b7280] mt-1 text-sm">কোম্পানি ও system settings কাস্টমাইজ করুন</p>
        </div>
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={handleSave}
          className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-[13px] font-medium btn-gradient text-white shadow-teal"
        >
          <HiOutlineSave className="w-4 h-4" />
          {saved ? "Saved ✓" : "Save Changes"}
        </motion.button>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Company Info */}
        <motion.div variants={item} className="bg-white border border-[#f3f4f6] rounded-2xl p-6">
          <h3 className="text-[15px] font-semibold text-[#111827] mb-4 flex items-center gap-2">
            <HiOutlineOfficeBuilding className="w-4 h-4 text-[#41bfb8]" />
            Company Info
          </h3>
          <div className="space-y-4">
            <div>
              <label className="text-[12px] font-medium text-[#6b7280] uppercase tracking-wide">কোম্পানি নাম</label>
              <input type="text" value={company.name} onChange={(e) => setCompany(p => ({ ...p, name: e.target.value }))}
                className="mt-1 w-full px-4 py-2.5 bg-[#f9fafb] border border-[#e5e7eb] rounded-lg text-[14px] text-[#111827] outline-none focus:border-[#41bfb8] transition-colors" />
            </div>
            <div>
              <label className="text-[12px] font-medium text-[#6b7280] uppercase tracking-wide">কোম্পানি ধরন</label>
              <input type="text" value={company.type} onChange={(e) => setCompany(p => ({ ...p, type: e.target.value }))}
                className="mt-1 w-full px-4 py-2.5 bg-[#f9fafb] border border-[#e5e7eb] rounded-lg text-[14px] text-[#111827] outline-none focus:border-[#41bfb8] transition-colors" />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-[12px] font-medium text-[#6b7280] uppercase tracking-wide">বাৎসরিক Target (৳)</label>
                <input type="number" value={company.yearlyTarget} onChange={(e) => setCompany(p => ({ ...p, yearlyTarget: Number(e.target.value) }))}
                  className="mt-1 w-full px-4 py-2.5 bg-[#f9fafb] border border-[#e5e7eb] rounded-lg text-[14px] font-inter text-[#111827] outline-none focus:border-[#41bfb8] transition-colors" />
              </div>
              <div>
                <label className="text-[12px] font-medium text-[#6b7280] uppercase tracking-wide">মাসিক Target (৳)</label>
                <input type="number" value={company.monthlyTarget} onChange={(e) => setCompany(p => ({ ...p, monthlyTarget: Number(e.target.value) }))}
                  className="mt-1 w-full px-4 py-2.5 bg-[#f9fafb] border border-[#e5e7eb] rounded-lg text-[14px] font-inter text-[#111827] outline-none focus:border-[#41bfb8] transition-colors" />
              </div>
            </div>
          </div>
        </motion.div>

        {/* Course Types */}
        <motion.div variants={item} className="bg-white border border-[#f3f4f6] rounded-2xl p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-[15px] font-semibold text-[#111827] flex items-center gap-2">
              <HiOutlineCog className="w-4 h-4 text-[#41bfb8]" />
              Course Types
            </h3>
            <button onClick={() => setCourses(p => [...p, { id: Date.now(), name: "New Course", color: "#41bfb8", icon: "📚" }])}
              className="text-[12px] text-[#41bfb8] hover:text-[#2d9a94] font-medium flex items-center gap-1">
              <HiPlus className="w-3.5 h-3.5" /> Add
            </button>
          </div>
          <div className="space-y-3">
            {courses.map((c, i) => (
              <div key={c.id} className="flex items-center gap-3 p-3 bg-[#f9fafb] rounded-xl">
                <span className="text-lg">{c.icon}</span>
                <input type="text" value={c.name}
                  onChange={(e) => setCourses(p => p.map(x => x.id === c.id ? { ...x, name: e.target.value } : x))}
                  className="flex-1 px-3 py-1.5 bg-white border border-[#e5e7eb] rounded-lg text-[13px] text-[#111827] outline-none focus:border-[#41bfb8]" />
                <div className="w-6 h-6 rounded-full border-2 border-white shadow" style={{ background: c.color }} />
                <button onClick={() => setCourses(p => p.filter(x => x.id !== c.id))} className="text-[#9ca3af] hover:text-[#ef4444] transition-colors">
                  <HiOutlineTrash className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Enrollment Sources */}
        <motion.div variants={item} className="bg-white border border-[#f3f4f6] rounded-2xl p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-[15px] font-semibold text-[#111827]">Enrollment Sources</h3>
            <button onClick={() => setSources(p => [...p, { id: Date.now(), name: "New Source", icon: "📌" }])}
              className="text-[12px] text-[#41bfb8] hover:text-[#2d9a94] font-medium flex items-center gap-1">
              <HiPlus className="w-3.5 h-3.5" /> Add
            </button>
          </div>
          <div className="space-y-3">
            {sources.map((s) => (
              <div key={s.id} className="flex items-center gap-3 p-3 bg-[#f9fafb] rounded-xl">
                <span className="text-lg">{s.icon}</span>
                <input type="text" value={s.name}
                  onChange={(e) => setSources(p => p.map(x => x.id === s.id ? { ...x, name: e.target.value } : x))}
                  className="flex-1 px-3 py-1.5 bg-white border border-[#e5e7eb] rounded-lg text-[13px] text-[#111827] outline-none focus:border-[#41bfb8]" />
                <button onClick={() => setSources(p => p.filter(x => x.id !== s.id))} className="text-[#9ca3af] hover:text-[#ef4444] transition-colors">
                  <HiOutlineTrash className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Danger Zone */}
        <motion.div variants={item} className="bg-white border border-[#fecaca] rounded-2xl p-6">
          <h3 className="text-[15px] font-semibold text-[#ef4444] mb-3">Danger Zone</h3>
          <p className="text-[13px] text-[#6b7280] mb-4">
            সব data reset করলে ফিরে পাওয়া যাবে না। সাবধানে ব্যবহার করুন।
          </p>
          <button
            onClick={() => {
              if (confirm("সব data মুছে ফেলবেন? এটা undo করা যাবে না!")) {
                localStorage.clear();
                window.location.reload();
              }
            }}
            className="px-4 py-2 rounded-lg border border-[#fecaca] text-[#ef4444] text-[13px] font-medium hover:bg-[#fef2f2] transition-colors"
          >
            <HiOutlineTrash className="inline w-4 h-4 mr-1" />
            সব Data Reset করুন
          </button>
        </motion.div>
      </div>
    </motion.div>
  );
}
