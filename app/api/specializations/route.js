import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export async function GET() {
  try {
    const specializations = await prisma.specialization.findMany({
      orderBy: { name: 'asc' },
    });
    return NextResponse.json(specializations);
  } catch (error) {
    console.error('Fetch Specializations Error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
