# Implementing Vercel Speed Insights in This Landing Page

This document provides specific implementation steps for integrating Vercel Speed Insights into this landing page project.

## Overview

This landing page is built with React and uses Vite as the build tool. We'll integrate `@vercel/speed-insights` to track performance metrics and send them to the Vercel dashboard.

## Step 1: Install the Speed Insights Package

Since this is a React-based project, add the `@vercel/speed-insights` package:

```bash
# If using npm
npm install @vercel/speed-insights

# If using pnpm
pnpm add @vercel/speed-insights

# If using yarn
yarn add @vercel/speed-insights

# If using bun
bun add @vercel/speed-insights
```

## Step 2: Enable Speed Insights in Vercel Dashboard

1. Go to your [Vercel Dashboard](https://vercel.com/dashboard)
2. Select this project
3. Navigate to the **Speed Insights** tab
4. Click **Enable** to activate Speed Insights for this deployment

## Step 3: Integrate SpeedInsights Component

Since this is a React application with a main Home component, add the `SpeedInsights` component to the root of your application.

### Option A: Add to Home.tsx (Recommended for this project)

In your `Home.tsx` file (or the main entry point), import and add the SpeedInsights component:

```tsx
import { SpeedInsights } from '@vercel/speed-insights/react';

export default function Home() {
  // ... existing code ...
  
  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden font-mono">
      {/* Your existing sections */}
      {/* ... */}
      
      {/* Add SpeedInsights at the end */}
      <SpeedInsights />
    </div>
  );
}
```

### Option B: Create a Root Layout Wrapper

If you have a root component or layout file, add it there for better organization:

```tsx
import { SpeedInsights } from '@vercel/speed-insights/react';
import Home from './Home';

function App() {
  return (
    <>
      <Home />
      <SpeedInsights />
    </>
  );
}

export default App;
```

## Step 4: Optional - Configure beforeSend Hook

To customize what data is sent to Vercel (e.g., remove sensitive URLs), add this to your HTML head or a global configuration:

```tsx
import { SpeedInsights } from '@vercel/speed-insights/react';

// Define a custom beforeSend function
window.speedInsightsBeforeSend = (data) => {
  // Remove or sanitize sensitive information
  if (data.pathname && data.pathname.includes('/private/')) {
    return null; // Don't send this data
  }
  return data;
};

export default function Home() {
  return (
    <div>
      {/* Your content */}
      <SpeedInsights />
    </div>
  );
}
```

## Step 5: Build and Deploy

1. Run your build command:
   ```bash
   npm run build
   ```

2. Deploy to Vercel:
   ```bash
   vercel deploy
   ```

   Or connect your Git repository to Vercel for automatic deployments.

## Step 6: Verify Installation

After deployment, verify that Speed Insights is working:

1. Visit your deployed site
2. Open the browser DevTools (F12)
3. Check the Network tab for requests to `/_vercel/speed-insights/*`
4. Go to your Vercel Dashboard and navigate to the Speed Insights tab
5. After a few visitors, you should see data appearing in the dashboard

## What Gets Tracked

Vercel Speed Insights automatically tracks:

- **Web Vitals**: LCP (Largest Contentful Paint), FID (First Input Delay), CLS (Cumulative Layout Shift)
- **Core Web Vitals**: These metrics are important for SEO and user experience
- **Custom Metrics**: You can optionally track custom metrics

## Performance Impact

- The Speed Insights script is small (~5KB) and loads asynchronously
- No significant performance impact on your landing page
- Data collection is privacy-compliant and follows Vercel's data handling practices

## Troubleshooting

### Script Not Loading

If `/_vercel/speed-insights/script.js` is not loading:
1. Ensure you've enabled Speed Insights in the Vercel dashboard
2. Verify the package is installed: `npm list @vercel/speed-insights`
3. Check your browser console for errors
4. Rebuild and redeploy your project

### No Data Appearing in Dashboard

If data isn't showing:
1. Wait a few minutes - data has some latency
2. Ensure visitors are actually accessing the site
3. Check that you're viewing the correct project in the dashboard
4. Verify the deployment is the one with Speed Insights enabled

## Additional Resources

- [Speed Insights Package Documentation](/docs/speed-insights/package)
- [Understanding Web Vitals](/docs/speed-insights/metrics)
- [Privacy Policy](/docs/speed-insights/privacy-policy)
- [Vercel Speed Insights Guide](https://vercel.com/docs/speed-insights)
