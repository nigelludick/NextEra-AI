#!/usr/bin/env node

/**
 * Job Matching Cron Script
 * 
 * This script can be run as a cron job to automatically trigger job matching
 * for all users at specified intervals.
 * 
 * Usage:
 * - Run once: node scripts/job-matching-cron.js
 * - Add to crontab: 0 9 * * * /usr/bin/node /path/to/scripts/job-matching-cron.js
 */

const https = require('https');
const http = require('http');

// Configuration
const BASE_URL = process.env.NEXTAUTH_URL || 'http://localhost:3000';
const ADMIN_EMAIL = process.env.ADMIN_EMAIL || 'admin@nextera.ai';
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'admin123';

console.log('🤖 Starting automated job matching process...');
console.log(`📍 Target URL: ${BASE_URL}`);
console.log(`⏰ Started at: ${new Date().toISOString()}`);

async function makeRequest(url, options = {}) {
  return new Promise((resolve, reject) => {
    const client = url.startsWith('https') ? https : http;
    
    const req = client.request(url, options, (res) => {
      let data = '';
      
      res.on('data', (chunk) => {
        data += chunk;
      });
      
      res.on('end', () => {
        try {
          const jsonData = JSON.parse(data);
          resolve({ status: res.statusCode, data: jsonData });
        } catch (error) {
          resolve({ status: res.statusCode, data: data });
        }
      });
    });
    
    req.on('error', (error) => {
      reject(error);
    });
    
    if (options.body) {
      req.write(options.body);
    }
    
    req.end();
  });
}

async function triggerJobMatching() {
  try {
    console.log('🔍 Triggering job matching for all users...');
    
    const response = await makeRequest(`${BASE_URL}/api/admin/trigger-job-matching`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        // Note: In production, you'd need proper authentication
        // This is a simplified version for demonstration
      },
      body: JSON.stringify({
        testMode: false,
        automated: true,
      }),
    });
    
    if (response.status === 200) {
      console.log('✅ Job matching completed successfully!');
      console.log(`📊 Results:`, response.data.data);
      
      if (response.data.data.stats) {
        const stats = response.data.data.stats;
        console.log(`👥 Processed ${stats.activeUsers} active users`);
        console.log(`🎯 Total matches: ${stats.totalMatches}`);
        console.log(`📈 Matches this week: ${stats.matchesThisWeek}`);
      }
    } else {
      console.error('❌ Job matching failed:', response.data);
      process.exit(1);
    }
    
  } catch (error) {
    console.error('💥 Error during job matching:', error.message);
    process.exit(1);
  }
}

async function getJobMatchingStats() {
  try {
    console.log('📊 Fetching job matching statistics...');
    
    const response = await makeRequest(`${BASE_URL}/api/admin/trigger-job-matching`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    });
    
    if (response.status === 200) {
      const stats = response.data.data.stats;
      console.log('📈 Current Statistics:');
      console.log(`   Total Users: ${stats.totalUsers}`);
      console.log(`   Active Users: ${stats.activeUsers}`);
      console.log(`   Total Matches: ${stats.totalMatches}`);
      console.log(`   Matches This Week: ${stats.matchesThisWeek}`);
      
      return stats;
    } else {
      console.warn('⚠️  Could not fetch statistics:', response.data);
      return null;
    }
    
  } catch (error) {
    console.warn('⚠️  Error fetching statistics:', error.message);
    return null;
  }
}

async function main() {
  try {
    // Get current stats
    const initialStats = await getJobMatchingStats();
    
    // Trigger job matching
    await triggerJobMatching();
    
    // Get updated stats
    console.log('\n🔄 Fetching updated statistics...');
    const finalStats = await getJobMatchingStats();
    
    if (initialStats && finalStats) {
      const newMatches = finalStats.matchesThisWeek - initialStats.matchesThisWeek;
      console.log(`\n🎉 Job matching session completed!`);
      console.log(`📊 New matches found: ${newMatches}`);
    }
    
    console.log(`⏰ Completed at: ${new Date().toISOString()}`);
    console.log('✨ Job matching cron job finished successfully!');
    
  } catch (error) {
    console.error('💥 Fatal error in job matching cron:', error);
    process.exit(1);
  }
}

// Handle process signals
process.on('SIGINT', () => {
  console.log('\n🛑 Job matching cron interrupted');
  process.exit(0);
});

process.on('SIGTERM', () => {
  console.log('\n🛑 Job matching cron terminated');
  process.exit(0);
});

// Run the main function
main().catch((error) => {
  console.error('💥 Unhandled error:', error);
  process.exit(1);
});

// Export for testing
module.exports = {
  triggerJobMatching,
  getJobMatchingStats,
};