import nodemailer from 'nodemailer';

// Email configuration
const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST || 'smtp.gmail.com',
  port: parseInt(process.env.SMTP_PORT || '587'),
  secure: false,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

// Send resume via email
export async function sendResumeEmail(
  recipientEmail: string,
  resumeData: any,
  pdfBuffer: Buffer,
  subject: string = 'My Resume'
) {
  try {
    const mailOptions = {
      from: process.env.SMTP_FROM || process.env.SMTP_USER,
      to: recipientEmail,
      subject: subject,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #0ea5e9;">Resume Submission</h2>
          <p>Dear Hiring Manager,</p>
          <p>Please find my resume attached for your review.</p>
          
          <div style="background: #f8fafc; padding: 20px; border-radius: 8px; margin: 20px 0;">
            <h3 style="margin-top: 0; color: #1e293b;">Quick Overview:</h3>
            <p><strong>Name:</strong> ${resumeData.personalInfo.name}</p>
            <p><strong>Email:</strong> ${resumeData.personalInfo.email}</p>
            <p><strong>Phone:</strong> ${resumeData.personalInfo.phone}</p>
            <p><strong>Location:</strong> ${resumeData.personalInfo.location}</p>
          </div>
          
          <p>I look forward to hearing from you.</p>
          <p>Best regards,<br>${resumeData.personalInfo.name}</p>
          
          <hr style="margin: 30px 0; border: none; border-top: 1px solid #e2e8f0;">
          <p style="font-size: 12px; color: #64748b;">
            This email was sent via NextEra AI - AI Career & Education Assistant
          </p>
        </div>
      `,
      attachments: [
        {
          filename: 'resume.pdf',
          content: pdfBuffer,
          contentType: 'application/pdf'
        }
      ]
    };

    const result = await transporter.sendMail(mailOptions);
    return { success: true, messageId: result.messageId };
  } catch (error) {
    console.error('Email sending error:', error);
    return { success: false, error: error };
  }
}

// Send cover letter via email
export async function sendCoverLetterEmail(
  recipientEmail: string,
  coverLetter: string,
  jobTitle: string,
  companyName: string,
  userProfile: any,
  pdfBuffer?: Buffer
) {
  try {
    const mailOptions = {
      from: process.env.SMTP_FROM || process.env.SMTP_USER,
      to: recipientEmail,
      subject: `Application for ${jobTitle} Position`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #0ea5e9;">Job Application - ${jobTitle}</h2>
          <p>Dear ${companyName} Hiring Team,</p>
          
          <div style="background: #f8fafc; padding: 20px; border-radius: 8px; margin: 20px 0; white-space: pre-line;">
            ${coverLetter}
          </div>
          
          <div style="background: #f1f5f9; padding: 15px; border-radius: 8px; margin: 20px 0;">
            <h3 style="margin-top: 0; color: #1e293b;">Contact Information:</h3>
            <p><strong>Name:</strong> ${userProfile.name}</p>
            <p><strong>Email:</strong> ${userProfile.email}</p>
            <p><strong>Phone:</strong> ${userProfile.phone}</p>
            <p><strong>Location:</strong> ${userProfile.location}</p>
          </div>
          
          <p>Thank you for your consideration.</p>
          <p>Sincerely,<br>${userProfile.name}</p>
          
          <hr style="margin: 30px 0; border: none; border-top: 1px solid #e2e8f0;">
          <p style="font-size: 12px; color: #64748b;">
            This application was sent via NextEra AI - AI Career & Education Assistant
          </p>
        </div>
      `,
      attachments: pdfBuffer ? [
        {
          filename: `cover-letter-${jobTitle.replace(/\s+/g, '-').toLowerCase()}.pdf`,
          content: pdfBuffer,
          contentType: 'application/pdf'
        }
      ] : []
    };

    const result = await transporter.sendMail(mailOptions);
    return { success: true, messageId: result.messageId };
  } catch (error) {
    console.error('Email sending error:', error);
    return { success: false, error: error };
  }
}

