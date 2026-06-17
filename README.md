# NemoneSherkati - Digital Marketing Agency Website

A production-ready, SEO-optimized corporate website built with Next.js 14, TypeScript, Tailwind CSS, and Framer Motion.

## 🚀 Features

- **Modern Design System** - Clean, minimal corporate style with custom color palette
- **Responsive Layout** - Mobile-first approach that looks great on all devices
- **SEO Optimized** - Dynamic metadata, OpenGraph, Twitter cards, and JSON-LD structured data
- **Performance Focused** - Next.js Image optimization, lazy loading, minimal JS
- **Framer Motion Animations** - Subtle, professional animations throughout
- **Contact Form** - React Hook Form + Zod validation with honeypot spam protection
- **API Route** - Server-side email handling with rate limiting

## 📁 Project Structure

```
├── src/
│   ├── app/
│   │   ├── api/contact/route.ts    # Contact form API endpoint
│   │   ├── about/page.tsx          # About page
│   │   ├── contact/page.tsx        # Contact page
│   │   ├── layout.tsx              # Root layout with SEO
│   │   ├── page.tsx                # Home page
│   │   ├── portfolio/page.tsx      # Portfolio page
│   │   ├── services/page.tsx       # Services page
│   │   └── globals.css             # Global styles
│   ├── components/
│   │   ├── forms/
│   │   │   └── ContactForm.tsx     # Contact form component
│   │   ├── layout/
│   │   │   ├── Footer.tsx          # Site footer
│   │   │   └── Navbar.tsx          # Navigation header
│   │   ├── sections/
│   │   │   ├── Hero.tsx            # Hero section
│   │   │   ├── PortfolioCard.tsx   # Portfolio card
│   │   │   ├── PortfolioFilter.tsx # Portfolio filter
│   │   │   ├── ServiceCard.tsx     # Service card
│   │   │   ├── Stats.tsx           # Statistics section
│   │   │   ├── TeamCard.tsx        # Team member card
│   │   │   └── TestimonialCard.tsx # Testimonial card
│   │   ├── seo/
│   │   │   └── JsonLd.tsx          # Structured data component
│   │   └── ui/
│   │       ├── Badge.tsx           # Badge component
│   │       ├── Button.tsx          # Button component
│   │       ├── Container.tsx       # Container wrapper
│   │       └── Section.tsx         # Section wrapper
│   ├── data/
│   │   ├── case-studies.ts         # Portfolio case studies
│   │   ├── navigation.ts           # Navigation & footer links
│   │   ├── services.ts             # Services data
│   │   ├── team.ts                 # Team members & stats
│   │   └── testimonials.ts         # Customer testimonials
│   └── lib/
│       ├── constants.ts            # Site configuration
│       ├── seo.ts                  # JSON-LD schemas
│       └── utils.ts                # Utility functions
├── public/
│   ├── og-image.png                # OpenGraph image
│   └── logo.png                    # Site logo
├── next.config.js                  # Next.js configuration
├── package.json                    # Dependencies
├── tailwind.config.ts              # Tailwind configuration
└── tsconfig.json                   # TypeScript configuration
```

## 🛠️ Setup Instructions

### Prerequisites

- Node.js 18.17 or later
- npm, yarn, or pnpm

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd nemonesherkati
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   # or
   pnpm install
   ```

3. **Set up environment variables**
   Create a `.env.local` file in the root directory:
   ```env
   # Email Service (Resend - https://resend.com)
   RESEND_API_KEY=your_resend_api_key

   # Site URL (for SEO)
   NEXT_PUBLIC_SITE_URL=https://your-domain.com
   ```

4. **Run the development server**
   ```bash
   npm run dev
   # or
   yarn dev
   # or
   pnpm dev
   ```

5. **Open the site**
   Navigate to [http://localhost:3000](http://localhost:3000)

### Build for Production

```bash
npm run build
npm run start
```

## 📝 Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `RESEND_API_KEY` | API key for email sending via Resend | No (logs to console if missing) |
| `NEXT_PUBLIC_SITE_URL` | Production URL for SEO | No |

## 🎨 Design System

### Colors
- **Primary:** `#0F172A` (Slate)
- **Accent:** `#3B82F6` (Blue)
- **Background:** `#FFFFFF` (White)
- **Background Alt:** `#F8FAFC` (Soft Gray)

### Typography
- **Font Family:** Inter (Google Fonts)
- **Weights:** 400, 500, 600, 700

### Components
All UI components support variants and sizes for consistent styling across the site.

## 🔒 Security Features

- **Honeypot Spam Protection** - Hidden field in contact form
- **Rate Limiting** - 5 requests per minute per IP
- **Input Sanitization** - All user input is sanitized
- **Zod Validation** - Server-side validation for all form data

## 🚀 Performance Targets

- Lighthouse Performance: 90+
- Lighthouse Accessibility: 90+
- Lighthouse Best Practices: 90+
- Lighthouse SEO: 90+

## 📦 Dependencies

### Core
- `next` 14.2.x - React framework
- `react` 18.x - UI library
- `typescript` 5.x - Type safety

### Styling
- `tailwindcss` 3.4.x - Utility CSS framework
- `framer-motion` 11.x - Animations

### Forms & Validation
- `react-hook-form` 7.x - Form handling
- `@hookform/resolvers` 3.x - Zod integration
- `zod` 3.23.x - Schema validation

### Email
- `resend` 3.x - Email service

### Icons & Utils
- `lucide-react` - Icon library
- `clsx` - Class name utility

## 📄 License

MIT License - feel free to use this template for your projects.

---

Built with ❤️ by [NemoneSherkati](#)