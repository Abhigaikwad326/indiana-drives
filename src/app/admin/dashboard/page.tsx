"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

type DashboardStats = {
  totalEnquiries: number;
  totalCustomers: number;
  pendingEnquiries: number;
  contactedEnquiries: number;
  inProgressEnquiries: number;
  completedEnquiries: number;
  closedEnquiries: number;
};

const initialStats: DashboardStats = {
  totalEnquiries: 0,
  totalCustomers: 0,
  pendingEnquiries: 0,
  contactedEnquiries: 0,
  inProgressEnquiries: 0,
  completedEnquiries: 0,
  closedEnquiries: 0,
};

export default function AdminDashboard() {
  const router = useRouter();

  const [adminName, setAdminName] = useState("Admin");
  const [adminRole, setAdminRole] = useState("admin");
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState<DashboardStats>(initialStats);
  const [statsLoading, setStatsLoading] = useState(true);
  const [statsError, setStatsError] = useState("");

  useEffect(() => {
    const verifyAdmin = async () => {
      const token = localStorage.getItem("adminToken");
      const adminData = localStorage.getItem("adminData");

      if (!token || !adminData) {
        router.replace("/admin/login");
        return;
      }

      try {
        const admin = JSON.parse(adminData);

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

        setAdminName(admin.name || "Admin");
        setAdminRole(admin.role || "support");

        const statsResponse = await fetch(
          "http://localhost:5000/api/enquiries/stats",
          {
            method: "GET",
            headers: {
              Authorization: `Bearer ${token}`,
            },
          },
        );

        const statsResult = await statsResponse.json();

        if (!statsResponse.ok || !statsResult.success) {
          throw new Error(
            statsResult.message || "Unable to load dashboard statistics",
          );
        }

        setStats({
          ...initialStats,
          ...statsResult.data,
        });

        setStatsError("");
      } catch (error) {
        console.error("Dashboard Error:", error);
        setStatsError(
          error instanceof Error ? error.message : "Unable to load statistics",
        );
      } finally {
        setStatsLoading(false);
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

  const cards = [
    {
      title: "Total Enquiries",
      value: stats.totalEnquiries,
      icon: "✉",
      color: "bg-blue-100 text-blue-700",
    },
    {
      title: "Total Customers",
      value: stats.totalCustomers,
      icon: "♙",
      color: "bg-green-100 text-green-700",
    },
    {
      title: "Pending Enquiries",
      value: stats.pendingEnquiries,
      icon: "⚙",
      color: "bg-orange-100 text-orange-700",
    },
    {
      title: "Completed Enquiries",
      value: stats.completedEnquiries,
      icon: "✓",
      color: "bg-purple-100 text-purple-700",
    },
    ...(adminRole === "admin"
      ? [
          {
            title: "Total Admins",
            value: "—",
            icon: "♧",
            color: "bg-purple-100 text-purple-700",
          },
        ]
      : []),
  ];

  const quickActions = [
    { label: "View Enquiries", href: "/admin/enquiries" },
    ...(adminRole === "admin"
      ? [
          { label: "Manage Customers", href: "/admin/customers" },
          { label: "Manage Admins", href: "/admin/admins" },
          { label: "View Reports", href: "/admin/reports" },
        ]
      : []),
  ];

  return (
    <div className="min-h-screen bg-slate-100">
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

        <div className="flex items-center gap-4">
          <div className="hidden text-right sm:block">
            <p className="text-sm font-semibold text-slate-800">{adminName}</p>
            <p className="text-xs capitalize text-slate-500">{adminRole}</p>
          </div>

          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100 font-bold text-blue-700">
            {adminName.charAt(0).toUpperCase()}
          </div>

          <button
            onClick={handleLogout}
            className="rounded-lg bg-red-500 px-4 py-2 text-sm font-medium text-white hover:bg-red-600"
          >
            Logout
          </button>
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

        {statsError && (
          <div className="mb-5 rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700">
            {statsError}
          </div>
        )}

        {/* Statistics Cards */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {cards.map((card) => (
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
                {statsLoading ? "..." : card.value}
              </h3>

              <p className="mt-2 text-xs text-slate-400">
                {statsLoading ? "Loading data..." : "Live database count"}
              </p>
            </div>
          ))}
        </div>

        {/* Enquiry Status Overview */}
        <section className="mt-8 rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
          <h3 className="text-lg font-bold text-slate-900">
            Enquiry Status Overview
          </h3>

          <div className="mt-5 grid grid-cols-2 gap-4 md:grid-cols-4">
            {[
              { label: "Contacted", value: stats.contactedEnquiries },
              { label: "In Progress", value: stats.inProgressEnquiries },
              { label: "Completed", value: stats.completedEnquiries },
              { label: "Closed", value: stats.closedEnquiries },
            ].map((item) => (
              <div key={item.label} className="rounded-lg bg-slate-50 p-4">
                <p className="text-sm text-slate-500">{item.label}</p>
                <p className="mt-2 text-2xl font-bold text-slate-900">
                  {statsLoading ? "..." : item.value}
                </p>
              </div>
            ))}
          </div>
        </section>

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
                {stats.totalEnquiries > 0
                  ? `${stats.totalEnquiries} enquiries available`
                  : "No enquiries available"}
              </p>
              <button
                onClick={() => router.push("/admin/enquiries")}
                className="mt-3 text-sm font-semibold text-blue-600 hover:underline"
              >
                View All Enquiries →
              </button>
            </div>
          </section>

          <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
            <h3 className="text-lg font-bold text-slate-900">Quick Actions</h3>
            <p className="mt-1 text-sm text-slate-500">
              Manage your business activities.
            </p>

            <div className="mt-6 space-y-3">
              {quickActions.map((action) => (
                <button
                  key={action.href}
                  onClick={() => router.push(action.href)}
                  className="flex w-full items-center justify-between rounded-lg border border-slate-200 px-4 py-4 text-left text-sm font-medium text-slate-700 hover:border-blue-500 hover:bg-blue-50"
                >
                  {action.label}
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
    </div>
  );
}
