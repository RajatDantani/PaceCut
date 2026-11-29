import { Analytics as VercelAnalytics } from "@vercel/analytics/next";

// Cookieless page-view analytics (Vercel Web Analytics). It records page views and
// referrers only. Script text is processed in the browser and is never sent anywhere.
export function Analytics() {
  return <VercelAnalytics />;
}
