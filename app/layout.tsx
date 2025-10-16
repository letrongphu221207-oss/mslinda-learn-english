import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const inter = Inter({
  subsets: ["latin", "vietnamese"],
  display: "swap",
})

export const metadata: Metadata = {
  title: "Ms Linda - Trung Tâm Anh Ngữ Chuyên Nghiệp",
  description:
    "Học tiếng Anh mọi lúc, mọi nơi với Ms Linda - Trợ lý AI thông minh, lộ trình cá nhân hóa và kết quả vượt trội",
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="vi">
      <body className={`${inter.className} font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
