"use client";
import { motion } from "framer-motion";
import {
  HiOutlineCurrencyDollar,
  HiOutlineUserGroup,
  HiOutlineAcademicCap,
  HiOutlineTrendingUp,
  HiOutlineChartBar,
  HiOutlineCalendar,
} from "react-icons/hi";

const stats = [
  {
    label: "মোট Revenue Target",
    value: "৳1,44,00,000",
    sub: "Yearly",
    icon: HiOutlineCurrencyDollar,
    color: "#41bfb8",
    bg: "rgba(65,191,184,0.1)",
  },
  {
    label: "Monthly Target",
    value: "৳12,00,000",
    sub: "Per Month",
    icon: HiOutlineTrendingUp,
    color: "#3b82f6",
    bg: "rgba(59,130,246,0.1)",
  },
  {
    label: "মোট Students",
    value: "30+",
    sub: "This Month",
    icon: HiOutlineUserGroup,
    color: "#8b5cf6",
    bg: "rgba(139,92,246,0.1)",
  },
  {
    label: "Active Courses",
    value: "4",
    sub: "Running Now",
    icon: HiOutlineAcademicCap,
    color: "#f59e0b",
    bg: "rgba(245,158,11,0.1)",
  },
];

const recentActivities = [
  { text: "Offline Batch #12 শুরু হয়েছে", time: "2 ঘণ্টা আগে", color: "#10b981" },
  { text: "Sales Team — 5 নতুন lead যোগ হয়েছে", time: "4 ঘণ্টা আগে", color: "#3b82f6" },
  { text: "Monthly KPI report ready", time: "গতকাল", color: "#f59e0b" },
  { text: "Online Course-এ 3 জন ভর্তি", time: "গতকাল", color: "#8b5cf6" },
  { text: "Seminar plan approved by GM", time: "2 দিন আগে", color: "#41bfb8" },
];

const container = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.08 } },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 },
};

export default function DashboardPage() {
  return (
    <motion.div variants={container} initial="hidden" animate="show">
      {/* Header */}
      <motion.div variants={item} className="mb-6">
        <h1 className="text-2xl font-semibold text-[#111827]">
          Dashboard
        </h1>
        <p className="text-[#6b7280] mt-1 text-sm">
          KPI Management System — সামগ্রিক পরিস্থিতি
        </p>
      </motion.div>

      {/* Stats Cards */}
      <motion.div variants={item} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {stats.map((s, i) => (
          <motion.div
            key={i}
            whileHover={{ y: -4 }}
            className="bg-white border border-[#f3f4f6] rounded-2xl p-5 hover:shadow-[0_10px_30px_rgba(0,0,0,0.08)] transition-shadow"
          >
            <div className="flex items-center justify-between mb-3">
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center"
                style={{ background: s.bg }}
              >
                <s.icon className="w-5 h-5" style={{ color: s.color }} />
              </div>
              <span className="text-[11px] font-medium px-2 py-0.5 rounded-full" style={{ color: s.color, background: s.bg }}>
                {s.sub}
              </span>
            </div>
            <p className="text-[22px] font-bold text-[#111827] font-inter">{s.value}</p>
            <p className="text-[12px] text-[#9ca3af] mt-1">{s.label}</p>
          </motion.div>
        ))}
      </motion.div>

      {/* Content Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Revenue Chart Placeholder */}
        <motion.div
          variants={item}
          className="lg:col-span-2 bg-white border border-[#f3f4f6] rounded-2xl p-6"
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-[15px] font-semibold text-[#111827]">
              <HiOutlineChartBar className="inline w-4 h-4 mr-2 text-[#41bfb8]" />
              Monthly Revenue Overview
            </h3>
            <select className="text-[12px] text-[#6b7280] border border-[#e5e7eb] rounded-lg px-3 py-1.5 outline-none focus:border-[#41bfb8]">
              <option>2026</option>
              <option>2025</option>
            </select>
          </div>
          {/* Bar Chart Visual */}
          <div className="flex items-end gap-3 h-48 px-2">
            {["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"].map(
              (m, i) => {
                const h = Math.floor(Math.random() * 60 + 20);
                return (
                  <div key={m} className="flex-1 flex flex-col items-center gap-1">
                    <motion.div
                      initial={{ height: 0 }}
                      animate={{ height: `${h}%` }}
                      transition={{ delay: i * 0.05, duration: 0.5 }}
                      className="w-full rounded-t-md"
                      style={{
                        background: i <= 2 ? "linear-gradient(180deg, #41bfb8, #2d9a94)" : "#e5e7eb",
                      }}
                    />
                    <span className="text-[10px] text-[#9ca3af]">{m}</span>
                  </div>
                );
              }
            )}
          </div>
        </motion.div>

        {/* Recent Activity */}
        <motion.div
          variants={item}
          className="bg-white border border-[#f3f4f6] rounded-2xl p-6"
        >
          <h3 className="text-[15px] font-semibold text-[#111827] mb-4">
            <HiOutlineCalendar className="inline w-4 h-4 mr-2 text-[#41bfb8]" />
            Recent Activity
          </h3>
          <div className="space-y-3">
            {recentActivities.map((a, i) => (
              <div key={i} className="flex items-start gap-3">
                <div
                  className="w-2 h-2 rounded-full mt-1.5 flex-shrink-0"
                  style={{ background: a.color }}
                />
                <div className="flex-1 min-w-0">
                  <p className="text-[13px] text-[#414042] truncate">{a.text}</p>
                  <p className="text-[11px] text-[#9ca3af]">{a.time}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Course-wise Summary */}
      <motion.div variants={item} className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-4">
        {[
          { name: "Offline Course", icon: "🏢", color: "#3b82f6", students: 15, revenue: "2,25,000" },
          { name: "Online Course", icon: "💻", color: "#10b981", students: 10, revenue: "1,00,000" },
          { name: "Recorded Course", icon: "🎥", color: "#f59e0b", students: 5, revenue: "25,000" },
        ].map((c, i) => (
          <motion.div
            key={i}
            whileHover={{ y: -3 }}
            className="bg-white border border-[#f3f4f6] rounded-2xl p-5 transition-shadow hover:shadow-soft"
            style={{ borderLeft: `4px solid ${c.color}` }}
          >
            <div className="flex items-center gap-2 mb-3">
              <span className="text-lg">{c.icon}</span>
              <span className="text-[14px] font-semibold text-[#111827]">{c.name}</span>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div>
                <p className="text-[11px] text-[#9ca3af]">Students</p>
                <p className="text-[18px] font-bold font-inter" style={{ color: c.color }}>{c.students}</p>
              </div>
              <div>
                <p className="text-[11px] text-[#9ca3af]">Revenue</p>
                <p className="text-[14px] font-semibold font-inter text-[#111827]">৳{c.revenue}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </motion.div>
  );
}
