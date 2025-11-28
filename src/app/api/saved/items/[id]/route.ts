import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function DELETE(
  req: Request,
  { params }: { params: { id: string } }
) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { id } = params;

    // Try to delete from all saved tables
    await Promise.allSettled([
      prisma.savedJob.deleteMany({
        where: {
          id: id,
          userId: session.user.id
        }
      }),
      prisma.savedInternship.deleteMany({
        where: {
          id: id,
          userId: session.user.id
        }
      }),
      prisma.savedScholarship.deleteMany({
        where: {
          id: id,
          userId: session.user.id
        }
      })
    ]);

    return NextResponse.json({ success: true });

  } catch (error) {
    console.error("Delete saved item error:", error);
    return NextResponse.json(
      { error: "Failed to delete saved item" },
      { status: 500 }
    );
  }
}