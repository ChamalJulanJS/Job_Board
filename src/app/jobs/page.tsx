import { prisma } from "@/lib/prisma";
import Link from "next/link";
import { Search, MapPin, Building, Briefcase, DollarSign } from "lucide-react";

export default async function JobsPage(
  props: {
    searchParams?: Promise<{
      q?: string;
    }>;
  }
) {
  const searchParams = await props.searchParams;
  const query = searchParams?.q || "";

  const jobs = await prisma.job.findMany({
    where: query
      ? {
          OR: [
            { title: { contains: query } },
            { location: { contains: query } },
            { description: { contains: query } },
          ],
        }
      : undefined,
    include: {
      recruiter: { select: { company: true } },
    },
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 w-full">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Find your next job</h1>
        <p className="text-gray-500 mt-1">Browse thousands of job openings from top companies.</p>
      </div>

      <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 mb-8">
        <form action="/jobs" method="GET" className="flex gap-4">
          <div className="relative flex-grow">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-gray-400" />
            </div>
            <input
              type="text"
              name="q"
              defaultValue={query}
              className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-md leading-5 bg-white placeholder-gray-500 focus:outline-none focus:placeholder-gray-400 focus:ring-1 focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
              placeholder="Job title, keywords, or location"
            />
          </div>
          <button
            type="submit"
            className="bg-blue-600 text-white px-6 py-3 rounded-md font-medium hover:bg-blue-700 transition-colors"
          >
            Search
          </button>
        </form>
      </div>

      <div className="space-y-4">
        {jobs.length === 0 ? (
          <div className="bg-white p-12 rounded-xl border border-gray-100 text-center">
            <h3 className="text-lg font-medium text-gray-900">No jobs found</h3>
            <p className="text-gray-500 mt-1">Try adjusting your search criteria.</p>
          </div>
        ) : (
          jobs.map((job) => (
            <Link key={job.id} href={`/jobs/${job.id}`} className="block bg-white p-6 rounded-xl border border-gray-100 hover:border-blue-300 hover:shadow-md transition-all">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                  <h2 className="text-xl font-semibold text-gray-900">{job.title}</h2>
                  <div className="mt-2 flex flex-wrap items-center gap-4 text-sm text-gray-500">
                    <span className="flex items-center">
                      <Building className="h-4 w-4 mr-1 text-gray-400" />
                      {job.recruiter.company || "Unknown Company"}
                    </span>
                    <span className="flex items-center">
                      <MapPin className="h-4 w-4 mr-1 text-gray-400" />
                      {job.location}
                    </span>
                    <span className="flex items-center">
                      <Briefcase className="h-4 w-4 mr-1 text-gray-400" />
                      {job.type}
                    </span>
                    {job.salary && (
                      <span className="flex items-center text-green-600 font-medium">
                        <DollarSign className="h-4 w-4 mr-1" />
                        {job.salary}
                      </span>
                    )}
                  </div>
                </div>
                <div className="hidden sm:block text-right">
                  <span className="text-sm text-gray-400">
                    {new Date(job.createdAt).toLocaleDateString()}
                  </span>
                  <div className="mt-2">
                    <span className="text-blue-600 font-medium text-sm">View details &rarr;</span>
                  </div>
                </div>
              </div>
            </Link>
          ))
        )}
      </div>
    </div>
  );
}
