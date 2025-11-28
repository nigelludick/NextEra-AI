import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function GET(req: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const userId = session.user.id;

    // Get user info
    const user = await prisma.user.findUnique({
      where: { id: userId },
      select: { createdAt: true }
    });

    // Get real data from database
    const [
      totalResumes,
      totalApplications,
      totalSavedJobs,
      totalSavedInternships,
      totalSavedBursaries
    ] = await Promise.all([
      prisma.resume.count({ where: { userId } }),
      prisma.application.count({ where: { userId } }),
      prisma.savedJob.count({ where: { userId } }),
      prisma.savedInternship.count({ where: { userId } }),
      prisma.savedScholarship.count({ where: { userId } })
    ]);

    // Get recent activity (last 30 days)
    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

    const [
      resumesLast30Days,
      applicationsLast30Days,
      savesLast30Days
    ] = await Promise.all([
      prisma.resume.count({ 
        where: { 
          userId, 
          createdAt: { gte: thirtyDaysAgo } 
        } 
      }),
      prisma.application.count({ 
        where: { 
          userId, 
          createdAt: { gte: thirtyDaysAgo } 
        } 
      }),
      Promise.all([
        prisma.savedJob.count({ 
          where: { 
            userId, 
            createdAt: { gte: thirtyDaysAgo } 
          } 
        }),
        prisma.savedInternship.count({ 
          where: { 
            userId, 
            createdAt: { gte: thirtyDaysAgo } 
          } 
        }),
        prisma.savedScholarship.count({ 
          where: { 
            userId, 
            createdAt: { gte: thirtyDaysAgo } 
          } 
        })
      ]).then(counts => counts.reduce((a, b) => a + b, 0))
    ]);

    const analytics = {
      overview: {
        totalResumes,
        totalApplications,
        totalSavedJobs,
        totalSavedInternships,
        totalSavedBursaries,
        totalSavedItems: totalSavedJobs + totalSavedInternships + totalSavedBursaries,
        daysSinceJoining: user?.createdAt 
          ? Math.floor((Date.now() - user.createdAt.getTime()) / (1000 * 60 * 60 * 24))
          : 0
      },
      recentActivity: {
        resumesLast30Days,
        applicationsLast30Days,
        savesLast30Days
      },
      monthlyActivity: await generateMonthlyActivity(userId),
      achievements: [] as any[]
    };

    // Generate achievements
    analytics.achievements = generateAchievements(analytics.overview);

    return NextResponse.json({ analytics });

  } catch (error) {
    console.error("Analytics fetch error:", error);
    return NextResponse.json(
      { error: "Failed to fetch analytics" },
      { status: 500 }
    );
  }
}

// Generate real monthly activity for the last 6 months
async function generateMonthlyActivity(userId: string) {
  const monthlyActivity = [];
  
  for (let i = 5; i >= 0; i--) {
    const startDate = new Date();
    startDate.setMonth(startDate.getMonth() - i);
    startDate.setDate(1);
    startDate.setHours(0, 0, 0, 0);
    
    const endDate = new Date(startDate);
    endDate.setMonth(endDate.getMonth() + 1);
    
    const [resumes, applications] = await Promise.all([
      prisma.resume.count({
        where: {
          userId,
          createdAt: {
            gte: startDate,
            lt: endDate
          }
        }
      }),
      prisma.application.count({
        where: {
          userId,
          createdAt: {
            gte: startDate,
            lt: endDate
          }
        }
      })
    ]);
    
    monthlyActivity.push({
      month: startDate.toLocaleDateString('en-US', { month: 'short', year: 'numeric' }),
      resumes,
      applications
    });
  }
  
  return monthlyActivity;
}

// Generate user achievements/badges
function generateAchievements(stats: any) {
  const achievements = [];

  if (stats.totalResumes >= 1) {
    achievements.push({
      id: 'first-resume',
      title: 'Resume Creator',
      description: 'Created your first resume',
      icon: '📄',
      earned: true
    });
  }

  if (stats.totalResumes >= 3) {
    achievements.push({
      id: 'resume-master',
      title: 'Resume Master',
      description: 'Created 3+ resumes',
      icon: '🏆',
      earned: true
    });
  }

  if (stats.totalApplications >= 1) {
    achievements.push({
      id: 'first-application',
      title: 'Application Writer',
      description: 'Generated your first application letter',
      icon: '✍️',
      earned: true
    });
  }

  if (stats.totalApplications >= 5) {
    achievements.push({
      id: 'application-pro',
      title: 'Application Pro',
      description: 'Generated 5+ application letters',
      icon: '🎯',
      earned: true
    });
  }

  if (stats.totalSavedItems >= 5) {
    achievements.push({
      id: 'opportunity-hunter',
      title: 'Opportunity Hunter',
      description: 'Saved 5+ opportunities',
      icon: '🔍',
      earned: true
    });
  }

  if (stats.totalSavedItems >= 15) {
    achievements.push({
      id: 'opportunity-collector',
      title: 'Opportunity Collector',
      description: 'Saved 15+ opportunities',
      icon: '📚',
      earned: true
    });
  }

  if (stats.daysSinceJoining >= 7) {
    achievements.push({
      id: 'week-warrior',
      title: 'Week Warrior',
      description: 'Active for 1+ week',
      icon: '⭐',
      earned: true
    });
  }

  if (stats.daysSinceJoining >= 30) {
    achievements.push({
      id: 'monthly-member',
      title: 'Monthly Member',
      description: 'Active for 1+ month',
      icon: '🌟',
      earned: true
    });
  }

  return achievements;
}