import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import Header from "@/components/header"
import Footer from "@/components/footer"
import WhatsAppButton from "@/components/whatsapp-button"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Dhanvika Global - Leading Supplier of Stainless Steel Pipes, Fittings & Flanges",
  description:
    "Dhanvika Global is a leading supplier and exporter of high-quality stainless steel pipes, fittings, flanges, sheets, and specialty metal products serving industries worldwide.",
  keywords:
    "stainless steel pipes, pipe fittings, flanges, steel sheets, fasteners, alloy steel, duplex steel, inconel, hastelloy, monel",
    generator: 'v0.dev'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Header />
        <main>{children}</main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  )
}
