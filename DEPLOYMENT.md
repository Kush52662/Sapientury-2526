# Deployment Guide - Sapientury V5

This guide will help you deploy the Sapientury V5 website to production.

## 🚀 Deployment Options

### Option 1: Vercel (Recommended)

Vercel is the easiest and fastest way to deploy Next.js applications.

#### Steps:

1. **Push to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit - Sapientury V5"
   git remote add origin your-github-repo-url
   git push -u origin main
   ```

2. **Connect to Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Sign in with GitHub
   - Click "New Project"
   - Import your repository
   - Vercel will automatically detect Next.js

3. **Configure Environment Variables** (if needed)
   - Add any environment variables in Vercel dashboard
   - Variables like analytics IDs, form endpoints, etc.

4. **Deploy**
   - Click "Deploy"
   - Vercel will build and deploy your site
   - You'll get a production URL

5. **Custom Domain**
   - Go to Project Settings → Domains
   - Add your custom domain (e.g., sapientury.com)
   - Update DNS records as instructed

**Auto-deployment:** Vercel automatically redeploys when you push to main branch.

---

### Option 2: Netlify

Another excellent option for Next.js deployment.

#### Steps:

1. **Build Configuration**
   ```toml
   # netlify.toml
   [build]
     command = "npm run build"
     publish = ".next"

   [[plugins]]
     package = "@netlify/plugin-nextjs"
   ```

2. **Deploy**
   - Connect your GitHub repository
   - Netlify detects Next.js automatically
   - Configure build settings
   - Deploy

---

### Option 3: Self-Hosted (VPS/Cloud)

For more control, you can deploy to your own server.

#### Requirements:
- Node.js 18.17 or higher
- PM2 or similar process manager
- Nginx as reverse proxy

#### Steps:

1. **Build the Application**
   ```bash
   npm run build
   ```

2. **Start Production Server**
   ```bash
   npm start
   # or with PM2
   pm2 start npm --name "sapientury" -- start
   ```

3. **Configure Nginx**
   ```nginx
   server {
       listen 80;
       server_name sapientury.com www.sapientury.com;

       location / {
           proxy_pass http://localhost:3000;
           proxy_http_version 1.1;
           proxy_set_header Upgrade $http_upgrade;
           proxy_set_header Connection 'upgrade';
           proxy_set_header Host $host;
           proxy_cache_bypass $http_upgrade;
       }
   }
   ```

4. **SSL Certificate**
   ```bash
   sudo certbot --nginx -d sapientury.com -d www.sapientury.com
   ```

---

## 📋 Pre-Deployment Checklist

- [ ] All environment variables configured
- [ ] Analytics tracking codes added (if applicable)
- [ ] Contact form endpoint set up
- [ ] All images optimized
- [ ] Meta tags and OG images added
- [ ] 404 and error pages tested
- [ ] Mobile responsiveness verified
- [ ] Performance tested (Lighthouse score > 90)
- [ ] Cross-browser compatibility checked
- [ ] Links to Freshtern.com working
- [ ] Contact email/phone numbers verified
- [ ] SSL certificate configured
- [ ] Domain DNS configured

---

## 🔧 Performance Optimization

### Image Optimization
Next.js automatically optimizes images. Ensure you're using the `next/image` component.

### Caching
Configure appropriate caching headers in `next.config.js`:

```javascript
module.exports = {
  async headers() {
    return [
      {
        source: '/:all*(svg|jpg|png)',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
    ];
  },
};
```

### Bundle Analysis
```bash
npm install @next/bundle-analyzer
npm run build
```

---

## 🔍 SEO Configuration

### Sitemap
Create `app/sitemap.ts`:

```typescript
export default function sitemap() {
  return [
    {
      url: 'https://sapientury.com',
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 1,
    },
    {
      url: 'https://sapientury.com/solutions',
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    // Add all pages...
  ];
}
```

### Robots.txt
Create `app/robots.ts`:

```typescript
export default function robots() {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
    },
    sitemap: 'https://sapientury.com/sitemap.xml',
  };
}
```

---

## 📊 Analytics Setup

### Google Analytics
1. Get GA4 measurement ID
2. Add to environment variables
3. Add to `app/layout.tsx`:

```typescript
import Script from 'next/script';

// In layout component
<Script
  src={`https://www.googletagmanager.com/gtag/js?id=${process.env.NEXT_PUBLIC_GA_ID}`}
  strategy="afterInteractive"
/>
```

---

## 🛡️ Security

### Content Security Policy
Add CSP headers in `next.config.js`:

```javascript
{
  key: 'Content-Security-Policy',
  value: "default-src 'self'; script-src 'self' 'unsafe-eval' 'unsafe-inline';"
}
```

### Rate Limiting
Consider implementing rate limiting for contact forms.

---

## 🔄 Continuous Deployment

### GitHub Actions Example
```yaml
name: Deploy to Production

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - uses: actions/setup-node@v2
      - run: npm ci
      - run: npm run build
      - run: npm test
      # Deploy to your hosting
```

---

## 🐛 Troubleshooting

### Build Errors
- Clear `.next` folder: `rm -rf .next`
- Clear node_modules: `rm -rf node_modules && npm install`
- Check Node.js version: `node -v` (should be 18.17+)

### Performance Issues
- Check bundle size
- Optimize images
- Enable compression
- Use CDN for static assets

### Deployment Fails
- Check build logs
- Verify environment variables
- Ensure all dependencies are in package.json
- Check Node.js version compatibility

---

## 📞 Support

For deployment assistance:
- Email: contact@sapientury.com
- Documentation: See README.md

---

**Last Updated:** October 2024


