"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useDispatch, useSelector } from "react-redux";
import { motion } from "framer-motion";
import { HiOutlinePlus, HiOutlineMap } from "react-icons/hi";
import { createPlan } from "@/redux/flowchartSlice";

// ===== REVENUE PLAN TEMPLATE =====
function buildRevenueTemplate() {
  const id = (prefix) => `${prefix}_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
  const CX = 620; // center x

  // ── Level 0: Yearly Revenue ──
  const yearly = {
    id: id("yearly"), type: "header", label: "Yearly total revenue",
    value: "৳1,88,00,000 (target)", color: "#41bfb8",
    x: CX - 155, y: 40, width: 310, height: 75, fields: [], locked: false,
  };

  // ── Level 1: Monthly Revenue ──
  const monthly = {
    id: id("monthly"), type: "header", label: "Monthly revenue",
    value: "৳12,00,000 / মাস", color: "#41bfb8",
    x: CX - 165, y: 170, width: 330, height: 75, fields: [], locked: false,
  };

  // ── Level 2: Course Types ──
  const courseW = 190, courseH = 55;
  const offline = {
    id: id("offline"), type: "box", label: "Offline course", value: "",
    color: "#41bfb8", x: CX - 420, y: 310, width: courseW, height: courseH, fields: [], locked: false,
  };
  const online = {
    id: id("online"), type: "box", label: "Online (live)", value: "",
    color: "#41bfb8", x: CX - courseW / 2, y: 310, width: courseW, height: courseH, fields: [], locked: false,
  };
  const recorded = {
    id: id("recorded"), type: "box", label: "Recorded course", value: "",
    color: "#f79952", x: CX + 230, y: 310, width: courseW, height: courseH, fields: [], locked: false,
  };

  // ── Level 3: Sources (tags) under each course ──
  const tagW = 120, tagH = 35, tagGap = 8;
  const sourceLabels = ["Paid Campaign", "Seminar / Event", "University Program", "Re-enrollment"];

  const makeSourceTags = (parentX, parentW, yPos, prefix) => {
    const totalW = sourceLabels.length * tagW + (sourceLabels.length - 1) * tagGap;
    const startX = parentX + parentW / 2 - totalW / 2;
    return sourceLabels.map((label, i) => ({
      id: id(`${prefix}_src_${i}`), type: "tag", label, value: "",
      color: "#41bfb8", x: startX + i * (tagW + tagGap), y: yPos,
      width: tagW, height: tagH, fields: [], locked: false,
    }));
  };

  const offlineSources = makeSourceTags(offline.x, offline.width, 420, "off");
  const onlineSources = makeSourceTags(online.x, online.width, 420, "onl");
  const recordedSources = makeSourceTags(recorded.x, recorded.width, 420, "rec");

  // ── Level 3.5: Annotation ──
  const annotation = {
    id: id("note"), type: "input", label: "👇 আপনার data নিচের ঘরে বসান (students / revenue)", value: "",
    color: "#9ca3af", x: CX - 230, y: 490, width: 460, height: 38, fields: [], locked: true,
  };

  // ── Level 4: Data Input boxes ──
  const inputW = 220, inputH = 48;
  const offlineInput = {
    id: id("off_input"), type: "input", label: "Offline Data Entry", value: "_ জন  _ জন  _ ৳  _ জন",
    color: "#41bfb8", x: offline.x + offline.width / 2 - inputW / 2, y: 545,
    width: inputW, height: inputH, fields: [], locked: false,
  };
  const onlineInput = {
    id: id("onl_input"), type: "input", label: "Online Data Entry", value: "_ জন  _ জন  _ ৳  _ জন",
    color: "#41bfb8", x: online.x + online.width / 2 - inputW / 2, y: 545,
    width: inputW, height: inputH, fields: [], locked: false,
  };
  const recordedInput = {
    id: id("rec_input"), type: "input", label: "Recorded Data Entry", value: "_ জন  _ জন  _ ৳  _ জন",
    color: "#f79952", x: recorded.x + recorded.width / 2 - inputW / 2, y: 545,
    width: inputW, height: inputH, fields: [], locked: false,
  };

  // ── Level 5: Subtotals ──
  const subW = 210, subH = 58;
  const offlineSub = {
    id: id("off_sub"), type: "subtotal", label: "Offline subtotal", value: "৳ _______",
    color: "#41bfb8", x: offline.x + offline.width / 2 - subW / 2, y: 650,
    width: subW, height: subH, fields: [], locked: false,
  };
  const onlineSub = {
    id: id("onl_sub"), type: "subtotal", label: "Online subtotal", value: "৳ _______",
    color: "#41bfb8", x: online.x + online.width / 2 - subW / 2, y: 650,
    width: subW, height: subH, fields: [], locked: false,
  };
  const recordedSub = {
    id: id("rec_sub"), type: "subtotal", label: "Recorded subtotal", value: "৳ _______",
    color: "#f79952", x: recorded.x + recorded.width / 2 - subW / 2, y: 650,
    width: subW, height: subH, fields: [], locked: false,
  };

  // ── Level 6: Grand Total ──
  const grandTotal = {
    id: id("grand"), type: "result", label: "মাসিক মোট revenue",
    value: "৳ _________ (actual)", color: "#41bfb8",
    x: CX - 175, y: 780, width: 350, height: 78, fields: [], locked: false,
  };

  // All nodes
  const nodes = [
    yearly, monthly,
    offline, online, recorded,
    ...offlineSources, ...onlineSources, ...recordedSources,
    annotation,
    offlineInput, onlineInput, recordedInput,
    offlineSub, onlineSub, recordedSub,
    grandTotal,
  ];

  // ── Connections ──
  const conn = (from, to) => ({
    id: `conn_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
    from, to,
  });

  const connections = [
    // Yearly → Monthly
    conn(yearly.id, monthly.id),
    // Monthly → 3 courses
    conn(monthly.id, offline.id),
    conn(monthly.id, online.id),
    conn(monthly.id, recorded.id),
    // Courses → Source tags
    ...offlineSources.map(s => conn(offline.id, s.id)),
    ...onlineSources.map(s => conn(online.id, s.id)),
    ...recordedSources.map(s => conn(recorded.id, s.id)),
    // Source tags → Input (first tag of each connects to input)
    conn(offlineSources[0].id, offlineInput.id),
    conn(onlineSources[0].id, onlineInput.id),
    conn(recordedSources[0].id, recordedInput.id),
    // Input → Subtotal
    conn(offlineInput.id, offlineSub.id),
    conn(onlineInput.id, onlineSub.id),
    conn(recordedInput.id, recordedSub.id),
    // Subtotals → Grand Total
    conn(offlineSub.id, grandTotal.id),
    conn(onlineSub.id, grandTotal.id),
    conn(recordedSub.id, grandTotal.id),
  ];

  return { nodes, connections };
}

