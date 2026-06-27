# Shri Gajanan Multispeciality Clinic — Website

> Ultra-premium, luxury, conversion-focused healthcare website for **Shri Gajanan Multispeciality Clinic**, Nagpur.

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 15 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS v4 |
| Animations | Framer Motion + GSAP |
| Database | PostgreSQL + Prisma ORM v7 |
| Auth | NextAuth.js v5 (beta) |
| Forms | React Hook Form + Zod |
| State | Zustand |
| Charts | Recharts |
| Email | Nodemailer |
| Uploads | UploadThing |
| Fonts | Playfair Display + Inter |

## Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── (public)/          # Public pages
│   ├── admin/             # Admin dashboard
│   ├── patient/           # Patient portal
│   └── api/               # API routes
├── components/
│   ├── layout/            # Navbar, Footer
│   ├── home/              # Home page sections
│   ├── admin/             # Admin panel components
│   ├── patient/           # Patient portal components
│   ├── auth/              # Login, Register
│   ├── appointment/       # Booking system
│   ├── services/          # Service page templates
│   └── ui/                # Reusable UI components
├── lib/
│   ├── prisma.ts          # Database client
│   ├── auth.ts            # NextAuth config
│   ├── email.ts           # Email utilities
│   ├── constants.ts       # Clinic data & config
│   └── utils.ts           # Helper functions
└── types/                 # TypeScript types
```

## Quick Start

### Prerequisites
- Node.js 18+
- PostgreSQL 14+ database
- npm or yarn

### 1. Clone & Install

```bash
cd D:\shri-gajanan-clinic
npm install
```

### 2. Environment Variables

Copy `.env.example` to `.env` and fill in your values:

```bash
cp .env.example .env
```

Required variables:
```env
DATABASE_URL="postgresql://postgres:password@localhost:5432/shri_gajanan_clinic"
NEXTAUTH_SECRET="your-secret-key"
NEXTAUTH_URL="http://localhost:3000"
SMTP_HOST="smtp.gmail.com"
SMTP_PORT=587
SMTP_USER="your-gmail@gmail.com"
SMTP_PASS="your-app-password"
```

### 3. Database Setup

```bash
# Create the database schema
npm run db:push

# Seed with initial data (doctors, branches, services)
npm run db:seed
```

### 4. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Default Login Credentials

After running the seed:

| Role | Email | Password |
|------|-------|----------|
| Super Admin | admin@shrigajananclinic.com | admin@123 |
| Doctor 1 | dr.ankit@shrigajananclinic.com | doctor@123 |
| Doctor 2 | dr.rajnandini@shrigajananclinic.com | doctor@123 |

Admin Panel: [http://localhost:3000/admin](http://localhost:3000/admin)

## Pages

| Page | Route |
|------|-------|
| Home | `/` |
| About | `/about` |
| Doctors | `/doctors` |
| Dental Services | `/services/dental` |
| Skin Services | `/services/skin` |
| Hair Services | `/services/hair` |
| Cosmetic | `/services/cosmetic` |
| Laser | `/services/laser` |
| Gallery | `/gallery` |
| Blog | `/blog` |
| Testimonials | `/testimonials` |
| Book Appointment | `/appointment` |
| Contact | `/contact` |
| FAQ | `/faq` |
| Patient Login | `/login` |
| Register | `/register` |
| Patient Dashboard | `/patient/dashboard` |
| Admin Dashboard | `/admin/dashboard` |
| Privacy Policy | `/privacy-policy` |
| Terms | `/terms` |

## Deployment on Vercel

### 1. Push to GitHub

```bash
git init
git add .
git commit -m "Initial commit: Shri Gajanan Clinic website"
git remote add origin https://github.com/yourusername/shri-gajanan-clinic
git push -u origin main
```

### 2. Deploy to Vercel

1. Go to [vercel.com](https://vercel.com) and import your GitHub repo
2. Add all environment variables in Vercel dashboard
3. Set `DATABASE_URL` to your production PostgreSQL URL (e.g., Supabase, Neon, Railway)
4. Deploy!

### Recommended Database Providers
- **Neon** (serverless PostgreSQL) — Free tier available
- **Supabase** — Free tier with 500MB
- **Railway** — Easy PostgreSQL hosting

### 3. After Deployment

```bash
# Run migrations on production
npx prisma db push

# Seed production database (run once)
npm run db:seed
```

## Email Setup (Gmail)

1. Enable 2-Factor Authentication on Gmail
2. Go to Google Account → Security → App Passwords
3. Generate an app password for "Mail"
4. Use that as `SMTP_PASS` in `.env`

## Key Features

- ✅ **Ultra-premium design** — Gold + Navy + White luxury aesthetic
- ✅ **Fully responsive** — Mobile-first design
- ✅ **Dark mode ready** — Full dark theme support
- ✅ **SEO optimized** — Schema markup, meta tags, keywords
- ✅ **Appointment booking** — 4-step booking wizard
- ✅ **Admin dashboard** — Analytics, appointments, patients
- ✅ **Patient portal** — Dashboard, history, records
- ✅ **Email notifications** — Confirmation & OTP emails
- ✅ **WhatsApp integration** — Floating button
- ✅ **Google Reviews slider** — Auto-scrolling testimonials
- ✅ **Before/After gallery** — Interactive toggle
- ✅ **Blog system** — Health articles
- ✅ **FAQ page** — Searchable & filterable

## Clinic Information

**Branches:**
1. Plot No. 3, Parthi Layout, Tajeshwar Nagar, Hudkeshwar Naka, Nagpur
2. 4/A, Dyaneshwar Nagar, Manewada Road, Opp. Vairagade Hospital, Nagpur

**Phone:** +91 86239 50983

**Doctors:**
- Dr. Ankit Chichghare (BDS, PGDFC) — Reg. A-46681
- Dr. Rajnandini Lohakare Chichghare (BDS, PGDFC, MBA-MHA) — Reg. A-46747
