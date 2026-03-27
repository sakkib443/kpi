"use client";
import { HiOutlineSave, HiOutlineDownload, HiOutlineLink, HiOutlineFolder, HiX } from "react-icons/hi";
import { motion } from "framer-motion";

const nodeTypes = [
  { type: "header", label: "Header Box", desc: "Filled green (Revenue Target)", bg: "#41bfb8", text: "#fff" },
  { type: "box", label: "Outlined Box", desc: "Course type, category", bg: "#fff", text: "#41bfb8", border: true },
  { type: "tag", label: "Small Tag", desc: "Source/category pill", bg: "#e8f8f7", text: "#1a7a74" },
  { type: "input", label: "Input Box", desc: "Data entry fields", bg: "#fff", text: "#6b7280", border: true },
  { type: "subtotal", label: "Subtotal", desc: "Subtotal calculation", bg: "#fff", text: "#41bfb8", border: true },
  { type: "result", label: "Result Box", desc: "Final total", bg: "#41bfb8", text: "#fff" },
];

export default function Toolbar({
  planTitle, onTogglePlans, onAddNode, onSave, onExport, connectingFrom, onCancelConnect,
}) {
  return (
    <div className="bg-white border border-[#e5e7eb] rounded-xl px-4 py-2.5 mb-3">
      {/* Top Row */}
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-3">
          <motion.button whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
            onClick={onTogglePlans}
            className="flex items-center gap-2 px-3 py-1.5 rounded-lg border border-[#e5e7eb] text-[13px] font-medium text-[#414042] hover:border-[#41bfb8] hover:text-[#41bfb8] transition-all">
            <HiOutlineFolder className="w-4 h-4" /> Plans
          </motion.button>
          <div className="h-5 w-px bg-[#e5e7eb]" />
          <h2 className="text-[14px] font-semibold text-[#111827] truncate max-w-[300px]">{planTitle || "—"}</h2>
        </div>

        <div className="flex items-center gap-2">
          {connectingFrom && (
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#e8f8f7] border border-[#41bfb8] text-[12px] text-[#1a7a74] font-medium">
              <HiOutlineLink className="w-4 h-4 animate-pulse" />
              <span>টেনে অন্য node-এ ছাড়ুন / ক্লিক করুন</span>
              <button onClick={onCancelConnect} className="ml-1 p-0.5 rounded hover:bg-[#c7f0ed]">
                <HiX className="w-3.5 h-3.5" />
              </button>
            </div>
          )}
          <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
            onClick={onSave} className="flex items-center gap-1.5 px-4 py-2 rounded-lg btn-gradient text-white text-[13px] font-medium shadow-teal">
            <HiOutlineSave className="w-4 h-4" /> Save
          </motion.button>
          <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
            onClick={onExport} className="flex items-center gap-1.5 px-4 py-2 rounded-lg border border-[#e5e7eb] text-[13px] font-medium text-[#414042] hover:border-[#41bfb8] transition-all">
            <HiOutlineDownload className="w-4 h-4" /> Export PNG
          </motion.button>
        </div>
      </div>

      {/* Bottom Row: Node Types */}
      <div className="flex items-center gap-2 pt-2 border-t border-[#f3f4f6] overflow-x-auto">
        <span className="text-[11px] font-medium text-[#9ca3af] uppercase tracking-wider whitespace-nowrap mr-1">Add:</span>
        {nodeTypes.map((nt) => (
          <motion.button key={nt.type} whileHover={{ scale: 1.04, y: -1 }} whileTap={{ scale: 0.96 }}
            onClick={() => onAddNode(nt.type)}
            className="flex items-center gap-2 px-3 py-1.5 rounded-lg text-[12px] font-medium transition-all whitespace-nowrap hover:shadow-sm"
            style={{
              background: nt.bg, color: nt.text,
              border: nt.border ? `1.5px solid ${nt.text || "#41bfb8"}` : "1.5px solid transparent",
            }}
            title={nt.desc}
          >
            <div className="w-3 h-3 rounded" style={{
              background: nt.type === "header" || nt.type === "result" ? "rgba(255,255,255,0.4)" : nt.text,
              borderRadius: nt.type === "tag" ? "8px" : "4px",
            }} />
            {nt.label}
          </motion.button>
        ))}
      </div>
    </div>
  );
}
