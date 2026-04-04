'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import { Space_Grotesk } from 'next/font/google'
import { Phone, Mail, MapPin, Linkedin, ArrowDown, Zap, TrendingUp, Users } from 'lucide-react'

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-space-grotesk'
})

const Hero = () => {
  const contactInfo = [
    { icon: Phone, text: '6392838207', href: 'tel:6392838207' },
    { icon: Mail, text: 'amresh2537kumar@gmail.com', href: 'mailto:amresh2537kumar@gmail.com' },
    { icon: MapPin, text: 'Faridabad, Haryana' },
    { icon: Linkedin, text: 'LinkedIn Profile', href: 'https://www.linkedin.com/in/amresh-kumar-chandravanshi-a21b51141/' },
  ]

  const businessImpact = [
    { icon: Zap, text: '6+ Years Experience' },
    { icon: TrendingUp, text: '15+ Automation Apps Delivered' },
    { icon: Users, text: '250+ Daily Active Users' }
  ]

  return (
    <section
      id="home"
      className={`${spaceGrotesk.variable} min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-950 via-slate-900 to-emerald-950 relative overflow-hidden px-4 pt-28 pb-16 sm:pt-32`}
    >
      {/* Animated background grid */}
      <div className="absolute inset-0 animated-grid"></div>
      
      {/* Animated gradient orbs */}
      <div className="absolute top-20 left-10 w-60 h-60 sm:w-72 sm:h-72 bg-sky-500/20 rounded-full blur-3xl breathe"></div>
      <div className="absolute bottom-20 right-10 w-72 h-72 sm:w-96 sm:h-96 bg-emerald-500/20 rounded-full blur-3xl breathe" style={{ animationDelay: '1s' }}></div>

      <div className="max-w-7xl mx-auto z-10 grid lg:grid-cols-2 gap-10 lg:gap-14 items-center">
        {/* Left Content */}
        <div className="text-left space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-emerald-300/25 text-emerald-200 text-xs sm:text-sm font-normal"
          >
            <span className="h-2 w-2 rounded-full bg-emerald-300" />
            Available for Process Automation Projects
          </motion.div>

          <motion.p
            className="uppercase tracking-[0.24em] text-xs sm:text-sm font-medium text-slate-300/80"
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
          >
            Welcome to my world
          </motion.p>
          <motion.h1
            className="text-4xl sm:text-5xl md:text-6xl font-semibold text-white mb-4 leading-[1.1]"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            Hi, I&apos;m{' '}
            <span className="bg-gradient-to-r from-emerald-300 via-cyan-300 to-sky-300 text-transparent bg-clip-text inline-block [font-family:var(--font-space-grotesk)] font-medium">
              Amresh
            </span>{' '}
            Kumar
            <span className="block mt-1 text-slate-100 [font-family:var(--font-space-grotesk)] font-medium text-3xl sm:text-4xl md:text-5xl">
              Process Automation Engineer
            </span>
          </motion.h1>

          <motion.div
            className="text-lg sm:text-2xl text-emerald-200 font-semibold mb-4"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
          >
            Business Systems Analyst
          </motion.div>

          <motion.p
            className="text-base sm:text-lg text-slate-200/90 leading-relaxed mb-8 max-w-xl"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
          >
            Process Automation Engineer and Business Systems Analyst with 6+ years of experience building scalable automation systems. Successfully delivered 15+ applications used daily by 250+ employees, replacing manual processes with automated workflows to improve operational speed and accuracy.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45, duration: 0.8 }}
            className="grid grid-cols-2 sm:grid-cols-3 gap-3 max-w-2xl"
          >
            {['n8n', 'Zapier', 'AppSheet', 'Google AppScript', 'Power BI', 'Next.js'].map((tag) => (
              <span
                key={tag}
                className="text-center px-3 py-2 text-xs sm:text-sm font-semibold rounded-xl bg-white/10 text-slate-200 border border-white/15"
              >
                {tag}
              </span>
            ))}
          </motion.div>

          {/* Business Impact Stats */}
          <motion.div
            className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 mb-8"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
          >
            {businessImpact.map((impact, index) => (
              <motion.div
                key={index}
                whileHover={{ scale: 1.05, y: -5 }}
                className="glass-panel rounded-2xl p-4 hover:border-emerald-300/60 transition-all duration-300"
              >
                <impact.icon size={24} className="text-emerald-300 mb-2" />
                <span className="text-xs sm:text-sm font-semibold text-slate-200 block leading-tight">{impact.text}</span>
              </motion.div>
            ))}
          </motion.div>

          {/* Contact Info Compact */}
          <motion.div
            className="flex flex-wrap gap-3 mb-8"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.8, duration: 0.8 }}
          >
            {contactInfo.map((item, index) => (
              <motion.div
                key={index}
                whileHover={{ scale: 1.05 }}
                className="flex items-center space-x-2 bg-white/10 backdrop-blur-md rounded-full px-4 py-2 border border-white/15 hover:border-emerald-300/50 transition-all duration-300"
              >
                <item.icon size={16} className="text-emerald-300" />
                {item.href ? (
                  <a
                    href={item.href}
                    target={item.href.startsWith('http') ? '_blank' : undefined}
                    rel="noopener noreferrer"
                    className="text-xs sm:text-sm text-slate-200 hover:text-emerald-200 transition-colors break-all sm:break-normal sm:truncate max-w-[220px]"
                  >
                    {item.text}
                  </a>
                ) : (
                  <span className="text-xs sm:text-sm text-slate-200 break-words max-w-[220px]">{item.text}</span>
                )}
              </motion.div>
            ))}
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            className="flex flex-col sm:flex-row gap-4"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 1, duration: 0.8 }}
          >
            <a
              href="#solutions"
              className="group flex items-center justify-center px-8 py-4 bg-gradient-to-r from-emerald-400 to-sky-500 text-slate-950 rounded-full shadow-lg hover:shadow-emerald-500/50 transition-all text-base font-semibold hover:scale-105"
            >
              <Zap className="mr-2 group-hover:rotate-12 transition-transform" size={20} />
              View Solutions
            </a>

            <a
              href="#case-studies"
              className="flex items-center justify-center px-8 py-4 border-2 border-emerald-300 text-emerald-200 rounded-full hover:bg-emerald-300 hover:text-slate-950 transition-all text-base font-semibold hover:scale-105"
            >
              See Real Projects
            </a>
          </motion.div>
        </div>

        {/* Right Side - Professional Image Presentation */}
        <motion.div
          className="relative flex items-center justify-center lg:justify-end"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5, duration: 1 }}
        >
          {/* Hexagon container */}
          <div className="relative w-80 h-80 sm:w-[420px] sm:h-[420px] md:w-[480px] md:h-[480px]">
            {/* Rotating border effect */}
            <motion.div
              className="absolute inset-0 rounded-full bg-gradient-to-r from-emerald-300 via-teal-300 to-sky-400 blur-xl opacity-50"
              animate={{ rotate: 360 }}
              transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
            ></motion.div>
            
            {/* Hexagonal clip path image */}
            <motion.div
              className="absolute inset-4 overflow-hidden rounded-2xl border border-emerald-300/30 shadow-2xl shadow-emerald-500/30 bg-slate-900"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.3 }}
            >
              {/* Placeholder for your image - replace the src with your actual image */}
              <Image
                src="/images/amresh.png"
                alt="Amresh Kumar Chandravanshi"
                fill
                sizes="(max-width: 640px) 320px, (max-width: 768px) 420px, 480px"
                className="w-full h-full object-cover"
              />
              
              {/* Overlay gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/50 to-transparent"></div>

              <div className="absolute left-3 right-3 bottom-3 rounded-xl border border-emerald-300/25 bg-slate-900/55 backdrop-blur-md p-3">
                <p className="text-xs text-emerald-200">Faridabad, Haryana, India</p>
                <p className="text-sm font-semibold text-white">Process Engineer</p>
              </div>
            </motion.div>

            {/* Floating tech icons */}
            {[
              { icon: Zap, position: 'top-0 right-0', delay: 0 },
              { icon: TrendingUp, position: 'bottom-0 left-0', delay: 1 },
              { icon: Users, position: 'top-0 left-0', delay: 2 }
            ].map((item, idx) => (
              <motion.div
                key={idx}
                className={`absolute ${item.position} bg-gradient-to-br from-emerald-400 to-sky-500 p-3 rounded-full shadow-lg`}
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 2, repeat: Infinity, delay: item.delay }}
              >
                <item.icon className="text-white" size={20} />
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Scroll Down Icon */}
      <motion.div
        className="absolute bottom-6 left-1/2 transform -translate-x-1/2 text-emerald-300"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 1.5, repeat: Infinity }}
      >
        <ArrowDown size={28} />
      </motion.div>
    </section>
  )
}

export default Hero