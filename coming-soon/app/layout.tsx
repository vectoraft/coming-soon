import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  weight: "100 900",
});
const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
  weight: "100 900",
});

export const metadata: Metadata = {
  title: "Vectoraft - Premium Brand Design & Visual Identity Services",
  description: "Vectoraft delivers exceptional brand design, visual identity, logo design, and creative solutions. Feel the brand, breathe the vision with our expert design services.",
  keywords: "vectoraft, brand design, visual identity, logo design, graphic design, branding services, creative agency, design studio",
  authors: [{ name: "Vectoraft" }],
  creator: "Vectoraft",
  publisher: "Vectoraft",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL('https://vectoraft.in'),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: "Vectoraft - Premium Brand Design & Visual Identity Services",
    description: "Vectoraft delivers exceptional brand design, visual identity, logo design, and creative solutions. Feel the brand, breathe the vision.",
    url: 'https://vectoraft.in',
    siteName: 'Vectoraft',
    locale: 'en_US',
    type: 'website',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Vectoraft - Brand Design & Visual Identity',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: "Vectoraft - Premium Brand Design & Visual Identity Services",
    description: "Vectoraft delivers exceptional brand design, visual identity, logo design, and creative solutions.",
    images: ['/og-image.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: 'your-google-verification-code-here',
    yandex: 'your-yandex-verification-code',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="canonical" href="https://vectoraft.in" />
        <meta name="theme-color" content="#030303" />
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=5" />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
