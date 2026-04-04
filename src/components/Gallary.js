'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'

const images = [
  {
    src: "/images/gallery/img-06.jpeg",
    alt: "Dashboard sample",
    orientation: "horizontal",
  },
  {
    src: "/images/gallery/img-07.jpeg",
    alt: "Google Sheet automation",
    orientation: "horizontal",
  },
  {
    src: "/images/gallery/img-08.jpeg",
    alt: "Looker Studio visualization",
    orientation: "horizontal",
  },
  {
    src: "/images/gallery/img-09.jpeg",
    alt: "Process management",
    orientation: "horizontal",
  },
  {
    src: "/images/gallery/img-10.jpeg",
    alt: "App Script automation",
    orientation: "horizontal",
  },
  {
    src: "/images/gallery/img-11.jpeg",
    alt: "App Script automation",
    orientation: "horizontal",
  },
  {
    src: "/images/gallery/img-02.jpg",
    alt: "App Script automation",
    orientation: "horizontal",
  },
]

const Gallery = () => {
  return (
    <section id="gallery" className="section-padding bg-gradient-to-b from-slate-900 to-slate-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-3xl sm:text-5xl font-bold text-center text-white mb-3"
        >
          Product Snapshots
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="text-center text-slate-300 max-w-2xl mx-auto mb-10"
        >
          A quick look at dashboards, automation flows, and business tools shipped for real teams.
        </motion.p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {images.map((image, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: index * 0.05 }}
              whileHover={{ scale: 1.02, y: -4 }}
              whileTap={{ scale: 0.98 }}
              className="glass-panel rounded-2xl overflow-hidden"
            >
              <Image
                src={image.src}
                alt={image.alt}
                width={600}
                height={400}
                className="w-full h-56 sm:h-64 object-cover"
                priority={index === 0}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Gallery
