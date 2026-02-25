import type { Metadata } from "next"
import { Inter } from "next/font/google"
import Script from "next/script"

import { Sidebar } from "@/components/sidebar"
import { RecentsProvider } from "@/components/recents-context"
import "./globals.css"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "NBO Dashboard",
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${inter.className} antialiased`}>
        <Script src="https://mcp.figma.com/mcp/html-to-design/capture.js" strategy="beforeInteractive" />
        <RecentsProvider>
          <div className="flex h-screen overflow-hidden">
            <Sidebar />
            <main className="flex-1 overflow-hidden">
              {children}
            </main>
          </div>
        </RecentsProvider>
      </body>
    </html>
  )
}
