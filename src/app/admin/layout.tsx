"use client";

import type { ReactNode } from "react";
import { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import AdminSidebar from "../admin/components/adminSidebar";

type AdminData = {
  name?: string;
  email?: string;
  role: "admin" | "support";
};

export default function AdminLayout({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();

  const [admin, setAdmin] = useState<AdminData | null>(null);
  const [checking, setChecking] = useState(true);

  const isLoginPage = pathname === "/admin/login";

  useEffect(() => {
    if (isLoginPage) {
      setChecking(false);
      return;
    }

    const token = localStorage.getItem("adminToken");
    const storedAdmin = localStorage.getItem("adminData");

    if (!token || !storedAdmin) {
      router.replace("/admin/login");
      return;
    }

    try {
      const parsedAdmin = JSON.parse(storedAdmin);

      if (!["admin", "support"].includes(parsedAdmin.role)) {
        localStorage.removeItem("adminToken");
        localStorage.removeItem("adminData");
        router.replace("/admin/login");
        return;
      }

      setAdmin(parsedAdmin);
      setChecking(false);
    } catch {
      localStorage.removeItem("adminToken");
      localStorage.removeItem("adminData");
      router.replace("/admin/login");
    }
  }, [pathname, isLoginPage, router]);

  if (isLoginPage) {
    return <>{children}</>;
  }

  if (checking || !admin) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-100">
        <p className="text-slate-600">Checking authentication...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex bg-slate-100">
      <AdminSidebar role={admin.role} />

      <main className="flex-1 min-w-0 p-6">{children}</main>
    </div>
  );
}
