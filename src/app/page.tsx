import Link from "next/link";
import { ArrowRight, Briefcase, Users, Building2 } from "lucide-react";

export default function Home() {
  return (
    <div className="flex-grow flex flex-col items-center justify-center bg-white px-4">
      <div className="max-w-4xl w-full text-center py-20">
        <h1 className="text-5xl font-extrabold tracking-tight text-gray-900 sm:text-6xl md:text-7xl">
          <span className="block">Find your next</span>
          <span className="block text-blue-600">dream job today</span>
        </h1>
        <p className="mt-6 max-w-2xl mx-auto text-lg text-gray-500">
          Connect with top employers and discover opportunities that match your skills and aspirations. The most modern job platform for candidates, recruiters, and admins.
        </p>
        
        <div className="mt-10 flex justify-center gap-4">
          <Link href="/jobs" className="flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 md:py-4 md:text-lg md:px-10">
            Browse Jobs
          </Link>
          <Link href="/register" className="flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-blue-700 bg-blue-100 hover:bg-blue-200 md:py-4 md:text-lg md:px-10">
            Create Account
          </Link>
        </div>
      </div>

      <div className="w-full bg-gray-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 md:grid-cols-3">
            <div className="flex flex-col items-center text-center">
              <div className="flex items-center justify-center h-16 w-16 rounded-full bg-blue-100 text-blue-600 mb-6">
                <Briefcase className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-bold text-gray-900">For Candidates</h3>
              <p className="mt-4 text-gray-500">Build your profile, upload your CV, and apply to jobs with a single click. Track your applications easily.</p>
            </div>
            <div className="flex flex-col items-center text-center">
              <div className="flex items-center justify-center h-16 w-16 rounded-full bg-green-100 text-green-600 mb-6">
                <Users className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-bold text-gray-900">For Recruiters</h3>
              <p className="mt-4 text-gray-500">Post jobs, review candidate pipelines, and seamlessly manage interviews and offers.</p>
            </div>
            <div className="flex flex-col items-center text-center">
              <div className="flex items-center justify-center h-16 w-16 rounded-full bg-purple-100 text-purple-600 mb-6">
                <Building2 className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-bold text-gray-900">For Admins</h3>
              <p className="mt-4 text-gray-500">Govern the platform, manage users, categories, and monitor analytics from a central dashboard.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
