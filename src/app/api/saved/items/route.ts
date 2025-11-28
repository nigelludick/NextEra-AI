import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function GET(req: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    // Fetch real saved items from database
    const [savedJobs, savedInternships, savedScholarships] = await Promise.all([
      prisma.savedJob.findMany({
        where: { userId: session.user.id },
        include: { job: true },
        orderBy: { createdAt: 'desc' }
      }),
      prisma.savedInternship.findMany({
        where: { userId: session.user.id },
        include: { internship: true },
        orderBy: { createdAt: 'desc' }
      }),
      prisma.savedScholarship.findMany({
        where: { userId: session.user.id },
        include: { scholarship: true },
        orderBy: { createdAt: 'desc' }
      })
    ]);

    // Combine and format all saved items
    const items = [
      ...savedJobs.map(saved => ({
        id: saved.id,
        type: 'job',
        title: saved.title,
        company: saved.company,
        location: saved.location || '',
        description: saved.job.description,
        matchScore: saved.matchScore || 0,
        matchReason: saved.matchReason || '',
        applyUrl: saved.job.applyUrl,
        salary: saved.job.salary,
        savedAt: saved.createdAt.toISOString()
      })),
      ...savedInternships.map(saved => ({
        id: saved.id,
        type: 'internship',
        title: saved.title,
        company: saved.company,
        location: saved.location || '',
        description: saved.internship.description,
        matchScore: saved.matchScore || 0,
        matchReason: saved.matchReason || '',
        applyUrl: saved.internship.applyUrl,
        duration: saved.internship.duration,
        stipend: saved.internship.stipend,
        savedAt: saved.createdAt.toISOString()
      })),
      ...savedScholarships.map(saved => ({
        id: saved.id,
        type: 'bursary',
        title: saved.title,
        company: saved.provider,
        location: saved.scholarship.location || saved.scholarship.country,
        description: saved.scholarship.description,
        matchScore: saved.matchScore || 0,
        matchReason: saved.matchReason || '',
        applyUrl: saved.scholarship.applyUrl,
        amount: saved.amount,
        deadline: saved.scholarship.deadline,
        savedAt: saved.createdAt.toISOString()
      }))
    ];

    // Sort by savedAt date (most recent first)
    items.sort((a, b) => new Date(b.savedAt).getTime() - new Date(a.savedAt).getTime());

    return NextResponse.json({ items });

  } catch (error) {
    console.error("Fetch saved items error:", error);
    return NextResponse.json(
      { error: "Failed to fetch saved items" },
      { status: 500 }
    );
  }
}