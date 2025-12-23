# Speed Insights Implementation for This Landing Page

This document provides step-by-step instructions for integrating Vercel Speed Insights into this specific landing page project.

## Project Context

- **Framework:** React
- **Build Tool:** Vite
- **Main Component:** `Home.tsx`
- **Hosting:** Vercel
- **Language:** Portuguese (landing page for "Manual da Mediocridade Moderna")

## Prerequisites

- Node.js installed (v16+)
- npm, pnpm, yarn, or bun package manager
- Vercel account
- This repository cloned and ready to work with

## Step-by-Step Implementation

### Step 1: Install the Speed Insights Package

Navigate to your project directory and install the package:

```bash
# Using npm
npm install @vercel/speed-insights

# Using pnpm
pnpm add @vercel/speed-insights

# Using yarn
yarn add @vercel/speed-insights

# Using bun
bun add @vercel/speed-insights
```

This will update your `package.json` and `package-lock.json` (or equivalent lockfile).

### Step 2: Enable Speed Insights in Vercel Dashboard

1. Navigate to [vercel.com/dashboard](https://vercel.com/dashboard)
2. Log in with your account
3. Select your **landing-pageaa** project
4. Click on the **Speed Insights** tab
5. Click the **Enable** button to activate Speed Insights

**Note:** Enabling Speed Insights will make new routes available at `/_vercel/speed-insights/*` after your next deployment.

### Step 3: Update Home.tsx

Open the `Home.tsx` file in your project and add the Speed Insights component.

**Step 3a:** Add the import statement

Add this line at the top of `Home.tsx` with your other imports:

```tsx
import { SpeedInsights } from '@vercel/speed-insights/react';
```

**Step 3b:** Add the component to the JSX

Locate the return statement that returns the main `<div>` with class `min-h-screen`. The component should look like:

```tsx
return (
  <div className="min-h-screen bg-background text-foreground overflow-x-hidden font-mono">
    {/* All your existing sections:
        - HERO SECTION
        - A DOR DO VISITANTE
        - A PROMESSA REAL
        - O ARSENAL
        - SOCIAL PROOF
        - FINAL CTA
        - FOOTER
    */}
  </div>
);
```

Add the `<SpeedInsights />` component just before the closing `</div>`:

```tsx
return (
  <div className="min-h-screen bg-background text-foreground overflow-x-hidden font-mono">
    {/* All your existing sections */}

    {/* Add this line before the closing </div> */}
    <SpeedInsights />
  </div>
);
```

**Complete example:**

```tsx
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import Embers from "@/components/Embers";
import { motion } from "framer-motion";
import { ArrowRight, Flame, Hourglass, Sword, Skull, ShieldAlert, XCircle, CheckCircle2 } from "lucide-react";
import BookMockup from "@/components/BookMockup";
import { SpeedInsights } from '@vercel/speed-insights/react'; // ← ADD THIS

export default function Home() {
  // ... existing code ...

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden font-mono">
      {/* HERO SECTION */}
      <section>
        {/* ... existing hero section ... */}
      </section>

      {/* A DOR DO VISITANTE */}
      <section>
        {/* ... existing section ... */}
      </section>

      {/* ... other sections ... */}

      <SpeedInsights />  {/* ← ADD THIS AT THE END */}
    </div>
  );
}
```

### Step 4: Test Locally (Optional)

Before deploying, you can test that the component imports correctly:

```bash
# Start your dev server
npm run dev
# or
pnpm dev
# or
yarn dev
```

Check the console for any import errors. The Speed Insights script won't actually collect data locally (it only works on Vercel deployments), but you can verify there are no errors.

### Step 5: Build Your Project

Run the build command to ensure everything compiles correctly:

```bash
npm run build
# or
pnpm build
# or
yarn build
```

This should complete without errors. You should see output indicating successful build.

### Step 6: Deploy to Vercel

#### Option A: Using Vercel CLI (Fast)

```bash
vercel deploy
```

This will:
1. Build your project
2. Deploy to Vercel
3. Show you a preview URL
4. Deploy to production when you confirm

#### Option B: Git-based Deployment (Recommended for future updates)

1. Commit and push your changes to GitHub:
   ```bash
   git add .
   git commit -m "Add Vercel Speed Insights integration"
   git push origin main
   ```

2. Vercel will automatically detect the push and deploy it

#### Option C: Vercel Dashboard

1. Go to [vercel.com/dashboard](https://vercel.com/dashboard)
2. Select your project
3. Find the recent commit in the deployment list
4. It should automatically deploy

### Step 7: Verify Installation

After deployment completes, verify that Speed Insights is working:

1. **Visit Your Site**
   - Go to your deployed URL (shown in Vercel dashboard)
   - The site should load normally

2. **Check Network Requests**
   - Open Browser DevTools (F12 or Right-click → Inspect)
   - Go to the **Network** tab
   - Reload the page
   - Look for requests to `/_vercel/speed-insights/` endpoints
   - You should see requests to:
     - `/_vercel/speed-insights/script.js`
     - API calls to `/_vercel/speed-insights/data` or similar

3. **Check Vercel Dashboard**
   - Go to [vercel.com/dashboard](https://vercel.com/dashboard)
   - Select your **landing-pageaa** project
   - Click the **Speed Insights** tab
   - You may see a message like "Waiting for data..." initially

4. **Wait for Real Traffic**
   - Speed Insights requires real user visits to collect meaningful data
   - Share your site link or visit it yourself
   - After 5-10 real visits, data should start appearing
   - After a few hours of traffic, you'll see comprehensive metrics

## What Data You'll See

Once visitors access your site, Speed Insights will track:

### Core Web Vitals
- **LCP (Largest Contentful Paint):** How long until the main book mockup and text load
- **INP (Interaction to Next Paint):** How responsive the "Quero iniciar" button is
- **CLS (Cumulative Layout Shift):** How stable the layout is during page load

### Additional Metrics
- **FCP (First Contentful Paint):** When the hero image appears
- **TTFB (Time to First Byte):** Server response time
- **Page Load Time:** Total time to fully load
- **Traffic Pattern:** Countries, devices, browsers accessing the site

### Insights
- Real user experience metrics
- Performance trends over time
- Device-specific performance
- Comparison with industry benchmarks

## Optimization Tips

Based on the Speed Insights data, you can optimize:

### Image Optimization
- Hero image (`/images/hero-bg.jpg`) is large
- Consider WebP format
- Add responsive sizes
- Use lazy loading where appropriate

### Interactive Elements
- Book mockup animations
- Button interactions
- Smooth scroll performance

### Layout Stability
- Ensure animations don't cause layout shifts
- Pre-allocate space for images
- Use `font-display: swap` for web fonts

### Code Splitting
- Consider code-splitting for component imports
- Lazy-load below-the-fold sections

## Troubleshooting

### Issue: No data appearing in dashboard

**Solution:**
1. Wait 10-15 minutes for data to propagate
2. Verify Speed Insights is enabled in dashboard
3. Check that deployment completed successfully
4. Visit your site multiple times to generate traffic
5. Clear browser cache and reload

### Issue: Script not loading

**Symptoms:** No `/_vercel/speed-insights/*` requests in Network tab

**Solution:**
1. Rebuild and redeploy:
   ```bash
   npm run build
   vercel deploy --prod
   ```

2. Verify installation:
   ```bash
   npm list @vercel/speed-insights
   ```

3. Check that Speed Insights is enabled in Vercel dashboard

### Issue: Build fails after adding SpeedInsights

**Solution:**
1. Clear node_modules and reinstall:
   ```bash
   rm -rf node_modules
   npm install
   npm run build
   ```

2. Check TypeScript errors if using TypeScript

### Issue: Want to disable Speed Insights?

**Solution:**
Simply comment out or remove the component:
```tsx
{/* <SpeedInsights /> */}
```

Then rebuild and deploy.

## Performance Impact

Adding Speed Insights has minimal impact:

- **Bundle size:** ~5KB gzipped (negligible)
- **Load time:** Asynchronous, non-blocking
- **Core Web Vitals:** No negative impact
- **User experience:** No visible changes

## Next Steps

1. **Monitor Metrics Weekly**
   - Check Vercel dashboard regularly
   - Track trends over time
   - Note any performance regressions

2. **Optimize Based on Data**
   - Focus on metrics below targets
   - Test optimizations
   - Monitor improvements in dashboard

3. **Learn More**
   - [Web Vitals Guide](https://web.dev/vitals/)
   - [Vercel Performance Guide](https://vercel.com/docs/speed-insights)
   - [Image Optimization Tips](https://web.dev/image-optimization/)
   - [CSS Animations Performance](https://web.dev/animations-guide/)

## Additional Resources

- [Full Speed Insights Setup Guide](./SPEED_INSIGHTS_SETUP.md)
- [Quick Start Guide](./SPEED_INSIGHTS_QUICKSTART.md)
- [Framework-Specific Guide](./SPEED_INSIGHTS_FRAMEWORKS.md)
- [Code Examples](./SPEED_INSIGHTS_CODE_EXAMPLE.tsx)

## Support

If you encounter issues:

1. Check the [Vercel Documentation](https://vercel.com/docs/speed-insights)
2. Review [GitHub Issues](https://github.com/vercel/speed-insights/issues)
3. Contact [Vercel Support](https://vercel.com/support)

---

**You're all set!** Your landing page is now collecting performance metrics. Monitor the dashboard to understand your users' experience and optimize accordingly. 🚀
