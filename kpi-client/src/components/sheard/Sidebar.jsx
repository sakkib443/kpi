"use client";
import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  HiOutlineViewGrid,
  HiOutlineMap,
  HiOutlineChartBar,
  HiOutlineUserGroup,
  HiOutlineCurrencyDollar,
  HiOutlineDocumentReport,
  HiOutlineCheckCircle,
  HiOutlineCog,
  HiOutlineCollection,
  HiOutlinePlus,
  HiChevronDown,
} from "react-icons/hi";

const menuItems = [
  { label: "Dashboard", icon: HiOutlineViewGrid, path: "/dashboard" },
  {
    label: "Plan Builder",
    icon: HiOutlineMap,
    path: "/dashboard/plan-builder",
    subMenu: [
      { label: "All Plans", icon: HiOutlineCollection, path: "/dashboard/plan-builder" },
      { label: "Add Plan", icon: HiOutlinePlus, path: "/dashboard/plan-builder/new" },
    ],
  },
  { label: "My KPI", icon: HiOutlineChartBar, path: "/dashboard/my-kpi" },
  { label: "Team KPI", icon: HiOutlineUserGroup, path: "/dashboard/team-kpi" },
  { label: "Revenue", icon: HiOutlineCurrencyDollar, path: "/dashboard/revenue" },
  { label: "Reports", icon: HiOutlineDocumentReport, path: "/dashboard/reports" },
  { label: "Approvals", icon: HiOutlineCheckCircle, path: "/dashboard/approvals" },
  { label: "Settings", icon: HiOutlineCog, path: "/dashboard/settings" },
];

export default function Sidebar() {
  const pathname = usePathname();
  const [expandedMenu, setExpandedMenu] = useState(
    pathname?.startsWith("/dashboard/plan-builder") ? "Plan Builder" : null
  );

  const toggleExpand = (label) => {
    setExpandedMenu(expandedMenu === label ? null : label);
  };

  return (
    <aside className="fixed left-0 top-0 h-screen w-[260px] bg-white border-r border-[#f3f4f6] flex flex-col z-40">
      {/* Logo */}
      <div className="px-6 py-5 border-b border-[#f3f4f6]">
        <Link href="/dashboard" className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl btn-gradient flex items-center justify-center">
            <span className="text-white font-bold text-lg font-inter">K</span>
          </div>
          <div>
            <h1 className="text-[15px] font-semibold text-[#111827] leading-tight">
              KPI System
            </h1>
            <p className="text-[11px] text-[#9ca3af]">BDCalling Academy</p>
          </div>
        </Link>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
        {menuItems.map((item) => {
          const isActive =
            pathname === item.path ||
            (item.path !== "/dashboard" && pathname?.startsWith(item.path));
          const hasSubMenu = item.subMenu && item.subMenu.length > 0;
          const isExpanded = expandedMenu === item.label;
          const isParentActive = hasSubMenu && pathname?.startsWith(item.path);

          // For parent with sub-menu
          if (hasSubMenu) {
            return (
              <div key={item.path}>
                {/* Parent menu item */}
                <motion.div
                  whileHover={{ x: 3 }}
                  onClick={() => toggleExpand(item.label)}
                  className={`flex items-center gap-3 px-4 py-[10px] rounded-lg text-[14px] font-medium transition-all duration-200 cursor-pointer select-none ${
                    isParentActive
                      ? "bg-[rgba(65,191,184,0.12)] text-[#41bfb8] font-semibold"
                      : "text-[#6b7280] hover:bg-[rgba(65,191,184,0.06)] hover:text-[#41bfb8]"
                  }`}
                >
                  <item.icon className={`w-5 h-5 ${isParentActive ? "text-[#41bfb8]" : ""}`} />
                  <span className="flex-1">{item.label}</span>
                  <motion.div
                    animate={{ rotate: isExpanded ? 180 : 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <HiChevronDown className="w-4 h-4" />
                  </motion.div>
                </motion.div>

                {/* Sub-menu items */}
                <AnimatePresence>
                  {isExpanded && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                      className="overflow-hidden"
                    >
                      <div className="ml-5 pl-4 border-l-2 border-[#e5e7eb] mt-1 space-y-0.5">
                        {item.subMenu.map((sub) => {
                          const isSubActive = pathname === sub.path;
                          return (
                            <Link key={sub.path} href={sub.path}>
                              <motion.div
                                whileHover={{ x: 3 }}
                                className={`flex items-center gap-2.5 px-3 py-[8px] rounded-lg text-[13px] font-medium transition-all duration-200 ${
                                  isSubActive
                                    ? "bg-[rgba(65,191,184,0.1)] text-[#41bfb8] font-semibold"
                                    : "text-[#9ca3af] hover:bg-[rgba(65,191,184,0.05)] hover:text-[#41bfb8]"
                                }`}
                              >
                                <sub.icon className={`w-4 h-4 ${isSubActive ? "text-[#41bfb8]" : ""}`} />
                                <span>{sub.label}</span>
                                {isSubActive && (
                                  <motion.div layoutId="subActiveIndicator"
                                    className="ml-auto w-1.5 h-1.5 rounded-full bg-[#41bfb8]" />
                                )}
                              </motion.div>
                            </Link>
                          );
                        })}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          }

          // Regular menu item (no sub-menu)
          return (
            <Link key={item.path} href={item.path}>
              <motion.div
                whileHover={{ x: 4 }}
                className={`flex items-center gap-3 px-4 py-[10px] rounded-lg text-[14px] font-medium transition-all duration-200 ${
                  isActive
                    ? "bg-[rgba(65,191,184,0.12)] text-[#41bfb8] font-semibold"
                    : "text-[#6b7280] hover:bg-[rgba(65,191,184,0.06)] hover:text-[#41bfb8]"
                }`}
              >
                <item.icon className={`w-5 h-5 ${isActive ? "text-[#41bfb8]" : ""}`} />
                <span>{item.label}</span>
                {isActive && (
                  <motion.div
                    layoutId="activeIndicator"
                    className="ml-auto w-1.5 h-1.5 rounded-full bg-[#41bfb8]"
                  />
                )}
              </motion.div>
            </Link>
          );
        })}
      </nav>

      {/* Bottom User */}
      <div className="px-4 py-4 border-t border-[#f3f4f6]">
        <div className="flex items-center gap-3 px-2">
          <div className="w-9 h-9 rounded-full bg-[rgba(65,191,184,0.15)] flex items-center justify-center">
            <span className="text-[#41bfb8] font-semibold text-sm">S</span>
          </div>
          <div>
            <p className="text-[13px] font-medium text-[#111827]">সাকিব</p>
            <p className="text-[11px] text-[#9ca3af]">Training Manager</p>
          </div>
        </div>
      </div>
    </aside>
  );
}
