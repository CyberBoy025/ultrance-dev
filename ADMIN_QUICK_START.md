# Admin Panel Quick Start

## First Time Setup

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Set up environment variables** (create `.env` file)
   ```env
   DATABASE_URL="file:./dev.db"
   NEXTAUTH_SECRET="your-random-secret-key"
   NEXTAUTH_URL="http://localhost:3000"
   ```

3. **Run database migrations**
   ```bash
   npm run prisma:migrate
   ```

4. **Create admin user**
   ```bash
   npm run seed:admin
   ```
   Default credentials:
   - Email: `admin@ultrance.dev`
   - Password: `changeme123`

5. **Start dev server**
   ```bash
   npm run dev
   ```

6. **Access admin panel**
   - Go to: http://localhost:3000/admin/login
   - Login with the credentials above
   - **Change password immediately!**

## Admin Routes

- `/admin` - Dashboard
- `/admin/projects` - Project Manager
- `/admin/blog` - Blog Manager
- `/admin/messages` - Contact Messages
- `/admin/bookings` - Booking Requests
- `/admin/content` - Content Manager
- `/admin/settings` - Site Settings

## Important Notes

- All admin routes are protected - require authentication
- API routes require ADMIN role
- Contact form automatically saves to database
- Bookings need to be manually added (or integrate Calendly webhook)
- Change default admin password after first login

## For Production

1. Switch to PostgreSQL in `prisma/schema.prisma`
2. Update `DATABASE_URL` to PostgreSQL connection string
3. Set strong `NEXTAUTH_SECRET` (generate random string)
4. Run `npx prisma migrate deploy`
5. Create admin user with secure password

