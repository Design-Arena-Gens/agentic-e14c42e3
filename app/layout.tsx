import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Nexaurro - Digital Service Provider',
  description: 'Leading digital service provider specializing in digital marketing, website development, UI/UX design, and business solutions.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
