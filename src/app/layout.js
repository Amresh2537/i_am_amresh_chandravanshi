import { Sora, Manrope } from 'next/font/google'
import './globals.css'

const sora = Sora({
  subsets: ['latin'],
  variable: '--font-sora',
  weight: ['500', '600', '700', '800']
})

const manrope = Manrope({
  subsets: ['latin'],
  variable: '--font-manrope',
  weight: ['400', '500', '600', '700']
})

export const metadata = {
  title: 'Amresh Kumar - Web Developer & Data Analyst',
  description: 'Freelancer specializing in business automation, data analysis, and Google Workspace development. Transform your manual tasks into streamlined digital workflows.',
  keywords: 'Business Automation, Data Analyst, Google Workspace, Next.js Developer, Freelancer',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`scroll-smooth ${sora.variable} ${manrope.variable}`}>
      <body className="min-h-screen">
        <div className="main-container">
          {children}
        </div>
      </body>
    </html>
  )
}
