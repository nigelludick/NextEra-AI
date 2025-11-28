import OpenAI from 'openai';

export const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function generateResumeContent(userInput: any) {
  const completion = await openai.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [
      {
        role: "system",
        content: "You are an expert resume writer. Generate professional, ATS-friendly resume content."
      },
      {
        role: "user",
        content: `Generate resume content for: ${JSON.stringify(userInput)}`
      }
    ],
  });
  
  return completion.choices[0].message.content;
}

export async function matchJobsToProfile(profile: any, jobs: any[]) {
  const completion = await openai.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [
      {
        role: "system",
        content: "You are a career matching AI. Analyze user profiles and match them to suitable jobs with reasoning."
      },
      {
        role: "user",
        content: `Profile: ${JSON.stringify(profile)}\n\nJobs: ${JSON.stringify(jobs)}\n\nReturn JSON array with jobId, matchScore (0-100), and matchReason.`
      }
    ],
    response_format: { type: "json_object" }
  });
  
  return JSON.parse(completion.choices[0].message.content || '{}');
}

export async function generateCoverLetter(jobDetails: any, userProfile: any, tone: string = "professional") {
  const completion = await openai.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [
      {
        role: "system",
        content: jobDetails.systemPrompt || `You are an expert cover letter writer. Write in a ${tone} tone.`
      },
      {
        role: "user",
        content: jobDetails.userPrompt || `Job: ${JSON.stringify(jobDetails)}\n\nProfile: ${JSON.stringify(userProfile)}\n\nWrite a compelling cover letter.`
      }
    ],
  });
  
  return completion.choices[0].message.content;
}
