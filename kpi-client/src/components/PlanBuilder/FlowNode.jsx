"use client";
import { useState, useRef, useCallback } from "react";
import { HiOutlineTrash, HiOutlineLockClosed, HiOutlineLockOpen } from "react-icons/hi";

export default function FlowNode({
  node, isSelected, isConnectingFrom, isConnectMode,
  onSelect, onMove, onMoveEnd, onStartConnect, onCompleteConnect, onDelete, onUpdate, onToggleLock,
}) {
  const [isDragging, setIsDragging] = useState(false);
  const startRef = useRef({ mx: 0, my: 0, nx: 0, ny: 0 });
  const isLocked = node.locked;

  // === DRAG (blocked if locked) ===
  const handleDrag = useCallback((e) => {
    if (e.target.closest(".port-btn") || e.target.closest(".node-btn") || e.target.closest(".resize-h") || e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA") return;
    e.stopPropagation(); e.preventDefault();
    onSelect(node.id);
    if (isLocked) return; // don't drag locked
    startRef.current = { mx: e.clientX, my: e.clientY, nx: node.x, ny: node.y };
    setIsDragging(true);
    const move = (ev) => onMove(node.id, Math.max(0, startRef.current.nx + ev.clientX - startRef.current.mx), Math.max(0, startRef.current.ny + ev.clientY - startRef.current.my));
    const up = () => { setIsDragging(false); onMoveEnd(); document.removeEventListener("mousemove", move); document.removeEventListener("mouseup", up); };
    document.addEventListener("mousemove", move);
    document.addEventListener("mouseup", up);
  }, [node.id, node.x, node.y, isLocked, onMove, onMoveEnd, onSelect]);

  // === RESIZE (blocked if locked) ===
  const handleResize = useCallback((e) => {
    if (isLocked) return;
    e.stopPropagation(); e.preventDefault();
    const startW = node.width, startH = node.height, startX = e.clientX, startY = e.clientY;
    const move = (ev) => onUpdate({ width: Math.max(100, startW + ev.clientX - startX), height: Math.max(40, startH + ev.clientY - startY) });
    const up = () => { document.removeEventListener("mousemove", move); document.removeEventListener("mouseup", up); };
    document.addEventListener("mousemove", move);
    document.addEventListener("mouseup", up);
  }, [node.width, node.height, isLocked, onUpdate]);

  // === PORT (connect still works even if locked — connections are separate) ===
  const handlePortDown = (e) => { e.stopPropagation(); e.preventDefault(); onStartConnect(node.id); };
  const handlePortClick = (e) => { e.stopPropagation(); if (isConnectMode && !isConnectingFrom) onCompleteConnect(node.id); };

  // Style by type
  const getStyle = () => {
    const t = node.type || "box";
    switch (t) {
      case "header": return { bg: "#41bfb8", border: "#41bfb8", text: "#ffffff", sub: "rgba(255,255,255,0.7)", radius: "16px", shadow: "0 4px 15px rgba(65,191,184,0.3)" };
      case "filled": return { bg: node.color || "#e8f8f7", border: node.color || "#41bfb8", text: "#111827", sub: "#6b7280", radius: "16px", shadow: "0 2px 8px rgba(0,0,0,0.06)" };
      case "tag": return { bg: "#e8f8f7", border: "#b2e8e4", text: "#1a7a74", sub: "#41bfb8", radius: "24px", shadow: "none" };
      case "input": return { bg: "#ffffff", border: "#d1d5db", text: "#111827", sub: "#9ca3af", radius: "12px", shadow: "0 1px 3px rgba(0,0,0,0.05)" };
      case "subtotal": return { bg: "#ffffff", border: "#41bfb8", text: "#111827", sub: "#6b7280", radius: "14px", shadow: "0 2px 8px rgba(0,0,0,0.06)" };
      case "result": return { bg: "#41bfb8", border: "#2d9a94", text: "#ffffff", sub: "rgba(255,255,255,0.7)", radius: "16px", shadow: "0 4px 20px rgba(65,191,184,0.35)" };
      default: return { bg: "#ffffff", border: "#41bfb8", text: "#111827", sub: "#6b7280", radius: "14px", shadow: "0 2px 8px rgba(0,0,0,0.06)" };
    }
  };

  const s = getStyle();
  const isHeaderType = node.type === "header" || node.type === "result";
  const selBorder = isConnectingFrom ? "#f59e0b" : isSelected ? (isHeaderType ? "#2d9a94" : node.color || "#41bfb8") : s.border;

  const Port = ({ cls }) => (
    <div className={`port-btn absolute w-[14px] h-[14px] rounded-full border-[3px] border-white cursor-crosshair z-20 transition-all ${isConnectMode ? "opacity-100 scale-110" : "opacity-0 group-hover:opacity-100"} ${cls}`}
      style={{ background: isConnectMode && !isConnectingFrom ? "#10b981" : "#41bfb8", boxShadow: "0 2px 6px rgba(0,0,0,0.3)" }}
      onMouseDown={handlePortDown} onClick={handlePortClick}
    />
  );

  return (
    <div
      className={`flow-node group ${isLocked ? "cursor-default" : ""}`}
      style={{
        left: node.x, top: node.y, width: node.width, minHeight: node.height,
        background: s.bg, border: `${isSelected ? 3 : 2}px solid ${selBorder}`,
        borderRadius: s.radius,
        boxShadow: isSelected ? `0 0 0 3px ${(node.color || "#41bfb8")}30, ${s.shadow}` : s.shadow,
        zIndex: isDragging ? 100 : isSelected ? 50 : 10,
        opacity: isLocked ? 0.92 : 1,
      }}
      onMouseDown={handleDrag}
      onClick={(e) => { e.stopPropagation(); if (isConnectMode && !isConnectingFrom) onCompleteConnect(node.id); else onSelect(node.id); }}
    >
      {/* Ports — always available for connections even when locked */}
      <Port cls="-top-[7px] left-1/2 -translate-x-1/2" />
      <Port cls="-bottom-[7px] left-1/2 -translate-x-1/2" />
      <Port cls="top-1/2 -left-[7px] -translate-y-1/2" />
      <Port cls="top-1/2 -right-[7px] -translate-y-1/2" />

      {isConnectingFrom && <div className="absolute inset-[-2px] rounded-[inherit] border-2 border-dashed border-[#f59e0b] animate-pulse pointer-events-none" />}

      {/* Lock overlay — visual indicator */}
      {isLocked && (
        <div className="absolute top-1.5 left-1.5 z-30">
          <div className="w-5 h-5 rounded-md flex items-center justify-center"
            style={{ background: isHeaderType ? "rgba(255,255,255,0.25)" : "rgba(0,0,0,0.06)" }}>
            <HiOutlineLockClosed className="w-3 h-3" style={{ color: isHeaderType ? "#fff" : "#9ca3af" }} />
          </div>
        </div>
      )}

      {/* Content */}
      <div className="p-3 flex flex-col items-center justify-center text-center" style={{ minHeight: node.height - 4 }}>
        <input type="text" value={node.label}
          onChange={(e) => onUpdate({ label: e.target.value })}
          disabled={isLocked} readOnly={isLocked}
          className={`w-full text-center bg-transparent outline-none font-semibold ${isLocked ? "pointer-events-none" : ""}`}
          style={{ color: s.text, fontSize: node.type === "tag" ? "12px" : "14px" }}
          placeholder="লিখুন..." />

        {node.value !== undefined && node.value !== "" && (
          <input type="text" value={node.value}
            onChange={(e) => onUpdate({ value: e.target.value })}
            disabled={isLocked} readOnly={isLocked}
            className={`w-full text-center bg-transparent outline-none mt-0.5 font-inter ${isLocked ? "pointer-events-none" : ""}`}
            style={{ color: s.sub, fontSize: "13px" }}
            placeholder="মান..." />
        )}

        {node.fields?.map((f, i) => (
          <div key={i} className="flex items-center gap-1 mt-1 w-full justify-center">
            <input type="text" value={f.label} disabled={isLocked} readOnly={isLocked}
              onChange={(e) => { const fs = [...node.fields]; fs[i] = { ...fs[i], label: e.target.value }; onUpdate({ fields: fs }); }}
              className={`bg-transparent outline-none text-center ${isLocked ? "pointer-events-none" : ""}`}
              style={{ color: s.sub, fontSize: "11px", width: "45%" }} />
            <input type="text" value={f.value} disabled={isLocked} readOnly={isLocked}
              onChange={(e) => { const fs = [...node.fields]; fs[i] = { ...fs[i], value: e.target.value }; onUpdate({ fields: fs }); }}
              className={`bg-transparent outline-none text-center font-semibold font-inter ${isLocked ? "pointer-events-none" : ""}`}
              style={{ color: s.text, fontSize: "12px", width: "45%" }} />
          </div>
        ))}
      </div>

      {/* Action Buttons (selected) */}
      {isSelected && !isConnectMode && (
        <>
          {/* Lock/Unlock toggle */}
          <button
            className="node-btn absolute -top-3 -left-3 w-7 h-7 rounded-full flex items-center justify-center shadow-md z-30 transition-colors"
            style={{
              background: isLocked ? "#f59e0b" : "#10b981",
              color: "#fff",
            }}
            onClick={(e) => { e.stopPropagation(); onToggleLock(node.id); }}
            title={isLocked ? "Unlock করুন" : "Lock করুন"}
          >
            {isLocked ? <HiOutlineLockClosed className="w-3.5 h-3.5" /> : <HiOutlineLockOpen className="w-3.5 h-3.5" />}
          </button>

          {/* Delete (only if NOT locked) */}
          {!isLocked && (
            <button className="node-btn absolute -top-3 -right-3 w-6 h-6 rounded-full bg-[#ef4444] text-white flex items-center justify-center shadow-md hover:bg-[#dc2626] z-30"
              onClick={(e) => { e.stopPropagation(); onDelete(node.id); }}>
              <HiOutlineTrash className="w-3 h-3" />
            </button>
          )}
        </>
      )}

      {/* Resize (only if NOT locked) */}
      {!isLocked && (
        <div className="resize-h absolute bottom-0 right-0 w-4 h-4 cursor-se-resize opacity-0 group-hover:opacity-60 z-20" onMouseDown={handleResize}>
          <svg width="12" height="12" viewBox="0 0 12 12" className="absolute bottom-1 right-1">
            <line x1="10" y1="2" x2="2" y2="10" stroke="#9ca3af" strokeWidth="1.5"/>
            <line x1="10" y1="6" x2="6" y2="10" stroke="#9ca3af" strokeWidth="1.5"/>
          </svg>
        </div>
      )}
    </div>
  );
}
