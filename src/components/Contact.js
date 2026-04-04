'use client'

import { motion } from 'framer-motion'
import { Phone, Mail, MapPin, Linkedin, Send, MessageSquare } from 'lucide-react'
import { useState } from 'react'

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  })

  const contactInfo = [
    {
      icon: Phone,
      title: 'Phone',
      value: '6392838207',
      href: 'tel:6392838207',
      description: 'Call me for immediate assistance'
    },
    {
      icon: Mail,
      title: 'Email',
      value: 'amresh2537kumar@gmail.com',
      href: 'mailto:amresh2537kumar@gmail.com',
      description: 'Send me an email anytime'
    },
    {
      icon: MapPin,
      title: 'Location',
      value: 'Sector 3, Chawalaa Colony, Faridabad',
      description: 'Available for local meetings'
    },
    {
      icon: Linkedin,
      title: 'LinkedIn',
      value: 'Connect with me',
      href: 'https://linkedin.com/in/amresh-kumar-chandravanshi-a21b51141',
      description: 'Professional networking'
    }
  ]

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    // Handle form submission here
    console.log('Form submitted:', formData)
    // You can integrate with your preferred form handling service
  }

  return (
    <section id="contact" className="section-padding bg-gradient-to-b from-slate-900 to-slate-950 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-emerald-300 to-sky-300 bg-clip-text text-transparent">
            Get In Touch
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-emerald-300 to-sky-300 mx-auto mb-8"></div>
          <p className="text-base sm:text-lg text-slate-300 max-w-3xl mx-auto">
            Ready to transform your business processes? Lets discuss how I can help you 
            automate workflows, analyze data, and build custom solutions for your needs.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div>
              <h3 className="text-2xl font-bold text-white mb-6">Lets Start a Conversation</h3>
              <p className="text-slate-300 mb-8">
                I am always excited to work on new projects and help businesses optimize their 
                operations. Whether you need automation solutions, data analysis, or custom 
                application development, I am here to help.
              </p>
            </div>

            <div className="space-y-4 sm:space-y-6">
              {contactInfo.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="glass-panel flex items-start space-x-4 p-4 rounded-xl border border-emerald-200/20"
                >
                  <div className="bg-gradient-to-r from-emerald-400 to-sky-500 w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0">
                    <item.icon size={20} className="text-white" />
                  </div>
                  <div className="flex-1">
                    <h4 className="text-lg font-semibold text-white mb-1">{item.title}</h4>
                    {item.href ? (
                      <a
                        href={item.href}
                        target={item.href.startsWith('http') ? '_blank' : undefined}
                        rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                        className="text-emerald-300 hover:text-emerald-200 font-medium block mb-1 break-all"
                      >
                        {item.value}
                      </a>
                    ) : (
                      <p className="text-slate-200 font-medium mb-1">{item.value}</p>
                    )}
                    <p className="text-sm text-slate-400">{item.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Soft Skills */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="glass-panel rounded-xl p-6 border border-emerald-200/20"
            >
              <h4 className="text-lg font-semibold text-white mb-4">Why Work With Me?</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                {[
                  'Clear Communicator',
                  'Client-Centric Problem Solver',
                  'High Sense of Ownership',
                  'Creative with Attention to Detail'
                ].map((skill, index) => (
                  <div key={index} className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-gradient-to-r from-emerald-300 to-sky-300 rounded-full"></div>
                    <span className="text-sm text-slate-300">{skill}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="glass-panel rounded-xl p-5 sm:p-8 border border-emerald-200/20"
          >
            <div className="flex items-center space-x-3 mb-6">
              <MessageSquare className="text-emerald-300" size={24} />
              <h3 className="text-2xl font-bold text-white">Send Message</h3>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-slate-200 mb-2">
                    Full Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 border border-slate-600 bg-slate-900/70 text-slate-100 rounded-lg focus:ring-2 focus:ring-emerald-300 focus:border-transparent transition-all"
                    placeholder="Your full name"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-slate-200 mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 border border-slate-600 bg-slate-900/70 text-slate-100 rounded-lg focus:ring-2 focus:ring-emerald-300 focus:border-transparent transition-all"
                    placeholder="your.email@example.com"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="subject" className="block text-sm font-medium text-slate-200 mb-2">
                  Subject
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 border border-slate-600 bg-slate-900/70 text-slate-100 rounded-lg focus:ring-2 focus:ring-emerald-300 focus:border-transparent transition-all"
                  placeholder="Whats this about?"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-slate-200 mb-2">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  required
                  rows={6}
                  className="w-full px-4 py-3 border border-slate-600 bg-slate-900/70 text-slate-100 rounded-lg focus:ring-2 focus:ring-emerald-300 focus:border-transparent transition-all resize-none"
                                   placeholder="Tell me about your project or how I can help you..."
                />
              </div>

              <motion.button
                type="submit"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full bg-gradient-to-r from-emerald-400 to-sky-500 text-slate-950 py-3 px-6 rounded-lg font-semibold flex items-center justify-center space-x-2 hover:shadow-lg transition-all"
              >
                <Send size={20} />
                <span>Send Message</span>
              </motion.button>
            </form>

            <div className="mt-6 p-4 bg-emerald-300/10 border border-emerald-200/20 rounded-lg">
              <p className="text-sm text-emerald-100">
                <strong>Quick Response:</strong> I typically respond to messages within 24 hours. 
                For urgent matters, please call me directly.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default Contact
