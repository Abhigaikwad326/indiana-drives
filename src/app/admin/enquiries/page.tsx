"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

interface Enquiry {
  _id: string;
  fullName: string;
  company: string;
  email: string;
  mobile: string;
  service: string;
  message: string;
  status: string;
  createdAt: string;
}

const statuses = ["pending", "contacted", "in-progress", "completed", "closed"];

export default function EnquiriesPage() {
  const router = useRouter();

  const [enquiries, setEnquiries] = useState<Enquiry[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [updatingId, setUpdatingId] = useState<string | null>(null);

  useEffect(() => {
    const fetchEnquiries = async () => {
      const token = localStorage.getItem("adminToken");

      if (!token) {
        router.replace("/admin/login");
        return;
      }

      try {
        const response = await fetch("http://localhost:5000/api/enquiries", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        const result = await response.json();

        if (response.status === 401 || response.status === 403) {
          localStorage.removeItem("adminToken");
          localStorage.removeItem("adminData");
          router.replace("/admin/login");
          return;
        }

        if (!response.ok) {
          throw new Error(result.message || "Unable to fetch enquiries");
        }

        // Supports both raw array and { data: [] } response
        const enquiryList = Array.isArray(result)
          ? result
          : Array.isArray(result.data)
            ? result.data
            : Array.isArray(result.enquiries)
              ? result.enquiries
              : [];

        setEnquiries(enquiryList);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Something went wrong");
      } finally {
        setLoading(false);
      }
    };

    fetchEnquiries();
  }, [router]);

  const handleStatusChange = async (enquiryId: string, newStatus: string) => {
    const token = localStorage.getItem("adminToken");

    if (!token) {
      router.replace("/admin/login");
      return;
    }

    setUpdatingId(enquiryId);
    setError("");

    try {
      const response = await fetch(
        `http://localhost:5000/api/enquiries/${enquiryId}/status`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            status: newStatus,
          }),
        },
      );

      const result = await response.json();

      if (response.status === 401 || response.status === 403) {
        localStorage.removeItem("adminToken");
        localStorage.removeItem("adminData");
        router.replace("/admin/login");
        return;
      }

      if (!response.ok) {
        throw new Error(result.message || "Status update failed");
      }

      const updatedStatus = result.data?.status || result.status || newStatus;

      setEnquiries((previous) =>
        previous.map((item) =>
          item._id === enquiryId ? { ...item, status: updatedStatus } : item,
        ),
      );
    } catch (err) {
      setError(err instanceof Error ? err.message : "Status update failed");
    } finally {
      setUpdatingId(null);
    }
  };

  const handleWhatsApp = (item: Enquiry) => {
    let mobile = item.mobile.replace(/\D/g, "");

    if (mobile.length === 10) {
      mobile = "91" + mobile;
    }

    const message = `Hello ${item.fullName},

Thank you for contacting Indiana Drives.

We received your enquiry regarding ${item.service}.

Your message: ${item.message}

Our team will contact you shortly.

Regards,
Indiana Drives Team`;

    const whatsappURL = `https://wa.me/${mobile}?text=${encodeURIComponent(message)}`;

    window.open(whatsappURL, "_blank");
  };

  const handleEmail = (item: Enquiry) => {
    const subject = "Regarding Your Enquiry - Indiana Drives";

    const body = `Hello ${item.fullName},

Thank you for contacting Indiana Drives.

We received your enquiry regarding ${item.service}.

Your message: ${item.message}

Our team will contact you shortly.

Regards,
Indiana Drives Team`;

    window.location.href = `mailto:${item.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  const newCount = enquiries.filter(
    (item) => item.status === "pending" || item.status === "new",
  ).length;

  return (
    <div className="min-h-screen bg-slate-100 p-6 md:p-8">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-900">
          Customer Enquiries
        </h1>

        <p className="mt-1 text-sm text-slate-500">
          Manage all customer enquiries from Indiana Drives.
        </p>
      </div>

      <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="rounded-xl bg-white p-5 shadow-sm">
          <p className="text-sm text-slate-500">Total Enquiries</p>

          <h2 className="mt-2 text-3xl font-bold text-slate-900">
            {enquiries.length}
          </h2>
        </div>

        <div className="rounded-xl bg-white p-5 shadow-sm">
          <p className="text-sm text-slate-500">New Enquiries</p>

          <h2 className="mt-2 text-3xl font-bold text-blue-600">{newCount}</h2>
        </div>
      </div>

      <div className="overflow-hidden rounded-xl bg-white shadow-sm">
        <div className="border-b border-slate-200 p-5">
          <h2 className="font-semibold text-slate-900">All Enquiries</h2>
        </div>

        {error && <p className="p-4 text-sm text-red-600">{error}</p>}

        {loading ? (
          <p className="p-8 text-center text-slate-500">Loading enquiries...</p>
        ) : enquiries.length === 0 ? (
          <p className="p-8 text-center text-slate-500">No enquiries found.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-50 text-slate-600">
                <tr>
                  <th className="p-4">Customer</th>
                  <th className="p-4">Company</th>
                  <th className="p-4">Contact</th>
                  <th className="p-4">Service</th>
                  <th className="p-4">Message</th>
                  <th className="p-4">Status</th>
                  <th className="p-4">Date</th>
                  <th className="p-4">Actions</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100">
                {enquiries.map((item) => (
                  <tr key={item._id} className="hover:bg-slate-50">
                    <td className="p-4 font-medium text-slate-900">
                      {item.fullName}

                      <p className="text-xs text-slate-500">{item.email}</p>
                    </td>

                    <td className="p-4 text-slate-600">
                      {item.company || "-"}
                    </td>

                    <td className="p-4 text-slate-600">{item.mobile}</td>

                    <td className="p-4 text-slate-600">{item.service}</td>

                    <td className="max-w-xs p-4 text-slate-600">
                      <p className="whitespace-normal wrap-break-words">
                        {item.message || "-"}
                      </p>
                    </td>

                    <td className="p-4">
                      <select
                        value={
                          statuses.includes(item.status)
                            ? item.status
                            : "pending"
                        }
                        disabled={updatingId === item._id}
                        onChange={(e) =>
                          handleStatusChange(item._id, e.target.value)
                        }
                        className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-medium text-slate-700 outline-none focus:border-blue-500 disabled:opacity-50"
                      >
                        {statuses.map((status) => (
                          <option key={status} value={status}>
                            {status.replace("-", " ").toUpperCase()}
                          </option>
                        ))}
                      </select>

                      {updatingId === item._id && (
                        <p className="mt-1 text-xs text-blue-600">
                          Updating...
                        </p>
                      )}
                    </td>

                    <td className="whitespace-nowrap p-4 text-slate-600">
                      {new Date(item.createdAt).toLocaleDateString("en-IN")}
                    </td>

                    <td className="p-4">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => handleWhatsApp(item)}
                          className="rounded-lg bg-green-600 px-3 py-2 text-xs font-medium text-white hover:bg-green-700"
                        >
                          WhatsApp
                        </button>

                        <button
                          onClick={() => handleEmail(item)}
                          className="rounded-lg bg-blue-600 px-3 py-2 text-xs font-medium text-white hover:bg-blue-700"
                        >
                          Email
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
