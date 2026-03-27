import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export async function POST(request) {
  try {
    const { doctorId, dayOfWeek, startTime, endTime } = await request.json();

    if (!doctorId || !dayOfWeek || !startTime || !endTime) {
      return NextResponse.json({ error: 'Missing fields' }, { status: 400 });
    }

    const availability = await prisma.availability.create({
      data: {
        doctorId,
        dayOfWeek: dayOfWeek.toUpperCase(),
        startTime,
        endTime,
      },
    });

    return NextResponse.json(availability, { status: 201 });
  } catch (error) {
    console.error('Create Availability Error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
