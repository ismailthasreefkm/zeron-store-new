import { NextRequest, NextResponse } from 'next/server';
import { authenticateRequest } from '@/lib/auth';

export async function POST(request: NextRequest) {
  try {
    const result = await authenticateRequest(request);

    // Check if result is an error response
    if (result instanceof NextResponse) {
      return result;
    }

    // Result is a valid JWT payload
    return NextResponse.json(
      {
        success: true,
        message: 'Token is valid',
        data: result,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('Token verification error:', error);
    return NextResponse.json(
      { success: false, error: 'Token verification failed' },
      { status: 500 }
    );
  }
}
