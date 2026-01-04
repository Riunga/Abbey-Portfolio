'use client'

import { motion } from 'framer-motion'
import { Mail, Github, Linkedin, Download } from 'lucide-react'

export default function Contact() {
  return (
    <section id="contact" className="py-20">
      <div className="container mx-auto px-4">
        <motion.h2
          className="text-3xl font-bold text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
        >
          Let&apos;s Work Together
        </motion.h2>

        <div className="max-w-2xl mx-auto text-center">
          <p className="text-lg text-muted-foreground mb-8">
            Ready to bring your ideas to life? Let&apos;s discuss your project.
          </p>

          <div className="flex justify-center space-x-6 mb-8">
            <a href="mailto:your.email@example.com" className="flex items-center text-primary hover:underline">
              <Mail size={20} className="mr-2" />
              Email
            </a>
            <a href="#" className="flex items-center text-primary hover:underline">
              <Github size={20} className="mr-2" />
              GitHub
            </a>
            <a href="#" className="flex items-center text-primary hover:underline">
              <Linkedin size={20} className="mr-2" />
              LinkedIn
            </a>
          </div>

          <a
            href="/resume.pdf" // Replace with actual resume path
            className="inline-flex items-center bg-primary text-primary-foreground px-6 py-3 rounded-lg hover:bg-primary/90 transition-colors"
          >
            <Download size={20} className="mr-2" />
            Download Resume
          </a>
        </div>
      </div>
    </section>
  )
}