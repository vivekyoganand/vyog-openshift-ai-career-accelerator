import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import { RegistrationFormData, ApiResponse } from '@/lib/types';

export const dynamic = 'force-dynamic';

export async function POST(request: NextRequest) {
  try {
    const body: RegistrationFormData = await request.json();

    // Validate required fields
    if (!body?.name || !body?.email || !body?.phone) {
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

    // Validate phone format (basic validation)
    const phoneRegex = /^[\d\s+()-]+$/;
    if (!phoneRegex.test(body.phone)) {
      return NextResponse.json<ApiResponse>({
        success: false,
        message: 'Please enter a valid phone number',
        error: 'Invalid phone format'
      }, { status: 400 });
    }

    // Check if already registered
    const existing = await prisma.registrationSubmission.findFirst({
      where: {
        email: body.email
      }
    });

    if (existing) {
      return NextResponse.json<ApiResponse>({
        success: true,
        message: 'You are already registered for the training session!',
        data: { id: existing.id, alreadyRegistered: true }
      }, { status: 200 });
    }

    // Save to database
    const registration = await prisma.registrationSubmission.create({
      data: {
        name: body.name,
        email: body.email,
        phone: body.phone,
        experience: body.experience ?? '',
        sessionPreference: body.sessionPreference ?? 'demo',
        status: 'registered'
      }
    });

    return NextResponse.json<ApiResponse>({
      success: true,
      message: 'Registration successful! You will receive confirmation details soon.',
      data: { id: registration.id }
    }, { status: 201 });

  } catch (error) {
    console.error('Registration form submission error:', error);
    return NextResponse.json<ApiResponse>({
      success: false,
      message: 'Failed to complete registration. Please try again.',
      error: error instanceof Error ? error.message : 'Unknown error'
    }, { status: 500 });
  }
}
