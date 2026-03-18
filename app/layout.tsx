import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "PermitPal — Building Permit Tracker for Contractors",
  description:
    "Track permit applications, schedule inspections, and give homeowners real-time project visibility. Stop the 3-calls-a-week.",
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  )
}
