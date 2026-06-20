"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function StatusSelect({ applicationId, currentStatus }: { applicationId: string, currentStatus: string }) {
  const [status, setStatus] = useState(currentStatus);
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleStatusChange = async (newStatus: string) => {
    setStatus(newStatus);
    setLoading(true);

    try {
      const res = await fetch("/api/applications", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ applicationId, status: newStatus }),
      });

      if (!res.ok) {
        throw new Error("Failed to update status");
      }
      
      router.refresh();
    } catch (error) {
      alert("Failed to update status");
      setStatus(currentStatus);
    } finally {
      setLoading(false);
    }
  };

  return (
    <select
      value={status}
      onChange={(e) => handleStatusChange(e.target.value)}
      disabled={loading}
      className={`text-sm rounded-full px-3 py-1 font-medium border focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50 ${
        status === 'OFFERED' ? 'bg-green-50 text-green-700 border-green-200' :
        status === 'REJECTED' ? 'bg-red-50 text-red-700 border-red-200' :
        status === 'INTERVIEW' ? 'bg-purple-50 text-purple-700 border-purple-200' :
        status === 'SHORTLISTED' ? 'bg-blue-50 text-blue-700 border-blue-200' :
        'bg-yellow-50 text-yellow-700 border-yellow-200'
      }`}
    >
      <option value="APPLIED">APPLIED</option>
      <option value="SHORTLISTED">SHORTLISTED</option>
      <option value="INTERVIEW">INTERVIEW</option>
      <option value="OFFERED">OFFERED</option>
      <option value="REJECTED">REJECTED</option>
    </select>
  );
}
