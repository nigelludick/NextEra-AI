import axios from 'axios';

// Adzuna Job API Integration - Dynamic Location
export async function fetchAdzunaJobs(userLocation: string = 'South Africa', keywords: string = '', page: number = 1) {
  try {
    // Map user location to Adzuna country codes
    const countryCode = getAdzunaCountryCode(userLocation);
    
    const response = await axios.get(`https://api.adzuna.com/v1/api/jobs/${countryCode}/search/${page}`, {
      params: {
        app_id: process.env.ADZUNA_APP_ID,
        app_key: process.env.ADZUNA_APP_KEY,
        what: keywords,
        where: userLocation,
        results_per_page: 20,
        sort_by: 'relevance'
      }
    });

    return response.data.results.map((job: any) => ({
      id: job.id.toString(),
      title: job.title,
      company: job.company.display_name,
      location: job.location.display_name,
      description: job.description,
      requirements: extractRequirements(job.description),
      salary: job.salary_min && job.salary_max 
        ? `$${job.salary_min.toLocaleString()} - $${job.salary_max.toLocaleString()}`
        : 'Salary not specified',
      jobType: job.contract_type || 'Full-time',
      applyUrl: job.redirect_url,
      source: 'Adzuna'
    }));
  } catch (error) {
    console.error('Adzuna API error:', error);
    return [];
  }
}

// RapidAPI Jobs Integration - Dynamic Location
export async function fetchRapidAPIJobs(query: string = 'developer', location: string = 'South Africa') {
  try {
    // Enhanced search for South African jobs
    const isSouthAfrica = location.toLowerCase().includes('south africa') || location.toLowerCase().includes('za');
    
    const response = await axios.get('https://jsearch.p.rapidapi.com/search', {
      params: {
        query: `${query} in ${location}`,
        page: '1',
        num_pages: '1',
        country: isSouthAfrica ? 'za' : undefined,
        date_posted: 'all'
      },
      headers: {
        'X-RapidAPI-Key': process.env.RAPIDAPI_KEY,
        'X-RapidAPI-Host': 'jsearch.p.rapidapi.com'
      }
    });

    return response.data.data.map((job: any) => ({
      id: job.job_id,
      title: job.job_title,
      company: job.employer_name,
      location: `${job.job_city}, ${job.job_state}`,
      description: job.job_description,
      requirements: extractRequirements(job.job_description),
      salary: job.job_min_salary && job.job_max_salary
        ? `$${job.job_min_salary.toLocaleString()} - $${job.job_max_salary.toLocaleString()}`
        : 'Salary not specified',
      jobType: job.job_employment_type || 'Full-time',
      applyUrl: job.job_apply_link,
      source: 'RapidAPI'
    }));
  } catch (error) {
    console.error('RapidAPI error:', error);
    return [];
  }
}

// LinkedIn Jobs API Integration - Dynamic Location
export async function fetchLinkedInJobs(keywords: string = 'developer', location: string = 'South Africa') {
  try {
    const response = await axios.get('https://linkedin-jobs-search.p.rapidapi.com/jobs', {
      params: {
        keywords: keywords,
        locationId: location,
        datePosted: 'anyTime',
        sort: 'mostRelevant'
      },
      headers: {
        'X-RapidAPI-Key': process.env.RAPIDAPI_KEY,
        'X-RapidAPI-Host': 'linkedin-jobs-search.p.rapidapi.com'
      }
    });

    return response.data.data.map((job: any) => ({
      id: job.jobId,
      title: job.title,
      company: job.companyName,
      location: job.location,
      description: job.description,
      requirements: extractRequirements(job.description),
      salary: job.salary || 'Salary not specified',
      jobType: job.type || 'Full-time',
      applyUrl: job.jobUrl,
      source: 'LinkedIn'
    }));
  } catch (error) {
    console.error('LinkedIn API error:', error);
    return [];
  }
}

