# Speed Insights Quick Start Guide

Get Vercel Speed Insights running on your landing page in 5 minutes.

## Quick Installation

### 1. Install Package (30 seconds)

```bash
npm install @vercel/speed-insights
```

### 2. Add Component (30 seconds)

Open your `Home.tsx` file and:

**Step 1:** Add the import at the top with your other imports:
```tsx
import { SpeedInsights } from '@vercel/speed-insights/react';
```

**Step 2:** Add the component before the closing `</div>` of your Home component:
```tsx
export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden font-mono">
      {/* All your existing sections and content */}
      
      {/* Add this line at the end, just before closing div */}
      <SpeedInsights />
    </div>
  );
}
```

### 3. Enable in Vercel Dashboard (1 minute)

1. Go to [vercel.com/dashboard](https://vercel.com/dashboard)
2. Select your project
3. Click the **Speed Insights** tab
4. Click **Enable**

### 4. Deploy (2 minutes)

```bash
vercel deploy
```

### 5. Verify (1 minute)

1. Visit your deployed site
2. Open DevTools (F12) → Network tab
3. Look for requests to `/_vercel/speed-insights/`

## That's It! 🎉

Within a few minutes of real traffic, you'll see data in your Vercel dashboard:
- Dashboard → Your Project → Speed Insights tab

## What You'll See

### Performance Metrics
- **LCP** (Largest Contentful Paint) - How long until main content loads
- **INP** (Interaction to Next Paint) - Responsiveness to clicks/taps
- **CLS** (Cumulative Layout Shift) - Visual stability
- **FCP** (First Contentful Paint) - When first element appears
- **TTFB** (Time to First Byte) - Server response time

### Real User Monitoring
- Traffic patterns
- Device types (mobile, desktop)
- Browser information
- Geographic distribution

## Next Steps

### Understand Your Metrics
Read about what each metric means:
- [Web Vitals Guide](https://web.dev/vitals/)
- [Vercel Speed Insights Docs](https://vercel.com/docs/speed-insights)

### Optimize Your Site
Once you have baseline data:
1. Identify slowest metrics
2. Implement optimizations
3. Monitor improvements in the dashboard

### Custom Tracking (Optional)
Filter sensitive data before sending:

```tsx
useEffect(() => {
  window.speedInsightsBeforeSend = (data) => {
    // Don't track admin routes
    if (data.pathname?.includes('/admin')) return null;
    return data;
  };
}, []);
```

## Troubleshooting

### "No data showing"
- Wait 5-10 minutes for data to appear
- Check you're on the right project in dashboard
- Verify Speed Insights is enabled
- Check browser DevTools for errors

### "Script not loading"
- Rebuild and redeploy: `npm run build && vercel deploy`
- Check Speed Insights is enabled in dashboard
- Verify `@vercel/speed-insights` is installed

### "Want to disable it?"
```tsx
// Simply remove the component or comment it out
{/* <SpeedInsights /> */}
```

## Performance Impact

✅ **Minimal** - The tracking script:
- Is ~5KB compressed
- Loads asynchronously
- Doesn't block page rendering
- Won't slow down your site

## Privacy

✅ **Privacy Respecting** - Speed Insights:
- Doesn't track personal data
- Doesn't use cookies
- Is GDPR/CCPA compliant
- Respects user privacy

## Support

- [Vercel Docs](https://vercel.com/docs/speed-insights)
- [GitHub Discussions](https://github.com/vercel/speed-insights)
- [Email Support](mailto:support@vercel.com)

---

**That's all!** Your landing page is now tracking performance. Happy optimizing! 🚀
