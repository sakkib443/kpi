"use client";
import { motion } from "framer-motion";
import { HiX, HiPlus, HiOutlineLockClosed, HiOutlineLockOpen } from "react-icons/hi";

const typeOptions = [
  { type: "header", label: "Header (Filled)" },
  { type: "box", label: "Outlined Box" },
  { type: "tag", label: "Small Tag" },
  { type: "input", label: "Input Box" },
  { type: "subtotal", label: "Subtotal" },
  { type: "result", label: "Result (Filled)" },
];

const colorOptions = [
  "#41bfb8", "#3b82f6", "#10b981", "#f59e0b", "#8b5cf6", "#ef4444", "#ec4899", "#1a1a2e",
];

export default function NodeEditor({ node, onUpdate, onDelete, onClose, onToggleLock }) {
  const isLocked = node.locked;
  const addField = () => {
    onUpdate({ fields: [...(node.fields || []), { key: `f${Date.now()}`, label: "Field", value: "0" }] });
  };

  return (
    <motion.div initial={{ x: 40, opacity: 0 }} animate={{ x: 0, opacity: 1 }} exit={{ x: 40, opacity: 0 }}
      className="w-[280px] bg-white border border-[#e5e7eb] rounded-xl shadow-medium overflow-hidden flex-shrink-0">

      <div className="px-4 py-3 flex items-center justify-between border-b border-[#f3f4f6]">
        <h3 className="text-[13px] font-semibold text-[#111827]">Node Settings</h3>
        <button onClick={onClose} className="p-1 rounded hover:bg-[#f3f4f6]"><HiX className="w-4 h-4 text-[#9ca3af]" /></button>
      </div>

      <div className="p-4 space-y-4 max-h-[calc(100vh-280px)] overflow-y-auto">
        {/* Lock Toggle */}
        <button
          onClick={() => onToggleLock && onToggleLock(node.id)}
          className={`w-full py-2.5 rounded-lg text-[13px] font-semibold flex items-center justify-center gap-2 transition-all ${
            isLocked
              ? "bg-[#fef3c7] border border-[#f59e0b] text-[#d97706]"
              : "bg-[#ecfdf5] border border-[#10b981] text-[#059669]"
          }`}
        >
          {isLocked ? (
            <><HiOutlineLockClosed className="w-4 h-4" /> Locked — Unlock করুন</>
          ) : (
            <><HiOutlineLockOpen className="w-4 h-4" /> Unlocked — Lock করুন</>
          )}
        </button>

        {isLocked && (
          <div className="text-[11px] text-[#9ca3af] text-center bg-[#f9fafb] rounded-lg py-2 px-3">
            🔒 Node locked — edit, move, delete বন্ধ আছে
          </div>
        )}
        {/* Type */}
        <div>
          <label className="text-[11px] font-medium text-[#9ca3af] uppercase tracking-wider">Type</label>
          <select value={node.type} onChange={(e) => onUpdate({ type: e.target.value })} disabled={isLocked}
            className={`mt-1 w-full px-3 py-2 bg-[#f9fafb] border border-[#e5e7eb] rounded-lg text-[13px] text-[#111827] outline-none focus:border-[#41bfb8] ${isLocked ? 'opacity-50 cursor-not-allowed' : ''}`}>
            {typeOptions.map(t => <option key={t.type} value={t.type}>{t.label}</option>)}
          </select>
        </div>

        {/* Label */}
        <div>
          <label className="text-[11px] font-medium text-[#9ca3af] uppercase tracking-wider">Label</label>
          <input type="text" value={node.label} onChange={(e) => onUpdate({ label: e.target.value })} disabled={isLocked}
            className={`mt-1 w-full px-3 py-2 bg-[#f9fafb] border border-[#e5e7eb] rounded-lg text-[13px] outline-none focus:border-[#41bfb8] ${isLocked ? 'opacity-50 cursor-not-allowed' : ''}`} />
        </div>

        {/* Value */}
        <div>
          <label className="text-[11px] font-medium text-[#9ca3af] uppercase tracking-wider">Value / Sub-text</label>
          <input type="text" value={node.value || ""} onChange={(e) => onUpdate({ value: e.target.value })}
            className="mt-1 w-full px-3 py-2 bg-[#f9fafb] border border-[#e5e7eb] rounded-lg text-[13px] outline-none focus:border-[#41bfb8]"
            placeholder="৳12,00,000 / 50 জন" />
        </div>

        {/* Color */}
        <div>
          <label className="text-[11px] font-medium text-[#9ca3af] uppercase tracking-wider">Color</label>
          <div className="mt-1 flex gap-2">
            {colorOptions.map(c => (
              <button key={c} onClick={() => onUpdate({ color: c })}
                className={`w-6 h-6 rounded-full border-2 transition-transform ${node.color === c ? "border-[#111827] scale-110" : "border-transparent"}`}
                style={{ background: c }} />
            ))}
          </div>
        </div>

        {/* Size */}
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="text-[11px] font-medium text-[#9ca3af] uppercase tracking-wider">Width</label>
            <input type="number" value={node.width} onChange={(e) => onUpdate({ width: Math.max(80, parseInt(e.target.value) || 180) })}
              className="mt-1 w-full px-3 py-2 bg-[#f9fafb] border border-[#e5e7eb] rounded-lg text-[13px] font-inter outline-none focus:border-[#41bfb8]" />
          </div>
          <div>
            <label className="text-[11px] font-medium text-[#9ca3af] uppercase tracking-wider">Height</label>
            <input type="number" value={node.height} onChange={(e) => onUpdate({ height: Math.max(30, parseInt(e.target.value) || 50) })}
              className="mt-1 w-full px-3 py-2 bg-[#f9fafb] border border-[#e5e7eb] rounded-lg text-[13px] font-inter outline-none focus:border-[#41bfb8]" />
          </div>
        </div>

        {/* Fields */}
        <div>
          <div className="flex items-center justify-between">
            <label className="text-[11px] font-medium text-[#9ca3af] uppercase tracking-wider">Extra Fields</label>
            <button onClick={addField} className="text-[11px] text-[#41bfb8] font-medium flex items-center gap-0.5">
              <HiPlus className="w-3 h-3" /> Add
            </button>
          </div>
          {node.fields?.map((f, i) => (
            <div key={i} className="flex gap-1 mt-1.5 items-center">
              <input type="text" value={f.label} onChange={(e) => {
                const fs = [...node.fields]; fs[i] = { ...fs[i], label: e.target.value }; onUpdate({ fields: fs });
              }} className="flex-1 px-2 py-1 bg-[#f9fafb] border border-[#e5e7eb] rounded text-[11px] outline-none focus:border-[#41bfb8]" />
              <input type="text" value={f.value} onChange={(e) => {
                const fs = [...node.fields]; fs[i] = { ...fs[i], value: e.target.value }; onUpdate({ fields: fs });
              }} className="w-20 px-2 py-1 bg-[#f9fafb] border border-[#e5e7eb] rounded text-[11px] font-inter font-semibold outline-none focus:border-[#41bfb8]" />
              <button onClick={() => onUpdate({ fields: node.fields.filter((_, j) => j !== i) })}
                className="text-[#ef4444] hover:text-[#dc2626]"><HiX className="w-3 h-3" /></button>
            </div>
          ))}
        </div>

        {/* Delete — disabled when locked */}
        <button onClick={onDelete} disabled={isLocked}
          className={`w-full py-2 rounded-lg border text-[12px] font-medium transition-colors ${
            isLocked
              ? "border-[#e5e7eb] text-[#d1d5db] cursor-not-allowed"
              : "border-[#fecaca] text-[#ef4444] hover:bg-[#fef2f2]"
          }`}>
          Node মুছে ফেলুন
        </button>
      </div>
    </motion.div>
  );
}
