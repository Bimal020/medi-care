import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const search = searchParams.get('search');
  const specialization = searchParams.get('specialization');
  const maxFee = searchParams.get('maxFee');

  try {
    const where = {};
    if (search) {
      where.OR = [
        { user: { name: { contains: search } } },
        { hospital: { contains: search } },
      ];
    }
    if (specialization) {
      where.specializations = { some: { name: { contains: specialization } } };
    }
    if (maxFee) {
      where.consultationFee = { lte: parseFloat(maxFee) };
    }

    const doctors = await prisma.doctor.findMany({
      where,
      include: {
        user: { select: { name: true, email: true } },
        specializations: true,
      },
    });
    return NextResponse.json(doctors);
  } catch (error) {
    console.error('Fetch Doctors Error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const body = await request.json();
    const { userId, bio, experience, hospital, consultationFee, specializationIds } = body;

    if (!userId) {
      return NextResponse.json({ error: 'User ID is required' }, { status: 400 });
    }

    const doctor = await prisma.doctor.create({
      data: {
        userId,
        bio,
        experience: parseInt(experience),
        hospital,
        consultationFee: parseFloat(consultationFee),
        specializations: {
          connect: specializationIds?.map(id => ({ id })) || [],
        },
      },
    });

    return NextResponse.json(doctor, { status: 201 });
  } catch (error) {
    console.error('Create Doctor Error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
