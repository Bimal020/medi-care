const prisma = require('../lib/prisma');

async function seedReports() {
  try {
    const patient = await prisma.user.findFirst({ where: { role: 'PATIENT' } });
    const doctor = await prisma.doctor.findFirst();

    if (!patient || !doctor) {
      console.log('Needs at least one patient and one doctor to seed reports.');
      return;
    }

    const reportExamples = [
      {
        title: 'Complete Blood Count (CBC)',
        category: 'Lab Result',
        description: 'Hemoglobin: 14.2 g/dL (Normal: 13.5-17.5). White Blood Cell Count: 6.8 x10^9/L (Normal: 4.5-11.0). Platelets: 250 x10^9/L (Normal: 150-450). Overall: Normal blood profile.',
        patientId: patient.id,
        doctorId: doctor.id,
        fileUrl: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf'
      },
      {
        title: 'Chest X-Ray Examination',
        category: 'X-Ray',
        description: 'Lungs are clear. No evidence of pneumonia, pleural effusion, or pneumothorax. Heart size is within normal limits. Bony structures are intact.',
        patientId: patient.id,
        doctorId: doctor.id,
        fileUrl: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf'
      },
      {
        title: 'Post-Op Consultation Summary',
        category: 'Consultation',
        description: 'Patient is recovering well from the knee arthroscopy. Minimal swelling noted. Wound is healing cleanly. Recommended starting physical therapy twice a week for 6 weeks.',
        patientId: patient.id,
        doctorId: doctor.id,
        fileUrl: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf'
      },
      {
        title: 'Blood Sugar & Lipid Profile',
        category: 'Lab Result',
        description: 'Fasting Glucose: 92 mg/dL (Normal: 70-99). LDL Cholesterol: 110 mg/dL (Target: <100). HDL: 55 mg/dL. Total: 195 mg/dL. LDL is slightly elevated; diet modification recommended.',
        patientId: patient.id,
        doctorId: doctor.id,
        fileUrl: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf'
      }
    ];

    for (const reportData of reportExamples) {
      await prisma.report.create({ data: reportData });
    }

    console.log(`Successfully seeded ${reportExamples.length} reports.`);
  } catch (error) {
    console.error('Error seeding reports:', error);
  } finally {
    await prisma.$disconnect();
  }
}

seedReports();
