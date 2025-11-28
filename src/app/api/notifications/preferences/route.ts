import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { prisma } from '@/lib/prisma';

export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    
    if (!session?.user?.id) {
      return NextResponse.json(
        { error: true, message: 'Unauthorized', code: 'UNAUTHORIZED' },
        { status: 401 }
      );
    }

    const user = await prisma.user.findUnique({
      where: { id: session.user.id },
      select: {
        notificationsEnabled: true,
        emailNotifications: true,
        pushNotifications: true,
        notificationFrequency: true,
      },
    });

    if (!user) {
      return NextResponse.json(
        { error: true, message: 'User not found', code: 'USER_NOT_FOUND' },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      preferences: user,
    });
  } catch (error) {
    console.error('Error fetching notification preferences:', error);
    return NextResponse.json(
      { error: true, message: 'Failed to fetch preferences', code: 'FETCH_ERROR' },
      { status: 500 }
    );
  }
}

export async function PUT(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    
    if (!session?.user?.id) {
      return NextResponse.json(
        { error: true, message: 'Unauthorized', code: 'UNAUTHORIZED' },
        { status: 401 }
      );
    }

    const {
      notificationsEnabled,
      emailNotifications,
      pushNotifications,
      notificationFrequency,
    } = await request.json();

    // Validate notification frequency
    if (notificationFrequency && !['instant', 'daily'].includes(notificationFrequency)) {
      return NextResponse.json(
        { error: true, message: 'Invalid notification frequency', code: 'INVALID_FREQUENCY' },
        { status: 400 }
      );
    }

    const updatedUser = await prisma.user.update({
      where: { id: session.user.id },
      data: {
        ...(typeof notificationsEnabled === 'boolean' && { notificationsEnabled }),
        ...(typeof emailNotifications === 'boolean' && { emailNotifications }),
        ...(typeof pushNotifications === 'boolean' && { pushNotifications }),
        ...(notificationFrequency && { notificationFrequency }),
      },
      select: {
        notificationsEnabled: true,
        emailNotifications: true,
        pushNotifications: true,
        notificationFrequency: true,
      },
    });

    return NextResponse.json({
      success: true,
      message: 'Notification preferences updated successfully',
      preferences: updatedUser,
    });
  } catch (error) {
    console.error('Error updating notification preferences:', error);
    return NextResponse.json(
      { error: true, message: 'Failed to update preferences', code: 'UPDATE_ERROR' },
      { status: 500 }
    );
  }
}