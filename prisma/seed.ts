import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  const user = await prisma.user.upsert({
    where: { email: "test@rewear.com" },
    update: {},
    create: {
      email: "test@rewear.com",
      password: "hashed_password_here",
      name: "Test User",
      role: "SELLER",
    },
  });

  console.log("Created test user:", user.id);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
