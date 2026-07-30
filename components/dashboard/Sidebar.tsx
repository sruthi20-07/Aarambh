"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  BookOpen,
  Calendar,
  Briefcase,
  Users,
  Settings,
} from "lucide-react";

const menuItems = [
  {
    name: "Dashboard",
    href: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    name: "Academics",
    href: "/notes",
    icon: BookOpen,
  },
  {
    name: "Opportunities",
    href: "/internships",
    icon: Briefcase,
  },
  {
    name: "Community",
    href: "/community",
    icon: Users,
  },
  {
    name: "Calendar",
    href: "/calendar",
    icon: Calendar,
  },
  {
    name: "Settings",
    href: "/settings",
    icon: Settings,
  },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-64 h-screen bg-white border-r border-slate-200 flex flex-col">

      {/* Logo */}

      <div className="px-8 py-8">

        <h1 className="text-3xl font-bold text-purple-700">
          Aarambh
        </h1>

        <p className="text-sm text-slate-500 mt-1">
          Campus Operating System
        </p>

      </div>

      {/* Navigation */}

      <nav className="flex-1 px-4 space-y-2">

        {menuItems.map((item) => {

          const Icon = item.icon;

          const active = pathname === item.href;

          return (
            <Link
              key={item.name}
              href={item.href}
              className={`flex items-center gap-4 px-4 py-3 rounded-xl transition-all

              ${
                active
                  ? "bg-purple-600 text-white shadow-md"
                  : "text-slate-600 hover:bg-slate-100"
              }
              `}
            >
              <Icon size={20} />

              <span className="font-medium">
                {item.name}
              </span>
            </Link>
          );
        })}
      </nav>

      {/* Bottom Card */}

      <div className="m-4 rounded-2xl bg-purple-50 p-4">

        <p className="font-semibold text-slate-800">
          Aarambh v1.0
        </p>

        <p className="text-sm text-slate-500 mt-1">
          Made for SVECW Students
        </p>

      </div>
    </aside>
  );
}