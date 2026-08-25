import { NextRequest, NextResponse } from 'next/server';
import { fetchAndAnalyzeGitHubProfile } from '@/lib/github';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export async function POST(req: NextRequest) {
  try {
    const { username } = await req.json();
    if (!username || typeof username !== 'string') {
      return NextResponse.json({ error: 'GitHub username is required.' }, { status: 400 });
    }

    const result = await fetchAndAnalyzeGitHubProfile(username);
    return NextResponse.json(result);
  } catch (error: any) {
    let statusCode = 500;
    if (error.message?.includes('not found')) statusCode = 404;
    else if (error.message?.includes('rate limit')) statusCode = 429;

    return NextResponse.json(
      { error: error.message || 'Failed to analyze GitHub profile. Please try again.' },
      { status: statusCode }
    );
  }
}
