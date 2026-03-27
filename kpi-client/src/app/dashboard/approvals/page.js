"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { HiOutlineCheckCircle, HiOutlineClock, HiOutlineX, HiOutlineEye } from "react-icons/hi";

const initialApprovals = [
  { id: 1, title: "Q1 2026 Revenue Plan", type: "Plan", submittedBy: "সাকিব", role: "Training Manager", date: "২৫ মার্চ, ২০২৬", status: "pending" },
  { id: 2, title: "Sales Campaign Budget — March", type: "Budget", submittedBy: "রাফি", role: "Sales Manager", date: "২৩ মার্চ, ২০২৬", status: "pending" },
  { id: 3, title: "University Partnership Proposal", type: "Plan", submittedBy: "তানভীর", role: "Sales Executive", date: "২০ মার্চ, ২০২৬", status: "approved" },
  { id: 4, title: "New Course Launch — AI & Automation", type: "Course", submittedBy: "সাকিব", role: "Training Manager", date: "১৮ মার্চ, ২০২৬", status: "approved" },
  { id: 5, title: "Seminar Budget — April", type: "Budget", submittedBy: "রাফি", role: "Sales Manager", date: "১৫ মার্চ, ২০২৬", status: "rejected" },
];

const statusConfig = {
  pending: { label: "Pending", color: "#f59e0b", bg: "rgba(245,158,11,0.1)", icon: HiOutlineClock },
  approved: { label: "Approved", color: "#10b981", bg: "rgba(16,185,129,0.1)", icon: HiOutlineCheckCircle },
  rejected: { label: "Rejected", color: "#ef4444", bg: "rgba(239,68,68,0.1)", icon: HiOutlineX },
};

const container = { hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.06 } } };
const item = { hidden: { opacity: 0, y: 15 }, show: { opacity: 1, y: 0 } };

export default function ApprovalsPage() {
  const [approvals, setApprovals] = useState(initialApprovals);
  const [filter, setFilter] = useState("all");

  const filtered = filter === "all" ? approvals : approvals.filter(a => a.status === filter);

  const handleAction = (id, action) => {
    setApprovals(prev => prev.map(a => a.id === id ? { ...a, status: action } : a));
  };

  const counts = {
    pending: approvals.filter(a => a.status === "pending").length,
    approved: approvals.filter(a => a.status === "approved").length,
    rejected: approvals.filter(a => a.status === "rejected").length,
  };

  return (
    <motion.div variants={container} initial="hidden" animate="show">
      <motion.div variants={item} className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-semibold text-[#111827]">Approvals</h1>
          <p className="text-[#6b7280] mt-1 text-sm">Plans ও requests approve/reject করুন</p>
        </div>
      </motion.div>

      {/* Stats */}
      <motion.div variants={item} className="grid grid-cols-3 gap-3 mb-6">
        {Object.entries(statusConfig).map(([key, conf]) => (
          <button key={key} onClick={() => setFilter(filter === key ? "all" : key)}
            className={`p-4 rounded-xl border text-center transition-all ${
              filter === key ? "border-2" : "border-[#f3f4f6] bg-white"
            }`}
            style={filter === key ? { borderColor: conf.color, background: conf.bg } : {}}>
            <p className="text-2xl font-bold font-inter" style={{ color: conf.color }}>{counts[key]}</p>
            <p className="text-[12px] text-[#6b7280]">{conf.label}</p>
          </button>
        ))}
      </motion.div>

      {/* List */}
      <div className="space-y-3">
        {filtered.map((a, i) => {
          const conf = statusConfig[a.status];
          return (
            <motion.div
              key={a.id}
              variants={item}
              className="bg-white border border-[#f3f4f6] rounded-2xl p-5 flex items-center justify-between hover:shadow-soft transition-all"
            >
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center"
                  style={{ background: conf.bg }}>
                  <conf.icon className="w-5 h-5" style={{ color: conf.color }} />
                </div>
                <div>
                  <p className="text-[14px] font-semibold text-[#111827]">{a.title}</p>
                  <p className="text-[12px] text-[#9ca3af]">
                    {a.submittedBy} ({a.role}) • {a.date}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-[11px] font-semibold px-3 py-1 rounded-full"
                  style={{ color: conf.color, background: conf.bg }}>
                  {conf.label}
                </span>
                {a.status === "pending" && (
                  <>
                    <button onClick={() => handleAction(a.id, "approved")}
                      className="px-3 py-1.5 rounded-lg text-[12px] font-medium text-white bg-[#10b981] hover:bg-[#059669] transition-colors">
                      Approve
                    </button>
                    <button onClick={() => handleAction(a.id, "rejected")}
                      className="px-3 py-1.5 rounded-lg text-[12px] font-medium text-[#ef4444] border border-[#fecaca] hover:bg-[#fef2f2] transition-colors">
                      Reject
                    </button>
                  </>
                )}
              </div>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
}
