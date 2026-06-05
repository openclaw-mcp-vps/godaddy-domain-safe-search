import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Domain Safe Search — Check Availability Without Alerting Squatters',
  description: 'Anonymously check domain availability through multiple registrar APIs and WHOIS services without exposing your searches to domain squatters.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="d1bd699c-3bd0-4779-8132-a1a1ee13390f"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen">{children}</body>
    </html>
  )
}
