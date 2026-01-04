'use client'

import { motion } from 'framer-motion'
import { Github, ExternalLink } from 'lucide-react'

interface Project {
  id: number
  title: string
  description: string
  image: string
  tags: string[]
  metrics: string
  demoUrl: string
  codeUrl: string
}

const projects: Project[] = [
  {
    id: 1,
    title: 'Project One',
    description: 'A modern web application built with Next.js and TypeScript.',
    image: '/placeholder-project.jpg', // Replace with actual image
    tags: ['Next.js', 'TypeScript', 'Tailwind'],
    metrics: '50% faster load times, 10k+ users',
    demoUrl: '#',
    codeUrl: '#'
  },
  // Add more projects
]

export default function Projects() {
  return (
    <section id="projects" className="py-20 bg-muted/50">
      <div className="container mx-auto px-4">
        <motion.h2
          className="text-3xl font-bold text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
        >
          Featured Projects
        </motion.h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <motion.div
              key={project.id}
              className="bg-card rounded-lg overflow-hidden shadow-lg"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: project.id * 0.1 }}
            >
              <img src={project.image} alt={project.title} className="w-full h-48 object-cover" />
              <div className="p-6">
                <h3 className="text-xl font-semibold mb-2">{project.title}</h3>
                <p className="text-muted-foreground mb-4">{project.description}</p>
                <p className="text-sm text-primary font-medium mb-4">{project.metrics}</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag) => (
                    <span key={tag} className="bg-primary/10 text-primary px-2 py-1 rounded text-sm">
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="flex space-x-4">
                  <a href={project.demoUrl} className="flex items-center text-primary hover:underline">
                    <ExternalLink size={16} className="mr-1" />
                    Demo
                  </a>
                  <a href={project.codeUrl} className="flex items-center text-primary hover:underline">
                    <Github size={16} className="mr-1" />
                    Code
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}