import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export async function GET(request, { params }) {
  const { id } = params;
  try {
    const appointment = await prisma.appointment.findUnique({
      where: { id },
      include: {
        doctor: {
          include: { user: { select: { name: true } } },
        },
        user: { select: { name: true, email: true } },
      },
    });

    if (!appointment) {
      return NextResponse.json({ error: 'Appointment not found' }, { status: 404 });
    }

    return NextResponse.json(appointment);
  } catch (error) {
    console.error('Fetch Appointment Error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}

export async function PATCH(request, { params }) {
  const { id } = params;
  try {
    const { status } = await request.json();
    
    if (!['PENDING', 'APPROVED', 'COMPLETED', 'CANCELLED'].includes(status)) {
      return NextResponse.json({ error: 'Invalid status' }, { status: 400 });
    }

    const updated = await prisma.appointment.update({
      where: { id },
      data: { status },
      include: { doctor: { include: { user: true } } }
    });

    // Create Notification for Patient
    await prisma.notification.create({
      data: {
        userId: updated.userId,
        title: `Appointment ${status}`,
        message: `Your appointment with Dr. ${updated.doctor.user.name} has been ${status.toLowerCase()}.`,
        type: `APPOINTMENT_${status}`
      }
    });

    return NextResponse.json(updated);
  } catch (error) {
    console.error('Update Appointment Error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
