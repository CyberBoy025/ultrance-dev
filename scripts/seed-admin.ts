import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
  const email = process.env.ADMIN_EMAIL || 'admin@ultrance.dev'
  const password = process.env.ADMIN_PASSWORD || 'changeme123'
  
  const hashedPassword = await bcrypt.hash(password, 10)

  const user = await prisma.user.upsert({
    where: { email },
    update: {
      password: hashedPassword,
    },
    create: {
      email,
      password: hashedPassword,
      name: 'Admin User',
      role: 'ADMIN',
    },
  })

  console.log('Admin user created/updated:', {
    id: user.id,
    email: user.email,
    password: password, // Only show in initial setup
  })

  // Initialize settings if not exists
  const settings = await prisma.siteSettings.upsert({
    where: { id: '1' },
    update: {},
    create: {},
  })

  console.log('Site settings initialized')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })

