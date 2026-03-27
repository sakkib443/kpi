"use client";
import { useSelector, useDispatch } from "react-redux";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import {
  HiOutlineMap,
  HiOutlinePlus,
  HiOutlineTrash,
  HiOutlinePencil,
  HiOutlineCalendar,
  HiOutlineCube,
  HiOutlineLink,
} from "react-icons/hi";
import { useState } from "react";
import { setActivePlan, deletePlan, renamePlan } from "@/redux/flowchartSlice";
import Link from "next/link";

const container = { hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.06 } } };
const item = { hidden: { opacity: 0, y: 15 }, show: { opacity: 1, y: 0 } };

export default function AllPlansPage() {
  const dispatch = useDispatch();
  const router = useRouter();
  const { plans, activePlanId } = useSelector((s) => s.flowchart);
  const [editingId, setEditingId] = useState(null);
  const [editTitle, setEditTitle] = useState("");

  const handleOpen = (id) => {
    dispatch(setActivePlan(id));
    router.push(`/dashboard/plan-builder/${id}`);
  };

  const handleDelete = (id, e) => {
    e.stopPropagation();
    if (confirm("এই plan মুছে ফেলবেন?")) {
      dispatch(deletePlan(id));
    }
  };

  const handleStartRename = (id, title, e) => {
    e.stopPropagation();
    setEditingId(id);
    setEditTitle(title);
  };

  const handleFinishRename = (id) => {
    if (editTitle.trim()) {
      dispatch(renamePlan({ id, title: editTitle.trim() }));
    }
    setEditingId(null);
  };

  const formatDate = (dateStr) => {
    if (!dateStr) return "—";
    try {
      return new Date(dateStr).toLocaleDateString("bn-BD", {
        year: "numeric", month: "long", day: "numeric",
      });
    } catch { return "—"; }
  };

  return (
    <motion.div variants={container} initial="hidden" animate="show">
      {/* Header */}
      <motion.div variants={item} className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-semibold text-[#111827]">All Plans</h1>
          <p className="text-[#6b7280] text-sm mt-1">আপনার সব revenue plan এখানে — ক্লিক করে open করুন</p>
        </div>
        <Link href="/dashboard/plan-builder/new">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-[13px] font-medium btn-gradient text-white shadow-teal"
          >
            <HiOutlinePlus className="w-4 h-4" />
            নতুন Plan
          </motion.button>
        </Link>
      </motion.div>

      {/* Plans Grid */}
      {plans.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {plans.map((plan) => {
            const nodeCount = plan.nodes?.length || 0;
            const connCount = plan.connections?.length || 0;
            const isActive = plan.id === activePlanId;

            return (
              <motion.div
                key={plan.id}
                variants={item}
                whileHover={{ y: -4, boxShadow: "0 12px 35px rgba(0,0,0,0.1)" }}
                onClick={() => handleOpen(plan.id)}
                className={`bg-white border-2 rounded-2xl p-5 cursor-pointer transition-all group ${
                  isActive ? "border-[#41bfb8]" : "border-[#f3f4f6] hover:border-[#41bfb8]"
                }`}
              >
                {/* Top bar */}
                <div className="flex items-start justify-between mb-3">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center"
                    style={{ background: "rgba(65,191,184,0.1)" }}>
                    <HiOutlineMap className="w-5 h-5 text-[#41bfb8]" />
                  </div>
                  <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button
                      onClick={(e) => handleStartRename(plan.id, plan.title, e)}
                      className="p-1.5 rounded-lg hover:bg-[#f3f4f6] transition-colors"
                      title="Rename"
                    >
                      <HiOutlinePencil className="w-3.5 h-3.5 text-[#6b7280]" />
                    </button>
                    <button
                      onClick={(e) => handleDelete(plan.id, e)}
                      className="p-1.5 rounded-lg hover:bg-[#fef2f2] transition-colors"
                      title="Delete"
                    >
                      <HiOutlineTrash className="w-3.5 h-3.5 text-[#ef4444]" />
                    </button>
                  </div>
                </div>

                {/* Title */}
                {editingId === plan.id ? (
                  <input
                    type="text"
                    value={editTitle}
                    onChange={(e) => setEditTitle(e.target.value)}
                    onBlur={() => handleFinishRename(plan.id)}
                    onKeyDown={(e) => { if (e.key === "Enter") handleFinishRename(plan.id); }}
                    onClick={(e) => e.stopPropagation()}
                    autoFocus
                    className="w-full text-[15px] font-semibold text-[#111827] border-b-2 border-[#41bfb8] outline-none pb-1 bg-transparent"
                  />
                ) : (
                  <h3 className="text-[15px] font-semibold text-[#111827] truncate group-hover:text-[#41bfb8] transition-colors">
                    {plan.title}
                  </h3>
                )}

                {/* Stats */}
                <div className="flex items-center gap-4 mt-3">
                  <div className="flex items-center gap-1.5 text-[12px] text-[#9ca3af]">
                    <HiOutlineCube className="w-3.5 h-3.5" />
                    <span>{nodeCount} nodes</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-[12px] text-[#9ca3af]">
                    <HiOutlineLink className="w-3.5 h-3.5" />
                    <span>{connCount} connections</span>
                  </div>
                </div>

                {/* Date + Active badge */}
                <div className="flex items-center justify-between mt-3 pt-3 border-t border-[#f3f4f6]">
                  <div className="flex items-center gap-1.5 text-[11px] text-[#9ca3af]">
                    <HiOutlineCalendar className="w-3.5 h-3.5" />
                    <span>{formatDate(plan.updatedAt || plan.createdAt)}</span>
                  </div>
                  {isActive && (
                    <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-[rgba(65,191,184,0.1)] text-[#41bfb8]">
                      Active
                    </span>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      ) : (
        /* Empty state */
        <motion.div variants={item} className="text-center py-20">
          <div className="w-20 h-20 rounded-2xl bg-[rgba(65,191,184,0.1)] flex items-center justify-center mx-auto mb-4">
            <HiOutlineMap className="w-10 h-10 text-[#41bfb8]" />
          </div>
          <h3 className="text-lg font-semibold text-[#111827] mb-2">কোনো Plan নেই</h3>
          <p className="text-[#9ca3af] text-sm mb-6">আপনার প্রথম revenue plan তৈরি করুন</p>
          <Link href="/dashboard/plan-builder/new">
            <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
              className="px-6 py-3 rounded-xl btn-gradient text-white text-[14px] font-medium shadow-teal">
              <HiOutlinePlus className="inline w-4 h-4 mr-2" />
              নতুন Plan তৈরি করুন
            </motion.button>
          </Link>
        </motion.div>
      )}
    </motion.div>
  );
}
