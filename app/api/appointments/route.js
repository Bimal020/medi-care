import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export async function POST(request) {
  try {
    const body = await request.json();
    const { patientId, doctorId, appointmentDate, appointmentTime, notes } = body;

    if (!patientId || !doctorId || !appointmentDate || !appointmentTime) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    const doctor = await prisma.doctor.findUnique({ where: { id: doctorId } });

    // Double booking check
    const existingAppointment = await prisma.appointment.findFirst({
      where: {
        doctorId,
        appointmentDate: new Date(appointmentDate),
        appointmentTime,
        status: { in: ['PENDING', 'APPROVED'] },
      },
    });

    if (existingAppointment) {
      return NextResponse.json({ error: 'This time slot is already booked' }, { status: 400 });
    }

    const appointment = await prisma.appointment.create({
      data: {
        userId: patientId,
        doctorId,
        appointmentDate: new Date(appointmentDate),
        appointmentTime,
        reason: notes,
        status: 'PENDING',
      },
    });

    // Create Notification for Doctor
    await prisma.notification.create({
      data: {
        userId: doctor.userId, // We need to fetch doctor.userId
        title: 'New Appointment Request',
        message: `You have a new appointment request for ${appointmentTime}`,
        type: 'APPOINTMENT_REQUEST'
      }
    });

    return NextResponse.json(appointment, { status: 201 });
  } catch (error) {
    console.error('Create Appointment Error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const userId = searchParams.get('userId');
  const doctorId = searchParams.get('doctorId');

  if (!userId && !doctorId) {
    return NextResponse.json({ error: 'User ID or Doctor ID is required' }, { status: 400 });
  }

  try {
    const where = {};
    if (userId) where.userId = userId;
    if (doctorId) where.doctorId = doctorId;

    const appointments = await prisma.appointment.findMany({
      where,
      include: {
        user: {
          select: { name: true, email: true, phone: true },
        },
        doctor: {
          include: {
            user: {
              select: { name: true },
            },
            specializations: {
              select: { name: true },
            },
          },
        },
      },
      orderBy: { appointmentDate: 'desc' },
    });
    return NextResponse.json(appointments);
  } catch (error) {
    console.error('Fetch Appointments Error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
