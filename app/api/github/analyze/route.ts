import { NextRequest, NextResponse } from 'next/server';
import { fetchAndAnalyzeGitHubProfile } from '@/lib/github';

export async function POST(req: NextRequest) {
  try {
    const { username } = await req.json();
    if (!username || typeof username !== 'string') {
      return NextResponse.json({ error: 'GitHub username is required.' }, { status: 400 });
    }

    const result = await fetchAndAnalyzeGitHubProfile(username);
    return NextResponse.json(result);
  } catch (error: any) {
    console.error('GitHub analysis error:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to analyze GitHub profile. Please try again.' },
      { status: error.message?.includes('not found') ? 404 : 500 }
    );
  }
}