// Templates
const templates = [
  {
    name: "Blank Plan",
    desc: "খালি canvas থেকে শুরু করুন",
    icon: "📝",
    color: "#6b7280",
  },
  {
    name: "BDCalling Revenue Plan",
    desc: "Yearly → Monthly → Course Type → Source → Subtotal → Grand Total",
    icon: "🎯",
    color: "#41bfb8",
    preset: "revenue",
  },
  {
    name: "Sales Target Plan",
    desc: "Sales team-er জন্য leads → enrollment → revenue flow",
    icon: "📊",
    color: "#3b82f6",
  },
  {
    name: "Course Launch Plan",
    desc: "নতুন course launch-এর planning template",
    icon: "🚀",
    color: "#8b5cf6",
  },
];

const container = { hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.08 } } };
const item = { hidden: { opacity: 0, y: 15 }, show: { opacity: 1, y: 0 } };

export default function NewPlanPage() {
  const router = useRouter();
  const dispatch = useDispatch();
  const [planName, setPlanName] = useState("");

  const handleCreate = (template) => {
    const title = planName.trim() || template.name;

    let payload = { title };

    // If revenue template, add pre-built nodes & connections
    if (template.preset === "revenue") {
      const { nodes, connections } = buildRevenueTemplate();
      payload.nodes = nodes;
      payload.connections = connections;
    }

    dispatch(createPlan(payload));

    // Navigate to the new plan's canvas
    setTimeout(() => {
      const raw = localStorage.getItem("kpi_flowchart_data");
      if (raw) {
        const data = JSON.parse(raw);
        if (data.activePlanId) {
          router.push(`/dashboard/plan-builder/${data.activePlanId}`);
          return;
        }
      }
      router.push("/dashboard/plan-builder");
    }, 50);
  };

  return (
    <motion.div variants={container} initial="hidden" animate="show" className="max-w-3xl mx-auto">
      <motion.div variants={item} className="mb-8 text-center">
        <div className="w-16 h-16 rounded-2xl bg-[rgba(65,191,184,0.1)] flex items-center justify-center mx-auto mb-4">
          <HiOutlinePlus className="w-8 h-8 text-[#41bfb8]" />
        </div>
        <h1 className="text-2xl font-semibold text-[#111827]">নতুন Plan তৈরি করুন</h1>
        <p className="text-[#6b7280] text-sm mt-1">একটি template বেছে নিন অথবা blank plan দিয়ে শুরু করুন</p>
      </motion.div>

      {/* Plan Name Input */}
      <motion.div variants={item} className="mb-6">
        <label className="text-[12px] font-medium text-[#9ca3af] uppercase tracking-wider">Plan Name (optional)</label>
        <input
          type="text"
          value={planName}
          onChange={(e) => setPlanName(e.target.value)}
          placeholder="যেমন: Q2 2026 Revenue Plan"
          className="mt-1 w-full px-4 py-3 bg-white border border-[#e5e7eb] rounded-xl text-[14px] text-[#111827] outline-none focus:border-[#41bfb8] transition-colors"
        />
      </motion.div>

      {/* Templates */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {templates.map((t, i) => (
          <motion.button
            key={i}
            variants={item}
            whileHover={{ y: -3, boxShadow: "0 10px 30px rgba(0,0,0,0.1)" }}
            whileTap={{ scale: 0.98 }}
            onClick={() => handleCreate(t)}
            className={`bg-white border rounded-2xl p-5 text-left transition-all group ${
              t.preset === "revenue"
                ? "border-[#41bfb8] ring-1 ring-[#41bfb8]/20"
                : "border-[#e5e7eb] hover:border-[#41bfb8]"
            }`}
          >
            <div className="flex items-start gap-3">
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center text-xl flex-shrink-0"
                style={{ background: t.color + "15" }}
              >
                {t.icon}
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <h3 className="text-[14px] font-semibold text-[#111827] group-hover:text-[#41bfb8] transition-colors">
                    {t.name}
                  </h3>
                  {t.preset === "revenue" && (
                    <span className="text-[9px] font-bold px-1.5 py-0.5 rounded bg-[#41bfb8] text-white uppercase">
                      Recommended
                    </span>
                  )}
                </div>
                <p className="text-[12px] text-[#9ca3af] mt-0.5">{t.desc}</p>
              </div>
            </div>
            <div className="mt-3 flex items-center gap-1.5 text-[11px] font-medium text-[#41bfb8] opacity-0 group-hover:opacity-100 transition-opacity">
              <HiOutlineMap className="w-3.5 h-3.5" />
              <span>এই template দিয়ে শুরু করুন →</span>
            </div>
          </motion.button>
        ))}
      </div>
    </motion.div>
  );
}
