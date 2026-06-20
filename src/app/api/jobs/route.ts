import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const search = searchParams.get('q');
    
    let whereClause = {};
    if (search) {
      whereClause = {
        OR: [
          { title: { contains: search } },
          { location: { contains: search } },
          { description: { contains: search } }
        ]
      };
    }

    const jobs = await prisma.job.findMany({
      where: whereClause,
      include: {
        recruiter: {
          select: { company: true, name: true }
        }
      },
      orderBy: { createdAt: 'desc' }
    });

    return NextResponse.json(jobs);
  } catch (error) {
    return NextResponse.json({ message: "Error fetching jobs" }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const session = await auth();
    if (!session?.user || session.user.role !== "RECRUITER") {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    const { title, description, location, type, salary, category } = await req.json();

    if (!title || !description || !location || !type) {
      return NextResponse.json({ message: "Missing required fields" }, { status: 400 });
    }

    const job = await prisma.job.create({
      data: {
        title,
        description,
        location,
        type,
        salary,
        category,
        recruiterId: session.user.id!,
      },
    });

    return NextResponse.json({ message: "Job created successfully", job }, { status: 201 });
  } catch (error) {
    console.error("Job creation error:", error);
    return NextResponse.json({ message: "An error occurred creating job" }, { status: 500 });
  }
}
