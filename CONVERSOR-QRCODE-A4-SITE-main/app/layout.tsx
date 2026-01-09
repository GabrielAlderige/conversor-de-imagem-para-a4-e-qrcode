import type React from "react"
import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const _geist = Geist({ subsets: ["latin"] })
const _geistMono = Geist_Mono({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Image Tools - Gabriel Alderige",
  description: "Ferramentas profissionais de processamento de imagens: converta para A4 e gere QR codes",
  icons: {
    icon: [
      {
        url: "/adicionar-imagem.png",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: "/adicionar-imagem.png",
        media: "(prefers-color-scheme: dark)",
      },
      {
        url: "/adicionar-imagem.png",
        type: "image/svg+xml",
      },
    ],
    apple: "/adicionar-imagem.png",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="pt-BR">
      <body className={`font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
