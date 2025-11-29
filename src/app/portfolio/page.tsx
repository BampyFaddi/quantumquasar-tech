'use client';

import { motion, useInView } from 'framer-motion';
import Link from 'next/link';
import { useRef } from 'react';
import Image from 'next/image';

export default function PortfolioPage() {
  const projectsRef = useRef(null);
  const projectsInView = useInView(projectsRef, { once: true, margin: '-100px' });

  // FIXED Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 60 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: "easeOut" as const
      }
    }
  };

  const fadeInUp = {
    hidden: { opacity: 0, y: 60 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: "easeOut" as const
      }
    }
  };

  const projects = [
    {
      id: 1,
      title: 'Enterprise Security System',
      description: 'A comprehensive biometric and AI-powered security solution for corporate environments with real-time threat detection and multi-factor authentication.',
      image: '/images/portfolio/business-strategy-session.jpg',
      technologies: ['React', 'Node.js', 'Python', 'TensorFlow', 'MongoDB'],
      category: 'Security',
      liveUrl: '#',
      githubUrl: '#'
    },
    {
      id: 2,
      title: 'Solar Energy Management Platform',
      description: 'A smart energy management system that optimizes solar power consumption and provides real-time monitoring for commercial installations.',
      image: '/images/products/solar-installation-africa.jpg',
      technologies: ['Next.js', 'TypeScript', 'IoT', 'Python', 'PostgreSQL'],
      category: 'Energy',
      liveUrl: '#',
      githubUrl: '#'
    },
    {
      id: 3,
      title: 'Mobile Banking Application',
      description: 'A secure and intuitive mobile banking app with biometric authentication, real-time transactions, and financial analytics.',
      image: '/images/portfolio/banking-software.jpg',
      technologies: ['React Native', 'Firebase', 'Node.js', 'Redis'],
      category: 'Finance',
      liveUrl: '#',
      githubUrl: '#'
    },
    {
      id: 4,
      title: 'E-commerce Analytics Dashboard',
      description: 'A comprehensive analytics platform for e-commerce businesses with real-time sales tracking and customer behavior insights.',
      image: '/images/portfolio/e-commerce-platform.jpg',
      technologies: ['Vue.js', 'D3.js', 'Express', 'MySQL'],
      category: 'Analytics',
      liveUrl: '#',
      githubUrl: '#'
    },
    {
      id: 5,
      title: 'Healthcare Management System',
      description: 'A HIPAA-compliant healthcare platform for patient records management, appointment scheduling, and telemedicine capabilities.',
      image: '/images/services/tech-consulting-meeting.jpg',
      technologies: ['Angular', 'Java', 'Spring Boot', 'Oracle'],
      category: 'Healthcare',
      liveUrl: '#',
      githubUrl: '#'
    },
    {
      id: 6,
      title: 'Smart Home Automation',
      description: 'An IoT-based home automation system with voice control, energy monitoring, and remote access capabilities.',
      image: '/images/products/access-control-panel.jpg',
      technologies: ['React', 'Python', 'Raspberry Pi', 'MQTT'],
      category: 'IoT',
      liveUrl: '#',
      githubUrl: '#'
    }
  ];

  const categories = ['All', 'Security', 'Energy', 'Finance', 'Analytics', 'Healthcare', 'IoT'];

  return (
    <div className="min-h-screen bg-background py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero Section */}
        <motion.div 
          className="text-center mb-20"
          initial={{ opacity: 0, y: 80 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ 
            duration: 1.2,
            ease: "easeOut"
          }}
        >
          <motion.h1 
            className="text-4xl md:text-6xl font-bold text-card-foreground mb-6"
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Our Portfolio
          </motion.h1>
          <motion.p 
            className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-4xl mx-auto"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            Showcasing our innovative projects and cutting-edge technology solutions that drive business transformation
          </motion.p>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="w-24 h-1 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full"
          />
        </motion.div>

        {/* Projects Grid */}
        <div ref={projectsRef}>
          <motion.div 
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            variants={containerVariants}
            initial="hidden"
            animate={projectsInView ? "visible" : "hidden"}
          >
            {projects.map((project) => (
              <motion.div
                key={project.id}
                variants={itemVariants}
                whileHover={{
                  y: -10,
                  transition: { duration: 0.3, ease: "easeOut" as const }
                }}
                className="bg-card rounded-2xl overflow-hidden border border-border hover:shadow-2xl transition-all duration-300 group"
              >
                <div className="relative overflow-hidden">
                  <Image 
                    src={project.image} 
                    alt={project.title}
                    width={400}
                    height={300}
                    className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-card/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="absolute top-4 right-4">
                    <span className="bg-primary text-primary-foreground px-3 py-1 rounded-full text-sm font-medium">
                      {project.category}
                    </span>
                  </div>
                </div>
                
                <div className="p-6">
                  <h3 className="text-xl font-bold text-card-foreground mb-3 group-hover:text-primary transition">
                    {project.title}
                  </h3>
                  <p className="text-muted-foreground mb-4 leading-relaxed">
                    {project.description}
                  </p>
                  
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.technologies.map((tech, index) => (
                      <span 
                        key={index}
                        className="bg-muted text-muted-foreground px-2 py-1 rounded text-xs font-medium"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  
                  <div className="flex gap-4">
                    <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                      <a 
                        href={project.liveUrl}
                        className="text-primary font-semibold hover:text-secondary transition text-sm"
                      >
                        Live Demo →
                      </a>
                    </motion.div>
                    <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                      <a 
                        href={project.githubUrl}
                        className="text-muted-foreground font-semibold hover:text-foreground transition text-sm"
                      >
                        Source Code
                      </a>
                    </motion.div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* CTA Section */}
        <motion.div 
          className="text-center mt-20 bg-gradient-to-r from-primary to-accent rounded-2xl p-12 text-primary-foreground"
          initial={{ opacity: 0, y: 60, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ 
            duration: 1,
            ease: "easeOut"
          }}
        >
          <motion.h2 
            className="text-3xl md:text-4xl font-bold mb-6"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Ready to Start Your Project?
          </motion.h2>
          <motion.p 
            className="text-xl mb-8 opacity-90 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            Let&apos;s collaborate to bring your innovative ideas to life with cutting-edge technology solutions.
          </motion.p>
          <motion.div 
            className="flex flex-col sm:flex-row gap-4 justify-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
          >
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Link 
                href="/contact"
                className="bg-background text-foreground px-8 py-4 rounded-lg font-semibold hover:bg-card transition shadow-lg block"
              >
                Start Your Project
              </Link>
            </motion.div>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <a 
                href="https://wa.me/254712345678"
                target="_blank"
                rel="noopener noreferrer"
                className="border-2 border-background text-background px-8 py-4 rounded-lg font-semibold hover:bg-background hover:text-foreground transition block"
              >
                Discuss Your Idea
              </a>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}