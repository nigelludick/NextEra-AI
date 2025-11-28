import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { sendResumeEmail, sendCoverLetterEmail } from "@/lib/emailService";
import { generateResumePDF, generateCoverLetterPDF } from "@/lib/pdfGenerator";

export async function POST(req: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { type, recipientEmail, data } = await req.json();

    let result;

    if (type === "resume") {
      // Generate PDF buffer
      const pdf = generateResumePDF(data.resumeData);
      const pdfBuffer = Buffer.from(pdf.output('arraybuffer'));

      result = await sendResumeEmail(
        recipientEmail,
        data.resumeData,
        pdfBuffer,
        data.subject
      );
    } else if (type === "cover-letter") {
      // Generate PDF buffer if needed
      let pdfBuffer;
      if (data.includePDF) {
        const pdf = generateCoverLetterPDF(
          data.letterContent,
          data.jobTitle,
          data.companyName
        );
        pdfBuffer = Buffer.from(pdf.output('arraybuffer'));
      }

      result = await sendCoverLetterEmail(
        recipientEmail,
        data.letterContent,
        data.jobTitle,
        data.companyName,
        data.userProfile,
        pdfBuffer
      );
    } else {
      return NextResponse.json({ error: "Invalid email type" }, { status: 400 });
    }

    if (result.success) {
      return NextResponse.json({ 
        success: true, 
        messageId: result.messageId 
      });
    } else {
      return NextResponse.json({ 
        error: "Failed to send email" 
      }, { status: 500 });
    }

  } catch (error) {
    console.error("Email sending error:", error);
    return NextResponse.json(
      { error: "Failed to send email" },
      { status: 500 }
    );
  }
}