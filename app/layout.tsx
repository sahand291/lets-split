import './globals.css'

import type { Metadata } from 'next'
import localFont from 'next/font/local'
import Head from 'next/head'

const vazir = localFont({
  src: [
    {
      path: '../public/fonts/vazir/Vazirmatn-UI-Thin.woff2',
      weight: '100',
      style: 'normal',
    },
    {
      path: '../public/fonts/vazir/Vazirmatn-UI-ExtraLight.woff2',
      weight: '200',
      style: 'normal',
    },
    {
      path: '../public/fonts/vazir/Vazirmatn-UI-Light.woff2',
      weight: '300',
      style: 'normal',
    },
    {
      path: '../public/fonts/vazir/Vazirmatn-UI-Regular.woff2',
      weight: '400',
      style: 'normal',
    },
    {
      path: '../public/fonts/vazir/Vazirmatn-UI-Medium.woff2',
      weight: '500',
      style: 'normal',
    },
    {
      path: '../public/fonts/vazir/Vazirmatn-UI-SemiBold.woff2',
      weight: '600',
      style: 'normal',
    },
    {
      path: '../public/fonts/vazir/Vazirmatn-UI-Bold.woff2',
      weight: '700',
      style: 'normal',
    },
    {
      path: '../public/fonts/vazir/Vazirmatn-UI-ExtraBold.woff2',
      weight: '800',
      style: 'normal',
    },
    {
      path: '../public/fonts/vazir/Vazirmatn-UI-Black.woff2',
      weight: '900',
      style: 'normal',
    },
  ],
  variable: '--font-vazir', // optional: create CSS variable
  display: 'swap',
})

export const metadata: Metadata = {
  title: "Let's Split",
  description: "Let's Slplit our keyboards!",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="fa" dir="rtl">
      <Head>
        <meta name="robots" content="noindex" />
      </Head>
      <body
        className={`${vazir.variable} bg-background min-h-screen scroll-smooth antialiased`}
      >
        {children}
      </body>
    </html>
  )
}
