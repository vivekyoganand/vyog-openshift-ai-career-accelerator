import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import { ContactFormData, ApiResponse } from '@/lib/types';

export const dynamic = 'force-dynamic';

export async function POST(request: NextRequest) {
  try {
    const body: ContactFormData = await request.json();

    // Validate required fields
    if (!body?.name || !body?.email || !body?.message) {
      return NextResponse.json<ApiResponse>({
        success: false,
        message: 'Please fill in all required fields',
        error: 'Missing required fields'
      }, { status: 400 });
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(body.email)) {
      return NextResponse.json<ApiResponse>({
        success: false,
        message: 'Please enter a valid email address',
        error: 'Invalid email format'
      }, { status: 400 });
    }

    // Save to database
    const submission = await prisma.contactSubmission.create({
      data: {
        name: body.name,
        email: body.email,
        subject: body.subject ?? '',
        message: body.message,
        status: 'new'
      }
    });

    return NextResponse.json<ApiResponse>({
      success: true,
      message: 'Thank you for reaching out! We will get back to you soon.',
      data: { id: submission.id }
    }, { status: 201 });

  } catch (error) {
    console.error('Contact form submission error:', error);
    return NextResponse.json<ApiResponse>({
      success: false,
      message: 'Failed to submit your message. Please try again.',
      error: error instanceof Error ? error.message : 'Unknown error'
    }, { status: 500 });
  }
}
