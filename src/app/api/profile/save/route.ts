import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function POST(req: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const profileData = await req.json();

    // Update user basic info
    await prisma.user.update({
      where: { id: session.user.id },
      data: {
        name: profileData.name,
        phone: profileData.phone,
        location: profileData.location,
        careerGoals: profileData.careerGoals,
      }
    });

    // Create or update profile
    const profile = await prisma.profile.upsert({
      where: { userId: session.user.id },
      update: {
        skills: Array.isArray(profileData.skills) ? profileData.skills.join(', ') : profileData.skills,
        education: profileData.education || {},
        experience: profileData.experience || {},
        academicLevel: profileData.education?.level || null,
        fieldOfStudy: profileData.education?.field || null,
      },
      create: {
        userId: session.user.id,
        skills: Array.isArray(profileData.skills) ? profileData.skills.join(', ') : profileData.skills,
        education: profileData.education || {},
        experience: profileData.experience || {},
        academicLevel: profileData.education?.level || null,
        fieldOfStudy: profileData.education?.field || null,
      }
    });

    return NextResponse.json({ 
      success: true, 
      profile 
    });

  } catch (error) {
    console.error("Profile save error:", error);
    return NextResponse.json(
      { error: "Failed to save profile" },
      { status: 500 }
    );
  }
}

export async function GET(req: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const user = await prisma.user.findUnique({
      where: { id: session.user.id },
      include: { profile: true }
    });

    return NextResponse.json({ 
      user: {
        name: user?.name,
        phone: user?.phone,
        location: user?.location,
        careerGoals: user?.careerGoals,
        profilePicture: user?.profilePicture,
      },
      profile: user?.profile 
    });

  } catch (error) {
    console.error("Profile fetch error:", error);
    return NextResponse.json(
      { error: "Failed to fetch profile" },
      { status: 500 }
    );
  }
}