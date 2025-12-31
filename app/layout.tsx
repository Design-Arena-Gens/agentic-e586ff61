import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'SVM Model Training & Prediction',
  description: 'Train SVM models and make predictions',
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
