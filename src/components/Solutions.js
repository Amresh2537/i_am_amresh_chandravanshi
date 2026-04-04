'use client'

import { motion } from 'framer-motion'
import { Target, Clock, Users, TrendingUp, Zap, BarChart3, Database } from 'lucide-react'

const Solutions = () => {
  const problems = [
    {
      icon: Clock,
      problem: "Time-Consuming Manual Processes",
      description: "Employees spending hours on repetitive data entry and reporting",
      solution: "Automated workflow systems that complete tasks in minutes",
      result: "Saves 15-20 hours per week per employee"
    },
    {
      icon: Users,
      problem: "Human Error in Critical Operations",
      description: "Mistakes in order processing, inventory management, and customer data",
      solution: "Error-proof automation with validation checks",
      result: "Reduces errors by 95% and improves accuracy"
    },
    {
      icon: TrendingUp,
      problem: "Inefficient Sales & Marketing",
      description: "Manual lead follow-ups, missed opportunities, inconsistent communication",
      solution: "Automated CRM and WhatsApp messaging systems",
      result: "3x increase in lead conversion rates"
    },
    {
      icon: Database,
      problem: "Poor Data Visibility",
      description: "Scattered data across multiple platforms, no real-time insights",
      solution: "Centralized dashboards with live reporting",
      result: "Instant decision-making with accurate data"
    }
  ]

  const process = [
    {
      step: "01",
      title: "Understand Your Pain Points",
      description: "Deep dive into your current processes to identify bottlenecks and inefficiencies",
      icon: Target
    },
    {
      step: "02",
      title: "Design Custom Solution",
      description: "Create tailored automation strategy that fits your specific business needs",
      icon: Zap
    },
    {
      step: "03",
      title: "Develop & Implement",
      description: "Build and deploy the automation system with minimal disruption to your operations",
      icon: BarChart3
    },
    {
      step: "04",
      title: "Train & Support",
      description: "Ensure your team can effectively use the new system with ongoing support",
      icon: Users
    }
  ]

  return (
    <section id="solutions" className="section-padding bg-gradient-to-b from-slate-900 to-slate-950 relative overflow-hidden">
      <div className="absolute -top-20 -right-20 w-64 h-64 bg-emerald-400/20 rounded-full blur-3xl breathe"></div>
      <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-sky-400/20 rounded-full blur-3xl breathe" style={{ animationDelay: '1.2s' }}></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-emerald-300 to-sky-300 bg-clip-text text-transparent">
            From Manual Chaos to Automated Efficiency
          </h2>
          <div className="w-24 h-1.5 bg-gradient-to-r from-emerald-300 to-sky-300 mx-auto mb-6 rounded-full"></div>
          <p className="text-base sm:text-xl text-slate-300 max-w-3xl mx-auto">
            I solve the exact problems that drain your time, money, and team morale
          </p>
        </motion.div>

        {/* Problems & Solutions */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 mb-16">
          {problems.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -5 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="glass-panel rounded-xl p-5 sm:p-6 border border-emerald-200/20 transition-all"
            >
              <div className="flex items-start space-x-4 mb-4">
                <div className="bg-rose-400/15 w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0 border border-rose-200/20">
                  <item.icon size={24} className="text-rose-300" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white mb-2">{item.problem}</h3>
                  <p className="text-slate-300 text-sm">{item.description}</p>
                </div>
              </div>
              
              <div className="bg-emerald-300/10 rounded-lg p-4 border border-emerald-200/20">
                <div className="flex items-center space-x-2 mb-2">
                  <Zap size={16} className="text-emerald-300" />
                  <span className="text-sm font-semibold text-emerald-200">Our Solution</span>
                </div>
                <p className="text-slate-200 text-sm mb-3">{item.solution}</p>
                <div className="bg-slate-950/40 rounded px-3 py-2 border border-emerald-200/20">
                  <span className="text-emerald-200 font-semibold text-sm">✓ {item.result}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Process */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h3 className="text-2xl sm:text-3xl font-bold text-center text-white mb-12">How We Transform Your Business</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {process.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="glass-panel rounded-xl p-6 text-center border border-emerald-200/20 transition-all"
              >
                <div className="bg-gradient-to-r from-emerald-400 to-sky-500 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-slate-950 font-bold text-xl">
                  {step.step}
                </div>
                <div className="w-12 h-12 bg-emerald-300/10 rounded-lg flex items-center justify-center mx-auto mb-4 border border-emerald-200/20">
                  <step.icon size={24} className="text-emerald-300" />
                </div>
                <h4 className="text-lg font-bold text-white mb-3">{step.title}</h4>
                <p className="text-slate-300 text-sm">{step.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Solutions