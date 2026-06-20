import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
import { MapPin, Building, Briefcase, DollarSign, Clock } from "lucide-react";
import ApplyButton from "./ApplyButton";
import { auth } from "@/auth";

export default async function JobDetailPage(props: { params: Promise<{ id: string }> }) {
  const params = await props.params;
  const session = await auth();

  const job = await prisma.job.findUnique({
    where: { id: params.id },
    include: {
      recruiter: { select: { company: true } }
    }
  });

  if (!job) {
    notFound();
  }

  let hasApplied = false;
  if (session?.user?.id && session.user.role === "CANDIDATE") {
    const existingApp = await prisma.application.findUnique({
      where: {
        jobId_candidateId: {
          jobId: job.id,
          candidateId: session.user.id
        }
      }
    });
    hasApplied = !!existingApp;
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 w-full">
      <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 mb-8">
        <h1 className="text-3xl font-bold text-gray-900">{job.title}</h1>
        <div className="mt-4 flex flex-wrap items-center gap-6 text-sm text-gray-600">
          <span className="flex items-center text-base font-medium">
            <Building className="h-5 w-5 mr-2 text-gray-400" />
            {job.recruiter.company || "Unknown Company"}
          </span>
          <span className="flex items-center">
            <MapPin className="h-5 w-5 mr-2 text-gray-400" />
            {job.location}
          </span>
          <span className="flex items-center">
            <Briefcase className="h-5 w-5 mr-2 text-gray-400" />
            {job.type}
          </span>
          {job.salary && (
            <span className="flex items-center text-green-600 font-medium">
              <DollarSign className="h-5 w-5 mr-1" />
              {job.salary}
            </span>
          )}
          <span className="flex items-center">
            <Clock className="h-5 w-5 mr-2 text-gray-400" />
            Posted {new Date(job.createdAt).toLocaleDateString()}
          </span>
        </div>

        <div className="mt-8 pt-8 border-t border-gray-100 flex items-center justify-between">
          <div>
            {session?.user?.role === "CANDIDATE" ? (
              hasApplied ? (
                <span className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-green-700 bg-green-100">
                  You have applied for this job
                </span>
              ) : (
                <ApplyButton jobId={job.id} />
              )
            ) : session?.user?.role === "RECRUITER" ? (
              <span className="text-gray-500 text-sm">Switch to a candidate account to apply</span>
            ) : (
              <span className="text-gray-500 text-sm">Log in as a candidate to apply</span>
            )}
          </div>
        </div>
      </div>

      <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 prose max-w-none">
        <h2 className="text-xl font-bold mb-4">Job Description</h2>
        <div className="whitespace-pre-wrap text-gray-700">{job.description}</div>
      </div>
    </div>
  );
}
