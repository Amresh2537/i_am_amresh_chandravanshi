'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Menu, X, Sparkles } from 'lucide-react'

const Header = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }

    window.addEventListener('scroll', handleScroll)

    return () => {
      window.removeEventListener('scroll', handleScroll)
    }
  }, [])

  const navItems = [
    { name: 'Home', href: '#home' },
    { name: 'Solutions', href: '#solutions' },
    { name: 'Case Studies', href: '#case-studies' },
    { name: 'Experience', href: '#experience' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Contact', href: '#contact' }
  ]

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 w-full z-50 transition-all duration-500 ${
        scrolled 
          ? 'bg-slate-950/85 backdrop-blur-xl shadow-xl shadow-emerald-500/10 border-b border-emerald-200/10' 
          : 'bg-transparent'
      }`}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          {/* Logo */}
          <motion.a
            href="#home"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center space-x-2 group"
          >
            <motion.div
              animate={{ rotate: [0, 10, -10, 0] }}
              transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
              className="relative"
            >
              <Sparkles className="text-emerald-300 w-6 h-6" />
              <motion.div
                className="absolute inset-0 bg-emerald-300/20 rounded-full blur-md"
                animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0.8, 0.5] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
            </motion.div>
            <span className="text-xl sm:text-2xl font-black bg-gradient-to-r from-emerald-300 via-teal-200 to-sky-300 bg-clip-text text-transparent">
              Amresh Kumar
            </span>
          </motion.a>

          {/* Desktop Navigation */}
          <div className="hidden xl:flex items-center space-x-1">
            {navItems.map((item, index) => (
              <motion.a
                key={item.name}
                href={item.href}
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="relative px-3 py-2 text-sm font-medium text-slate-200/90 hover:text-emerald-200 transition-colors duration-300 group"
              >
                {item.name}
                <motion.span
                  className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-emerald-300 to-sky-300 group-hover:w-full transition-all duration-300"
                />
              </motion.a>
            ))}
            
            {/* CTA Button */}
            <motion.a
              href="#contact"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="ml-3 px-5 py-2.5 bg-gradient-to-r from-emerald-400 to-sky-500 text-slate-950 rounded-full font-semibold text-sm shadow-lg shadow-emerald-500/25 hover:shadow-emerald-500/40 transition-all duration-300"
            >
              Get Started
            </motion.a>
          </div>

          {/* Mobile Menu Toggle Button */}
          <motion.button
            whileTap={{ scale: 0.9 }}
            className="xl:hidden p-2 rounded-lg bg-white/10 hover:bg-white/20 border border-emerald-200/30 focus:outline-none focus:ring-2 focus:ring-emerald-300/50"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            {isOpen ? (
              <X size={24} className="text-emerald-200" />
            ) : (
              <Menu size={24} className="text-emerald-200" />
            )}
          </motion.button>
        </div>

        {/* Mobile Navigation Panel */}
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ 
              type: 'spring',
              stiffness: 300,
              damping: 30
            }}
            className="xl:hidden bg-slate-950/95 backdrop-blur-lg rounded-2xl shadow-2xl mt-2 mb-4 overflow-hidden border border-emerald-200/20"
          >
            <div className="py-3 space-y-1">
              {navItems.map((item, index) => (
                <motion.a
                  key={item.name}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  whileTap={{ scale: 0.98 }}
                  className="block px-6 py-3 text-base text-slate-200 hover:text-emerald-200 hover:bg-white/5 transition-all duration-200 border-l-4 border-transparent hover:border-emerald-300"
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ 
                    type: 'spring',
                    stiffness: 300,
                    delay: 0.05 * index
                  }}
                >
                  {item.name}
                </motion.a>
              ))}
              
              {/* Mobile CTA */}
              <motion.a
                href="#contact"
                onClick={() => setIsOpen(false)}
                whileTap={{ scale: 0.98 }}
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ 
                  type: 'spring',
                  stiffness: 300,
                  delay: 0.05 * navItems.length
                }}
                className="block mx-6 mt-4 px-6 py-3 bg-gradient-to-r from-emerald-400 to-sky-500 text-slate-950 rounded-full font-semibold text-center shadow-lg shadow-emerald-500/30"
              >
                Get Started
              </motion.a>
            </div>
          </motion.div>
        )}
      </nav>
    </motion.header>
  )
}

export default Header