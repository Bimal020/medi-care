import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { verifyJWT } from '@/lib/auth';
import prisma from '@/lib/prisma';

export async function GET() {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get('token')?.value;

    if (!token) {
      return NextResponse.json({ error: 'Not authenticated' }, { status: 401 });
    }

    const payload = await verifyJWT(token);
    if (!payload || payload.role !== 'DOCTOR') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 403 });
    }

    const doctor = await prisma.doctor.findUnique({
      where: { userId: payload.id },
      include: {
        user: { select: { name: true, email: true } },
        specializations: true,
      },
    });

    if (!doctor) {
      return NextResponse.json({ error: 'Doctor profile not found' }, { status: 404 });
    }

    return NextResponse.json(doctor);
  } catch (error) {
    console.error('Fetch My Doctor Profile Error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}

export async function PUT(request) {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get('token')?.value;

    if (!token) return NextResponse.json({ error: 'Not authenticated' }, { status: 401 });

    const payload = await verifyJWT(token);
    if (!payload || payload.role !== 'DOCTOR') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 403 });
    }

    const body = await request.json();
    const { bio, experience, hospital, consultationFee, specializationIds } = body;

    const doctor = await prisma.doctor.update({
      where: { userId: payload.id },
      data: {
        bio,
        experience: experience ? parseInt(experience) : undefined,
        hospital,
        consultationFee: consultationFee ? parseFloat(consultationFee) : undefined,
        specializations: {
          set: specializationIds?.map(id => ({ id })) || [],
        },
      },
    });

    return NextResponse.json(doctor);
  } catch (error) {
    console.error('Update My Doctor Profile Error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
