import type { Metadata, Viewport } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import './globals.css'
import { Header } from './header'
import { Footer } from './footer'
import { ThemeProvider } from 'next-themes'
import { BASE_PATH, WEBSITE_URL } from "@/lib/constants";

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#ffffff',
}

export const metadata: Metadata = {
  metadataBase: new URL(`${WEBSITE_URL}/`),
  alternates: {
    canonical: `${WEBSITE_URL}/`,
  },
  title: {
    default: "Elena Woiciechowska — User Experience Researcher",
    template: "%s — Elena Woiciechowska",
  },
  description:
    "User research, facilitation, and customer experience strategy for complex problems.",
  icons: { icon: `${BASE_PATH}/favicon.svg` },
  openGraph: {
    type: "website",
    siteName: "Elena Woiciechowska",
    title: "Elena Woiciechowska — User Experience Researcher",
    description:
      "User research, facilitation, and customer experience strategy for complex problems.",
    url: `${WEBSITE_URL}/`,
  },
};

const geist = Geist({
  variable: '--font-geist',
  subsets: ['latin'],
})

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
})

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geist.variable} ${geistMono.variable} bg-white tracking-tight antialiased dark:bg-zinc-950`}
      >
        <ThemeProvider
          enableSystem={true}
          attribute="class"
          storageKey="theme"
          defaultTheme="system"
        >
          <div className="flex min-h-screen w-full flex-col font-[family-name:var(--font-inter-tight)]">
            <div className="relative mx-auto w-full max-w-screen-sm flex-1 px-4 pt-20 font-[family-name:var(--font-geist)]">
              <Header />
              {children}
              <Footer />
            </div>
          </div>
        </ThemeProvider>
      </body>
    </html>
  )
}
