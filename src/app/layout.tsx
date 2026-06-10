import type { Metadata } from "next"
import "./globals.css"

export const metadata: Metadata = {
  title: "Your Name / Portfolio 2026",
  description: "Portfolio website built with Next.js and TypeScript.",
}

type RootLayoutProps = {
  children: React.ReactNode
}

// layout.tsx wraps all pages in the app.
export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}