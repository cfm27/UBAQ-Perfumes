import { NextResponse } from 'next/server'

export async function POST() {
  // In production, you'd clear the session cookie
  return NextResponse.json({ success: true })
}
