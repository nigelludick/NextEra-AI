import webpush from 'web-push';

// Configure web-push with VAPID keys
if (process.env.VAPID_PUBLIC_KEY && process.env.VAPID_PRIVATE_KEY) {
  webpush.setVapidDetails(
    process.env.VAPID_EMAIL || 'mailto:admin@nextera-ai.com',
    process.env.VAPID_PUBLIC_KEY,
    process.env.VAPID_PRIVATE_KEY
  );
}

export interface PushNotificationPayload {
  title: string;
  body: string;
  icon?: string;
  badge?: string;
  data?: any;
  actions?: Array<{
    action: string;
    title: string;
    icon?: string;
  }>;
}

export interface PushSubscriptionData {
  endpoint: string;
  keys: {
    p256dh: string;
    auth: string;
  };
}

export class PushNotificationService {
  static async sendNotification(
    subscription: PushSubscriptionData,
    payload: PushNotificationPayload
  ): Promise<boolean> {
    try {
      const notificationPayload = JSON.stringify({
        title: payload.title,
        body: payload.body,
        icon: payload.icon || '/logo.svg',
        badge: payload.badge || '/logo.svg',
        data: payload.data || {},
        actions: payload.actions || [],
        requireInteraction: true,
        tag: payload.data?.type || 'general',
      });

      await webpush.sendNotification(subscription, notificationPayload);
      return true;
    } catch (error) {
      console.error('Error sending push notification:', error);
      return false;
    }
  }

  static async sendToMultipleSubscriptions(
    subscriptions: PushSubscriptionData[],
    payload: PushNotificationPayload
  ): Promise<{ success: number; failed: number }> {
    const results = await Promise.allSettled(
      subscriptions.map(subscription => 
        this.sendNotification(subscription, payload)
      )
    );

    const success = results.filter(result => 
      result.status === 'fulfilled' && result.value === true
    ).length;
    
    const failed = results.length - success;

    return { success, failed };
  }

  static createJobMatchNotification(job: {
    title: string;
    company: string;
    location?: string;
    applyUrl: string;
  }): PushNotificationPayload {
    return {
      title: '🎯 New Job Match Found!',
      body: `${job.title} at ${job.company}${job.location ? ` in ${job.location}` : ''}`,
      icon: '/logo.svg',
      data: {
        type: 'job_match',
        job,
        url: job.applyUrl,
      },
      actions: [
        {
          action: 'view',
          title: 'View Job',
        },
        {
          action: 'dismiss',
          title: 'Dismiss',
        },
      ],
    };
  }

  static createInternshipMatchNotification(internship: {
    title: string;
    company: string;
    location?: string;
    applyUrl: string;
  }): PushNotificationPayload {
    return {
      title: '🚀 New Internship Match!',
      body: `${internship.title} at ${internship.company}${internship.location ? ` in ${internship.location}` : ''}`,
      icon: '/logo.svg',
      data: {
        type: 'internship_match',
        internship,
        url: internship.applyUrl,
      },
      actions: [
        {
          action: 'view',
          title: 'View Internship',
        },
        {
          action: 'dismiss',
          title: 'Dismiss',
        },
      ],
    };
  }

  static createScholarshipMatchNotification(scholarship: {
    title: string;
    provider: string;
    amount?: string;
    applyUrl: string;
  }): PushNotificationPayload {
    return {
      title: '🎓 New Scholarship Match!',
      body: `${scholarship.title} by ${scholarship.provider}${scholarship.amount ? ` - ${scholarship.amount}` : ''}`,
      icon: '/logo.svg',
      data: {
        type: 'scholarship_match',
        scholarship,
        url: scholarship.applyUrl,
      },
      actions: [
        {
          action: 'view',
          title: 'View Scholarship',
        },
        {
          action: 'dismiss',
          title: 'Dismiss',
        },
      ],
    };
  }

  static getVapidPublicKey(): string {
    return process.env.VAPID_PUBLIC_KEY || '';
  }
}

export default PushNotificationService;