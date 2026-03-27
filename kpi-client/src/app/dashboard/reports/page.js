"use client";
import { motion } from "framer-motion";
import { HiOutlineDocumentReport, HiOutlineTrendingUp, HiOutlineChartPie } from "react-icons/hi";

const courseData = [
  { name: "Offline", color: "#3b82f6", students: 45, revenue: 675000, target: 900000 },
  { name: "Online", color: "#10b981", students: 30, revenue: 300000, target: 500000 },
  { name: "Recorded", color: "#f59e0b", students: 15, revenue: 75000, target: 200000 },
];

const sourceData = [
  { name: "Paid Campaign", students: 35, color: "#8b5cf6" },
  { name: "Seminar/Event", students: 25, color: "#41bfb8" },
  { name: "University Program", students: 15, color: "#3b82f6" },
  { name: "Re-enrollment", students: 15, color: "#f59e0b" },
];

const container = { hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.08 } } };
const item = { hidden: { opacity: 0, y: 15 }, show: { opacity: 1, y: 0 } };

export default function ReportsPage() {
  const totalStudents = sourceData.reduce((s, d) => s + d.students, 0);
  const totalRevenue = courseData.reduce((s, d) => s + d.revenue, 0);
  const totalTarget = courseData.reduce((s, d) => s + d.target, 0);

  return (
    <motion.div variants={container} initial="hidden" animate="show">
      <motion.div variants={item} className="mb-6">
        <h1 className="text-2xl font-semibold text-[#111827]">Reports & Analytics</h1>
        <p className="text-[#6b7280] mt-1 text-sm">পারফরম্যান্স রিপোর্ট — Planned vs Actual</p>
      </motion.div>

      {/* Course-wise Performance */}
      <motion.div variants={item} className="bg-white border border-[#f3f4f6] rounded-2xl p-6 mb-4">
        <h3 className="text-[15px] font-semibold text-[#111827] mb-5">
          <HiOutlineChartPie className="inline w-4 h-4 mr-2 text-[#41bfb8]" />
          Course-wise Performance
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {courseData.map((c, i) => {
            const pct = Math.round((c.revenue / c.target) * 100);
            return (
              <motion.div key={i} variants={item}>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[13px] font-medium text-[#111827]">{c.name}</span>
                  <span className="text-[12px] font-bold font-inter" style={{ color: c.color }}>{pct}%</span>
                </div>
                <div className="h-3 bg-[#e5e7eb] rounded-full overflow-hidden mb-2">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${pct}%` }}
                    transition={{ duration: 0.8, delay: i * 0.15 }}
                    className="h-full rounded-full"
                    style={{ background: c.color }}
                  />
                </div>
                <div className="flex justify-between text-[11px] text-[#9ca3af]">
                  <span>৳{Number(c.revenue).toLocaleString("en-IN")}</span>
                  <span>Target: ৳{Number(c.target).toLocaleString("en-IN")}</span>
                </div>
                <p className="text-[12px] text-[#6b7280] mt-1">{c.students} students</p>
              </motion.div>
            );
          })}
        </div>
      </motion.div>

      {/* Source-wise Distribution */}
      <motion.div variants={item} className="bg-white border border-[#f3f4f6] rounded-2xl p-6 mb-4">
        <h3 className="text-[15px] font-semibold text-[#111827] mb-5">
          <HiOutlineTrendingUp className="inline w-4 h-4 mr-2 text-[#41bfb8]" />
          Enrollment Source Distribution
        </h3>
        <div className="space-y-4">
          {sourceData.map((s, i) => {
            const pct = Math.round((s.students / totalStudents) * 100);
            return (
              <motion.div key={i} variants={item} className="flex items-center gap-4">
                <div className="w-32 text-[13px] text-[#414042] font-medium">{s.name}</div>
                <div className="flex-1 h-6 bg-[#f3f4f6] rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${pct}%` }}
                    transition={{ duration: 0.7, delay: i * 0.1 }}
                    className="h-full rounded-full flex items-center justify-end pr-2"
                    style={{ background: s.color }}
                  >
                    <span className="text-[10px] font-bold text-white">{s.students} জন</span>
                  </motion.div>
                </div>
                <span className="w-10 text-right text-[12px] font-bold font-inter" style={{ color: s.color }}>
                  {pct}%
                </span>
              </motion.div>
            );
          })}
        </div>
      </motion.div>

      {/* Summary */}
      <motion.div variants={item} className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {[
          { label: "মোট Students", value: totalStudents + " জন", color: "#8b5cf6" },
          { label: "মোট Revenue", value: "৳" + Number(totalRevenue).toLocaleString("en-IN"), color: "#41bfb8" },
          { label: "Achievement", value: Math.round((totalRevenue / totalTarget) * 100) + "%", color: "#10b981" },
        ].map((s, i) => (
          <div key={i} className="bg-white border border-[#f3f4f6] rounded-2xl p-5 text-center">
            <p className="text-[12px] text-[#9ca3af] mb-1">{s.label}</p>
            <p className="text-xl font-bold font-inter" style={{ color: s.color }}>{s.value}</p>
          </div>
        ))}
      </motion.div>
    </motion.div>
  );
}
