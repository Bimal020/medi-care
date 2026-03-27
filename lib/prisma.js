const { PrismaClient } = require('@prisma/client');

/**
 * PrismaClient singleton to avoid multiple instances in development.
 * This is crucial for Next.js hot-reloading.
 */
let prisma;

if (process.env.NODE_ENV === 'production') {
  prisma = new PrismaClient();
} else {
  if (!global.prisma) {
    global.prisma = new PrismaClient({
      log: ['query'],
    });
  }
  prisma = global.prisma;
}

module.exports = prisma;
