import { auth } from "@/auth";
import { redirect } from "next/navigation";
import AdminDashboard from "./AdminDashboard";
import RecruiterDashboard from "./RecruiterDashboard";
import CandidateDashboard from "./CandidateDashboard";

export default async function DashboardPage() {
  const session = await auth();

  if (!session?.user) {
    redirect("/login");
  }

  const role = session.user.role;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 w-full">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">
          Welcome back, {session.user.name}
        </h1>
        <p className="text-gray-500 mt-1">
          {role === "ADMIN" && "Platform Administrator Dashboard"}
          {role === "RECRUITER" && "Recruiter Management Dashboard"}
          {role === "CANDIDATE" && "Candidate Profile & Applications"}
        </p>
      </div>

      {role === "ADMIN" && <AdminDashboard />}
      {role === "RECRUITER" && <RecruiterDashboard userId={session.user.id!} />}
      {role === "CANDIDATE" && <CandidateDashboard userId={session.user.id!} />}
    </div>
  );
}
