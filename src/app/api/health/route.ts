import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  const checks = {
    supabase: {
      url: process.env.NEXT_PUBLIC_SUPABASE_URL ? '✓ Configured' : '✗ Missing',
      anonKey: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ? '✓ Configured' : '✗ Missing',
      serviceRoleKey: process.env.SUPABASE_SERVICE_ROLE_KEY ? '✓ Configured' : '✗ Missing',
    },
    openRouter: {
      apiKey: process.env.OPENROUTER_API_KEY ? '✓ Configured' : '✗ Missing',
      baseUrl: process.env.NEXT_PUBLIC_OPENROUTER_BASE_URL ? '✓ Configured' : '✗ Missing',
    },
    application: {
      appUrl: process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000',
      environment: process.env.NODE_ENV,
    },
  };

  return NextResponse.json({
    status: 'healthy',
    timestamp: new Date().toISOString(),
    checks,
  });
}
