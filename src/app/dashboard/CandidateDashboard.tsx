import { prisma } from "@/lib/prisma";
import Link from "next/link";
import { Briefcase, Clock, CheckCircle, XCircle, Search } from "lucide-react";

export default async function CandidateDashboard({ userId }: { userId: string }) {
  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: { skills: true, experience: true, education: true, cvUrl: true }
  });

  const applications = await prisma.application.findMany({
    where: { candidateId: userId },
    include: {
      job: {
        include: { recruiter: { select: { company: true } } }
      }
    },
    orderBy: { createdAt: "desc" }
  });

  const profileComplete = user?.skills && user?.experience && user?.education;

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'OFFERED': return <CheckCircle className="w-5 h-5 text-green-500" />;
      case 'REJECTED': return <XCircle className="w-5 h-5 text-red-500" />;
      default: return <Clock className="w-5 h-5 text-yellow-500" />;
    }
  };

  return (
    <div className="space-y-8">
      {!profileComplete && (
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <div className="flex">
            <div className="flex-shrink-0">
              <svg className="h-5 w-5 text-blue-400" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
              </svg>
            </div>
            <div className="ml-3 flex-1 md:flex md:justify-between">
              <p className="text-sm text-blue-700">Complete your profile to increase your chances of getting hired.</p>
              <p className="mt-3 text-sm md:mt-0 md:ml-6">
                <Link href="/profile" className="whitespace-nowrap font-medium text-blue-700 hover:text-blue-600">
                  Update Profile &rarr;
                </Link>
              </p>
            </div>
          </div>
        </div>
      )}

      <div>
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold text-gray-900">Your Applications</h2>
          <Link 
            href="/jobs" 
            className="flex items-center space-x-2 text-sm font-medium text-blue-600 hover:text-blue-800"
          >
            <Search className="w-4 h-4" />
            <span>Find more jobs</span>
          </Link>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          {applications.length === 0 ? (
            <div className="p-12 text-center flex flex-col items-center">
              <Briefcase className="w-12 h-12 text-gray-300 mb-4" />
              <h3 className="text-lg font-medium text-gray-900">No applications yet</h3>
              <p className="text-gray-500 mt-1 mb-6">Start browsing jobs and apply to your next big opportunity.</p>
              <Link 
                href="/jobs" 
                className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md font-medium text-sm transition-colors"
              >
                Browse Jobs
              </Link>
            </div>
          ) : (
            <div className="divide-y divide-gray-100">
              {applications.map((app: any) => (
                <div key={app.id} className="p-6 hover:bg-gray-50 transition-colors flex justify-between items-center">
                  <div>
                    <h3 className="text-lg font-medium text-gray-900">{app.job.title}</h3>
                    <p className="text-sm text-gray-500 mt-1">
                      {app.job.recruiter?.company || "Unknown Company"} • {app.job.location}
                    </p>
                    <p className="text-xs text-gray-400 mt-2">Applied on {new Date(app.createdAt).toLocaleDateString()}</p>
                  </div>
                  <div className="flex items-center space-x-2">
                    {getStatusIcon(app.status)}
                    <span className="text-sm font-medium text-gray-700">{app.status}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
