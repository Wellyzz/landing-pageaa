/**
 * Speed Insights Integration Example for Home.tsx
 * 
 * This file shows how to integrate Vercel Speed Insights into your landing page.
 * Add the SpeedInsights import and component to your existing Home.tsx file.
 */

import { SpeedInsights } from '@vercel/speed-insights/react';
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import Embers from "@/components/Embers";
import { motion } from "framer-motion";
import { ArrowRight, Flame, Hourglass, Sword, Skull, ShieldAlert, XCircle, CheckCircle2 } from "lucide-react";
import BookMockup from "@/components/BookMockup";

export default function Home() {
  // ... existing animation configurations ...
  const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8 } }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden font-mono">
      {/* 1. HERO SECTION */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden border-b border-border/30">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src="/images/hero-bg.jpg" 
            alt="Dark Souls Landscape" 
            className="w-full h-full object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/50 to-background"></div>
          <Embers />
        </div>

        {/* ... rest of your existing sections ... */}

      </section>

      {/* OTHER SECTIONS - Keep all your existing content ... */}

      {/* 
        ============================================
        SPEED INSIGHTS COMPONENT - ADD THIS AT THE END
        ============================================
        
        The SpeedInsights component should be added at the end of your component,
        just before the closing div tag. It's a small, lightweight component that
        collects performance metrics without impacting your site's performance.
      */}
      
      <SpeedInsights />
    </div>
  );
}


/**
 * ALTERNATIVE IMPLEMENTATION PATTERNS
 * 
 * If you need more control or have a more complex app structure,
 * consider these alternative approaches:
 */

/**
 * Pattern 1: Using useEffect for Conditional Loading
 * Useful if you want to load Speed Insights only in production
 */
import { useEffect } from 'react';

export function HomeWithConditionalSpeedInsights() {
  useEffect(() => {
    // Only load Speed Insights in production
    if (process.env.NODE_ENV === 'production') {
      // Speed Insights will auto-initialize when imported
      // You can add custom initialization logic here if needed
    }
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden font-mono">
      {/* Your content */}
      {process.env.NODE_ENV === 'production' && <SpeedInsights />}
    </div>
  );
}


/**
 * Pattern 2: Creating a Dedicated Performance Wrapper Component
 * Useful for keeping performance concerns separate
 */
export function PerformanceMonitor() {
  return <SpeedInsights />;
}

export function HomeWithPerformanceWrapper() {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden font-mono">
      {/* Your content */}
      <PerformanceMonitor />
    </div>
  );
}


/**
 * Pattern 3: Using beforeSend to Filter Data
 * Useful if you want to prevent sensitive URLs from being tracked
 */
declare global {
  interface Window {
    speedInsightsBeforeSend?: (data: any) => any;
  }
}

export function HomeWithCustomBeforeSend() {
  useEffect(() => {
    // Define custom beforeSend logic
    window.speedInsightsBeforeSend = (data) => {
      // Example: Don't send metrics for internal pages
      if (data.pathname && data.pathname.includes('/admin')) {
        return null;
      }
      
      // Example: Log custom information
      console.log('Speed Insights data:', data);
      
      // Return the modified data
      return data;
    };
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden font-mono">
      {/* Your content */}
      <SpeedInsights />
    </div>
  );
}


/**
 * INSTALLATION STEPS
 * 
 * 1. Install the package:
 *    npm install @vercel/speed-insights
 * 
 * 2. Add the import at the top of Home.tsx:
 *    import { SpeedInsights } from '@vercel/speed-insights/react';
 * 
 * 3. Add the component at the end of your Home component:
 *    <SpeedInsights />
 * 
 * 4. Enable Speed Insights in your Vercel dashboard
 * 
 * 5. Deploy to Vercel:
 *    vercel deploy
 * 
 * 6. Check your dashboard after a few visits for performance metrics
 */


/**
 * WHAT SPEED INSIGHTS TRACKS
 * 
 * - Core Web Vitals (LCP, FID/INP, CLS)
 * - Page load time
 * - First Contentful Paint (FCP)
 * - Time to First Byte (TTFB)
 * - Interaction to Next Paint (INP)
 * - Custom metrics (optional)
 * 
 * This data helps you understand your site's performance and identify
 * optimization opportunities.
 */


/**
 * PRIVACY & COMPLIANCE
 * 
 * Vercel Speed Insights:
 * - Doesn't track personal information
 * - Doesn't use cookies
 * - GDPR compliant
 * - Can be customized with beforeSend hooks
 * 
 * See https://vercel.com/docs/speed-insights/privacy-policy for details
 */
