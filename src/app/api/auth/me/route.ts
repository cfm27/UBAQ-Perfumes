import { NextResponse } from 'next/server'

export async function GET() {
  // In a real application, you would verify the session token from cookies
  // For now, we'll return unauthorized since we're using client-side auth store
  return NextResponse.json(
    { error: 'Not authenticated' },
    { status: 401 }
  )
}
