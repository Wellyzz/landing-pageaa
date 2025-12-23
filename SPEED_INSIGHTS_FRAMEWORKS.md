# Speed Insights Framework Implementation Guide

Detailed instructions for integrating Vercel Speed Insights with different frameworks.

## Table of Contents

- [React (Vite, Create React App)](#react)
- [Next.js (App Router)](#nextjs-app-router)
- [Next.js (Pages Router)](#nextjs-pages-router)
- [Remix](#remix)
- [SvelteKit](#sveltekit)
- [Vue / Nuxt](#vue--nuxt)
- [Astro](#astro)
- [Plain HTML](#plain-html)

---

## React

### Installation

```bash
npm install @vercel/speed-insights
# or
pnpm add @vercel/speed-insights
# or
yarn add @vercel/speed-insights
```

### Integration for Vite/Create React App

**App.tsx or main component:**

```tsx
import { SpeedInsights } from '@vercel/speed-insights/react';

export default function App() {
  return (
    <div>
      {/* Your app content */}
      <SpeedInsights />
    </div>
  );
}
```

**OR in your main.tsx/index.tsx:**

```tsx
import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.tsx'
import { SpeedInsights } from '@vercel/speed-insights/react'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
    <SpeedInsights />
  </React.StrictMode>,
)
```

### With Custom beforeSend Hook

```tsx
import { useEffect } from 'react'
import { SpeedInsights } from '@vercel/speed-insights/react'

export default function App() {
  useEffect(() => {
    window.speedInsightsBeforeSend = (data: any) => {
      // Filter out sensitive routes
      if (data.pathname?.includes('/admin')) {
        return null
      }
      return data
    }
  }, [])

  return (
    <div>
      {/* Your app content */}
      <SpeedInsights />
    </div>
  )
}
```

---

## Next.js - App Router

### Installation

```bash
npm install @vercel/speed-insights
```

### Integration

**app/layout.tsx:**

```tsx
import { SpeedInsights } from "@vercel/speed-insights/next";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        {children}
        <SpeedInsights />
      </body>
    </html>
  );
}
```

### For Next.js < 13.5

Create a client component wrapper:

**app/insights.tsx:**

```tsx
"use client";

import { SpeedInsights } from "@vercel/speed-insights/react";
import { usePathname } from "next/navigation";

export function Insights() {
  const pathname = usePathname();
  return <SpeedInsights route={pathname} />;
}
```

**app/layout.tsx:**

```tsx
import { Insights } from "./insights";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        {children}
        <Insights />
      </body>
    </html>
  );
}
```

---

## Next.js - Pages Router

### Installation

```bash
npm install @vercel/speed-insights
```

### Integration

**pages/_app.tsx:**

```tsx
import type { AppProps } from "next/app";
import { SpeedInsights } from "@vercel/speed-insights/next";

function MyApp({ Component, pageProps }: AppProps) {
  return (
    <>
      <Component {...pageProps} />
      <SpeedInsights />
    </>
  );
}

export default MyApp;
```

### For Next.js < 13.5

**pages/_app.tsx:**

```tsx
import type { AppProps } from "next/app";
import { SpeedInsights } from "@vercel/speed-insights/react";
import { useRouter } from "next/router";

function MyApp({ Component, pageProps }: AppProps) {
  const router = useRouter();

  return (
    <>
      <Component {...pageProps} />
      <SpeedInsights route={router.pathname} />
    </>
  );
}

export default MyApp;
```

---

## Remix

### Installation

```bash
npm install @vercel/speed-insights
```

### Integration

**app/root.tsx:**

```tsx
import { SpeedInsights } from "@vercel/speed-insights/remix";

export default function App() {
  return (
    <html lang="en">
      <head>
        {/* ... */}
      </head>
      <body>
        {/* Your app content */}
        <SpeedInsights />
      </body>
    </html>
  );
}
```

---

## SvelteKit

### Installation

```bash
npm install @vercel/speed-insights
```

### Integration

**src/routes/+layout.ts:**

```ts
import { injectSpeedInsights } from "@vercel/speed-insights/sveltekit";

injectSpeedInsights();
```

Or in JavaScript:

**src/routes/+layout.js:**

```js
import { injectSpeedInsights } from "@vercel/speed-insights/sveltekit";

injectSpeedInsights();
```

---

## Vue / Nuxt

### Installation

```bash
npm install @vercel/speed-insights
```

### Vue Integration

**src/App.vue:**

```vue
<script setup lang="ts">
import { SpeedInsights } from '@vercel/speed-insights/vue';
</script>

<template>
  <div>
    <!-- Your app content -->
    <SpeedInsights />
  </div>
</template>
```

### Nuxt Integration

**layouts/default.vue:**

```vue
<script setup lang="ts">
import { SpeedInsights } from '@vercel/speed-insights/vue';
</script>

<template>
  <div>
    <!-- Your app content -->
    <SpeedInsights />
  </div>
</template>
```

---

## Astro

### Installation

```bash
npm install @vercel/speed-insights
```

### Integration

**src/components/BaseHead.astro:**

```astro
---
import SpeedInsights from '@vercel/speed-insights/astro';
const { title, description } = Astro.props;
---
<title>{title}</title>
<meta name="title" content={title} />
<meta name="description" content={description} />

<SpeedInsights />
```

### With Custom beforeSend

**src/components/BaseHead.astro:**

```astro
---
import SpeedInsights from '@vercel/speed-insights/astro';
const { title, description } = Astro.props;
---
<title>{title}</title>
<meta name="title" content={title} />
<meta name="description" content={description} />

<script is:inline>
  function speedInsightsBeforeSend(data) {
    // Custom logic here
    console.log('Speed Insights data:', data);
    return data;
  }
</script>
<SpeedInsights />
```

---

## Plain HTML

### Installation

No package installation needed. Add the script directly to your HTML:

**index.html:**

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <!-- Your head content -->
</head>
<body>
  <!-- Your page content -->
  
  <script>
    window.si = window.si || function () { (window.siq = window.siq || []).push(arguments); };
  </script>
  <script defer src="/_vercel/speed-insights/script.js"></script>
</body>
</html>
```

---

## Common Implementation Patterns

### 1. Conditional Loading (Production Only)

```tsx
import { SpeedInsights } from '@vercel/speed-insights/react';

export default function App() {
  return (
    <>
      {/* Your content */}
      {process.env.NODE_ENV === 'production' && <SpeedInsights />}
    </>
  );
}
```

### 2. Filtering Sensitive Routes

```tsx
useEffect(() => {
  window.speedInsightsBeforeSend = (data) => {
    // Don't track /admin or /api routes
    if (data.pathname?.includes('/admin') || 
        data.pathname?.includes('/api')) {
      return null;
    }
    return data;
  };
}, []);
```

### 3. Custom Route Tracking

```tsx
import { useLocation } from 'react-router-dom';

export default function App() {
  const location = useLocation();

  return (
    <>
      {/* Your content */}
      <SpeedInsights route={location.pathname} />
    </>
  );
}
```

---

## Verification

After installation and deployment:

1. **Check Network Tab**
   ```
   Open DevTools (F12) → Network tab
   Look for requests to: /_vercel/speed-insights/
   ```

2. **Check Console**
   ```javascript
   // Verify window.si is available
   console.log(typeof window.si); // Should output: "function"
   ```

3. **Dashboard**
   - Go to Vercel Dashboard
   - Select your project
   - Click Speed Insights tab
   - Wait for real user traffic data to appear

---

## Troubleshooting by Framework

### Next.js Issues

**Problem:** `[Error] Module not found`
**Solution:** Rebuild and redeploy
```bash
npm run build
vercel deploy
```

**Problem:** Old Next.js version
**Solution:** Use the `/react` export instead of `/next` for versions < 13.5

### React Issues

**Problem:** CSS/JS not loading in DEV
**Solution:** Make sure build script runs before deployment

**Problem:** Multiple `SpeedInsights` instances
**Solution:** Only add one instance per app

### SvelteKit Issues

**Problem:** `injectSpeedInsights` not found
**Solution:** Ensure package is installed and import is correct

---

## Performance Impact

All frameworks:
- **Script size:** ~5KB gzipped
- **Execution:** Asynchronous, non-blocking
- **Impact on Core Web Vitals:** Minimal to none
- **Safe for production:** Yes, widely used

---

## Next Steps

1. [Learn about metrics](/docs/speed-insights/metrics)
2. [Configure beforeSend](/docs/speed-insights/package#beforesend)
3. [Optimize based on data](/docs/speed-insights/using-speed-insights)
4. [Read privacy policy](/docs/speed-insights/privacy-policy)
