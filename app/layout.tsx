import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Shopify Variant Profit Calculator — Track Real Margins Per Variant',
  description: 'Calculate true profit margins per Shopify product variant including fees, shipping, COGS, and taxes. Real-time profitability analysis for store owners.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="4b3e7461-30bd-47c9-83af-5e781c6d121a"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  )
}
