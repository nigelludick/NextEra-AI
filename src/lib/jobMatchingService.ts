import { prisma } from './prisma';

export interface JobMatch {
  id: string;
  title: string;
  company: string;
  location?: string;
  salary?: string;
  description?: string;
  requirements?: string;
  applyUrl: string;
  source: string;
  matchScore?: number;
  matchReason?: string;
}

export interface UserProfile {
  id: string;
  email: string;
  skills?: string;
  experience?: any;
  academicLevel?: string;
  fieldOfStudy?: string;
  location?: string;
  careerGoals?: string;
  notificationsEnabled: boolean;
  emailNotifications: boolean;
  pushNotifications: boolean;
  notificationFrequency: string;
}

export class JobMatchingService {
  /**
   * Find job matches for a specific user
   */
  static async findMatchesForUser(userId: string): Promise<JobMatch[]> {
    try {
      const user = await prisma.user.findUnique({
        where: { id: userId },
        include: { profile: true },
      });

      if (!user || !user.profile) {
        return [];
      }

      // Get user's skills and preferences
      const userSkills = user.profile.skills?.toLowerCase().split(',').map(s => s.trim()) || [];
      const userLocation = user.location?.toLowerCase() || '';
      const userField = user.profile.fieldOfStudy?.toLowerCase() || '';

      // For demo purposes, we'll create some mock job matches
      // In production, this would query real job APIs
      const mockJobs: JobMatch[] = [
        {
          id: 'job-1',
          title: 'Software Developer',
          company: 'TechCorp',
          location: 'Remote',
          salary: '$60,000 - $80,000',
          description: 'Join our team as a software developer...',
          applyUrl: 'https://example.com/apply/1',
          source: 'TechJobs',
          matchScore: 85,
          matchReason: 'Matches your programming skills and remote preference',
        },
        {
          id: 'job-2',
          title: 'Data Analyst',
          company: 'DataCorp',
          location: 'New York',
          salary: '$55,000 - $70,000',
          description: 'Analyze data to drive business decisions...',
          applyUrl: 'https://example.com/apply/2',
          source: 'DataJobs',
          matchScore: 78,
          matchReason: 'Matches your analytical skills and education background',
        },
        {
          id: 'job-3',
          title: 'Marketing Specialist',
          company: 'MarketingPro',
          location: 'Los Angeles',
          salary: '$50,000 - $65,000',
          description: 'Create and execute marketing campaigns...',
          applyUrl: 'https://example.com/apply/3',
          source: 'MarketJobs',
          matchScore: 72,
          matchReason: 'Matches your communication skills and business background',
        },
      ];

      // Filter jobs based on user preferences (simplified matching logic)
      const matches = mockJobs.filter(job => {
        let score = 0;
        
        // Check skills match
        const jobTitle = job.title.toLowerCase();
        const jobDescription = job.description?.toLowerCase() || '';
        
        userSkills.forEach(skill => {
          if (jobTitle.includes(skill) || jobDescription.includes(skill)) {
            score += 20;
          }
        });

        // Check location preference
        if (userLocation && job.location?.toLowerCase().includes(userLocation)) {
          score += 15;
        }

        // Check field of study
        if (userField && (jobTitle.includes(userField) || jobDescription.includes(userField))) {
          score += 25;
        }

        // Remote work preference
        if (job.location?.toLowerCase().includes('remote')) {
          score += 10;
        }

        job.matchScore = Math.min(score, 100);
        return score >= 50; // Only return jobs with 50%+ match
      });

      return matches.sort((a, b) => (b.matchScore || 0) - (a.matchScore || 0));
    } catch (error) {
      console.error('Error finding job matches:', error);
      return [];
    }
  }

