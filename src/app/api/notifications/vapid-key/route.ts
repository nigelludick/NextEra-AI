import { NextResponse } from 'next/server';
import PushNotificationService from '@/lib/pushNotifications';

export async function GET() {
  try {
    const vapidPublicKey = PushNotificationService.getVapidPublicKey();
    
    if (!vapidPublicKey) {
      return NextResponse.json(
        { error: true, message: 'VAPID public key not configured', code: 'VAPID_NOT_CONFIGURED' },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      vapidPublicKey,
    });
  } catch (error) {
    console.error('Error getting VAPID public key:', error);
    return NextResponse.json(
      { error: true, message: 'Failed to get VAPID key', code: 'VAPID_ERROR' },
      { status: 500 }
    );
  }
}