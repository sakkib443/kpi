"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import {
  HiOutlineChartBar,
  HiOutlineCalendar,
  HiOutlineCheckCircle,
  HiOutlineClock,
} from "react-icons/hi";

const dailyKPIs = [
  { id: 1, name: "ক্লাস মনিটর করা", target: 5, actual: 0, unit: "টি" },
  { id: 2, name: "Student Attendance চেক", target: 90, actual: 0, unit: "%" },
  { id: 3, name: "Trainer Performance Review", target: 3, actual: 0, unit: "টি" },
  { id: 4, name: "Student Feedback সংগ্রহ", target: 10, actual: 0, unit: "টি" },
  { id: 5, name: "Course Content Update", target: 2, actual: 0, unit: "ঘণ্টা" },
];

const monthlyKPIs = [
  { id: 1, name: "নতুন Batch শুরু", target: 4, actual: 2, unit: "টি" },
  { id: 2, name: "Course Completion Rate", target: 85, actual: 78, unit: "%" },
  { id: 3, name: "Student Satisfaction Score", target: 9, actual: 8.5, unit: "/10" },
  { id: 4, name: "চলমান Batch সংখ্যা", target: 8, actual: 6, unit: "টি" },
  { id: 5, name: "মোট Active Students", target: 100, actual: 72, unit: "জন" },
  { id: 6, name: "Department Revenue", target: 1200000, actual: 850000, unit: "৳" },
];

const yearlyKPIs = [
  { id: 1, name: "মোট Student ভর্তি", target: 500, actual: 125, unit: "জন" },
  { id: 2, name: "মোট Batch সম্পন্ন", target: 48, actual: 12, unit: "টি" },
  { id: 3, name: "Student Success Rate", target: 80, actual: 72, unit: "%" },
  { id: 4, name: "নতুন Course Launch", target: 6, actual: 1, unit: "টি" },
  { id: 5, name: "Department Revenue", target: 14400000, actual: 3200000, unit: "৳" },
];

function getStatus(actual, target) {
  const pct = (actual / target) * 100;
  if (pct >= 100) return { label: "Achieved", color: "#10b981", bg: "rgba(16,185,129,0.1)" };
  if (pct >= 70) return { label: "On Track", color: "#f59e0b", bg: "rgba(245,158,11,0.1)" };
  return { label: "At Risk", color: "#ef4444", bg: "rgba(239,68,68,0.1)" };
}

function formatValue(val, unit) {
  if (unit === "৳") return "৳" + Number(val).toLocaleString("en-IN");
  return val + " " + unit;
}

const container = { hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.05 } } };
const item = { hidden: { opacity: 0, y: 15 }, show: { opacity: 1, y: 0 } };

