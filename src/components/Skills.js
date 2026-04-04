'use client'

import { motion } from 'framer-motion'
import { Workflow, Layers, BarChart3, Code, Database, Shield } from 'lucide-react'

const Skills = () => {
  const skillCategories = [
    {
      icon: Workflow,
      title: 'Process Automation',
      skills: [
        { name: 'Business Process Design', level: 94 },
        { name: 'Workflow Optimization', level: 92 },
        { name: 'n8n', level: 90 },
        { name: 'Zapier', level: 86 },
        { name: 'WhatsApp API Integration', level: 88 }
      ]
    },
    {
      icon: Layers,
      title: 'Business Systems Analysis',
      skills: [
        { name: 'Requirements Gathering', level: 93 },
        { name: 'Solution Architecture', level: 90 },
        { name: 'MIS & Dashboard Design', level: 92 },
        { name: 'User Access Management', level: 88 },
        { name: 'Security Filters', level: 86 }
      ]
    },
    {
      icon: BarChart3,
      title: 'Platforms & Reporting Tools',
      skills: [
        { name: 'AppSheet', level: 94 },
        { name: 'Google Workspace + AppScript', level: 95 },
        { name: 'Advanced Excel', level: 92 },
        { name: 'Power BI', level: 85 },
        { name: 'Looker Studio', level: 87 }
      ]
    },
    {
      icon: Code,
      title: 'Web Development',
      skills: [
        { name: 'Next.js', level: 88 },
        { name: 'React.js', level: 86 },
        { name: 'Node.js', level: 84 },
        { name: 'JavaScript', level: 90 },
        { name: 'Tailwind CSS', level: 87 }
      ]
    },
    {
      icon: Database,
      title: 'Database & Backend',
      skills: [
        { name: 'MongoDB', level: 85 },
        { name: 'SQL', level: 82 },
        { name: 'REST APIs', level: 90 },
        { name: 'Cloud Architecture', level: 84 },
        { name: 'Integration Architecture', level: 88 }
      ]
    },
    {
      icon: Shield,
      title: 'Data Management',
      skills: [
        { name: 'Real-time Inventory Tracking', level: 91 },
        { name: 'Sales Order Automation', level: 90 },
        { name: 'MIS Reporting', level: 92 },
        { name: 'RTO Management', level: 84 },
        { name: 'Dashboard Creation', level: 90 }
      ]
    }
  ]

  return (
    <section id="skills" className="section-padding bg-white">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Technical Skills
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto mb-8"></div>
        </motion.div>

        {/* Skill Categories */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {skillCategories.map((category, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-xl p-6 hover:shadow-lg transition-all"
            >
              <div className="bg-gradient-to-r from-blue-600 to-purple-600 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                <category.icon size={24} className="text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-6">{category.title}</h3>
              <div className="space-y-4">
                {category.skills.map((skill, idx) => (
                  <div key={idx} className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-medium text-gray-700">{skill.name}</span>
                      <span className="text-xs text-gray-500">{skill.level}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        transition={{ duration: 1, delay: idx * 0.1 }}
                        viewport={{ once: true }}
                        className="bg-gradient-to-r from-blue-500 to-purple-500 h-2 rounded-full"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Skills