import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { prisma } from '@/lib/prisma';
import JobMatchingService from '@/lib/jobMatchingService';

// Admin emails from environment variable
const ADMIN_EMAILS = process.env.ADMIN_EMAILS?.split(',').map(email => email.trim()) || [];

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    
    if (!session?.user?.email) {
      return NextResponse.json(
        { error: true, message: 'Unauthorized', code: 'UNAUTHORIZED' },
        { status: 401 }
      );
    }

    // Check if user is admin
    const isAdmin = ADMIN_EMAILS.includes(session.user.email) || 
                   await prisma.admin.findUnique({ where: { email: session.user.email } });

    if (!isAdmin) {
      return NextResponse.json(
        { error: true, message: 'Admin access required', code: 'FORBIDDEN' },
        { status: 403 }
      );
    }

    const { userId, testMode = false } = await request.json();

    console.log('Job matching triggered by admin:', session.user.email);

    if (userId) {
      // Process matches for specific user
      console.log('Processing matches for specific user:', userId);
      
      const matches = await JobMatchingService.findMatchesForUser(userId);
      
      if (matches.length > 0 && !testMode) {
        // Send notifications for matches
        for (const match of matches.slice(0, 3)) {
          await JobMatchingService.sendJobMatchNotification(userId, match);
          await JobMatchingService.saveJobMatch(userId, match);
        }
      }

      return NextResponse.json({
        success: true,
        message: `Found ${matches.length} matches for user`,
        data: {
          userId,
          matchesFound: matches.length,
          matches: testMode ? matches : matches.slice(0, 3),
          testMode,
        },
      });
    } else {
      // Process matches for all users
      console.log('Processing matches for all users');
      
      if (testMode) {
        // In test mode, just return stats without sending notifications
        const stats = await JobMatchingService.getMatchingStats();
        return NextResponse.json({
          success: true,
          message: 'Job matching stats retrieved (test mode)',
          data: {
            stats,
            testMode: true,
          },
        });
      } else {
        // Process all users
        await JobMatchingService.processJobMatches();
        const stats = await JobMatchingService.getMatchingStats();

        return NextResponse.json({
          success: true,
          message: 'Job matching process completed for all users',
          data: {
            stats,
            processedAt: new Date().toISOString(),
          },
        });
      }
    }
  } catch (error) {
    console.error('Error in job matching trigger:', error);
    return NextResponse.json(
      { 
        error: true, 
        message: 'Failed to trigger job matching', 
        code: 'JOB_MATCHING_ERROR',
        details: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    );
  }
}

export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    
    if (!session?.user?.email) {
      return NextResponse.json(
        { error: true, message: 'Unauthorized', code: 'UNAUTHORIZED' },
        { status: 401 }
      );
    }

    // Check if user is admin
    const isAdmin = ADMIN_EMAILS.includes(session.user.email) || 
                   await prisma.admin.findUnique({ where: { email: session.user.email } });

    if (!isAdmin) {
      return NextResponse.json(
        { error: true, message: 'Admin access required', code: 'FORBIDDEN' },
        { status: 403 }
      );
    }

    // Get job matching statistics
    const stats = await JobMatchingService.getMatchingStats();

    // Get recent notifications
    const recentNotifications = await prisma.notification.findMany({
      where: {
        type: 'job_match',
        createdAt: {
          gte: new Date(Date.now() - 24 * 60 * 60 * 1000), // Last 24 hours
        },
      },
      include: {
        user: {
          select: {
            email: true,
            name: true,
          },
        },
      },
      orderBy: {
        createdAt: 'desc',
      },
      take: 10,
    });

    return NextResponse.json({
      success: true,
      data: {
        stats,
        recentNotifications: recentNotifications.map(notification => ({
          id: notification.id,
          title: notification.title,
          message: notification.message,
          user: notification.user,
          sent: notification.sent,
          createdAt: notification.createdAt,
        })),
      },
    });
  } catch (error) {
    console.error('Error getting job matching stats:', error);
    return NextResponse.json(
      { error: true, message: 'Failed to get stats', code: 'STATS_ERROR' },
      { status: 500 }
    );
  }
}