export default function MyKpiPage() {
  const [activeTab, setActiveTab] = useState("daily");
  const [dailyData, setDailyData] = useState(dailyKPIs);

  const tabs = [
    { key: "daily", label: "Daily", icon: HiOutlineClock },
    { key: "monthly", label: "Monthly", icon: HiOutlineCalendar },
    { key: "yearly", label: "Yearly", icon: HiOutlineChartBar },
  ];

  const currentData = activeTab === "daily" ? dailyData : activeTab === "monthly" ? monthlyKPIs : yearlyKPIs;

  const handleDailyUpdate = (id, value) => {
    setDailyData(prev => prev.map(k => k.id === id ? { ...k, actual: Number(value) || 0 } : k));
  };

  return (
    <motion.div variants={container} initial="hidden" animate="show">
      <motion.div variants={item} className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-semibold text-[#111827]">My KPI</h1>
          <p className="text-[#6b7280] mt-1 text-sm">আপনার Daily, Monthly ও Yearly KPI ট্র্যাক করুন</p>
        </div>
        <div className="text-right">
          <p className="text-[13px] font-medium text-[#41bfb8]">Training Manager</p>
          <p className="text-[11px] text-[#9ca3af]">
            {new Date().toLocaleDateString("bn-BD", { year: "numeric", month: "long", day: "numeric" })}
          </p>
        </div>
      </motion.div>

      {/* Tabs */}
      <motion.div variants={item} className="flex gap-2 mb-6">
        {tabs.map(t => (
          <button
            key={t.key}
            onClick={() => setActiveTab(t.key)}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-[13px] font-medium transition-all ${
              activeTab === t.key
                ? "btn-gradient text-white shadow-teal"
                : "bg-white border border-[#e5e7eb] text-[#6b7280] hover:border-[#41bfb8] hover:text-[#41bfb8]"
            }`}
          >
            <t.icon className="w-4 h-4" />
            {t.label}
          </button>
        ))}
      </motion.div>

      {/* KPI Table */}
      <motion.div variants={item} className="bg-white border border-[#f3f4f6] rounded-2xl overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="border-b border-[#f3f4f6]">
              <th className="text-left px-6 py-3.5 text-[12px] font-semibold text-[#6b7280] uppercase tracking-wider bg-[#f9fafb]">KPI Name</th>
              <th className="text-center px-4 py-3.5 text-[12px] font-semibold text-[#6b7280] uppercase tracking-wider bg-[#f9fafb]">Target</th>
              <th className="text-center px-4 py-3.5 text-[12px] font-semibold text-[#6b7280] uppercase tracking-wider bg-[#f9fafb]">Actual</th>
              <th className="text-center px-4 py-3.5 text-[12px] font-semibold text-[#6b7280] uppercase tracking-wider bg-[#f9fafb]">Progress</th>
              <th className="text-center px-4 py-3.5 text-[12px] font-semibold text-[#6b7280] uppercase tracking-wider bg-[#f9fafb]">Status</th>
            </tr>
          </thead>
          <tbody>
            {currentData.map((kpi, i) => {
              const pct = kpi.target > 0 ? Math.min(Math.round((kpi.actual / kpi.target) * 100), 100) : 0;
              const status = getStatus(kpi.actual, kpi.target);
              return (
                <motion.tr
                  key={kpi.id}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.04 }}
                  className="border-b border-[#f3f4f6] hover:bg-[#f9fafb] transition-colors"
                >
                  <td className="px-6 py-4 text-[14px] text-[#111827] font-medium">{kpi.name}</td>
                  <td className="text-center px-4 py-4 text-[14px] font-semibold font-inter text-[#414042]">
                    {formatValue(kpi.target, kpi.unit)}
                  </td>
                  <td className="text-center px-4 py-4">
                    {activeTab === "daily" ? (
                      <input
                        type="number"
                        value={kpi.actual}
                        onChange={(e) => handleDailyUpdate(kpi.id, e.target.value)}
                        className="w-20 text-center px-2 py-1.5 border border-[#e5e7eb] rounded-lg text-[14px] font-inter font-semibold text-[#111827] outline-none focus:border-[#41bfb8] transition-colors"
                      />
                    ) : (
                      <span className="text-[14px] font-semibold font-inter text-[#111827]">
                        {formatValue(kpi.actual, kpi.unit)}
                      </span>
                    )}
                  </td>
                  <td className="px-4 py-4">
                    <div className="flex items-center justify-center gap-2">
                      <div className="w-24 h-2 bg-[#e5e7eb] rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${pct}%` }}
                          transition={{ duration: 0.6, delay: i * 0.05 }}
                          className="h-full rounded-full"
                          style={{ background: `linear-gradient(90deg, ${status.color}, ${status.color}dd)` }}
                        />
                      </div>
                      <span className="text-[12px] font-semibold font-inter" style={{ color: status.color }}>
                        {pct}%
                      </span>
                    </div>
                  </td>
                  <td className="text-center px-4 py-4">
                    <span
                      className="text-[11px] font-semibold px-3 py-1 rounded-full"
                      style={{ color: status.color, background: status.bg }}
                    >
                      {status.label}
                    </span>
                  </td>
                </motion.tr>
              );
            })}
          </tbody>
        </table>
      </motion.div>
    </motion.div>
  );
}
