'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import AnimatedBackground from '@/components/ui/AnimatedBackground';

export default function Home() {
  // Animation variants - FIXED
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: "easeOut" as const
      }
    }
  };

  const serviceVariants = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.6,
        ease: "easeOut" as const
      }
    }
  };

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Animated Background */}
      <AnimatedBackground />
      
      {/* Hero Section */}
      <section className="relative py-32 px-4 text-center z-10">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="max-w-6xl mx-auto"
        >
          <motion.h1 
            variants={itemVariants}
            className="text-6xl md:text-8xl font-bold mb-6 bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent"
          >
            QuantumQuasar
          </motion.h1>
          
          <motion.p 
            variants={itemVariants}
            className="text-2xl md:text-3xl text-foreground/80 mb-8 font-light"
          >
            Global Technology Solutions &amp; Digital Innovation
          </motion.p>
          
          <motion.p 
            variants={itemVariants}
            className="text-lg md:text-xl text-muted-foreground mb-12 max-w-3xl mx-auto leading-relaxed"
          >
            Enterprise software engineering, advanced biometric security, AI-powered surveillance, 
            commercial solar solutions, and cutting-edge digital infrastructure for global businesses.
          </motion.p>
          
          <motion.div 
            variants={itemVariants}
            className="flex flex-col sm:flex-row gap-6 justify-center"
          >
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Link 
                href="/services" 
                className="inline-block bg-gradient-to-r from-primary to-accent text-primary-foreground px-10 py-5 rounded-2xl font-semibold text-lg hover:shadow-2xl transition-all duration-300 shadow-lg"
              >
                Explore Our Services
              </Link>
            </motion.div>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Link 
                href="/products" 
                className="inline-block border-2 border-secondary text-secondary px-10 py-5 rounded-2xl font-semibold text-lg hover:bg-secondary hover:text-secondary-foreground transition-all duration-300"
              >
                View Products
              </Link>
            </motion.div>
          </motion.div>
        </motion.div>
      </section>

      {/* Services Preview */}
      <section className="relative py-24 bg-card/50 backdrop-blur-sm z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h2 
            className="text-4xl md:text-5xl font-bold text-center mb-16 text-card-foreground"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            Enterprise-Grade Solutions
          </motion.h2>
          
          <motion.div 
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
          >
            {services.map((service, index) => (
              <motion.div
                key={index}
                variants={serviceVariants}
                whileHover={{ 
                  y: -8,
                  scale: 1.02,
                  transition: { duration: 0.3 }
                }}
                className="bg-card border border-border rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 group cursor-pointer"
              >
                {/* Fixed Image Section */}
                <div className="relative h-40 overflow-hidden">
                  <img 
                    src={service.image} 
                    alt={service.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-b from-transparent to-card/40" />
                  <motion.div 
                    className="text-3xl absolute top-3 right-3 bg-card/80 rounded-full p-2"
                    whileHover={{ 
                      rotate: [0, -5, 5, 0],
                      transition: { duration: 0.5 }
                    }}
                  >
                    {service.icon}
                  </motion.div>
                </div>
                
                {/* Content Section */}
                <div className="p-6">
                  <h3 className="text-lg font-semibold text-card-foreground mb-3 group-hover:text-primary transition line-clamp-2">
                    {service.title}
                  </h3>
                  
                  <p className="text-muted-foreground mb-4 leading-relaxed text-sm line-clamp-3">
                    {service.description}
                  </p>
                  
                  <motion.div
                    whileHover={{ x: 3 }}
                    transition={{ duration: 0.2 }}
                  >
                    <Link 
                      href={`/services#${service.id}`}
                      className="text-primary font-semibold hover:text-secondary transition inline-flex items-center text-sm"
                    >
                      Learn more →
                    </Link>
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <motion.section 
        className="relative py-24 bg-gradient-to-r from-primary to-accent text-primary-foreground z-10"
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <div className="max-w-4xl mx-auto text-center px-4">
          <h2 className="text-4xl md:text-5xl font-bold mb-8">
            Ready for Digital Transformation?
          </h2>
          <p className="text-xl mb-12 opacity-90 max-w-2xl mx-auto leading-relaxed">
            Partner with us for enterprise-grade technology solutions that drive growth and innovation.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Link 
                href="/contact" 
                className="inline-block bg-background text-foreground px-10 py-5 rounded-2xl font-semibold text-lg hover:bg-card transition shadow-lg"
              >
                Request Enterprise Quote
              </Link>
            </motion.div>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <a 
                href="https://wa.me/254712345678" 
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block border-2 border-background text-background px-10 py-5 rounded-2xl font-semibold text-lg hover:bg-background hover:text-foreground transition"
              >
                Executive Consultation
              </a>
            </motion.div>
          </div>
        </div>
      </motion.section>
    </div>
  );
}

const services = [
  {
    id: 'software-engineering',
    icon: '🚀',
    title: 'Enterprise Software Engineering',
    description: 'Full-stack applications, microservices architecture, cloud-native solutions, and digital transformation for global businesses.',
    image: '/images/services/software-development.jpg'
  },
  {
    id: 'mobile-development',
    icon: '📱',
    title: 'Cross-Platform Mobile Solutions',
    description: 'Native-feel mobile applications for iOS & Android using React Native, Flutter, and cutting-edge mobile technologies.',
    image: '/images/services/african-mobile-developer.jpg'
  },
  {
    id: 'api-architecture',
    icon: '🔗',
    title: 'API Architecture & Integration',
    description: 'RESTful APIs, GraphQL endpoints, third-party integrations, and seamless system connectivity for enterprise ecosystems.',
    image: '/images/services/tech-consulting-meeting.jpg'
  },
  {
    id: 'biometric-security',
    icon: '🔒',
    title: 'Advanced Biometric Security',
    description: 'Enterprise-grade fingerprint, facial recognition, and multi-factor authentication systems for maximum security infrastructure.',
    image: '/images/services/african-tech-team.jpg'
  },
  {
    id: 'smart-surveillance',
    icon: '👁️',
    title: 'AI-Powered Surveillance Systems',
    description: 'Intelligent CCTV networks with real-time analytics, threat detection, and remote monitoring capabilities.',
    image: '/images/products/cctv-control-room.jpg'
  },
  {
    id: 'solar-energy',
    icon: '☀️',
    title: 'Commercial Solar Solutions',
    description: 'End-to-end solar energy systems with smart grid integration, battery storage, and energy management platforms.',
    image: '/images/products/solar-installation-africa.jpg'
  },
  {
    id: 'network-infrastructure',
    icon: '🌐',
    title: 'Enterprise Network Infrastructure',
    description: 'Scalable networking solutions, structured cabling, Wi-Fi optimization, and cloud connectivity for modern businesses.',
    image: '/images/products/access-control-panel.jpg'
  },
  {
    id: 'system-architecture',
    icon: '🏗️',
    title: 'System Architecture Consulting',
    description: 'Technical leadership in cloud infrastructure, scalability planning, and digital transformation strategy for growth-focused companies.',
    image: '/images/services/tech-consulting-meeting.jpg'
  }
];