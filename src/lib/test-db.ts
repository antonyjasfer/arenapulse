import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function test() {
  console.log('Testing Database Connection...');
  const teams = await prisma.team.findMany({
    include: { players: true }
  });
  console.log(`Found ${teams.length} teams:`);
  teams.forEach(team => {
    console.log(`- ${team.name} (${team.players.length} players)`);
  });

  const matches = await prisma.match.findMany();
  console.log(`Found ${matches.length} matches.`);
  
  const players = await prisma.player.findMany();
  console.log(`Found ${players.length} players.`);
}

test()
  .catch(console.error)
  .finally(async () => {
    await prisma.$disconnect();
  });
