"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { HiOutlineUserGroup, HiOutlineFilter, HiOutlineEye } from "react-icons/hi";

const teamMembers = [
  {
    id: 1, name: "রাফি", role: "Sales Manager", dept: "Sales", avatar: "R",
    kpis: { leads: { target: 100, actual: 78 }, enrollment: { target: 30, actual: 22 }, revenue: { target: 600000, actual: 440000 } },
  },
  {
    id: 2, name: "তানভীর", role: "Sales Executive", dept: "Sales", avatar: "T",
    kpis: { leads: { target: 50, actual: 45 }, enrollment: { target: 15, actual: 12 }, revenue: { target: 300000, actual: 240000 } },
  },
  {
    id: 3, name: "মাহি", role: "Sales Executive", dept: "Sales", avatar: "M",
    kpis: { leads: { target: 50, actual: 38 }, enrollment: { target: 15, actual: 10 }, revenue: { target: 300000, actual: 200000 } },
  },
  {
    id: 4, name: "সাকিব", role: "Training Manager", dept: "Training", avatar: "S",
    kpis: { leads: { target: 0, actual: 0 }, enrollment: { target: 100, actual: 72 }, revenue: { target: 1200000, actual: 850000 } },
  },
];

function getPct(a, t) { return t > 0 ? Math.min(Math.round((a / t) * 100), 100) : 0; }
function getColor(pct) { return pct >= 100 ? "#10b981" : pct >= 70 ? "#f59e0b" : "#ef4444"; }

const container = { hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.08 } } };
const item = { hidden: { opacity: 0, y: 15 }, show: { opacity: 1, y: 0 } };

export default function TeamKpiPage() {
  const [filter, setFilter] = useState("all");
  const filtered = filter === "all" ? teamMembers : teamMembers.filter(m => m.dept.toLowerCase() === filter);

  return (
    <motion.div variants={container} initial="hidden" animate="show">
      <motion.div variants={item} className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-semibold text-[#111827]">Team KPI</h1>
          <p className="text-[#6b7280] mt-1 text-sm">টিম মেম্বারদের পারফরম্যান্স — Monthly Overview</p>
        </div>
        <div className="flex gap-2">
          {["all", "sales", "training"].map(f => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-4 py-2 rounded-lg text-[12px] font-medium transition-all ${
                filter === f
                  ? "btn-gradient text-white"
                  : "bg-white border border-[#e5e7eb] text-[#6b7280] hover:border-[#41bfb8]"
              }`}
            >
              {f === "all" ? "সবাই" : f === "sales" ? "Sales" : "Training"}
            </button>
          ))}
        </div>
      </motion.div>

      {/* Team Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filtered.map((member, i) => {
          const overallPct = Math.round(
            Object.values(member.kpis).reduce((sum, k) => sum + (k.target > 0 ? getPct(k.actual, k.target) : 0), 0) /
            Object.values(member.kpis).filter(k => k.target > 0).length
          );
          const overallColor = getColor(overallPct);

          return (
            <motion.div
              key={member.id}
              variants={item}
              whileHover={{ y: -3 }}
              className="bg-white border border-[#f3f4f6] rounded-2xl p-5 hover:shadow-soft transition-all"
            >
              {/* Header */}
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full flex items-center justify-center font-semibold text-white text-sm"
                    style={{ background: member.dept === "Sales" ? "#10b981" : "#8b5cf6" }}>
                    {member.avatar}
                  </div>
                  <div>
                    <p className="text-[14px] font-semibold text-[#111827]">{member.name}</p>
                    <p className="text-[11px] text-[#9ca3af]">{member.role}</p>
                  </div>
                </div>
                <div className="text-center">
                  <div className="w-12 h-12 rounded-full border-[3px] flex items-center justify-center"
                    style={{ borderColor: overallColor }}>
                    <span className="text-[12px] font-bold font-inter" style={{ color: overallColor }}>{overallPct}%</span>
                  </div>
                </div>
              </div>

              {/* KPIs */}
              <div className="space-y-3">
                {member.kpis.leads.target > 0 && (
                  <KpiRow label="Leads" actual={member.kpis.leads.actual} target={member.kpis.leads.target} unit="টি" />
                )}
                <KpiRow label="Enrollment" actual={member.kpis.enrollment.actual} target={member.kpis.enrollment.target} unit="জন" />
                <KpiRow
                  label="Revenue"
                  actual={member.kpis.revenue.actual}
                  target={member.kpis.revenue.target}
                  unit="৳"
                  isCurrency
                />
              </div>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
}

function KpiRow({ label, actual, target, unit, isCurrency }) {
  const pct = getPct(actual, target);
  const color = getColor(pct);
  const fmt = (v) => isCurrency ? "৳" + Number(v).toLocaleString("en-IN") : v + " " + unit;

  return (
    <div>
      <div className="flex items-center justify-between mb-1">
        <span className="text-[12px] text-[#6b7280]">{label}</span>
        <span className="text-[11px] font-inter">
          <span className="font-semibold text-[#111827]">{fmt(actual)}</span>
          <span className="text-[#9ca3af]"> / {fmt(target)}</span>
        </span>
      </div>
      <div className="h-1.5 bg-[#e5e7eb] rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${pct}%` }}
          transition={{ duration: 0.6 }}
          className="h-full rounded-full"
          style={{ background: color }}
        />
      </div>
    </div>
  );
}
