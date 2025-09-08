import type { Metadata } from 'next';
import './globals.css';
import { Toaster } from "@/components/ui/toaster"
import { ThemeProvider } from '@/components/theme-provider';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.abstrabit.com';

export const metadata: Metadata = {
  title: 'Abstrabit ROI Vision | AI ROI Calculator & Strategy',
  description: 'Calculate the potential ROI of implementing AI in your business. Get a personalized action plan and discover how Abstrabit can help you with AI strategy, automation, and app development. See your AI ROI in under 2 minutes.',
  keywords: "AI ROI calculator, artificial intelligence, ROI, machine learning, business automation, AI strategy, Abstrabit, voice agents, task automation, chatbots",
  robots: "index, follow",
  openGraph: {
    title: 'Abstrabit ROI Vision | AI ROI Calculator & Strategy',
    description: 'Calculate the potential ROI of implementing AI in your business and receive a personalized action plan.',
    url: siteUrl,
    type: 'website',
    images: [
        {
            url: `${siteUrl}/og-image.png`,
            width: 1200,
            height: 630,
            alt: 'Abstrabit ROI Vision',
        },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Abstrabit ROI Vision | AI ROI Calculator & Strategy',
    description: 'Calculate the potential ROI of implementing AI in your business and receive a personalized action plan.',
    images: [`${siteUrl}/og-image.png`],
  },
  metadataBase: new URL(siteUrl),
  alternates: {
    canonical: '/',
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet" />
        <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/highlight.js/11.9.0/styles/atom-one-dark.min.css" />
      </head>
      <body className="font-body antialiased">
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          {children}
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
}