// Indeed Job Scraping (Alternative)
export async function fetchIndeedJobs(query: string = 'software developer', location: string = 'remote') {
  try {
    const response = await axios.get('https://indeed-indeed.p.rapidapi.com/apisearch', {
      params: {
        publisher: process.env.INDEED_PUBLISHER_ID,
        q: query,
        l: location,
        sort: 'relevance',
        radius: '25',
        st: 'jobsite',
        jt: 'fulltime',
        start: '0',
        limit: '20',
        fromage: '14',
        filter: '1',
        latlong: '1',
        co: 'us',
        chnl: 'public',
        userip: '1.2.3.4',
        useragent: 'Mozilla/5.0'
      },
      headers: {
        'X-RapidAPI-Key': process.env.RAPIDAPI_KEY,
        'X-RapidAPI-Host': 'indeed-indeed.p.rapidapi.com'
      }
    });

    return response.data.results.map((job: any) => ({
      id: job.jobkey,
      title: job.jobtitle,
      company: job.company,
      location: job.formattedLocation,
      description: job.snippet,
      requirements: extractRequirements(job.snippet),
      salary: 'Salary not specified',
      jobType: 'Full-time',
      applyUrl: job.url,
      source: 'Indeed'
    }));
  } catch (error) {
    console.error('Indeed API error:', error);
    return [];
  }
}

// Map user location to Adzuna country codes
function getAdzunaCountryCode(location: string): string {
  const locationLower = location.toLowerCase();
  
  // Country code mapping for Adzuna API
  const countryMap: { [key: string]: string } = {
    'south africa': 'za',
    'za': 'za',
    'united states': 'us',
    'usa': 'us',
    'us': 'us',
    'united kingdom': 'gb',
    'uk': 'gb',
    'gb': 'gb',
    'canada': 'ca',
    'australia': 'au',
    'germany': 'de',
    'france': 'fr',
    'netherlands': 'nl',
    'brazil': 'br',
    'india': 'in',
    'singapore': 'sg',
    'new zealand': 'nz',
    'poland': 'pl',
    'austria': 'at',
    'belgium': 'be'
  };

  // Check for exact matches first
  for (const [country, code] of Object.entries(countryMap)) {
    if (locationLower.includes(country)) {
      return code;
    }
  }

  // Default to South Africa if no match found
  return 'za';
}

// Get clean location name for job searches
function getLocationName(userLocation: string): string {
  if (!userLocation) return 'South Africa';
  
  // If it's just a country code, expand it
  const locationMap: { [key: string]: string } = {
    'za': 'South Africa',
    'us': 'United States',
    'gb': 'United Kingdom',
    'ca': 'Canada',
    'au': 'Australia'
  };

  const locationLower = userLocation.toLowerCase();
  return locationMap[locationLower] || userLocation;
}

// Combine multiple job sources
export async function fetchAllJobs(userProfile: any) {
  const skills = userProfile?.skills?.join(' ') || 'developer';
  const userLocation = userProfile?.location || 'South Africa';
  const cleanLocation = getLocationName(userLocation);
  
  console.log(`Fetching jobs for location: ${cleanLocation}, skills: ${skills}`);
  
  const [adzunaJobs, rapidJobs, linkedinJobs] = await Promise.all([
    fetchAdzunaJobs(cleanLocation, skills),
    fetchRapidAPIJobs(skills, cleanLocation),
    fetchLinkedInJobs(skills, cleanLocation)
  ]);

  return [...adzunaJobs, ...rapidJobs, ...linkedinJobs];
}

// Format salary based on country
function formatSalary(minSalary: number, maxSalary: number, country: string): string {
  const isSouthAfrica = country?.toLowerCase().includes('south africa') || 
                       country?.toLowerCase().includes('za') ||
                       country?.toLowerCase().includes('south africa');
  const currency = isSouthAfrica ? 'R' : '$';
  
  return `${currency}${minSalary.toLocaleString()} - ${currency}${maxSalary.toLocaleString()}`;
}

// Extract requirements from job description
function extractRequirements(description: string): string[] {
  if (!description) return [];
  
  const skillKeywords = [
    'JavaScript', 'Python', 'Java', 'React', 'Node.js', 'TypeScript', 'SQL',
    'AWS', 'Docker', 'Kubernetes', 'Git', 'HTML', 'CSS', 'Angular', 'Vue',
    'MongoDB', 'PostgreSQL', 'Redis', 'GraphQL', 'REST', 'API', 'Agile',
    'Scrum', 'CI/CD', 'DevOps', 'Machine Learning', 'AI', 'Data Science'
  ];

  const found = skillKeywords.filter(skill => 
    description.toLowerCase().includes(skill.toLowerCase())
  );

  return found.length > 0 ? found : ['Experience required'];
}