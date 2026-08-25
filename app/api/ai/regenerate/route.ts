import { NextRequest, NextResponse } from 'next/server';
import { GoogleGenAI } from '@google/genai';

export async function POST(req: NextRequest) {
  try {
    const { sectionType, tone = 'professional', profileContext, currentContent } = await req.json();

    if (!sectionType || !profileContext) {
      return NextResponse.json({ error: 'Section type and profile context are required.' }, { status: 400 });
    }

    if (!process.env.GEMINI_API_KEY) {
      // Deterministic fallback response when no API key
      return NextResponse.json({
        content: `I am a ${profileContext.identity?.developerFingerprint || 'software engineer'} dedicated to building scalable systems with ${profileContext.skills?.slice(0, 4).map((s: any) => s.name).join(', ') || 'modern web technologies'}.\n\n- 🔭 Building open-source tools\n- 🌱 Continuous learning in distributed architectures\n- 💬 Let's connect for collaboration`,
      });
    }

    const ai = new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY,
      httpOptions: { headers: { 'User-Agent': 'GitProfile-App' } },
    });

    const prompt = `You are an expert GitHub README copywriter.
Regenerate the content for the "${sectionType}" section of a developer's GitHub README.

Context:
- Developer Name: ${profileContext.identity?.name || 'Developer'} (@${profileContext.identity?.username || 'user'})
- Specialization: ${profileContext.identity?.developerFingerprint || 'Software Engineer'}
- Verified Technologies: ${profileContext.skills?.map((s: any) => s.name).join(', ')}
- Featured Repositories: ${profileContext.repositories?.slice(0, 3).map((r: any) => r.name).join(', ')}
- Desired Tone: ${tone} (Options: professional, concise, technical, friendly, recruiter, opensource)
- Existing Content to improve: ${currentContent || 'None'}

RULES:
1. NEVER fabricate or invent unverified technologies, employers, or metrics.
2. Format cleanly with GitHub Markdown bullet points or concise paragraphs.
3. Return ONLY the regenerated markdown text without enclosing code blocks or meta explanations.`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.7-flash',
      contents: prompt,
    });

    const content = response.text?.trim() || currentContent;
    return NextResponse.json({ content });
  } catch (error: any) {
    console.error('Section regeneration error:', error);
    return NextResponse.json({ error: error.message || 'Failed to regenerate section.' }, { status: 500 });
  }
}
