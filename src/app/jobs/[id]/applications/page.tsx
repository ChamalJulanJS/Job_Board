import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { notFound, redirect } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ExternalLink } from "lucide-react";
import StatusSelect from "./StatusSelect";

export default async function ApplicationsPage(props: { params: Promise<{ id: string }> }) {
  const params = await props.params;
  const session = await auth();

  if (!session?.user || session.user.role !== "RECRUITER") {
    redirect("/login");
  }

  const job = await prisma.job.findUnique({
    where: { id: params.id },
  });

  if (!job || job.recruiterId !== session.user.id) {
    notFound();
  }

  const applications = await prisma.application.findMany({
    where: { jobId: job.id },
    include: {
      candidate: {
        select: { name: true, email: true, skills: true, experience: true, education: true, cvUrl: true }
      }
    },
    orderBy: { createdAt: "desc" }
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 w-full">
      <div className="mb-6">
        <Link href="/dashboard" className="flex items-center text-sm font-medium text-blue-600 hover:text-blue-800">
          <ArrowLeft className="w-4 h-4 mr-1" />
          Back to Dashboard
        </Link>
      </div>

      <div className="mb-8 flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Candidates Pipeline</h1>
          <p className="text-gray-500 mt-1">Reviewing applicants for <strong>{job.title}</strong></p>
        </div>
        <div className="text-sm text-gray-500 bg-gray-100 px-3 py-1 rounded-full">
          {applications.length} total applicant{applications.length !== 1 && 's'}
        </div>
      </div>

      <div className="space-y-6">
        {applications.length === 0 ? (
          <div className="bg-white p-12 rounded-xl shadow-sm border border-gray-100 text-center">
            <h3 className="text-lg font-medium text-gray-900">No applications yet</h3>
            <p className="text-gray-500 mt-1">Share your job link to start receiving applications.</p>
          </div>
        ) : (
          applications.map((app) => (
            <div key={app.id} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex flex-col md:flex-row gap-6">
              <div className="flex-1 space-y-4">
                <div className="flex justify-between items-start border-b border-gray-100 pb-4">
                  <div>
                    <h3 className="text-xl font-bold text-gray-900">{app.candidate.name}</h3>
                    <p className="text-sm text-gray-500">{app.candidate.email}</p>
                  </div>
                  <div>
                    <StatusSelect applicationId={app.id} currentStatus={app.status} />
                  </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <h4 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1">Skills</h4>
                    <p className="text-sm text-gray-800">{app.candidate.skills || "Not provided"}</p>
                  </div>
                  <div>
                    <h4 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1">CV</h4>
                    {app.candidate.cvUrl ? (
                      <a href={app.candidate.cvUrl} target="_blank" rel="noopener noreferrer" className="text-sm text-blue-600 hover:underline flex items-center">
                        View Resume <ExternalLink className="w-3 h-3 ml-1" />
                      </a>
                    ) : (
                      <p className="text-sm text-gray-500">Not provided</p>
                    )}
                  </div>
                  <div className="md:col-span-2">
                    <h4 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1">Experience</h4>
                    <p className="text-sm text-gray-800 whitespace-pre-wrap">{app.candidate.experience || "Not provided"}</p>
                  </div>
                  <div className="md:col-span-2">
                    <h4 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1">Education</h4>
                    <p className="text-sm text-gray-800 whitespace-pre-wrap">{app.candidate.education || "Not provided"}</p>
                  </div>
                </div>
                <div className="pt-2 text-xs text-gray-400">
                  Applied on {new Date(app.createdAt).toLocaleDateString()} at {new Date(app.createdAt).toLocaleTimeString()}
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
