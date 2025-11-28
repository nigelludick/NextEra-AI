'use client';

import React, { useState } from 'react';
import { Play, Users, BarChart3, Clock, CheckCircle, AlertCircle } from 'lucide-react';

interface JobMatchingStats {
  totalUsers: number;
  activeUsers: number;
  totalMatches: number;
  matchesThisWeek: number;
}

interface RecentNotification {
  id: string;
  title: string;
  message: string;
  user: {
    email: string;
    name: string | null;
  };
  sent: boolean;
  createdAt: string;
}

export default function AdminJobMatcher() {
  const [isLoading, setIsLoading] = useState(false);
  const [stats, setStats] = useState<JobMatchingStats | null>(null);
  const [recentNotifications, setRecentNotifications] = useState<RecentNotification[]>([]);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const [testUserId, setTestUserId] = useState('');

  const fetchStats = async () => {
    try {
      const response = await fetch('/api/admin/trigger-job-matching');
      if (response.ok) {
        const data = await response.json();
        setStats(data.data.stats);
        setRecentNotifications(data.data.recentNotifications || []);
      }
    } catch (error) {
      console.error('Error fetching stats:', error);
    }
  };

  const triggerJobMatching = async (testMode = false, userId?: string) => {
    setIsLoading(true);
    setMessage(null);

    try {
      const response = await fetch('/api/admin/trigger-job-matching', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          userId: userId || undefined,
          testMode,
        }),
      });

      const data = await response.json();

      if (response.ok) {
        setMessage({
          type: 'success',
          text: data.message,
        });
        
        if (data.data.stats) {
          setStats(data.data.stats);
        }
        
        // Refresh stats after successful trigger
        await fetchStats();
      } else {
        setMessage({
          type: 'error',
          text: data.message || 'Failed to trigger job matching',
        });
      }
    } catch (error) {
      console.error('Error triggering job matching:', error);
      setMessage({
        type: 'error',
        text: 'Network error. Please try again.',
      });
    } finally {
      setIsLoading(false);
    }
  };

  // Load stats on component mount
  React.useEffect(() => {
    fetchStats();
  }, []);

  return (
    <div className="bg-white rounded-lg shadow-sm border">
      <div className="p-6 border-b border-gray-200">
        <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
          <BarChart3 className="w-5 h-5" />
          Job Matching Control Panel
        </h3>
        <p className="text-sm text-gray-600 mt-1">
          Trigger job matching processes and monitor notifications.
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

        {/* Stats Cards */}
        {stats && (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
              <div className="flex items-center gap-2">
                <Users className="w-5 h-5 text-blue-600" />
                <span className="text-sm font-medium text-blue-800">Total Users</span>
              </div>
              <p className="text-2xl font-bold text-blue-900 mt-1">{stats.totalUsers}</p>
            </div>
            
            <div className="bg-green-50 p-4 rounded-lg border border-green-200">
              <div className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-green-600" />
                <span className="text-sm font-medium text-green-800">Active Users</span>
              </div>
              <p className="text-2xl font-bold text-green-900 mt-1">{stats.activeUsers}</p>
            </div>
            
            <div className="bg-purple-50 p-4 rounded-lg border border-purple-200">
              <div className="flex items-center gap-2">
                <BarChart3 className="w-5 h-5 text-purple-600" />
                <span className="text-sm font-medium text-purple-800">Total Matches</span>
              </div>
              <p className="text-2xl font-bold text-purple-900 mt-1">{stats.totalMatches}</p>
            </div>
            
            <div className="bg-orange-50 p-4 rounded-lg border border-orange-200">
              <div className="flex items-center gap-2">
                <Clock className="w-5 h-5 text-orange-600" />
                <span className="text-sm font-medium text-orange-800">This Week</span>
              </div>
              <p className="text-2xl font-bold text-orange-900 mt-1">{stats.matchesThisWeek}</p>
            </div>
          </div>
        )}

        {/* Control Buttons */}
        <div className="space-y-4">
          <div className="flex flex-wrap gap-3">
            <button
              onClick={() => triggerJobMatching(true)}
              disabled={isLoading}
              className="flex items-center gap-2 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 disabled:opacity-50 transition"
            >
              <BarChart3 className="w-4 h-4" />
              {isLoading ? 'Loading...' : 'Test Mode (No Notifications)'}
            </button>
            
            <button
              onClick={() => triggerJobMatching(false)}
              disabled={isLoading}
              className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 transition"
            >
              <Play className="w-4 h-4" />
              {isLoading ? 'Processing...' : 'Trigger Job Matching (All Users)'}
            </button>
          </div>

          {/* Single User Test */}
          <div className="border border-gray-200 rounded-lg p-4">
            <h4 className="font-medium text-gray-900 mb-2">Test Single User</h4>
            <div className="flex gap-2">
              <input
                type="text"
                placeholder="Enter user ID"
                value={testUserId}
                onChange={(e) => setTestUserId(e.target.value)}
                className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
              />
              <button
                onClick={() => triggerJobMatching(false, testUserId)}
                disabled={isLoading || !testUserId.trim()}
                className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:opacity-50 transition text-sm"
              >
                Test User
              </button>
            </div>
          </div>
        </div>

        {/* Recent Notifications */}
        {recentNotifications.length > 0 && (
          <div>
            <h4 className="font-medium text-gray-900 mb-3">Recent Notifications (Last 24h)</h4>
            <div className="space-y-2 max-h-64 overflow-y-auto">
              {recentNotifications.map((notification) => (
                <div
                  key={notification.id}
                  className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg border"
                >
                  <div className={`w-2 h-2 rounded-full mt-2 ${
                    notification.sent ? 'bg-green-500' : 'bg-yellow-500'
                  }`} />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-900 truncate">
                      {notification.title}
                    </p>
                    <p className="text-xs text-gray-600 truncate">
                      {notification.user.name || notification.user.email}
                    </p>
                    <p className="text-xs text-gray-500">
                      {new Date(notification.createdAt).toLocaleString()}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}