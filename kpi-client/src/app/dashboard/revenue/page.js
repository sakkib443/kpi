"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { HiOutlineCurrencyDollar, HiOutlineTrendingUp, HiOutlineTrendingDown } from "react-icons/hi";

const months = ["জানুয়ারি", "ফেব্রুয়ারি", "মার্চ", "এপ্রিল", "মে", "জুন", "জুলাই", "আগস্ট", "সেপ্টেম্বর", "অক্টোবর", "নভেম্বর", "ডিসেম্বর"];

const initialRevenue = months.map((m, i) => ({
  month: m,
  target: 1200000,
  actual: i < 3 ? Math.floor(Math.random() * 400000 + 800000) : 0,
  offline: i < 3 ? Math.floor(Math.random() * 200000 + 400000) : 0,
  online: i < 3 ? Math.floor(Math.random() * 150000 + 200000) : 0,
  recorded: i < 3 ? Math.floor(Math.random() * 50000 + 100000) : 0,
}));

const container = { hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.04 } } };
const item = { hidden: { opacity: 0, y: 15 }, show: { opacity: 1, y: 0 } };

export default function RevenuePage() {
  const [data, setData] = useState(initialRevenue);

  const totalTarget = data.reduce((s, d) => s + d.target, 0);
  const totalActual = data.reduce((s, d) => s + d.actual, 0);
  const achievePct = Math.round((totalActual / totalTarget) * 100);

  const handleUpdate = (idx, field, value) => {
    setData(prev => {
      const updated = [...prev];
      updated[idx] = { ...updated[idx], [field]: Number(value) || 0 };
      if (field !== "target" && field !== "actual") {
        updated[idx].actual = updated[idx].offline + updated[idx].online + updated[idx].recorded;
      }
      return updated;
    });
  };

  const fmt = (v) => "৳" + Number(v).toLocaleString("en-IN");

  return (
    <motion.div variants={container} initial="hidden" animate="show">
      <motion.div variants={item} className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-semibold text-[#111827]">Revenue Tracker</h1>
          <p className="text-[#6b7280] mt-1 text-sm">মাসওয়ারি revenue entry ও tracking</p>
        </div>
      </motion.div>

      {/* Summary Cards */}
      <motion.div variants={item} className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
        <div className="bg-white border border-[#f3f4f6] rounded-2xl p-5">
          <p className="text-[12px] text-[#9ca3af] mb-1">Yearly Target</p>
          <p className="text-xl font-bold font-inter text-[#111827]">{fmt(totalTarget)}</p>
        </div>
        <div className="bg-white border border-[#f3f4f6] rounded-2xl p-5">
          <p className="text-[12px] text-[#9ca3af] mb-1">Achieved So Far</p>
          <p className="text-xl font-bold font-inter text-[#41bfb8]">{fmt(totalActual)}</p>
        </div>
        <div className="bg-white border border-[#f3f4f6] rounded-2xl p-5">
          <p className="text-[12px] text-[#9ca3af] mb-1">Achievement</p>
          <div className="flex items-center gap-2">
            <p className="text-xl font-bold font-inter" style={{ color: achievePct >= 70 ? "#10b981" : "#ef4444" }}>
              {achievePct}%
            </p>
            {achievePct >= 70 ? (
              <HiOutlineTrendingUp className="w-5 h-5 text-[#10b981]" />
            ) : (
              <HiOutlineTrendingDown className="w-5 h-5 text-[#ef4444]" />
            )}
          </div>
        </div>
      </motion.div>

      {/* Revenue Table */}
      <motion.div variants={item} className="bg-white border border-[#f3f4f6] rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-[#f3f4f6] bg-[#f9fafb]">
                <th className="text-left px-5 py-3 text-[11px] font-semibold text-[#6b7280] uppercase tracking-wider">মাস</th>
                <th className="text-center px-3 py-3 text-[11px] font-semibold text-[#6b7280] uppercase tracking-wider">Target (৳)</th>
                <th className="text-center px-3 py-3 text-[11px] font-semibold text-[#3b82f6] uppercase tracking-wider">Offline (৳)</th>
                <th className="text-center px-3 py-3 text-[11px] font-semibold text-[#10b981] uppercase tracking-wider">Online (৳)</th>
                <th className="text-center px-3 py-3 text-[11px] font-semibold text-[#f59e0b] uppercase tracking-wider">Recorded (৳)</th>
                <th className="text-center px-3 py-3 text-[11px] font-semibold text-[#6b7280] uppercase tracking-wider">Total Actual</th>
                <th className="text-center px-3 py-3 text-[11px] font-semibold text-[#6b7280] uppercase tracking-wider">Status</th>
              </tr>
            </thead>
            <tbody>
              {data.map((row, i) => {
                const pct = row.target > 0 ? Math.round((row.actual / row.target) * 100) : 0;
                const clr = pct >= 100 ? "#10b981" : pct >= 70 ? "#f59e0b" : pct > 0 ? "#ef4444" : "#9ca3af";
                return (
                  <motion.tr
                    key={i}
                    variants={item}
                    className="border-b border-[#f3f4f6] hover:bg-[#f9fafb] transition-colors"
                  >
                    <td className="px-5 py-3 text-[13px] font-medium text-[#111827]">{row.month}</td>
                    <td className="px-3 py-3 text-center text-[13px] font-inter text-[#414042]">{Number(row.target).toLocaleString("en-IN")}</td>
                    <td className="px-3 py-3 text-center">
                      <input type="number" value={row.offline || ""} onChange={(e) => handleUpdate(i, "offline", e.target.value)}
                        className="w-24 text-center px-2 py-1 border border-[#e5e7eb] rounded-lg text-[12px] font-inter font-semibold text-[#3b82f6] outline-none focus:border-[#41bfb8]" placeholder="0" />
                    </td>
                    <td className="px-3 py-3 text-center">
                      <input type="number" value={row.online || ""} onChange={(e) => handleUpdate(i, "online", e.target.value)}
                        className="w-24 text-center px-2 py-1 border border-[#e5e7eb] rounded-lg text-[12px] font-inter font-semibold text-[#10b981] outline-none focus:border-[#41bfb8]" placeholder="0" />
                    </td>
                    <td className="px-3 py-3 text-center">
                      <input type="number" value={row.recorded || ""} onChange={(e) => handleUpdate(i, "recorded", e.target.value)}
                        className="w-24 text-center px-2 py-1 border border-[#e5e7eb] rounded-lg text-[12px] font-inter font-semibold text-[#f59e0b] outline-none focus:border-[#41bfb8]" placeholder="0" />
                    </td>
                    <td className="px-3 py-3 text-center text-[13px] font-bold font-inter text-[#111827]">
                      {Number(row.actual).toLocaleString("en-IN")}
                    </td>
                    <td className="px-3 py-3 text-center">
                      <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full"
                        style={{ color: clr, background: clr + "18" }}>
                        {pct > 0 ? pct + "%" : "—"}
                      </span>
                    </td>
                  </motion.tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </motion.div>
    </motion.div>
  );
}
