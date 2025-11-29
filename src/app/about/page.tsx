'use client';

import { motion, useInView } from 'framer-motion';
import Link from 'next/link';
import { useRef } from 'react';

export default function AboutPage() {
  const missionRef = useRef(null);
  const statsRef = useRef(null);
  const skillsRef = useRef(null);
  const valuesRef = useRef(null);
  const whyChooseRef = useRef(null);
  const teamRef = useRef(null);

  const missionInView = useInView(missionRef, { once: true, margin: '-100px' });
  const statsInView = useInView(statsRef, { once: true, margin: '-50px' });
  const skillsInView = useInView(skillsRef, { once: true, margin: '-100px' });
  const valuesInView = useInView(valuesRef, { once: true, margin: '-100px' });
  const whyChooseInView = useInView(whyChooseRef, { once: true, margin: '-100px' });
  const teamInView = useInView(teamRef, { once: true, margin: '-100px' });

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

  const slideInLeft = {
    hidden: { opacity: 0, x: -80 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.8,
        ease: "easeOut" as const
      }
    }
  };

  const slideInRight = {
    hidden: { opacity: 0, x: 80 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.8,
        ease: "easeOut" as const
      }
    }
  };

  const stats = [
    { number: '50+', label: 'Projects Completed' },
    { number: '5+', label: 'Years Experience' },
    { number: '100%', label: 'Client Satisfaction' },
    { number: '24/7', label: 'Support Available' }
  ];

  const skills = [
    { name: 'Frontend Development', level: 95 },
    { name: 'Backend Development', level: 90 },
    { name: 'Mobile Development', level: 85 },
    { name: 'UI/UX Design', level: 88 },
    { name: 'DevOps & Cloud', level: 82 },
    { name: 'Security Systems', level: 87 }
  ];

  const values = [
    {
      icon: '🚀',
      title: 'Innovation',
      description: 'Staying ahead of technology trends to deliver cutting-edge solutions.'
    },
    {
      icon: '💎',
      title: 'Quality',
      description: 'Commitment to excellence in every line of code and every solution delivered.'
    },
    {
      icon: '🤝',
      title: 'Partnership',
      description: 'Building long-term relationships based on trust and mutual success.'
    },
    {
      icon: '⚡',
      title: 'Efficiency',
      description: 'Delivering robust solutions faster without compromising on quality.'
    }
  ];

  const teamMembers = [
  {
    name: 'Geoffrey Mutisya',
    role: 'CEO & Founder',
    image: '/images/team/ceo-geoffrey-mutisya.jpg', 
    description: 'Visionary leader with 8+ years in tech entrepreneurship and digital transformation.'
  },
  {
    name: 'David Kimani',
    role: 'CTO',
    image: '/images/team/cto-african-tech.jpg', 
    description: 'Technical architect specializing in scalable systems and emerging technologies.'
  },
  {
    name: 'Sarah Mwende',
    role: 'Lead Developer', 
    image: '/images/team/lead-developer-african.jpg', 
    description: 'Full-stack developer expert in React, Node.js, and cloud infrastructure.'
  }
];

  return (
    <div className="min-h-screen bg-background py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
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
            About QuantumQuasar
          </motion.h1>
          <motion.p 
            className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-4xl mx-auto"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            Pioneering the future of technology with innovative solutions and unwavering commitment to excellence
          </motion.p>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="w-24 h-1 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full"
          />
        </motion.div>

        <div ref={missionRef} className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
          <motion.div 
            variants={slideInLeft}
            initial="hidden"
            animate={missionInView ? "visible" : "hidden"}
            className="space-y-6"
          >
            <motion.h2 
              className="text-3xl font-bold text-card-foreground"
              variants={fadeInUp}
            >
              Our Mission
            </motion.h2>
            <motion.p 
              className="text-lg text-muted-foreground leading-relaxed"
              variants={fadeInUp}
            >
              At QuantumQuasar Tech, we bridge the gap between cutting-edge technology and real-world business needs. 
              Our mission is to empower businesses with innovative digital solutions that drive growth, enhance security, 
              and create sustainable competitive advantages.
            </motion.p>
            <motion.p 
              className="text-lg text-muted-foreground leading-relaxed"
              variants={fadeInUp}
            >
              We believe in the transformative power of technology to solve complex challenges and create opportunities 
              for businesses to thrive in the digital age.
            </motion.p>
          </motion.div>

          <motion.div 
            variants={slideInRight}
            initial="hidden"
            animate={missionInView ? "visible" : "hidden"}
            className="space-y-6"
          >
            <motion.h2 
              className="text-3xl font-bold text-card-foreground"
              variants={fadeInUp}
            >
              Our Story
            </motion.h2>
            <motion.p 
              className="text-lg text-muted-foreground leading-relaxed"
              variants={fadeInUp}
            >
              Founded with a vision to revolutionize how businesses leverage technology, QuantumQuasar Tech has evolved 
              from a passionate startup into a trusted technology partner for enterprises worldwide.
            </motion.p>
            <motion.p 
              className="text-lg text-muted-foreground leading-relaxed"
              variants={fadeInUp}
            >
              Our journey began with a simple belief: technology should work for people, not the other way around. 
              This philosophy continues to drive every solution we create.
            </motion.p>
          </motion.div>
        </div>

        {/* FIXED TEAM SECTION */}
        <div ref={teamRef} className="mb-20">
          <motion.h2 
            className="text-3xl font-bold text-card-foreground text-center mb-12"
            initial={{ opacity: 0, y: 40 }}
            animate={teamInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
            transition={{ duration: 0.8 }}
          >
            Our Leadership Team
          </motion.h2>
          <motion.div 
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
            variants={containerVariants}
            initial="hidden"
            animate={teamInView ? "visible" : "hidden"}
          >
            {teamMembers.map((member, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{ 
                  y: -8,
                  scale: 1.02,
                  transition: { duration: 0.3 }
                }}
                className="bg-card rounded-2xl p-6 border border-border text-center hover:shadow-2xl transition-all duration-300 group"
              >
                <div className="relative w-32 h-32 mx-auto mb-4 overflow-hidden">
                  <img 
                    src={member.image} 
                    alt={member.name}
                    className="w-full h-full object-cover rounded-full group-hover:scale-110 transition-transform duration-300"
                  />
                </div>
                <h3 className="text-xl font-bold text-card-foreground mb-2 group-hover:text-primary transition">
                  {member.name}
                </h3>
                <p className="text-primary font-semibold mb-3">{member.role}</p>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {member.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>

        <div ref={statsRef} className="grid grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 60, scale: 0.8 }}
              animate={statsInView ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 60, scale: 0.8 }}
              transition={{ 
                duration: 0.6, 
                delay: index * 0.1,
                ease: "easeOut"
              }}
              whileHover={{ 
                y: -8,
                scale: 1.05,
                transition: { duration: 0.3 }
              }}
              className="text-center bg-card rounded-2xl p-6 border border-border hover:shadow-xl transition-all duration-300"
            >
              <motion.div 
                className="text-3xl md:text-4xl font-bold text-primary mb-2"
                initial={{ scale: 0 }}
                animate={statsInView ? { scale: 1 } : { scale: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 + 0.3 }}
              >
                {stat.number}
              </motion.div>
              <div className="text-muted-foreground font-medium">{stat.label}</div>
            </motion.div>
          ))}
        </div>

        <div ref={skillsRef} className="mb-20">
          <motion.h2 
            className="text-3xl font-bold text-card-foreground text-center mb-12"
            initial={{ opacity: 0, y: 40 }}
            animate={skillsInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
            transition={{ duration: 0.8 }}
          >
            Our Expertise
          </motion.h2>
          <div className="space-y-6 max-w-4xl mx-auto">
            {skills.map((skill, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -60 }}
                animate={skillsInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -60 }}
                transition={{ 
                  duration: 0.7, 
                  delay: index * 0.1,
                  ease: "easeOut"
                }}
                className="space-y-2 group"
              >
                <div className="flex justify-between items-center">
                  <span className="font-semibold text-card-foreground group-hover:text-primary transition-colors">
                    {skill.name}
                  </span>
                  <motion.span 
                    className="text-primary font-bold"
                    initial={{ opacity: 0 }}
                    animate={skillsInView ? { opacity: 1 } : { opacity: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 + 0.5 }}
                  >
                    {skill.level}%
                  </motion.span>
                </div>
                <div className="w-full bg-muted rounded-full h-3 overflow-hidden">
                  <motion.div
                    className="bg-gradient-to-r from-primary to-secondary h-3 rounded-full relative"
                    initial={{ width: 0 }}
                    animate={skillsInView ? { width: `${skill.level}%` } : { width: 0 }}
                    transition={{ 
                      duration: 1.2, 
                      delay: index * 0.1 + 0.3,
                      ease: "easeOut"
                    }}
                  >
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-r from-transparent to-white/20"
                      animate={{ 
                        x: ['0%', '100%', '0%']
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        ease: "easeInOut"
                      }}
                    />
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <div ref={valuesRef} className="mb-20">
          <motion.h2 
            className="text-3xl font-bold text-card-foreground text-center mb-12"
            initial={{ opacity: 0, y: 40 }}
            animate={valuesInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
            transition={{ duration: 0.8 }}
          >
            Our Values
          </motion.h2>
          <motion.div 
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
            variants={containerVariants}
            initial="hidden"
            animate={valuesInView ? "visible" : "hidden"}
          >
            {values.map((value, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{ 
                  y: -12,
                  scale: 1.03,
                  transition: { duration: 0.3 }
                }}
                className="bg-card rounded-2xl p-6 border border-border text-center hover:shadow-2xl transition-all duration-300 group"
              >
                <motion.div 
                  className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300"
                  whileHover={{ 
                    rotate: 360,
                    transition: { duration: 0.6 }
                  }}
                >
                  {value.icon}
                </motion.div>
                <h3 className="text-xl font-bold text-card-foreground mb-3 group-hover:text-primary transition-colors">
                  {value.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">{value.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>

        <div ref={whyChooseRef} className="bg-card rounded-2xl p-8 border border-border mb-20">
          <motion.h2 
            className="text-3xl font-bold text-card-foreground text-center mb-8"
            initial={{ opacity: 0, y: 40 }}
            animate={whyChooseInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
            transition={{ duration: 0.8 }}
          >
            Why Choose QuantumQuasar?
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <motion.div 
              className="space-y-4"
              variants={containerVariants}
              initial="hidden"
              animate={whyChooseInView ? "visible" : "hidden"}
            >
              {[
                { icon: '🔧', title: 'Full-Stack Expertise', desc: 'End-to-end solutions from concept to deployment and maintenance.' },
                { icon: '⚡', title: 'Rapid Development', desc: 'Agile methodologies to deliver quality solutions faster.' }
              ].map((item, index) => (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  className="flex items-start space-x-4 p-4 rounded-lg hover:bg-background/50 transition-colors group"
                >
                  <motion.div 
                    className="bg-primary/20 text-primary rounded-lg p-2 group-hover:scale-110 transition-transform"
                    whileHover={{ rotate: 15 }}
                  >
                    {item.icon}
                  </motion.div>
                  <div>
                    <h4 className="font-semibold text-card-foreground mb-2 group-hover:text-primary transition-colors">
                      {item.title}
                    </h4>
                    <p className="text-muted-foreground">{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
            <motion.div 
              className="space-y-4"
              variants={containerVariants}
              initial="hidden"
              animate={whyChooseInView ? "visible" : "hidden"}
            >
              {[
                { icon: '🛡️', title: 'Security First', desc: 'Enterprise-grade security built into every solution.' },
                { icon: '📈', title: 'Scalable Solutions', desc: 'Future-proof architectures that grow with your business.' }
              ].map((item, index) => (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  className="flex items-start space-x-4 p-4 rounded-lg hover:bg-background/50 transition-colors group"
                >
                  <motion.div 
                    className="bg-secondary/20 text-secondary rounded-lg p-2 group-hover:scale-110 transition-transform"
                    whileHover={{ rotate: -15 }}
                  >
                    {item.icon}
                  </motion.div>
                  <div>
                    <h4 className="font-semibold text-card-foreground mb-2 group-hover:text-secondary transition-colors">
                      {item.title}
                    </h4>
                    <p className="text-muted-foreground">{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>

        <motion.div 
          className="bg-gradient-to-r from-primary to-accent rounded-2xl p-12 text-center text-primary-foreground"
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
            Ready to Build Something Amazing?
          </motion.h2>
          <motion.p 
            className="text-xl mb-8 opacity-90 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            Let&apos;s partner together to transform your vision into reality with cutting-edge technology solutions.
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
                Chat With Us
              </a>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}