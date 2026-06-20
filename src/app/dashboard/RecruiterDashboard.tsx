import { prisma } from "@/lib/prisma";
import Link from "next/link";
import { PlusCircle, Building } from "lucide-react";

export default async function RecruiterDashboard({ userId }: { userId: string }) {
  const jobs = await prisma.job.findMany({
    where: { recruiterId: userId },
    include: {
      _count: {
        select: { applications: true }
      }
    },
    orderBy: { createdAt: "desc" }
  });

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-semibold text-gray-900">Your Job Postings</h2>
        <Link 
          href="/jobs/new" 
          className="flex items-center space-x-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md font-medium text-sm transition-colors"
        >
          <PlusCircle className="w-4 h-4" />
          <span>Post New Job</span>
        </Link>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        {jobs.length === 0 ? (
          <div className="p-12 text-center flex flex-col items-center">
            <Building className="w-12 h-12 text-gray-300 mb-4" />
            <h3 className="text-lg font-medium text-gray-900">No jobs posted yet</h3>
            <p className="text-gray-500 mt-1 mb-6">Get started by creating your first job posting.</p>
            <Link 
              href="/jobs/new" 
              className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md font-medium text-sm transition-colors"
            >
              Post a Job
            </Link>
          </div>
        ) : (
          <div className="divide-y divide-gray-100">
            {jobs.map((job: any) => (
              <div key={job.id} className="p-6 hover:bg-gray-50 transition-colors">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-lg font-medium text-gray-900">{job.title}</h3>
                    <p className="text-sm text-gray-500 mt-1">{job.location} • {job.type}</p>
                  </div>
                  <div className="text-right">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                      {job._count.applications} Applicants
                    </span>
                    <div className="mt-2">
                      <Link href={`/jobs/${job.id}/applications`} className="text-sm font-medium text-blue-600 hover:text-blue-800">
                        View Pipeline &rarr;
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
