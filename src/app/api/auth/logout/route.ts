import { NextRequest, NextResponse } from "next/server";
import { getUserFromRequest } from "@/middleware/authMiddleware";

// In a production app, you'd want to maintain a blacklist of invalidated tokens
// For now, we'll just return success and let the client delete the token

export async function POST(req: NextRequest) {
  try {
    // Verify user is authenticated
    const user = await getUserFromRequest(req);

    if (!user) {
      return NextResponse.json(
        { 
          success: false,
          error: "Not authenticated" 
        },
        { status: 401 }
      );
    }

    // In a production system, you would:
    // 1. Add the token to a blacklist/revocation list
    // 2. Store in Redis with expiration matching token expiry
    // 3. Or use a database table for revoked tokens

    // For now, we just return success
    // The client should delete the token from storage
    return NextResponse.json({
      success: true,
      message: "Logged out successfully",
      redirect: "/auth/signin"
    });

  } catch (error: any) {
    console.error("Logout error:", error);
    
    return NextResponse.json(
      { 
        success: false,
        error: error.message || "Logout failed" 
      },
      { status: 500 }
    );
  }
}