  /**
   * Find matches for all users and send notifications
   */
  static async processJobMatches(): Promise<void> {
    try {
      console.log('Starting job matching process...');

      const users = await prisma.user.findMany({
        where: {
          notificationsEnabled: true,
        },
        include: { profile: true },
      });

      console.log(`Processing ${users.length} users for job matches`);

      for (const user of users) {
        try {
          const matches = await this.findMatchesForUser(user.id);
          
          if (matches.length > 0) {
            console.log(`Found ${matches.length} matches for user ${user.email}`);

            // Send notifications for each match
            for (const match of matches.slice(0, 3)) { // Limit to top 3 matches
              await this.sendJobMatchNotification(user.id, match);
            }
          }
        } catch (userError) {
          console.error(`Error processing matches for user ${user.id}:`, userError);
        }
      }

      console.log('Job matching process completed');
    } catch (error) {
      console.error('Error in job matching process:', error);
    }
  }

  /**
   * Send job match notification to a user
   */
  static async sendJobMatchNotification(userId: string, job: JobMatch): Promise<void> {
    try {
      const response = await fetch(`${process.env.NEXTAUTH_URL}/api/notifications/trigger-job-match`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          userId,
          preference: 'instant',
          job: {
            title: job.title,
            company: job.company,
            location: job.location,
            salary: job.salary,
            applyUrl: job.applyUrl,
            snippet: job.description?.substring(0, 200) + '...',
            matchScore: job.matchScore,
            matchReason: job.matchReason,
          },
        }),
      });

      if (!response.ok) {
        throw new Error(`Failed to send notification: ${response.statusText}`);
      }

      console.log(`Notification sent for job match: ${job.title} to user ${userId}`);
    } catch (error) {
      console.error('Error sending job match notification:', error);
    }
  }

  /**
   * Save job match to user's saved jobs
   */
  static async saveJobMatch(userId: string, job: JobMatch): Promise<void> {
    try {
      // First, create or update the job in the jobs table
      const savedJob = await prisma.job.upsert({
        where: { id: job.id },
        update: {
          title: job.title,
          company: job.company,
          location: job.location || '',
          description: job.description || '',
          requirements: job.requirements || '',
          salary: job.salary || '',
          jobType: 'full-time',
          applyUrl: job.applyUrl,
          source: job.source,
        },
        create: {
          id: job.id,
          title: job.title,
          company: job.company,
          location: job.location || '',
          description: job.description || '',
          requirements: job.requirements || '',
          salary: job.salary || '',
          jobType: 'full-time',
          applyUrl: job.applyUrl,
          source: job.source,
        },
      });

      // Then save it to user's saved jobs
      await prisma.savedJob.upsert({
        where: {
          userId_jobId: {
            userId,
            jobId: job.id,
          },
        },
        update: {
          matchScore: job.matchScore,
          matchReason: job.matchReason,
        },
        create: {
          userId,
          jobId: job.id,
          title: job.title,
          company: job.company,
          location: job.location,
          matchScore: job.matchScore,
          matchReason: job.matchReason,
        },
      });

      console.log(`Job match saved for user ${userId}: ${job.title}`);
    } catch (error) {
      console.error('Error saving job match:', error);
    }
  }

  /**
   * Get job matching statistics
   */
  static async getMatchingStats(): Promise<{
    totalUsers: number;
    activeUsers: number;
    totalMatches: number;
    matchesThisWeek: number;
  }> {
    try {
      const totalUsers = await prisma.user.count();
      const activeUsers = await prisma.user.count({
        where: { notificationsEnabled: true },
      });

      const totalMatches = await prisma.savedJob.count();
      
      const oneWeekAgo = new Date();
      oneWeekAgo.setDate(oneWeekAgo.getDate() - 7);
      
      const matchesThisWeek = await prisma.savedJob.count({
        where: {
          createdAt: {
            gte: oneWeekAgo,
          },
        },
      });

      return {
        totalUsers,
        activeUsers,
        totalMatches,
        matchesThisWeek,
      };
    } catch (error) {
      console.error('Error getting matching stats:', error);
      return {
        totalUsers: 0,
        activeUsers: 0,
        totalMatches: 0,
        matchesThisWeek: 0,
      };
    }
  }
}

export default JobMatchingService;