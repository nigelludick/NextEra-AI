import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { prisma } from '@/lib/prisma';

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    
    if (!session?.user?.id) {
      return NextResponse.json(
        { error: true, message: 'Unauthorized', code: 'UNAUTHORIZED' },
        { status: 401 }
      );
    }

    const { endpoint, keys } = await request.json();

    if (!endpoint || !keys?.p256dh || !keys?.auth) {
      return NextResponse.json(
        { error: true, message: 'Invalid subscription data', code: 'INVALID_DATA' },
        { status: 400 }
      );
    }

    // Save or update push subscription
    await prisma.pushSubscription.upsert({
      where: {
        userId_endpoint: {
          userId: session.user.id,
          endpoint: endpoint,
        },
      },
      update: {
        p256dh: keys.p256dh,
        auth: keys.auth,
      },
      create: {
        userId: session.user.id,
        endpoint: endpoint,
        p256dh: keys.p256dh,
        auth: keys.auth,
      },
    });

    // Update user's push notification preference
    await prisma.user.update({
      where: { id: session.user.id },
      data: { pushNotifications: true },
    });

    return NextResponse.json({
      success: true,
      message: 'Push subscription saved successfully',
    });
  } catch (error) {
    console.error('Error saving push subscription:', error);
    return NextResponse.json(
      { error: true, message: 'Failed to save subscription', code: 'SUBSCRIPTION_ERROR' },
      { status: 500 }
    );
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    
    if (!session?.user?.id) {
      return NextResponse.json(
        { error: true, message: 'Unauthorized', code: 'UNAUTHORIZED' },
        { status: 401 }
      );
    }

    const { endpoint } = await request.json();

    if (!endpoint) {
      return NextResponse.json(
        { error: true, message: 'Endpoint required', code: 'INVALID_DATA' },
        { status: 400 }
      );
    }

    // Remove push subscription
    await prisma.pushSubscription.deleteMany({
      where: {
        userId: session.user.id,
        endpoint: endpoint,
      },
    });

    // Check if user has any remaining subscriptions
    const remainingSubscriptions = await prisma.pushSubscription.count({
      where: { userId: session.user.id },
    });

    // If no subscriptions left, disable push notifications
    if (remainingSubscriptions === 0) {
      await prisma.user.update({
        where: { id: session.user.id },
        data: { pushNotifications: false },
      });
    }

    return NextResponse.json({
      success: true,
      message: 'Push subscription removed successfully',
    });
  } catch (error) {
    console.error('Error removing push subscription:', error);
    return NextResponse.json(
      { error: true, message: 'Failed to remove subscription', code: 'SUBSCRIPTION_ERROR' },
      { status: 500 }
    );
  }
}