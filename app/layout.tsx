import type { Metadata, Viewport } from 'next'
import { Inter, Space_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import Script from 'next/script'
import './globals.css'

const inter = Inter({ 
  subsets: ["latin"],
  variable: '--font-inter'
});

const spaceMono = Space_Mono({ 
  subsets: ["latin"],
  weight: ['400', '700'],
  variable: '--font-space-mono'
});

export const metadata: Metadata = {
  title: 'Atul Ghadge | Python Developer & Data Enthusiast',
  description: 'Computer Engineering graduate from Pune skilled in Python, Data Analysis and ML, open to work and freelance opportunities.',
  keywords: ['Atul Ghadge', 'Portfolio', 'Python Developer', 'Data Analyst', 'Computer Engineering', 'Machine Learning', 'Freelance', 'Pune', 'Open to Work'],
  authors: [{ name: 'Atul Bharat Ghadge' }],
  creator: 'Atul Bharat Ghadge',
  publisher: 'Atul Bharat Ghadge',
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: 'Atul Ghadge | Python Developer & Data Enthusiast',
    description: 'Computer Engineering graduate from Pune skilled in Python, Data Analysis and ML, open to work and freelance opportunities.',
    type: 'website',
    locale: 'en_US',
    siteName: 'Atul Ghadge Portfolio',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Atul Ghadge | Python Developer & Data Enthusiast',
    description: 'Computer Engineering graduate from Pune skilled in Python, Data Analysis and ML, open to work and freelance opportunities.',
  },
  icons: {
    icon: '/favicon.svg',
    shortcut: '/favicon.svg',
    apple: '/favicon.svg',
  },
}

export const viewport: Viewport = {
  themeColor: '#0a0a0a',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="bg-[#0a0a0a]">
      <body className={`${inter.variable} ${spaceMono.variable} font-sans antialiased bg-[#0a0a0a] text-white`}>
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
        <Script
          id="voiceflow-widget"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              (function(d, t) {
                var v = d.createElement(t), s = d.getElementsByTagName(t)[0];
                v.onload = function() {
                  window.voiceflow.chat.load({
                    verify: { projectID: '69ef23e3c1171f118b4207e5' },
                    url: 'https://general-runtime.voiceflow.com',
                    versionID: 'production',
                    voice: {
                      url: 'https://runtime-api.voiceflow.com'
                    }
                  });
                }
                v.src = 'https://cdn.voiceflow.com/widget-next/bundle.mjs';
                v.type = 'text/javascript';
                s.parentNode.insertBefore(v, s);
              })(document, 'script');
            `,
          }}
        />
      </body>
    </html>
  )
}
