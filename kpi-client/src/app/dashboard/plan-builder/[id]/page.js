"use client";
import { useState, useRef, useCallback, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useParams, useRouter } from "next/navigation";
import { AnimatePresence } from "framer-motion";
import { HiOutlineMap } from "react-icons/hi";
import {
  addNode, updateNode, moveNode, finishMoveNode, deleteNode, toggleLockNode,
  selectNode, deselectNode, startConnecting, cancelConnecting,
  completeConnection, deleteConnection, setActivePlan, savePlanManual,
} from "@/redux/flowchartSlice";
import FlowNode from "@/components/PlanBuilder/FlowNode";
import NodeEditor from "@/components/PlanBuilder/NodeEditor";
import Toolbar from "@/components/PlanBuilder/Toolbar";

export default function PlanCanvasPage() {
  const dispatch = useDispatch();
  const router = useRouter();
  const params = useParams();
  const planId = params?.id;

  const { nodes, connections, selectedNodeId, activePlanId, plans, connectingFrom } =
    useSelector((s) => s.flowchart);

  const canvasRef = useRef(null);
  const [dragLine, setDragLine] = useState(null);

  // Load the correct plan on mount
  useEffect(() => {
    if (planId && planId !== activePlanId) {
      const plan = plans.find((p) => p.id === planId);
      if (plan) {
        dispatch(setActivePlan(planId));
      } else {
        router.push("/dashboard/plan-builder");
      }
    }
  }, [planId, activePlanId, plans, dispatch, router]);

  // Canvas click = deselect
  const handleCanvasClick = useCallback((e) => {
    if (e.target === canvasRef.current || e.target.closest(".canvas-inner") === e.target) {
      dispatch(deselectNode());
      if (connectingFrom) { dispatch(cancelConnecting()); setDragLine(null); }
    }
  }, [dispatch, connectingFrom]);

  // Live drag-connect preview
  useEffect(() => {
    if (!connectingFrom) { setDragLine(null); return; }
    const canvas = canvasRef.current;
    if (!canvas) return;
    const src = nodes.find(n => n.id === connectingFrom);
    if (!src) return;

    const move = (e) => {
      const r = canvas.getBoundingClientRect();
      setDragLine({
        fx: src.x + src.width / 2,
        fy: src.y + src.height,
        tx: e.clientX - r.left + canvas.scrollLeft,
        ty: e.clientY - r.top + canvas.scrollTop,
      });
    };
    canvas.addEventListener("mousemove", move);
    return () => canvas.removeEventListener("mousemove", move);
  }, [connectingFrom, nodes]);

  // Connection path helper
  const getPoints = useCallback((fid, tid) => {
    const f = nodes.find(n => n.id === fid), t = nodes.find(n => n.id === tid);
    if (!f || !t) return null;
    const fCx = f.x + f.width / 2, fCy = f.y + f.height / 2;
    const tCx = t.x + t.width / 2, tCy = t.y + t.height / 2;
    const dx = tCx - fCx, dy = tCy - fCy;
    if (Math.abs(dy) > Math.abs(dx)) {
      return dy > 0
        ? { f: { x: f.x + f.width / 2, y: f.y + f.height }, t: { x: t.x + t.width / 2, y: t.y } }
        : { f: { x: f.x + f.width / 2, y: f.y }, t: { x: t.x + t.width / 2, y: t.y + t.height } };
    }
    return dx > 0
      ? { f: { x: f.x + f.width, y: f.y + f.height / 2 }, t: { x: t.x, y: t.y + t.height / 2 } }
      : { f: { x: f.x, y: f.y + f.height / 2 }, t: { x: t.x + t.width, y: t.y + t.height / 2 } };
  }, [nodes]);

  const path = (a, b) => {
    const my = (a.y + b.y) / 2, mx = (a.x + b.x) / 2;
    return Math.abs(a.y - b.y) > Math.abs(a.x - b.x)
      ? `M${a.x},${a.y} C${a.x},${my} ${b.x},${my} ${b.x},${b.y}`
      : `M${a.x},${a.y} C${mx},${a.y} ${mx},${b.y} ${b.x},${b.y}`;
  };

  const handleExport = useCallback(async () => {
    if (!canvasRef.current) return;
    const html2canvas = (await import("html2canvas")).default;
    const c = await html2canvas(canvasRef.current, { backgroundColor: "#fff", scale: 2 });
    const a = document.createElement("a"); a.download = `plan-${Date.now()}.png`; a.href = c.toDataURL(); a.click();
  }, []);

  const selectedNode = nodes.find(n => n.id === selectedNodeId);
  const activePlan = plans.find(p => p.id === activePlanId);

  return (
    <div className="flex h-[calc(100vh-120px)] gap-4 animate-fadeIn">
      <div className="flex-1 flex flex-col min-w-0">
        <Toolbar
          planTitle={activePlan?.title || ""}
          onTogglePlans={() => router.push("/dashboard/plan-builder")}
          onAddNode={(type) => {
            const c = canvasRef.current;
            const sx = c?.scrollLeft || 0, sy = c?.scrollTop || 0;
            dispatch(addNode({ type, x: 250 + sx + Math.random() * 200, y: 100 + sy + Math.random() * 100, ...getDefaults(type) }));
          }}
          onSave={() => dispatch(savePlanManual())} onExport={handleExport}
          connectingFrom={connectingFrom} onCancelConnect={() => { dispatch(cancelConnecting()); setDragLine(null); }}
        />

        <div ref={canvasRef} className="flex-1 flowchart-canvas rounded-xl border border-[#e5e7eb] relative overflow-auto" onClick={handleCanvasClick}>
          <svg className="absolute inset-0 pointer-events-none" style={{ width: "5000px", height: "4000px" }}>
            <defs>
              <marker id="a1" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto"><polygon points="0 0,8 3,0 6" fill="#94a3b8"/></marker>
              <marker id="a2" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto"><polygon points="0 0,8 3,0 6" fill="#ef4444"/></marker>
              <marker id="a3" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto"><polygon points="0 0,8 3,0 6" fill="#41bfb8"/></marker>
            </defs>

            {connections.map(c => {
              const p = getPoints(c.from, c.to);
              if (!p) return null;
              const d = path(p.f, p.t);
              return (
                <g key={c.id} className="pointer-events-auto cursor-pointer group/l">
                  <path d={d} fill="none" stroke="transparent" strokeWidth="20"
                    onClick={(e) => { e.stopPropagation(); if (confirm("Connection মুছবেন?")) dispatch(deleteConnection(c.id)); }} />
                  <path d={d} fill="none" stroke="#b0bec5" strokeWidth="2" markerEnd="url(#a1)"
                    className="transition-colors group-hover/l:stroke-[#ef4444] group-hover/l:[marker-end:url(#a2)]" />
                </g>
              );
            })}

            {dragLine && (
              <g>
                <path d={path({ x: dragLine.fx, y: dragLine.fy }, { x: dragLine.tx, y: dragLine.ty })}
                  fill="none" stroke="#41bfb8" strokeWidth="2.5" strokeDasharray="8,5" markerEnd="url(#a3)" opacity="0.8" />
                <circle cx={dragLine.fx} cy={dragLine.fy} r="4" fill="#41bfb8" />
                <circle cx={dragLine.tx} cy={dragLine.ty} r="5" fill="#41bfb8" opacity="0.5">
                  <animate attributeName="r" values="4;7;4" dur="0.8s" repeatCount="indefinite" />
                </circle>
              </g>
            )}
          </svg>

          <div className="canvas-inner" style={{ width: "5000px", height: "4000px", position: "relative" }}>
            {nodes.map(n => (
              <FlowNode key={n.id} node={n} isSelected={n.id === selectedNodeId}
                isConnectingFrom={connectingFrom === n.id} isConnectMode={!!connectingFrom}
                onSelect={(id) => dispatch(selectNode(id))}
                onMove={(id, x, y) => dispatch(moveNode({ id, x, y }))}
                onMoveEnd={() => dispatch(finishMoveNode())}
                onStartConnect={(id) => dispatch(startConnecting(id))}
                onCompleteConnect={(id) => { dispatch(completeConnection(id)); setDragLine(null); }}
                onDelete={(id) => dispatch(deleteNode(id))}
                onUpdate={(u) => dispatch(updateNode({ id: n.id, ...u }))}
                onToggleLock={(id) => dispatch(toggleLockNode(id))}
              />
            ))}
          </div>

          {nodes.length === 0 && (
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div className="text-center max-w-lg px-8">
                <div className="w-16 h-16 rounded-2xl bg-[rgba(65,191,184,0.1)] flex items-center justify-center mx-auto mb-4">
                  <HiOutlineMap className="w-8 h-8 text-[#41bfb8]" />
                </div>
                <h3 className="text-lg font-semibold text-[#111827] mb-2">Revenue Plan তৈরি করুন</h3>
                <p className="text-[#9ca3af] text-[13px] leading-relaxed">
                  ১. <strong>Header Box</strong> দিয়ে শুরু করুন<br/>
                  ২. <strong>Outlined Box</strong> যোগ করুন<br/>
                  ৩. Node port থেকে <strong>মাউস টেনে connect</strong> করুন<br/>
                  ৪. প্রতিটি box-এ <strong>ক্লিক করে text</strong> লিখুন
                </p>
              </div>
            </div>
          )}
        </div>
      </div>

      <AnimatePresence>
        {selectedNode && (
          <NodeEditor node={selectedNode}
            onUpdate={(u) => dispatch(updateNode({ id: selectedNode.id, ...u }))}
            onDelete={() => dispatch(deleteNode(selectedNode.id))}
            onClose={() => dispatch(deselectNode())}
            onToggleLock={(id) => dispatch(toggleLockNode(id))} />
        )}
      </AnimatePresence>
    </div>
  );
}

function getDefaults(type) {
  switch (type) {
    case "header": return { label: "Yearly total revenue", value: "৳1,44,00,000 (target)", color: "#41bfb8", width: 280, height: 70, fields: [] };
    case "box": return { label: "Offline course", value: "", color: "#41bfb8", width: 200, height: 55, fields: [] };
    case "tag": return { label: "Paid Campaign", value: "", color: "#41bfb8", width: 140, height: 38, fields: [] };
    case "input": return { label: "", value: "__ জন  __ ৳", color: "#41bfb8", width: 180, height: 45, fields: [] };
    case "subtotal": return { label: "Offline subtotal", value: "৳ _______", color: "#41bfb8", width: 200, height: 55, fields: [] };
    case "result": return { label: "মাসিক মোট revenue", value: "৳ _________ (actual)", color: "#41bfb8", width: 300, height: 70, fields: [] };
    default: return { label: "Custom box", value: "", color: "#41bfb8", width: 180, height: 50, fields: [] };
  }
}
