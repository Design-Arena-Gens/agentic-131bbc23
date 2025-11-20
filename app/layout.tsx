import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'नेहा और आदित्य की कहानी',
  description: 'एक रोमांचक थ्रिलर कहानी',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="hi">
      <body>{children}</body>
    </html>
  )
}
