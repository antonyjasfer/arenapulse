import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  const adminPassword = await bcrypt.hash('Admin123!', 10);

  // Upsert Admin User
  await prisma.user.upsert({
    where: { email: 'admin@arenapulse.com' },
    update: {},
    create: {
      email: 'admin@arenapulse.com',
      name: 'Arena Admin',
      password: adminPassword,
      role: 'ADMIN',
    },
  });

  console.log('Seed: Admin operative established.');

  // Teams
  const lakers = await prisma.team.create({
    data: {
      name: 'LA Lakers',
      slug: 'lakers',
      logo: '🏀',
      sport: 'Basketball',
      country: 'USA',
    },
  });

  const city = await prisma.team.create({
    data: {
      name: 'Manchester City',
      slug: 'man-city',
      logo: '⚽',
      sport: 'Soccer',
      country: 'UK',
    },
  });

  // Players
  await prisma.player.create({
    data: {
      name: 'LeBron James',
      slug: 'lebron-james',
      photo: '👤',
      position: 'Forward',
      stats: JSON.stringify({ pace: 85, shooting: 88, passing: 95 }),
      teamId: lakers.id,
    },
  });

  await prisma.player.create({
    data: {
      name: 'Erling Haaland',
      slug: 'erling-haaland',
      photo: '👤',
      position: 'Forward',
      stats: JSON.stringify({ pace: 94, shooting: 96, physical: 92 }),
      teamId: city.id,
    },
  });

  console.log('Seed: Tactical data populated.');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
