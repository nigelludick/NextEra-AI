import { NextRequest, NextResponse } from "next/server";
import { authMiddleware } from "@/middleware/authMiddleware";
import { prisma } from "@/lib/prisma";

export async function GET(req: NextRequest) {
  try {
    // Verify authentication
    const auth = await authMiddleware(req);
    
    if (!auth.authorized || !auth.user) {
      return auth.response!;
    }

    // Fetch full user profile
    const user = await prisma.user.findUnique({
      where: { id: auth.user.userId },
      select: {
        id: true,
        email: true,
        name: true,
        phone: true,
        location: true,
        profilePicture: true,
        careerGoals: true,
        notificationsEnabled: true,
        emailNotifications: true,
        pushNotifications: true,
        notificationFrequency: true,
        createdAt: true,
        updatedAt: true,
        profile: {
          select: {
            id: true,
            skills: true,
            education: true,
            experience: true,
            academicLevel: true,
            fieldOfStudy: true,
            cvUrl: true,
          }
        }
      }
    });

    if (!user) {
      return NextResponse.json(
        { 
          success: false,
          error: "User not found" 
        },
        { status: 404 }
      );
    }

    // Return full user profile
    return NextResponse.json({
      success: true,
      user: {
        id: user.id,
        full_name: user.name,
        email: user.email,
        phone_number: user.phone,
        location: user.location,
        profile_picture: user.profilePicture,
        career_goals: user.careerGoals,
        notifications_enabled: user.notificationsEnabled,
        email_notifications: user.emailNotifications,
        push_notifications: user.pushNotifications,
        notification_frequency: user.notificationFrequency,
        created_at: user.createdAt,
        updated_at: user.updatedAt,
        profile: user.profile ? {
          skills: user.profile.skills,
          education: user.profile.education,
          experience: user.profile.experience,
          academic_level: user.profile.academicLevel,
          field_of_study: user.profile.fieldOfStudy,
          cv_url: user.profile.cvUrl,
        } : null
      }
    });

  } catch (error: any) {
    console.error("Profile fetch error:", error);
    
    return NextResponse.json(
      { 
        success: false,
        error: error.message || "Failed to fetch profile" 
      },
      { status: 500 }
    );
  }
}

export async function PUT(req: NextRequest) {
  try {
    // Verify authentication
    const auth = await authMiddleware(req);
    
    if (!auth.authorized || !auth.user) {
      return auth.response!;
    }

    const body = await req.json();
    const {
      full_name,
      phone_number,
      location,
      career_goals,
      skills,
      education,
      experience,
    } = body;

    // Update user basic info
    const updatedUser = await prisma.user.update({
      where: { id: auth.user.userId },
      data: {
        ...(full_name && { name: full_name }),
        ...(phone_number !== undefined && { phone: phone_number }),
        ...(location !== undefined && { location }),
        ...(career_goals !== undefined && { careerGoals: career_goals }),
      }
    });

    // Update or create profile
    if (skills || education || experience) {
      await prisma.profile.upsert({
        where: { userId: auth.user.userId },
        update: {
          ...(skills && { skills: Array.isArray(skills) ? skills.join(', ') : skills }),
          ...(education && { education }),
          ...(experience && { experience }),
          ...(education?.level && { academicLevel: education.level }),
          ...(education?.field && { fieldOfStudy: education.field }),
        },
        create: {
          userId: auth.user.userId,
          skills: Array.isArray(skills) ? skills.join(', ') : (skills || ''),
          education: education || {},
          experience: experience || {},
          academicLevel: education?.level || null,
          fieldOfStudy: education?.field || null,
        }
      });
    }

    return NextResponse.json({
      success: true,
      message: "Profile updated successfully",
      user: {
        id: updatedUser.id,
        full_name: updatedUser.name,
        email: updatedUser.email,
        phone_number: updatedUser.phone,
        location: updatedUser.location,
        career_goals: updatedUser.careerGoals,
      }
    });

  } catch (error: any) {
    console.error("Profile update error:", error);
    
    return NextResponse.json(
      { 
        success: false,
        error: error.message || "Failed to update profile" 
      },
      { status: 500 }
    );
  }
}