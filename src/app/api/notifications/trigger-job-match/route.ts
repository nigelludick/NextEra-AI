import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import PushNotificationService from '@/lib/pushNotifications';
import { sendEmail } from '@/lib/emailService';
import { User, PushSubscription } from '@prisma/client';

type UserWithSubscriptions = User & {
  pushSubscriptions: PushSubscription[];
};

export async function POST(request: NextRequest) {
  try {
    const { userId, preference, job, users } = await request.json();

    if (!job || !job.title || !job.company) {
      return NextResponse.json(
        { error: true, message: 'Invalid job data', code: 'INVALID_JOB_DATA' },
        { status: 400 }
      );
    }

    let targetUsers: UserWithSubscriptions[] = [];

    if (userId) {
      // Send to specific user
      const user = await prisma.user.findUnique({
        where: { id: userId },
        include: {
          pushSubscriptions: true,
        },
      });

      if (user) {
        targetUsers = [user];
      }
    } else if (users && Array.isArray(users)) {
      // Send to specific list of users
      targetUsers = await prisma.user.findMany({
        where: {
          id: { in: users },
          notificationsEnabled: true,
        },
        include: {
          pushSubscriptions: true,
        },
      });
    } else {
      // Broadcast to all users with notifications enabled
      targetUsers = await prisma.user.findMany({
        where: {
          notificationsEnabled: true,
          OR: [
            { notificationFrequency: 'instant' },
            { notificationFrequency: preference || 'instant' },
          ],
        },
        include: {
          pushSubscriptions: true,
        },
      });
    }

    const results: {
      totalUsers: number;
      pushNotifications: { success: number; failed: number };
      emailNotifications: { success: number; failed: number };
      notifications: Array<{ userId: string; notificationId: string }>;
    } = {
      totalUsers: targetUsers.length,
      pushNotifications: { success: 0, failed: 0 },
      emailNotifications: { success: 0, failed: 0 },
      notifications: [],
    };

    for (const user of targetUsers) {
      try {
        // Create notification record
        const notification = await prisma.notification.create({
          data: {
            userId: user.id,
            type: 'job_match',
            title: `New Job Match: ${job.title}`,
            message: `${job.title} at ${job.company}${job.location ? ` in ${job.location}` : ''}`,
            data: { job },
          },
        });

        results.notifications.push({
          userId: user.id,
          notificationId: notification.id,
        });

        // Send push notification if enabled and user has subscriptions
        if (user.pushNotifications && user.pushSubscriptions.length > 0) {
          const pushPayload = PushNotificationService.createJobMatchNotification(job);
          
          const subscriptions = user.pushSubscriptions.map(sub => ({
            endpoint: sub.endpoint,
            keys: {
              p256dh: sub.p256dh,
              auth: sub.auth,
            },
          }));

          const pushResult = await PushNotificationService.sendToMultipleSubscriptions(
            subscriptions,
            pushPayload
          );

          results.pushNotifications.success += pushResult.success > 0 ? 1 : 0;
          results.pushNotifications.failed += pushResult.success === 0 ? 1 : 0;
        }

        // Send email notification if enabled
        if (user.emailNotifications && user.email) {
          try {
            await sendEmail({
              to: user.email,
              subject: `🎯 New Job Match: ${job.title}`,
              html: `
                <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
                  <div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); padding: 20px; text-align: center;">
                    <h1 style="color: white; margin: 0;">New Job Match Found!</h1>
                  </div>
                  
                  <div style="padding: 20px; background: #f8f9fa;">
                    <h2 style="color: #333; margin-top: 0;">${job.title}</h2>
                    <p style="color: #666; font-size: 16px; margin: 10px 0;">
                      <strong>Company:</strong> ${job.company}
                    </p>
                    ${job.location ? `<p style="color: #666; font-size: 16px; margin: 10px 0;">
                      <strong>Location:</strong> ${job.location}
                    </p>` : ''}
                    ${job.salary ? `<p style="color: #666; font-size: 16px; margin: 10px 0;">
                      <strong>Salary:</strong> ${job.salary}
                    </p>` : ''}
                    ${job.snippet ? `<p style="color: #666; font-size: 14px; margin: 15px 0; padding: 15px; background: white; border-left: 4px solid #667eea;">
                      ${job.snippet}
                    </p>` : ''}
                    
                    <div style="text-align: center; margin: 30px 0;">
                      <a href="${job.applyUrl || job.link}" 
                         style="background: #667eea; color: white; padding: 12px 30px; text-decoration: none; border-radius: 5px; display: inline-block; font-weight: bold;">
                        View Job Details
                      </a>
                    </div>
                    
                    <div style="text-align: center; margin-top: 30px; padding-top: 20px; border-top: 1px solid #ddd;">
                      <p style="color: #999; font-size: 12px;">
                        You received this email because you have job match notifications enabled.
                        <br>
                        <a href="${process.env.NEXTAUTH_URL || process.env.FRONTEND_URL || 'http://localhost:3000'}/dashboard/profile" style="color: #667eea;">
                          Manage your notification preferences
                        </a>
                      </p>
                    </div>
                  </div>
                </div>
              `,
            });

            results.emailNotifications.success += 1;
          } catch (emailError) {
            console.error('Error sending email notification:', emailError);
            results.emailNotifications.failed += 1;
          }
        }

        // Mark notification as sent
        await prisma.notification.update({
          where: { id: notification.id },
          data: { sent: true },
        });

      } catch (userError) {
        console.error(`Error processing notifications for user ${user.id}:`, userError);
        results.pushNotifications.failed += 1;
        results.emailNotifications.failed += 1;
      }
    }

    return NextResponse.json({
      success: true,
      message: 'Job match notifications sent successfully',
      results,
    });

  } catch (error) {
    console.error('Error sending job match notifications:', error);
    return NextResponse.json(
      { error: true, message: 'Failed to send notifications', code: 'NOTIFICATION_ERROR' },
      { status: 500 }
    );
  }
}