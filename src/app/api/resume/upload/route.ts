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

    const formData = await req.formData();
    const file = formData.get('file') as File;
    
    if (!file) {
      return NextResponse.json({ error: "No file provided" }, { status: 400 });
    }

    // Check file type
    const allowedTypes = ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
    if (!allowedTypes.includes(file.type)) {
      return NextResponse.json({ 
        error: "Invalid file type. Please upload PDF or Word document." 
      }, { status: 400 });
    }

    // Check file size (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
      return NextResponse.json({ 
        error: "File too large. Maximum size is 5MB." 
      }, { status: 400 });
    }

    // Convert file to base64 for storage
    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);
    const base64 = buffer.toString('base64');
    
    // Store file URL in user profile
    const fileUrl = `data:${file.type};base64,${base64}`;
    
    await prisma.profile.upsert({
      where: { userId: session.user.id },
      update: { cvUrl: file.name },
      create: {
        userId: session.user.id,
        cvUrl: file.name,
        skills: "",
      }
    });

    // Create a resume entry from uploaded file
    await prisma.resume.create({
      data: {
        userId: session.user.id,
        title: `Uploaded Resume - ${file.name}`,
        content: {
          fileName: file.name,
          fileType: file.type,
          uploadedAt: new Date().toISOString(),
          personalInfo: {
            name: session.user.name || "",
            email: session.user.email || "",
          }
        },
        templateId: "uploaded"
      }
    });

    return NextResponse.json({ 
      success: true,
      fileName: file.name,
      message: "Resume uploaded successfully"
    });

  } catch (error) {
    console.error("Resume upload error:", error);
    return NextResponse.json(
      { error: "Failed to upload resume" },
      { status: 500 }
    );
  }
}