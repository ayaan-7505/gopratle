import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Event Requirement Posting',
  description: 'Post requirements for Event Planners, Performers, and Crew',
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
