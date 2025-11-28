import { NextRequest, NextResponse } from "next/server";
import { verifyRefreshToken, generateTokens } from "@/lib/jwt";
import { prisma } from "@/lib/prisma";

export async function POST(req: NextRequest) {
  try {
    const { refreshToken } = await req.json();

    if (!refreshToken) {
      return NextResponse.json(
        { 
          success: false,
          error: "Refresh token required" 
        },
        { status: 400 }
      );
    }

    // Verify refresh token
    const payload = verifyRefreshToken(refreshToken);

    if (!payload) {
      return NextResponse.json(
        { 
          success: false,
          error: "Invalid or expired refresh token" 
        },
        { status: 401 }
      );
    }

    // Verify user still exists
    const user = await prisma.user.findUnique({
      where: { id: payload.userId },
      select: {
        id: true,
        email: true,
        name: true,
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

    // Generate new tokens
    const tokens = generateTokens({
      userId: user.id,
      email: user.email,
      name: user.name || undefined,
    });

    return NextResponse.json({
      success: true,
      message: "Token refreshed successfully",
      token: tokens.accessToken,
      refreshToken: tokens.refreshToken,
      expiresIn: tokens.expiresIn,
    });

  } catch (error: any) {
    console.error("Token refresh error:", error);
    
    return NextResponse.json(
      { 
        success: false,
        error: error.message || "Token refresh failed" 
      },
      { status: 500 }
    );
  }
}