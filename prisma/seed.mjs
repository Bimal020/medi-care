import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

async function main() {
  console.log('Seeding data...');

  // 1. Create Specializations
  const specializationsData = ['Cardiology', 'Pediatrics', 'Dermatology', 'Neurology', 'Dentistry'];
  const specs = {};
  
  for (const name of specializationsData) {
    specs[name] = await prisma.specialization.upsert({
      where: { name },
      update: {},
      create: { name },
    });
  }

  console.log('Specializations created.');

  // 2. Create Doctors
  const doctorsData = [
    { name: 'John Doe', email: 'doctor@test.com', spec: 'Cardiology', bio: 'Expert in cardiology with 15+ years experience.' },
    { name: 'Sarah Jenkins', email: 'sarah@test.com', spec: 'Pediatrics', bio: 'Specialized in child care and vaccinations.' },
    { name: 'Michael Chen', email: 'michael@test.com', spec: 'Dermatology', bio: 'Focuses on skin health and cosmetic procedures.' },
    { name: 'Amanda Rossi', email: 'amanda@test.com', spec: 'Neurology', bio: 'Neurological disorders specialist.' },
  ];

  for (const doc of doctorsData) {
    const user = await prisma.user.upsert({
      where: { email: doc.email },
      update: {},
      create: {
        name: `Dr. ${doc.name}`,
        email: doc.email,
        password: 'hashed_password_here',
        phone: '1234567890',
        role: 'DOCTOR',
      },
    });

    const doctor = await prisma.doctor.upsert({
      where: { userId: user.id },
      update: {},
      create: {
        userId: user.id,
        bio: doc.bio,
        experience: 10 + Math.floor(Math.random() * 10),
        hospital: 'City Health Hospital',
        consultationFee: 80 + Math.floor(Math.random() * 100),
        specializations: {
          connect: [{ id: specs[doc.spec].id }],
        },
      },
    });

    // Add some availability for each doctor
    const days = ['MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY'];
    const slots = [
      { start: '09:00', end: '10:00' },
      { start: '10:00', end: '11:00' },
      { start: '14:00', end: '15:00' },
      { start: '15:00', end: '16:00' },
    ];

    for (const day of days) {
      for (const slot of slots) {
        await prisma.availability.create({
          data: {
            doctorId: doctor.id,
            dayOfWeek: day,
            startTime: slot.start,
            endTime: slot.end,
          }
        });
      }
    }
  }

  console.log('Seed completed successfully with multiple doctors and slots.');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
