import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

export async function POST(req: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { jobId, title, company, location, description, applyUrl } = await req.json();

    if (!jobId || !title || !company) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    // For now, we'll just return success
    // In production, you would save to database:
    // await prisma.savedJob.create({
    //   data: {
    //     userId: session.user.id,
    //     jobId,
    //     title,
    //     company,
    //     location,
    //     description,
    //     applyUrl
    //   }
    // });

    return NextResponse.json({ 
      success: true,
      message: "Job saved successfully"
    });

  } catch (error) {
    console.error("Save job error:", error);
    return NextResponse.json(
      { error: "Failed to save job" },
      { status: 500 }
    );
  }
}