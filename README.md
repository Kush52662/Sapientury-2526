# Sapientury Version 5 - Website

A modern, interactive website showcasing Sapientury's complete EdTech ecosystem with engaging animations, clean storytelling, and comprehensive information about all programs and services.

## 🚀 Overview

Sapientury Version 5 is built with Next.js 14, TypeScript, and Tailwind CSS, featuring:
- Interactive homepage with 3D illustrations and animations
- Complete solutions for universities, students, and startups
- Detailed program pages (DYKA, PICO, Chiguru)
- Impact metrics and media coverage
- Responsive design optimized for all devices

## 🎯 Key Features

### Homepage Sections
1. **Hero** - Geometric photo design with animated headline
2. **Problem Section** - 3D brain illustration with animated callouts + astronaut metaphor
3. **Journey Timeline** - Interactive geometric timeline with founder story
4. **Ecosystem** - 3D illustrated pillars (Universities/Students/Careers)
5. **Impact Dashboard** - Animated counters with success stories
6. **Recognition** - Floating logo wall of partners/awards
7. **Media Coverage** - Animated article cards
8. **Final CTA** - Geometric split design driving to Freshtern

### Solutions Pages
- **For Universities** - SapienLMS platform, digital transformation services
- **For Students** - Hands-on learning programs (DYKA, PICO, Chiguru)
- **For Startups** - Freshtern internship platform

### Program Pages
- **DYKA** - Do You Know Arduino? (60-hour hands-on Arduino mastery)
- **PICO** - Placement & Internship Confidence Overhaul (30-day free program)
- **Chiguru** - Live Industry Talk Show (50+ episodes with industry leaders)

### Additional Pages
- **About** - Company story, values, milestones, team
- **Impact & Media** - Metrics, awards, testimonials, press coverage
- **Contact** - Contact form and information

## 🛠️ Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Animations:** Framer Motion, GSAP
- **Fonts:** Inter, Poppins (Google Fonts)
- **Package Manager:** npm

## 📦 Installation

```bash
# Navigate to the project directory
cd sapientury-v5

# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

## 🎨 Design System

### Colors
- **Primary:** Navy Blue (#1A2B4A)
- **Accent:** Bright Blue (#0066FF)
- **Success:** Green (#00C853)
- **Warning:** Orange (#FF6B35)
- **Neutrals:** Gray scale from 50-900

### Typography
- **Headings:** Poppins (400, 500, 600, 700)
- **Body:** Inter (system fallback)

### Components
- Clean cards with shadows and hover effects
- Generous white space
- Photography-first with strategic 3D illustrations
- Smooth transitions and animations

## 📊 Verified Metrics

- $200K seed funded (June 2022)
- 10,000+ students transformed
- 200+ startup partners
- 45+ universities
- NSRCEL @ IIM-Bangalore incubated
- Top 50 Student Entrepreneurs (Startup India)

## 🔗 Key Links

- **Main Website:** [Sapientury](/)
- **Freshtern Platform:** [freshtern.com](https://www.freshtern.com)
- **LinkedIn:** [company/sapientury](https://www.linkedin.com/company/sapientury)
- **Instagram:** [@sapientury](https://www.instagram.com/sapientury)

## 📁 Project Structure

```
sapientury-v5/
├── app/
│   ├── about/
│   │   └── page.tsx
│   ├── contact/
│   │   └── page.tsx
│   ├── impact-media/
│   │   └── page.tsx
│   ├── programs/
│   │   ├── dyka/
│   │   │   └── page.tsx
│   │   ├── pico/
│   │   │   └── page.tsx
│   │   ├── chiguru/
│   │   │   └── page.tsx
│   │   └── page.tsx
│   ├── solutions/
│   │   ├── universities/
│   │   │   └── page.tsx
│   │   ├── students/
│   │   │   └── page.tsx
│   │   ├── startups/
│   │   │   └── page.tsx
│   │   └── page.tsx
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── home/
│   │   ├── HeroSection.tsx
│   │   ├── ProblemSection.tsx
│   │   ├── JourneyTimeline.tsx
│   │   ├── EcosystemSection.tsx
│   │   ├── ImpactDashboard.tsx
│   │   ├── RecognitionSection.tsx
│   │   ├── MediaSection.tsx
│   │   └── FinalCTA.tsx
│   └── shared/
│       ├── Navigation.tsx
│       └── Footer.tsx
├── public/
├── tailwind.config.ts
├── package.json
└── README.md
```

## 🌟 Interactive Elements

- 3D brain with rotating pain points
- Astronaut/moon metaphor animation
- Geometric timeline with scroll reveals
- Animated stat counters
- Floating logo wall
- Parallax scrolling effects
- Hover state animations on all cards
- 3D building blocks visualization

## 🎯 Primary Conversion Path

Homepage → Solutions → Freshtern (external link)

## 🚧 Development Guidelines

### Adding New Pages
1. Create a new directory in `app/`
2. Add `page.tsx` with proper imports
3. Include Navigation and Footer components
4. Add metadata for SEO
5. Update navigation links in `components/shared/Navigation.tsx`

### Styling Best Practices
- Use Tailwind utility classes
- Follow the established color palette
- Maintain consistent spacing (use section-padding class)
- Ensure responsive design (test on mobile, tablet, desktop)

### Animation Guidelines
- Use Framer Motion for React components
- Keep animations subtle and purposeful
- Ensure animations don't impact performance
- Test on low-end devices

## 📱 Responsive Design

The website is fully responsive with breakpoints:
- **Mobile:** < 640px
- **Tablet:** 640px - 1024px
- **Desktop:** > 1024px

## 🔍 SEO Optimization

- Meta tags on all pages
- Open Graph tags for social sharing
- Semantic HTML structure
- Fast loading times
- Mobile-friendly design

## 🤝 Contributing

This is a private project for Sapientury. For any changes or updates, please contact the development team.

## 📄 License

© 2024 Sapientury. All rights reserved.

## 📞 Support

For technical support or questions:
- Email: contact@sapientury.com
- Website: [sapientury.com](/)

---

**Built with ❤️ by the Sapientury Team**
