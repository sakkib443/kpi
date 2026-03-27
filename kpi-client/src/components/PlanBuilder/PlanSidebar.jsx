"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import {
  HiPlus,
  HiOutlineTrash,
  HiOutlinePencil,
  HiX,
  HiOutlineCheck,
} from "react-icons/hi";

export default function PlanSidebar({
  plans,
  activePlanId,
  onSelect,
  onCreatePlan,
  onDeletePlan,
  onRenamePlan,
  onClose,
}) {
  const [editingId, setEditingId] = useState(null);
  const [editTitle, setEditTitle] = useState("");

  const startEditing = (plan) => {
    setEditingId(plan.id);
    setEditTitle(plan.title);
  };

  const confirmEdit = () => {
    if (editTitle.trim()) {
      onRenamePlan(editingId, editTitle.trim());
    }
    setEditingId(null);
  };

  return (
    <motion.div
      initial={{ x: -20, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      exit={{ x: -20, opacity: 0 }}
      className="w-[260px] bg-white border border-[#e5e7eb] rounded-xl shadow-medium overflow-hidden flex-shrink-0"
    >
      {/* Header */}
      <div className="px-4 py-3 border-b border-[#f3f4f6] flex items-center justify-between">
        <h3 className="text-[14px] font-semibold text-[#111827]">আমার Plans</h3>
        <div className="flex items-center gap-1">
          <button
            onClick={onCreatePlan}
            className="p-1.5 rounded-lg hover:bg-[rgba(65,191,184,0.1)] text-[#41bfb8] transition-colors"
            title="নতুন Plan"
          >
            <HiPlus className="w-4 h-4" />
          </button>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg hover:bg-[#f3f4f6] text-[#6b7280] transition-colors"
          >
            <HiX className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Plan List */}
      <div className="p-2 space-y-1 max-h-[400px] overflow-y-auto">
        {plans.map((plan) => (
          <div
            key={plan.id}
            className={`group rounded-lg px-3 py-2.5 cursor-pointer transition-all ${
              plan.id === activePlanId
                ? "bg-[rgba(65,191,184,0.1)] border border-[rgba(65,191,184,0.3)]"
                : "hover:bg-[#f9fafb] border border-transparent"
            }`}
            onClick={() => onSelect(plan.id)}
          >
            {editingId === plan.id ? (
              <div className="flex items-center gap-1">
                <input
                  type="text"
                  value={editTitle}
                  onChange={(e) => setEditTitle(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && confirmEdit()}
                  className="flex-1 px-2 py-1 text-[13px] bg-white border border-[#41bfb8] rounded outline-none"
                  autoFocus
                  onClick={(e) => e.stopPropagation()}
                />
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    confirmEdit();
                  }}
                  className="p-1 text-[#41bfb8]"
                >
                  <HiOutlineCheck className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <div className="flex items-center justify-between">
                <div className="flex-1 min-w-0">
                  <p className="text-[13px] font-medium text-[#111827] truncate">
                    {plan.title}
                  </p>
                  <p className="text-[11px] text-[#9ca3af] mt-0.5">
                    {new Date(plan.updatedAt).toLocaleDateString("bn-BD")}
                  </p>
                </div>
                <div className="flex items-center gap-0.5 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      startEditing(plan);
                    }}
                    className="p-1 rounded hover:bg-white text-[#6b7280] transition-colors"
                  >
                    <HiOutlinePencil className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      if (confirm("এই plan মুছে ফেলবেন?")) {
                        onDeletePlan(plan.id);
                      }
                    }}
                    className="p-1 rounded hover:bg-[#fef2f2] text-[#ef4444] transition-colors"
                  >
                    <HiOutlineTrash className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            )}
          </div>
        ))}

        {plans.length === 0 && (
          <p className="text-center text-[13px] text-[#9ca3af] py-6">
            কোনো plan নেই। নতুন তৈরি করুন!
          </p>
        )}
      </div>
    </motion.div>
  );
}
