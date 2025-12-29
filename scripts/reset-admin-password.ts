import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  const email = process.env.ADMIN_EMAIL || "admin@ultrance.dev";
  const newPassword = process.env.ADMIN_PASSWORD || "admin123";
  
  const hash = await bcrypt.hash(newPassword, 12);

  const user = await prisma.user.upsert({
    where: { email },
    update: {
      password: hash,
    },
    create: {
      email,
      password: hash,
      name: "Admin User",
      role: "ADMIN",
    },
  });

  console.log("Admin account password updated successfully!");
  console.log("Email:", user.email);
  console.log("New password:", newPassword);
  console.log("\n⚠️  Remember to change this password after logging in!");
}

main()
  .catch((e) => {
    console.error("Error updating admin password:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });


