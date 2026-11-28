"use client";

import { useEffect, useState } from "react";
import { useRouter, usePathname } from "next/navigation";

const menuItems = [
  { name: "Dashboard", icon: "▦", href: "/admin/dashboard" },
  { name: "Enquiries", icon: "✉", href: "/admin/enquiries" },
  { name: "Services", icon: "⚙", href: "/admin/services" },
  { name: "Customers", icon: "♙", href: "/admin/customers" },
  { name: "Admins", icon: "♧", href: "/admin/admins" },
  { name: "Reports", icon: "▤", href: "/admin/reports" },
];

export default function AdminDashboard() {
  const router = useRouter();
  const pathname = usePathname();
  const [adminName, setAdminName] = useState("Admin");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const verifyAdmin = async () => {
      const token = localStorage.getItem("adminToken");
      const adminData = localStorage.getItem("adminData");

      if (!token) {
        router.replace("/admin/login");
        return;
      }

      try {
        const response = await fetch("http://localhost:5000/api/auth/profile", {
          method: "GET",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        if (!response.ok) {
          localStorage.removeItem("adminToken");
          localStorage.removeItem("adminData");
          router.replace("/admin/login");
          return;
        }

        if (adminData) {
          const admin = JSON.parse(adminData);
          setAdminName(admin.name || "Admin");
        }

        setLoading(false);
      } catch (error) {
        console.error("Authentication error:", error);
        setLoading(false);
      }
    };

    verifyAdmin();
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem("adminToken");
    localStorage.removeItem("adminData");
    router.replace("/admin/login");
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        Loading Dashboard...
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-slate-100">
      {/* Sidebar */}
      <aside className="hidden w-64 shrink-0 bg-slate-950 text-white md:flex md:flex-col">
        <div className="border-b border-slate-800 px-6 py-7">
          <h1 className="text-2xl font-bold tracking-wide">
            INDIANA <span className="text-blue-500">DRIVES</span>
          </h1>
          <p className="mt-2 text-xs text-slate-400">ADMIN MANAGEMENT SYSTEM</p>
        </div>

        <div className="px-4 py-6">
          <p className="mb-4 px-3 text-xs font-semibold uppercase tracking-widest text-slate-500">
            Main Menu
          </p>

          <nav className="space-y-2">
            {menuItems.map((item) => {
              const isActive = pathname === item.href;

              return (
                <button
                  key={item.name}
                  onClick={() => router.push(item.href)}
                  className={`flex w-full items-center gap-4 rounded-lg px-4 py-3 text-left text-sm transition ${
                    isActive
                      ? "bg-blue-600 font-semibold text-white"
                      : "text-slate-400 hover:bg-slate-800 hover:text-white"
                  }`}
                >
                  <span className="text-lg">{item.icon}</span>
                  {item.name}
                </button>
              );
            })}
          </nav>
        </div>

        <div className="mt-auto border-t border-slate-800 p-5">
          <p className="text-sm font-medium">{adminName}</p>
          <p className="mt-1 text-xs text-slate-500">Administrator</p>
          <button
            onClick={handleLogout}
            className="mt-5 w-full rounded-lg border border-slate-700 px-4 py-2 text-sm text-slate-300 hover:bg-red-600 hover:text-white"
          >
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="min-w-0 flex-1">
        {/* Header */}
        <header className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 bg-white px-5 py-5 md:px-8">
          <div>
            <h2 className="text-xl font-bold text-slate-900">
              Dashboard Overview
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Welcome back, {adminName}
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden text-right sm:block">
              <p className="text-sm font-semibold text-slate-800">
                {adminName}
              </p>
              <p className="text-xs text-slate-500">Administrator</p>
            </div>
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100 font-bold text-blue-700">
              {adminName.charAt(0).toUpperCase()}
            </div>
          </div>
        </header>

        {/* Dashboard Body */}
        <div className="p-5 md:p-8">
          <div className="mb-7">
            <h3 className="text-lg font-bold text-slate-900">
              Business Overview
            </h3>
            <p className="mt-1 text-sm text-slate-500">
              Monitor your Indiana Drives business activities.
            </p>
          </div>

          {/* Statistics Cards */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {[
              {
                title: "Total Enquiries",
                value: "0",
                icon: "✉",
                color: "bg-blue-100 text-blue-700",
              },
              {
                title: "Total Customers",
                value: "0",
                icon: "♙",
                color: "bg-green-100 text-green-700",
              },
              {
                title: "Service Requests",
                value: "0",
                icon: "⚙",
                color: "bg-orange-100 text-orange-700",
              },
              {
                title: "Total Admins",
                value: "0",
                icon: "♧",
                color: "bg-purple-100 text-purple-700",
              },
            ].map((card) => (
              <div
                key={card.title}
                className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm"
              >
                <div className="flex items-center justify-between">
                  <p className="text-sm font-medium text-slate-500">
                    {card.title}
                  </p>
                  <div
                    className={`flex h-11 w-11 items-center justify-center rounded-lg text-xl ${card.color}`}
                  >
                    {card.icon}
                  </div>
                </div>

                <h3 className="mt-5 text-3xl font-bold text-slate-900">
                  {card.value}
                </h3>
                <p className="mt-2 text-xs text-slate-400">
                  Awaiting live data connection
                </p>
              </div>
            ))}
          </div>

          {/* Bottom Sections */}
          <div className="mt-8 grid grid-cols-1 gap-6 xl:grid-cols-2">
            <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
              <h3 className="text-lg font-bold text-slate-900">
                Recent Enquiries
              </h3>
              <p className="mt-1 text-sm text-slate-500">
                Latest customer enquiry updates.
              </p>

              <div className="mt-8 py-8 text-center">
                <div className="text-4xl">✉</div>
                <p className="mt-3 font-medium text-slate-700">
                  No enquiries available
                </p>
                <p className="mt-1 text-sm text-slate-400">
                  New enquiries will appear here.
                </p>
              </div>
            </section>

            <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
              <h3 className="text-lg font-bold text-slate-900">
                Quick Actions
              </h3>
              <p className="mt-1 text-sm text-slate-500">
                Manage your business activities.
              </p>

              <div className="mt-6 space-y-3">
                {[
                  "View Enquiries",
                  "Manage Customers",
                  "Manage Admins",
                  "View Reports",
                ].map((action) => (
                  <button
                    key={action}
                    className="flex w-full items-center justify-between rounded-lg border border-slate-200 px-4 py-4 text-left text-sm font-medium text-slate-700 hover:border-blue-500 hover:bg-blue-50"
                  >
                    {action}
                    <span className="text-blue-600">→</span>
                  </button>
                ))}
              </div>
            </section>
          </div>

          <footer className="mt-8 text-center text-xs text-slate-400">
            © {new Date().getFullYear()} Indiana Drives. All rights reserved.
          </footer>
        </div>
      </main>
    </div>
  );
}
