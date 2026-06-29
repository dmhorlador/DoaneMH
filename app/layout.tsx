import type { Metadata } from 'next'
// @ts-ignore
import '../styles/globals.css'

export const metadata: Metadata = {
  title: 'Doane Marie I. Horlador',
  description: 'IT Programmer & Full Stack Developer specializing in Flutter, Next.js, Node.js, and Blockchain development.',
  keywords: ['Full Stack Developer', 'React', 'Next.js', 'Blockchain', 'Portfolio'],
  authors: [{ name: 'Doane Marie' }],
  robots: { index: true, follow: true },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
