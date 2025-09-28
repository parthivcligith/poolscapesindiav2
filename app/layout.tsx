import type React from "react"
import type { Metadata } from "next"
import { Montserrat, Open_Sans } from "next/font/google"
import "./globals.css"
import WhatsAppButton from "@/components/whatsapp-button"

const montserrat = Montserrat({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-montserrat",
  weight: ["400", "600", "700", "900"],
})

const openSans = Open_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-open-sans",
  weight: ["400", "500", "600"],
})

export const metadata: Metadata = {
  title: "Poolscapes India - Luxury Pool Design & Landscaping",
  description:
    "Transform your outdoor oasis with luxury pool designs tailored for your lifestyle. Premium pool construction and landscaping services in India.",
  keywords: "luxury pools, pool design, landscaping, outdoor design, swimming pools, India",
  authors: [{ name: "Poolscapes India" }],
  creator: "Poolscapes India",
  publisher: "Poolscapes India",
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  openGraph: {
    title: "Poolscapes India - Luxury Pool Design & Landscaping",
    description: "Transform your outdoor oasis with luxury pool designs tailored for your lifestyle.",
    url: "https://poolscapesindia.com",
    siteName: "Poolscapes India",
    images: [
      {
        url: "/images/logo.png",
        width: 1200,
        height: 630,
        alt: "Poolscapes India Logo",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Poolscapes India - Luxury Pool Design & Landscaping",
    description: "Transform your outdoor oasis with luxury pool designs tailored for your lifestyle.",
    images: ["/images/logo.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: "your-google-verification-code",
  },
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <head>
        <style>{`
html {
  font-family: ${openSans.style.fontFamily};
  --font-sans: ${openSans.variable};
  --font-serif: ${montserrat.variable};
}
        `}</style>
      </head>
      <body className={`${montserrat.variable} ${openSans.variable} antialiased`}>
        {children}
        <WhatsAppButton />
      </body>
    </html>
  )
}