// Send job alert email
export async function sendJobAlertEmail(
  userEmail: string,
  jobs: any[],
  userProfile: any
) {
  try {
    const topJobs = jobs.slice(0, 5); // Send top 5 matches

    const jobsHtml = topJobs.map(job => `
      <div style="border: 1px solid #e2e8f0; border-radius: 8px; padding: 15px; margin: 10px 0;">
        <h3 style="margin-top: 0; color: #0ea5e9;">${job.title}</h3>
        <p><strong>${job.company}</strong> - ${job.location}</p>
        <p style="color: #64748b;">${job.description.substring(0, 150)}...</p>
        <div style="margin: 10px 0;">
          <span style="background: #dcfce7; color: #166534; padding: 4px 8px; border-radius: 4px; font-size: 12px;">
            ${job.matchScore}% Match
          </span>
        </div>
        <a href="${job.applyUrl}" style="background: #0ea5e9; color: white; padding: 8px 16px; text-decoration: none; border-radius: 4px; display: inline-block;">
          View Job
        </a>
      </div>
    `).join('');

    const mailOptions = {
      from: process.env.SMTP_FROM || process.env.SMTP_USER,
      to: userEmail,
      subject: `New Job Matches - ${topJobs.length} Opportunities Found`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #0ea5e9;">🎯 New Job Matches for You!</h2>
          <p>Hi ${userProfile.name},</p>
          <p>We found ${jobs.length} new job opportunities that match your profile. Here are the top matches:</p>
          
          ${jobsHtml}
          
          <div style="background: #f8fafc; padding: 20px; border-radius: 8px; margin: 20px 0; text-align: center;">
            <p><strong>Want to see more opportunities?</strong></p>
            <a href="${process.env.NEXTAUTH_URL}/dashboard/jobs" style="background: #8b5cf6; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; display: inline-block;">
              View All Jobs
            </a>
          </div>
          
          <hr style="margin: 30px 0; border: none; border-top: 1px solid #e2e8f0;">
          <p style="font-size: 12px; color: #64748b;">
            You're receiving this because you have job alerts enabled in NextEra AI.<br>
            <a href="${process.env.NEXTAUTH_URL}/dashboard/profile">Update your preferences</a>
          </p>
        </div>
      `
    };

    const result = await transporter.sendMail(mailOptions);
    return { success: true, messageId: result.messageId };
  } catch (error) {
    console.error('Job alert email error:', error);
    return { success: false, error: error };
  }
}

// Send password reset email
export async function sendPasswordResetEmail(
  email: string,
  resetUrl: string,
  userName: string
) {
  try {
    const mailOptions = {
      from: process.env.SMTP_FROM || process.env.SMTP_USER,
      to: email,
      subject: "Reset Your NextEra AI Password",
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); padding: 40px 20px;">
          <div style="background: white; border-radius: 10px; padding: 40px; text-align: center;">
            <h1 style="color: #1e293b; margin-bottom: 20px;">Reset Your Password</h1>
            
            <div style="margin: 30px 0;">
              <div style="width: 80px; height: 80px; background: linear-gradient(135deg, #0ea5e9, #8b5cf6); border-radius: 50%; margin: 0 auto 20px; display: flex; align-items: center; justify-content: center;">
                <span style="color: white; font-size: 30px;">🔑</span>
              </div>
            </div>
            
            <p style="color: #64748b; font-size: 16px; line-height: 1.6; margin-bottom: 30px;">
              Hi ${userName},<br><br>
              We received a request to reset your password for your NextEra AI account. 
              Click the button below to create a new password.
            </p>
            
            <a href="${resetUrl}" 
               style="display: inline-block; background: linear-gradient(135deg, #0ea5e9, #8b5cf6); color: white; padding: 15px 30px; text-decoration: none; border-radius: 8px; font-weight: bold; margin: 20px 0;">
              Reset My Password
            </a>
            
            <div style="background: #f8fafc; padding: 20px; border-radius: 8px; margin: 30px 0;">
              <p style="color: #64748b; font-size: 14px; margin: 0;">
                <strong>Security Note:</strong> This link will expire in 1 hour for your security.
                If you didn't request this reset, you can safely ignore this email.
              </p>
            </div>
            
            <p style="color: #94a3b8; font-size: 12px; margin-top: 30px;">
              If the button doesn't work, copy and paste this link into your browser:<br>
              <a href="${resetUrl}" style="color: #0ea5e9; word-break: break-all;">${resetUrl}</a>
            </p>
            
            <hr style="margin: 30px 0; border: none; border-top: 1px solid #e2e8f0;">
            
            <p style="color: #94a3b8; font-size: 12px;">
              This email was sent by NextEra AI - AI Career & Education Assistant<br>
              If you have any questions, please contact our support team.
            </p>
          </div>
        </div>
      `
    };

    const result = await transporter.sendMail(mailOptions);
    return { success: true, messageId: result.messageId };
  } catch (error) {
    console.error('Password reset email error:', error);
    return { success: false, error: error };
  }
}

// Generic send email function
export async function sendEmail({
  to,
  subject,
  html,
  text,
  attachments,
}: {
  to: string;
  subject: string;
  html?: string;
  text?: string;
  attachments?: any[];
}) {
  try {
    const mailOptions = {
      from: process.env.SMTP_FROM || process.env.SMTP_USER,
      to,
      subject,
      html,
      text,
      attachments,
    };

    const result = await transporter.sendMail(mailOptions);
    return { success: true, messageId: result.messageId };
  } catch (error) {
    console.error('Email sending error:', error);
    throw error;
  }
}

// Test email configuration
export async function testEmailConnection() {
  try {
    await transporter.verify();
    return { success: true, message: 'Email configuration is valid' };
  } catch (error) {
    console.error('Email configuration error:', error);
    return { success: false, error: error };
  }
}