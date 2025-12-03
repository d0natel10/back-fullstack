import { PrismaClient } from '@prisma/client';
import * as bcrypt from 'bcrypt';

const prisma = new PrismaClient({}); 

async function seed() {
  try {
    await prisma.user.deleteMany({}); 

    const hashedPasswordUser = await bcrypt.hash('user123', 10);
    const hashedPasswordAdmin = await bcrypt.hash('admin123', 10);

    await prisma.user.createMany({
      data: [
        {
          email: 'user@example.com',
          password: hashedPasswordUser,
          role: 'user',
        },
        {
          email: 'admin@example.com',
          password: hashedPasswordAdmin,
          role: 'admin',
        },
      ],
    });

    console.log('успешно');
  } catch (error) {
    console.error('Ошибка:', error);
    process.exit(1);
  } finally {
    await prisma.$disconnect();
  }
}

seed();