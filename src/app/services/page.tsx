'use client';

import { motion, useInView } from 'framer-motion';
import Link from 'next/link';
import { useRef, useState } from 'react';
import ServiceModal from '@/components/services/ServiceModal';
import ROICalculator from '@/components/calculators/ROICalculator';

export default function ServicesPage() {
  const servicesRef = useRef(null);
  const servicesInView = useInView(servicesRef, { once: true, margin: '-100px' });
  const [selectedService, setSelectedService] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Animation variants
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

  const handleServiceClick = (service: any) => {
    setSelectedService(service);
    setIsModalOpen(true);
  };

  const services = [
  {
  id: 'software-engineering',
  icon: '🚀',
  title: 'Enterprise Software Engineering',
  description: 'Full-stack applications, microservices architecture, cloud-native solutions, and digital transformation for global businesses.',
  features: ['Custom Web Applications', 'Microservices Architecture', 'Cloud-Native Solutions', 'API Development', 'System Integration'],
  price: 'From $5,000',  
  duration: '4-12 weeks',
  image: '/images/services/software-development.jpg'
},
{
  id: 'mobile-development',
  icon: '📱',
  title: 'Cross-Platform Mobile Solutions',
  description: 'Native-feel mobile applications for iOS & Android using React Native, Flutter, and cutting-edge mobile technologies.',
  features: ['iOS & Android Apps', 'React Native/Flutter', 'UI/UX Design', 'App Store Deployment', 'Performance Optimization'],
  price: 'From $3,500',  
  duration: '6-10 weeks',
  image: '/images/services/african-mobile-developer.jpg'
},
{
  id: 'api-architecture',
  icon: '🔗',
  title: 'API Architecture & Integration',
  description: 'RESTful APIs, GraphQL endpoints, third-party integrations, and seamless system connectivity for enterprise ecosystems.',
  features: ['RESTful APIs', 'GraphQL', 'Third-party Integration', 'API Documentation', 'Security & Authentication'],
  price: 'From $2,000',  
  duration: '3-6 weeks',
  image: '/images/services/api-integration.jpg'
},
{
  id: 'biometric-security',
  icon: '🔒',
  title: 'Advanced Biometric Security',
  description: 'Enterprise-grade fingerprint, facial recognition, and multi-factor authentication systems for maximum security infrastructure.',
  features: ['Fingerprint Recognition', 'Facial Recognition', 'Multi-factor Auth', 'Access Control Systems', 'Security Audits'],
  price: 'From $4,000',  
  duration: '8-16 weeks',
  image: '/images/services/african-tech-team.jpg'
},
{
  id: 'smart-surveillance',
  icon: '👁️',
  title: 'AI-Powered Surveillance Systems',
  description: 'Intelligent CCTV networks with real-time analytics, threat detection, and remote monitoring capabilities.',
  features: ['AI Threat Detection', 'Real-time Analytics', 'Remote Monitoring', 'Smart Alerts', 'Cloud Storage'],
  price: 'From $2,500',  
  duration: '4-8 weeks',
  image: '/images/products/cctv-control-room.jpg'
},
{
  id: 'solar-energy',
  icon: '☀️',
  title: 'Commercial Solar Solutions',
  description: 'End-to-end solar energy systems with smart grid integration, battery storage, and energy management platforms.',
  features: ['Solar Panel Installation', 'Battery Storage', 'Energy Management', 'Smart Grid Integration', 'Maintenance'],
  price: 'Custom Quote',  
  duration: '2-4 weeks',
  image: '/images/products/solar-installation-africa.jpg'
},
{
  id: 'network-infrastructure',
  icon: '🌐',
  title: 'Enterprise Network Infrastructure',
  description: 'Scalable networking solutions, structured cabling, Wi-Fi optimization, and cloud connectivity for modern businesses.',
  features: ['Network Design', 'Structured Cabling', 'Wi-Fi Optimization', 'Security Setup', 'Cloud Connectivity'],
  price: 'From $1,800',  
  duration: '3-5 weeks',
  image: '/images/services/network-setup.jpg'
},
{
  id: 'system-architecture',
  icon: '🏗️',
  title: 'System Architecture Consulting',
  description: 'Technical leadership in cloud infrastructure, scalability planning, and digital transformation strategy for growth-focused companies.',
  features: ['Cloud Architecture', 'Scalability Planning', 'Technical Strategy', 'Performance Optimization', 'Team Mentoring'],
  price: '$150/hour',  
  duration: 'Ongoing',
  image: '/images/services/cloud-architecture.jpg'
}
  ];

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
            Our Services
          </motion.h1>
          <motion.p 
            className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-4xl mx-auto"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            Comprehensive technology solutions tailored to drive your business growth and digital transformation
          </motion.p>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="w-24 h-1 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full"
          />
        </motion.div>

        {/* Services Grid */}
        <div ref={servicesRef}>
          <motion.div 
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            variants={containerVariants}
            initial="hidden"
            animate={servicesInView ? "visible" : "hidden"}
          >
            {services.map((service) => (
              <motion.div
                key={service.id}
                variants={itemVariants}
                whileHover={{
                  y: -8,
                  scale: 1.02,
                  transition: { duration: 0.3, ease: "easeOut" as const }
                }}
                className="bg-card rounded-2xl overflow-hidden border border-border hover:shadow-2xl transition-all duration-300 group cursor-pointer"
                onClick={() => handleServiceClick(service)}
              >
                {/* Image Section - ADDED */}
                <div className="relative overflow-hidden">
                  <img 
                    src={service.image} 
                    alt={service.title}
                    className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-card/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <motion.div 
                    className="text-4xl absolute top-4 left-4"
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
                  <h3 className="text-xl font-bold text-card-foreground mb-4 group-hover:text-primary transition">
                    {service.title}
                  </h3>
                  
                  <p className="text-muted-foreground mb-4 leading-relaxed">
                    {service.description}
                  </p>
                  
                  <div className="space-y-2 mb-4">
                    {service.features.slice(0, 3).map((feature, index) => (
                      <div key={index} className="flex items-center text-sm text-muted-foreground">
                        <div className="w-2 h-2 bg-primary rounded-full mr-3" />
                        {feature}
                      </div>
                    ))}
                    {service.features.length > 3 && (
                      <div className="text-sm text-primary font-semibold">
                        +{service.features.length - 3} more features
                      </div>
                    )}
                  </div>
                  
                  <div className="flex items-center justify-between pt-4 border-t border-border">
                    <div>
                      <div className="text-lg font-bold text-card-foreground">
                        {service.price}
                      </div>
                      <div className="text-sm text-muted-foreground">
                        {service.duration}
                      </div>
                    </div>
                    <motion.div
                      whileHover={{ x: 5 }}
                      transition={{ duration: 0.2 }}
                    >
                      <button className="text-primary font-semibold hover:text-secondary transition">
                        Learn more →
                      </button>
                    </motion.div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* ROI Calculator Section */}
        <motion.div 
          className="mb-16"
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-card-foreground mb-4">
              Calculate Your ROI
            </h2>
            <p className="text-muted-foreground text-lg">
              See how our solutions can impact your bottom line
            </p>
          </div>
          <ROICalculator />
        </motion.div>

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
            Ready to Transform Your Business?
          </motion.h2>
          <motion.p 
            className="text-xl mb-8 opacity-90 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            Let&apos;s discuss your project requirements and create a customized solution that drives your business forward.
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
                Get Custom Quote
              </Link>
            </motion.div>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <a 
                href="https://wa.me/254712345678"
                target="_blank"
                rel="noopener noreferrer"
                className="border-2 border-background text-background px-8 py-4 rounded-lg font-semibold hover:bg-background hover:text-foreground transition block"
              >
                Free Consultation
              </a>
            </motion.div>
          </motion.div>
        </motion.div>

        {/* Service Modal */}
        <ServiceModal 
          service={selectedService}
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
        />
      </div>
    </div>
  );
}