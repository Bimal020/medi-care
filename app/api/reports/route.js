import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { cookies } from 'next/headers';
import { verifyJWT } from '@/lib/auth';

export async function GET(request) {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get('token')?.value;
    if (!token) return NextResponse.json({ error: 'Not authenticated' }, { status: 401 });

    const payload = await verifyJWT(token);
    if (!payload) return NextResponse.json({ error: 'Invalid token' }, { status: 401 });

    const { searchParams } = new URL(request.url);
    const patientId = searchParams.get('patientId');
    const doctorId = searchParams.get('doctorId');

    let whereClause = {};

    if (payload.role === 'DOCTOR') {
      const doctor = await prisma.doctor.findUnique({ where: { userId: payload.id } });
      if (!doctor) return NextResponse.json([], { status: 200 }); // Return empty if profile missing
      whereClause.doctorId = doctor.id;
      if (patientId) whereClause.patientId = patientId;
    } else {
      whereClause.patientId = payload.id;
      if (doctorId) whereClause.doctorId = doctorId;
    }

    const reports = await prisma.report.findMany({
      where: whereClause,
      include: {
        patient: { select: { name: true, email: true } },
        doctor: { include: { user: { select: { name: true } } } },
        appointment: { select: { appointmentDate: true } },
      },
      orderBy: { createdAt: 'desc' },
    });

    return NextResponse.json(reports);
  } catch (error) {
    console.error('Fetch Reports Error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get('token')?.value;
    if (!token) return NextResponse.json({ error: 'Not authenticated' }, { status: 401 });

    const payload = await verifyJWT(token);
    if (!payload) return NextResponse.json({ error: 'Invalid token' }, { status: 401 });
    if (payload.role !== 'DOCTOR') return NextResponse.json({ error: 'Access denied' }, { status: 403 });

    const body = await request.json();
    const { title, category, description, fileUrl, patientId, appointmentId } = body;

    const doctor = await prisma.doctor.findUnique({ where: { userId: payload.id } });

    const report = await prisma.report.create({
      data: {
        title,
        category,
        description,
        fileUrl,
        patientId,
        doctorId: doctor.id,
        appointmentId,
      },
    });

    return NextResponse.json(report);
  } catch (error) {
    console.error('Create Report Error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
