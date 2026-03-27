import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const doctorId = searchParams.get('doctorId');
  const date = searchParams.get('date');

  if (!doctorId || !date) {
    return NextResponse.json({ error: 'Doctor ID and date are required' }, { status: 400 });
  }

  try {
    const selectedDate = new Date(date);
    if (isNaN(selectedDate.getTime())) {
      return NextResponse.json({ error: 'Invalid date format' }, { status: 400 });
    }

    const dayOfWeek = selectedDate.toLocaleDateString('en-US', { weekday: 'long', timeZone: 'UTC' }).toUpperCase();

    // 1. Get doctor's availability for that day
    const availability = await prisma.availability.findMany({
      where: { doctorId, dayOfWeek },
    });

    // 2. Get existing appointments for that doctor on that date (using range for SQLite compatibility)
    const startOfDay = new Date(selectedDate);
    startOfDay.setUTCHours(0, 0, 0, 0);
    const endOfDay = new Date(selectedDate);
    endOfDay.setUTCHours(23, 59, 59, 999);

    const appointments = await prisma.appointment.findMany({
      where: {
        doctorId,
        appointmentDate: {
          gte: startOfDay,
          lte: endOfDay,
        },
        status: { in: ['PENDING', 'APPROVED'] },
      },
      select: { appointmentTime: true },
    });

    const bookedSlots = appointments.map(app => app.appointmentTime);
    
    const availableSlots = availability.map(avail => ({
      id: avail.id,
      time: `${avail.startTime} - ${avail.endTime}`,
      isBooked: bookedSlots.includes(`${avail.startTime} - ${avail.endTime}`),
    }));

    return NextResponse.json(availableSlots);
  } catch (error) {
    console.error('Fetch Slots Error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
