import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { generateTokens } from "@/lib/jwt";
import { prisma } from "@/lib/prisma";

export async function POST(req: Request) {
  try {
    const { email, password, name, full_name, phone_number, location } = await req.json();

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

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { 
          success: false,
          error: "Invalid email format" 
        },
        { status: 400 }
      );
    }

    // Validate password strength
    if (password.length < 6) {
      return NextResponse.json(
        { 
          success: false,
          error: "Password must be at least 6 characters long" 
        },
        { status: 400 }
      );
    }

    // Check if user already exists
    const existingUser = await prisma.user.findUnique({
      where: { email }
    });

    if (existingUser) {
      return NextResponse.json(
        { 
          success: false,
          error: "Email already registered" 
        },
        { status: 400 }
      );
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create user with all fields
    const user = await prisma.user.create({
      data: {
        email,
        password: hashedPassword,
        name: full_name || name || email.split('@')[0],
        phone: phone_number || null,
        location: location || null,
        notificationsEnabled: true,
      },
      select: {
        id: true,
        email: true,
        name: true,
        phone: true,
        location: true,
        notificationsEnabled: true,
        createdAt: true,
      }
    });

    // Generate JWT tokens for auto-login
    const tokens = generateTokens({
      userId: user.id,
      email: user.email,
      name: user.name || undefined,
    });

    // Return success with tokens and user data
    return NextResponse.json({
      success: true,
      message: "Registration successful",
      token: tokens.accessToken,
      refreshToken: tokens.refreshToken,
      expiresIn: tokens.expiresIn,
      user: {
        id: user.id,
        full_name: user.name,
        email: user.email,
        phone_number: user.phone,
        location: user.location,
        notifications_enabled: user.notificationsEnabled,
        created_at: user.createdAt,
      },
      redirect: "/dashboard"
    }, {
      status: 201,
      headers: {
        'Content-Type': 'application/json',
      }
    });

  } catch (error: any) {
    console.error("Registration error:", error);
    
    return NextResponse.json(
      { 
        success: false,
        error: error.message || "Registration failed. Please try again." 
      },
      { status: 500 }
    );
  }
}
