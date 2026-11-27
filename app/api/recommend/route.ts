import { NextRequest, NextResponse } from 'next/server';
import { StudentProfile, CareerMatch, RecommendationResponse } from '@/lib/types';
import { FALLBACK_CAREERS } from '@/lib/mockData';

export const runtime = 'nodejs';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const profile: StudentProfile = body.profile;

    if (!profile || !profile.skills || profile.skills.length === 0) {
      return NextResponse.json(
        {
          success: false,
          careers: FALLBACK_CAREERS,
          source: 'fallback',
          message: 'Profile requires at least one skill. Displaying demo careers.',
        } as RecommendationResponse,
        { status: 400 }
      );
    }

    const apiKey = process.env.GEMINI_API_KEY?.trim();

    // If no API key provided in .env.local, gracefully use rich fallback demo data
    if (!apiKey || apiKey === 'your_gemini_api_key_here') {
      return NextResponse.json({
        success: true,
        careers: FALLBACK_CAREERS,
        source: 'fallback',
        message: 'No active GEMINI_API_KEY found in .env.local. Served high-fidelity demo data.',
      } as RecommendationResponse);
    }

    // Call Google Gemini 2.5 Flash API with strict JSON schema instructions
    const prompt = `
You are PathPilot, an expert AI career advisor and curriculum strategist for higher education students.
Analyze the following student profile:
- Education Level / Field: ${profile.education || 'Undergraduate'}
- Core Interests: ${profile.interests.join(', ')}
- Current Skills: ${profile.skills.join(', ')}
- Work Style & Preference: ${profile.workStyle || 'Collaborative'}

Task:
Generate exactly 3 top career recommendations uniquely tailored to this student.
Each career must include:
1. "id": url-safe lowercase string (e.g. "fullstack-ai-engineer")
2. "title": descriptive title
3. "matchPercentage": integer between 75 and 98 based on fit
4. "fitRationale": a concise, 1-2 sentence explanation of "why this fits you" addressing their specific skills and interests
5. "summary": 1 sentence overview
6. "salaryRange": expected entry-to-mid career salary range string
7. "jobGrowth": estimated market demand outlook (e.g., "+30% (High Growth)")
8. "keyStrengths": array of 3-4 strings noting strengths they already have
9. "radarSkills": exactly 6 radar chart evaluation dimensions comparing the student's current skill level (0-100) vs the industry required benchmark (0-100).
   Each item: { "skill": string, "current": number, "required": number }
10. "missingSkills": array of 4-5 missing skill gaps ranked by priority ('High' | 'Medium' | 'Low').
    Each item: { "id": string, "name": string, "priority": "High" | "Medium" | "Low", "category": string, "reason": string }
11. "roadmap": 3 distinct phases spanning a 12-week timeline:
    - Phase 1: Weeks 1-4 (Foundations & Core Tech) with a miniProject { "title", "description", "deliverable" } and 4 weeks. Each week has weekNumber (1-4), title, description, tasks: [{ "id", "text" }], resources: [{ "title", "url", "type" ("Course"|"Docs"|"Tutorial"|"Interactive"), "platform" }].
    - Phase 2: Weeks 5-8 (Applied Skills & Real-World Stacks) with a miniProject and 4 weeks (weekNumbers 5-8).
    - Phase 3: Weeks 9-12 (Advanced, Deployment, Portfolio & Capstone) with a miniProject and 4 weeks (weekNumbers 9-12).

Ensure free, real resources where possible (MDN, freeCodeCamp, official docs, YouTube, Coursera audit, Kaggle).

Output MUST be a valid JSON array of 3 career objects adhering strictly to this format:
[
  {
    "id": "...",
    "title": "...",
    "matchPercentage": 92,
    "fitRationale": "...",
    "summary": "...",
    "salaryRange": "...",
    "jobGrowth": "...",
    "keyStrengths": ["..."],
    "radarSkills": [
      { "skill": "...", "current": 70, "required": 85 }
    ],
    "missingSkills": [
      { "id": "ms-1", "name": "...", "priority": "High", "category": "...", "reason": "..." }
    ],
    "roadmap": [
      {
        "phaseNumber": 1,
        "phaseName": "Phase 1: Foundations",
        "weekRange": "Weeks 1 - 4",
        "focus": "...",
        "miniProject": { "title": "...", "description": "...", "deliverable": "..." },
        "weeks": [
          {
            "weekNumber": 1,
            "title": "...",
            "description": "...",
            "tasks": [{ "id": "w1-t1", "text": "..." }],
            "resources": [{ "title": "...", "url": "https://...", "type": "Docs", "platform": "..." }]
          }
        ]
      }
    ]
  }
]
`;

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 18000); // 18s timeout

    const geminiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`;

    const response = await fetch(geminiUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      signal: controller.signal,
      body: JSON.stringify({
        contents: [
          {
            parts: [{ text: prompt }],
          },
        ],
        generationConfig: {
          response_mime_type: 'application/json',
          temperature: 0.3,
        },
      }),
    });

    clearTimeout(timeoutId);

    if (!response.ok) {
      console.warn(`Gemini API returned status ${response.status}. Falling back to demo data.`);
      return NextResponse.json({
        success: true,
        careers: FALLBACK_CAREERS,
        source: 'fallback',
        message: `Gemini API returned status ${response.status}. Displaying verified demo paths.`,
      } as RecommendationResponse);
    }

    const data = await response.json();
    const rawContent = data?.candidates?.[0]?.content?.parts?.[0]?.text;

    if (!rawContent) {
      throw new Error('Empty response from Gemini API');
    }

    // Clean potential markdown wrap
    let cleanJson = rawContent.trim();
    if (cleanJson.startsWith('```json')) {
      cleanJson = cleanJson.replace(/^```json\n?/, '').replace(/\n?```$/, '');
    } else if (cleanJson.startsWith('```')) {
      cleanJson = cleanJson.replace(/^```\n?/, '').replace(/\n?```$/, '');
    }

    const parsed = JSON.parse(cleanJson);
    const careers: CareerMatch[] = Array.isArray(parsed) ? parsed : parsed.careers;

    if (!careers || careers.length === 0) {
      throw new Error('Parsed result does not contain careers array');
    }

    return NextResponse.json({
      success: true,
      careers,
      source: 'gemini',
    } as RecommendationResponse);
  } catch (error: any) {
    console.error('Error generating career recommendation:', error?.message || error);
    // Safe fallback ensures the application never breaks
    return NextResponse.json({
      success: true,
      careers: FALLBACK_CAREERS,
      source: 'fallback',
      message: 'Network issue or API limit reached. Loaded pre-verified career trajectories.',
    } as RecommendationResponse);
  }
}
