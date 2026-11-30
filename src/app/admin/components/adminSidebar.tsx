"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

type AdminSidebarProps = {
  role: "admin" | "support";
};

export default function AdminSidebar({ role }: AdminSidebarProps) {
  const pathname = usePathname();

  const menuItems = [
    {
      label: "Dashboard",
      href: "/admin/dashboard",
      roles: ["admin", "support"],
    },
    {
      label: "Enquiries",
      href: "/admin/enquiries",
      roles: ["admin", "support"],
    },
    { label: "Admin Management", href: "/admin/management", roles: ["admin"] },
    { label: "Website Settings", href: "/admin/settings", roles: ["admin"] },
  ];

  const filteredItems = menuItems.filter((item) => item.roles.includes(role));

  return (
    <aside className="w-64 min-h-screen bg-slate-900 text-white p-5">
      <h2 className="text-xl font-bold mb-8">Indiana Drives</h2>

      <nav className="space-y-2">
        {filteredItems.map((item) => {
          const active = pathname === item.href;

          return (
            <Link
              key={item.href}
              href={item.href}
              className={`block rounded-lg px-4 py-3 transition ${
                active
                  ? "bg-blue-600 text-white"
                  : "text-slate-300 hover:bg-slate-800"
              }`}
            >
              {item.label}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
