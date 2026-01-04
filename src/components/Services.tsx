'use client'

import { motion } from 'framer-motion'
import { Code, Smartphone, Zap, Settings } from 'lucide-react'

const services = [
  {
    icon: <Code size={48} />,
    title: 'Web Development',
    description: 'Building responsive, scalable web applications with modern technologies.'
  },
  {
    icon: <Smartphone size={48} />,
    title: 'Mobile App Development',
    description: 'Creating cross-platform mobile apps for iOS and Android.'
  },
  {
    icon: <Zap size={48} />,
    title: 'API Development',
    description: 'Designing and implementing robust RESTful APIs and microservices.'
  },
  {
    icon: <Settings size={48} />,
    title: 'System Integration',
    description: 'Integrating various systems and services for seamless operations.'
  }
]

export default function Services() {
  return (
    <section id="services" className="py-20">
      <div className="container mx-auto px-4">
        <motion.h2
          className="text-3xl font-bold text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
        >
          What I Can Do
        </motion.h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              className="text-center p-6 rounded-lg bg-card shadow-lg"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <div className="text-primary mb-4 flex justify-center">
                {service.icon}
              </div>
              <h3 className="text-xl font-semibold mb-2">{service.title}</h3>
              <p className="text-muted-foreground">{service.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}