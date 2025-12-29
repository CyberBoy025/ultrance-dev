# Admin Control Panel Setup Guide

## Prerequisites

1. Node.js and npm installed
2. Database configured (SQLite for local, PostgreSQL for production)

## Initial Setup

### 1. Install Dependencies

```bash
npm install
```

### 2. Set Up Environment Variables

Create a `.env` file in the root directory:

```env
DATABASE_URL="file:./dev.db"
NEXTAUTH_SECRET="your-secret-key-change-in-production"
NEXTAUTH_URL="http://localhost:3000"

# Optional: Custom admin credentials
ADMIN_EMAIL="admin@ultrance.dev"
ADMIN_PASSWORD="changeme123"
```

**Important:** Change `NEXTAUTH_SECRET` in production! Generate a secure random string.

### 3. Run Database Migrations

```bash
npm run prisma:migrate
```

### 4. Generate Prisma Client

```bash
npm run prisma:generate
```

### 5. Create Admin User

```bash
npm run seed:admin
```

This creates an admin user with:
- Email: `admin@ultrance.dev` (or from ADMIN_EMAIL env var)
- Password: `changeme123` (or from ADMIN_PASSWORD env var)

**Change the default password immediately after first login!**

## Accessing the Admin Panel

1. Start the development server:
   ```bash
   npm run dev
   ```

2. Navigate to: `http://localhost:3000/admin/login`

3. Login with your admin credentials

## Admin Panel Features

### Dashboard (`/admin`)
- Overview statistics
- Quick actions
- Recent activity

### Projects Manager (`/admin/projects`)
- Create, edit, and delete projects
- Manage project details, tags, tech stack
- Upload screenshots (URLs)
- Mark projects as featured

### Blog Manager (`/admin/blog`)
- Create and edit blog posts
- Rich Markdown editor (SimpleMDE)
- Publish/draft status
- Category and tag management

### Contact Messages (`/admin/messages`)
- View all contact form submissions
- Mark as read/unread
- Delete messages

### Booking Requests (`/admin/bookings`)
- View Calendly booking logs
- Update booking status (NEW, CONTACTED, CLOSED)
- Add notes to bookings
- Delete bookings

### Content Manager (`/admin/content`)
- Edit page content (About, Services, Cybersecurity)
- Manage site content sections

### Settings (`/admin/settings`)
- Update site title and taglines
- Configure hero section
- Update contact information
- Manage social media links
- Configure WhatsApp and Calendly links

## Security Features

1. **Authentication**: NextAuth with JWT sessions
2. **Password Hashing**: bcryptjs with salt rounds
3. **Role-Based Access**: Admin-only access control
4. **Protected Routes**: All admin routes require authentication
5. **CSRF Protection**: Built into NextAuth

## Database Schema

The admin panel uses Prisma ORM with the following models:

- **User**: Admin users with roles
- **Project**: Portfolio projects
- **BlogPost**: Blog posts with markdown content
- **Contact**: Contact form submissions
- **Booking**: Calendly booking requests
- **SiteSettings**: Site-wide configuration

## Production Deployment

### Environment Variables for Production

```env
DATABASE_URL="postgresql://user:password@host:5432/database"
NEXTAUTH_SECRET="generate-a-secure-random-string"
NEXTAUTH_URL="https://yourdomain.com"
```

### Steps

1. Update `DATABASE_URL` to your PostgreSQL connection string
2. Update `prisma/schema.prisma` datasource provider to `postgresql`
3. Run migrations: `npx prisma migrate deploy`
4. Generate Prisma client: `npm run prisma:generate`
5. Create admin user: `npm run seed:admin`
6. Build and deploy: `npm run build && npm start`

## Troubleshooting

### Cannot login
- Verify admin user exists: `npm run seed:admin`
- Check NEXTAUTH_SECRET is set
- Check database connection

### Database errors
- Ensure migrations are run: `npm run prisma:migrate`
- Verify DATABASE_URL is correct
- Check Prisma client is generated: `npm run prisma:generate`

### Type errors
- Regenerate Prisma client: `npm run prisma:generate`
- Restart TypeScript server in your IDE

## API Routes

All admin API routes are protected and require authentication:

- `/api/admin/stats` - Dashboard statistics
- `/api/admin/projects` - Project CRUD
- `/api/admin/blog` - Blog post CRUD
- `/api/admin/contacts` - Contact messages
- `/api/admin/bookings` - Booking requests
- `/api/admin/settings` - Site settings

## Notes

- The contact form (`/contact`) automatically submits to `/api/admin/contacts`
- Bookings need to be manually added via the admin panel (or integrate with Calendly webhook)
- Image uploads for projects currently use URLs (consider adding file upload in the future)
- All admin routes redirect to `/admin/login` if not authenticated

