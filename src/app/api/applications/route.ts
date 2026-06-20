import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";

export async function POST(req: Request) {
  try {
    const session = await auth();
    if (!session?.user || session.user.role !== "CANDIDATE") {
      return NextResponse.json({ message: "Unauthorized. Only candidates can apply." }, { status: 401 });
    }

    const { jobId } = await req.json();

    if (!jobId) {
      return NextResponse.json({ message: "Missing jobId" }, { status: 400 });
    }

    // Check if already applied
    const existingApp = await prisma.application.findUnique({
      where: {
        jobId_candidateId: {
          jobId,
          candidateId: session.user.id!
        }
      }
    });

    if (existingApp) {
      return NextResponse.json({ message: "You have already applied for this job" }, { status: 400 });
    }

    const application = await prisma.application.create({
      data: {
        jobId,
        candidateId: session.user.id!,
      },
    });

    return NextResponse.json({ message: "Application submitted successfully", application }, { status: 201 });
  } catch (error) {
    console.error("Application error:", error);
    return NextResponse.json({ message: "An error occurred submitting application" }, { status: 500 });
  }
}

export async function PUT(req: Request) {
  try {
    const session = await auth();
    if (!session?.user || session.user.role !== "RECRUITER") {
      return NextResponse.json({ message: "Unauthorized. Only recruiters can update status." }, { status: 401 });
    }

    const { applicationId, status } = await req.json();

    if (!applicationId || !status) {
      return NextResponse.json({ message: "Missing required fields" }, { status: 400 });
    }

    const application = await prisma.application.findUnique({
      where: { id: applicationId },
      include: { job: true }
    });

    if (!application || application.job.recruiterId !== session.user.id) {
      return NextResponse.json({ message: "Not found or unauthorized" }, { status: 404 });
    }

    const updatedApp = await prisma.application.update({
      where: { id: applicationId },
      data: { status },
    });

    return NextResponse.json({ message: "Status updated successfully", application: updatedApp });
  } catch (error) {
    console.error("Status update error:", error);
    return NextResponse.json({ message: "An error occurred updating status" }, { status: 500 });
  }
}
