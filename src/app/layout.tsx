import type { Metadata } from 'next'
import './globals.css'
import Header from '@/src/components/layout/Header'

export const metadata: Metadata = {
  title: 'APEX — Sneakers Premium',
  description: 'Os melhores sneakers premium do Brasil.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="pt-BR">
      <body className="bg-apex-black text-apex-white font-body antialiased">
        <Header />
        {children}
      </body>
    </html>
  )
}

