import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const userId = searchParams.get('userId');
  const role = searchParams.get('role'); // PATIENT or DOCTOR

  if (!userId || !role) {
    return NextResponse.json({ error: 'User ID and Role are required' }, { status: 400 });
  }

  try {
    let stats = {};
    const whereClause = role === 'DOCTOR' ? { doctor: { userId } } : { userId };

    const [total, pending, approved, completed] = await Promise.all([
      prisma.appointment.count({ where: whereClause }),
      prisma.appointment.count({ where: { ...whereClause, status: 'PENDING' } }),
      prisma.appointment.count({ where: { ...whereClause, status: 'APPROVED' } }),
      prisma.appointment.count({ where: { ...whereClause, status: 'COMPLETED' } }),
    ]);

    stats = { total, pending, approved, completed };
    return NextResponse.json(stats);
  } catch (error) {
    console.error('Stats API Error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
