import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { generateTokens } from "@/lib/jwt";
import { prisma } from "@/lib/prisma";

export async function POST(req: Request) {
  try {
    const { email, password } = await req.json();

    // Validate required fields
    if (!email || !password) {
      return NextResponse.json(
        { 
          success: false,
          error: "Email and password are required" 
        },
        { status: 400 }
      );
    }

    // Find user by email
    const user = await prisma.user.findUnique({
      where: { email },
      select: {
        id: true,
        email: true,
        name: true,
        password: true,
        phone: true,
        location: true,
        profilePicture: true,
        careerGoals: true,
        notificationsEnabled: true,
        emailNotifications: true,
        pushNotifications: true,
        notificationFrequency: true,
        createdAt: true,
      }
    });

    if (!user) {
      return NextResponse.json(
        { 
          success: false,
          error: "Incorrect email or password" 
        },
        { status: 401 }
      );
    }

    // Verify password
    if (!user.password) {
      return NextResponse.json(
        { 
          success: false,
          error: "Invalid account. Please contact support." 
        },
        { status: 401 }
      );
    }

    const isValidPassword = await bcrypt.compare(password, user.password);

    if (!isValidPassword) {
      return NextResponse.json(
        { 
          success: false,
          error: "Incorrect email or password" 
        },
        { status: 401 }
      );
    }

    // Generate JWT tokens
    const tokens = generateTokens({
      userId: user.id,
      email: user.email,
      name: user.name || undefined,
    });

    // Return success with tokens and full user profile
    return NextResponse.json({
      success: true,
      message: "Login successful",
      token: tokens.accessToken,
      refreshToken: tokens.refreshToken,
      expiresIn: tokens.expiresIn,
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
      }
    });

  } catch (error: any) {
    console.error("Login error:", error);
    
    return NextResponse.json(
      { 
        success: false,
        error: error.message || "Login failed. Please try again." 
      },
      { status: 500 }
    );
  }
}