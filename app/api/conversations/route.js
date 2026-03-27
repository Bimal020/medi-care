import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { cookies } from 'next/headers';
import { verifyJWT } from '@/lib/auth';

export async function GET() {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get('token')?.value;
    if (!token) return NextResponse.json({ error: 'Not authenticated' }, { status: 401 });

    const payload = await verifyJWT(token);
    if (!payload) return NextResponse.json({ error: 'Invalid token' }, { status: 401 });

    const conversations = await prisma.conversation.findMany({
      where: {
        OR: [{ user1Id: payload.id }, { user2Id: payload.id }],
      },
      include: {
        messages: {
          orderBy: { createdAt: 'desc' },
          take: 1,
        },
      },
      orderBy: { updatedAt: 'desc' },
    });

    // Extract other user's info for each conversation
    const result = await Promise.all(
      conversations.map(async (conv) => {
        const otherUserId = conv.user1Id === payload.id ? conv.user2Id : conv.user1Id;
        const otherUser = await prisma.user.findUnique({
          where: { id: otherUserId },
          select: { id: true, name: true, role: true },
        });

        // If it's a doctor, get their doctor info too
        let doctorInfo = null;
        if (otherUser?.role === 'DOCTOR') {
          doctorInfo = await prisma.doctor.findUnique({
            where: { userId: otherUserId },
            select: { id: true, specializationIds: true, hospital: true }, // specializations is a relation
          });
        }

        return {
          id: conv.id,
          otherUser,
          lastMessage: conv.messages[0],
          updatedAt: conv.updatedAt,
        };
      })
    );

    return NextResponse.json(result);
  } catch (error) {
    console.error('Fetch Conversations Error:', error);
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

    const { otherUserId } = await request.json();
    if (!otherUserId) return NextResponse.json({ error: 'Other user ID is required' }, { status: 400 });

    const ids = [payload.id, otherUserId].sort();
    const conversation = await prisma.conversation.upsert({
      where: {
        user1Id_user2Id: {
          user1Id: ids[0],
          user2Id: ids[1],
        },
      },
      update: {},
      create: {
        user1Id: ids[0],
        user2Id: ids[1],
      },
    });

    return NextResponse.json(conversation);
  } catch (error) {
    console.error('Create Conversation Error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
