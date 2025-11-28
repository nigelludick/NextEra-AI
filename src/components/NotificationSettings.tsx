'use client';

import { useState, useEffect } from 'react';
import { useSession } from 'next-auth/react';
import { usePushNotifications } from '@/hooks/usePushNotifications';
import { Bell, BellOff, Mail, Smartphone, Clock, CheckCircle, AlertCircle } from 'lucide-react';

interface NotificationPreferences {
  notificationsEnabled: boolean;
  emailNotifications: boolean;
  pushNotifications: boolean;
  notificationFrequency: 'instant' | 'daily';
}

export default function NotificationSettings() {
  const { data: session } = useSession();
  const pushNotifications = usePushNotifications();
  const [preferences, setPreferences] = useState<NotificationPreferences>({
    notificationsEnabled: true,
    emailNotifications: true,
    pushNotifications: true,
    notificationFrequency: 'instant',
  });
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  useEffect(() => {
    if (session) {
      fetchPreferences();
    }
  }, [session]);

  const fetchPreferences = async () => {
    try {
      const response = await fetch('/api/notifications/preferences');
      if (response.ok) {
        const data = await response.json();
        setPreferences(data.preferences);
      }
    } catch (error) {
      console.error('Error fetching preferences:', error);
    }
  };

  const updatePreferences = async (updates: Partial<NotificationPreferences>) => {
    setIsLoading(true);
    setMessage(null);

    try {
      const response = await fetch('/api/notifications/preferences', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(updates),
      });

      if (response.ok) {
        const data = await response.json();
        setPreferences(data.preferences);
        setMessage({ type: 'success', text: 'Preferences updated successfully!' });
      } else {
        throw new Error('Failed to update preferences');
      }
    } catch (error) {
      console.error('Error updating preferences:', error);
      setMessage({ type: 'error', text: 'Failed to update preferences. Please try again.' });
    } finally {
      setIsLoading(false);
    }
  };

  const handlePushToggle = async (enabled: boolean) => {
    if (enabled) {
      const success = await pushNotifications.subscribe();
      if (success) {
        await updatePreferences({ pushNotifications: true });
      }
    } else {
      const success = await pushNotifications.unsubscribe();
      if (success) {
        await updatePreferences({ pushNotifications: false });
      }
    }
  };

  if (!session) {
    return (
      <div className="bg-white rounded-lg shadow-sm border p-6">
        <p className="text-gray-500">Please sign in to manage notification settings.</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-sm border">
      <div className="p-6 border-b border-gray-200">
        <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
          <Bell className="w-5 h-5" />
          Notification Settings
        </h3>
        <p className="text-sm text-gray-600 mt-1">
          Manage how you receive notifications about job matches and updates.
        </p>
      </div>

      <div className="p-6 space-y-6">
        {message && (
          <div className={`p-4 rounded-lg flex items-center gap-2 ${
            message.type === 'success' 
              ? 'bg-green-50 text-green-800 border border-green-200' 
              : 'bg-red-50 text-red-800 border border-red-200'
          }`}>
            {message.type === 'success' ? (
              <CheckCircle className="w-5 h-5" />
            ) : (
              <AlertCircle className="w-5 h-5" />
            )}
            {message.text}
          </div>
        )}

        {/* Master Toggle */}
        <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
          <div className="flex items-center gap-3">
            {preferences.notificationsEnabled ? (
              <Bell className="w-5 h-5 text-blue-600" />
            ) : (
              <BellOff className="w-5 h-5 text-gray-400" />
            )}
            <div>
              <h4 className="font-medium text-gray-900">Enable Notifications</h4>
              <p className="text-sm text-gray-600">
                Receive notifications about job matches and opportunities
              </p>
            </div>
          </div>
          <label className="relative inline-flex items-center cursor-pointer">
            <input
              type="checkbox"
              checked={preferences.notificationsEnabled}
              onChange={(e) => updatePreferences({ notificationsEnabled: e.target.checked })}
              disabled={isLoading}
              className="sr-only peer"
            />
            <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
          </label>
        </div>

        {preferences.notificationsEnabled && (
          <>
            {/* Email Notifications */}
            <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-green-600" />
                <div>
                  <h4 className="font-medium text-gray-900">Email Notifications</h4>
                  <p className="text-sm text-gray-600">
                    Receive detailed job matches via email
                  </p>
                </div>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={preferences.emailNotifications}
                  onChange={(e) => updatePreferences({ emailNotifications: e.target.checked })}
                  disabled={isLoading}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-green-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-green-600"></div>
              </label>
            </div>

            {/* Push Notifications */}
            <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
              <div className="flex items-center gap-3">
                <Smartphone className="w-5 h-5 text-purple-600" />
                <div>
                  <h4 className="font-medium text-gray-900">Push Notifications</h4>
                  <p className="text-sm text-gray-600">
                    Get instant browser notifications for new matches
                  </p>
                  {!pushNotifications.isSupported && (
                    <p className="text-xs text-red-600 mt-1">
                      Push notifications not supported in this browser
                    </p>
                  )}
                  {pushNotifications.error && (
                    <p className="text-xs text-red-600 mt-1">
                      {pushNotifications.error}
                    </p>
                  )}
                </div>
              </div>
              <div className="flex items-center gap-2">
                {pushNotifications.isSupported && (
                  <button
                    onClick={pushNotifications.testNotification}
                    disabled={!pushNotifications.isSubscribed || pushNotifications.permission !== 'granted'}
                    className="text-xs px-2 py-1 bg-gray-100 text-gray-600 rounded hover:bg-gray-200 disabled:opacity-50"
                  >
                    Test
                  </button>
                )}
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={preferences.pushNotifications && pushNotifications.isSubscribed}
                    onChange={(e) => handlePushToggle(e.target.checked)}
                    disabled={isLoading || pushNotifications.isLoading || !pushNotifications.isSupported}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-purple-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-purple-600"></div>
                </label>
              </div>
            </div>

            {/* Notification Frequency */}
            <div className="p-4 border border-gray-200 rounded-lg">
              <div className="flex items-center gap-3 mb-3">
                <Clock className="w-5 h-5 text-orange-600" />
                <div>
                  <h4 className="font-medium text-gray-900">Notification Frequency</h4>
                  <p className="text-sm text-gray-600">
                    Choose how often you want to receive notifications
                  </p>
                </div>
              </div>
              <div className="space-y-2">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    name="frequency"
                    value="instant"
                    checked={preferences.notificationFrequency === 'instant'}
                    onChange={(e) => updatePreferences({ notificationFrequency: e.target.value as 'instant' })}
                    disabled={isLoading}
                    className="text-blue-600"
                  />
                  <span className="text-sm text-gray-700">Instant - Get notified immediately when matches are found</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    name="frequency"
                    value="daily"
                    checked={preferences.notificationFrequency === 'daily'}
                    onChange={(e) => updatePreferences({ notificationFrequency: e.target.value as 'daily' })}
                    disabled={isLoading}
                    className="text-blue-600"
                  />
                  <span className="text-sm text-gray-700">Daily Digest - Receive a summary once per day</span>
                </label>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}