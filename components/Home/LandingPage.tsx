// components/Sections/LandingPage.tsx
'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { FaRocket, FaUsers, FaChartLine, FaAward, FaArrowRight, FaCheckCircle, FaStar, FaLightbulb, FaHandshake } from 'react-icons/fa';
import Link from 'next/link';

const LandingPage = () => {
  const services = [
    {
      title: 'HR Operations',
      description: 'End-to-end HR management, recruitment, training coordination, and compliance.',
      icon: <FaUsers className="w-8 h-8" />,
      color: 'from-blue-500 to-cyan-500',
      features: ['Recruitment', 'Training', 'Compliance', 'Team Management']
    },
    {
      title: 'Project Management',
      description: 'Complete project coordination from planning to execution and delivery.',
      icon: <FaRocket className="w-8 h-8" />,
      color: 'from-purple-500 to-pink-500',
      features: ['Planning', 'Execution', 'Monitoring', 'Delivery']
    },
    {
      title: 'Web UI Testing',
      description: 'Comprehensive manual testing for flawless user experiences.',
      icon: <FaCheckCircle className="w-8 h-8" />,
      color: 'from-emerald-500 to-teal-500',
      features: ['Functional', 'UI/UX', 'Cross-browser', 'Regression']
    }
  ];

  const stats = [
    { value: '8+', label: 'Months Experience', icon: <FaChartLine />, color: 'from-blue-500 to-cyan-500' },
    { value: '15+', label: 'Projects Completed', icon: <FaRocket />, color: 'from-purple-500 to-pink-500' },
    { value: '100%', label: 'Client Satisfaction', icon: <FaStar />, color: 'from-emerald-500 to-teal-500' },
    { value: '40+', label: 'Team Members Trained', icon: <FaUsers />, color: 'from-orange-500 to-red-500' }
  ];

  const highlights = [
    'e-SOP Master Trainer Certified',
    'DDU-GKY Project Expert',
    'Manual UI Testing Specialist',
    'HR Digital Transformation'
  ];

  return (
    <section className="relative min-h-screen overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-gradient-to-br from-white via-blue-50/30 to-white dark:from-gray-900 dark:via-blue-900/10 dark:to-gray-900">
        <div className="absolute inset-0 bg-grid-pattern opacity-5 dark:opacity-10"></div>
      </div>

      {/* Animated Background Elements */}
      <div className="absolute top-20 left-10 w-96 h-96 bg-gradient-to-r from-blue-500/10 to-cyan-500/10 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-gradient-to-r from-purple-500/10 to-pink-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
      <div className="absolute top-1/2 left-1/4 w-64 h-64 bg-gradient-to-r from-emerald-500/10 to-teal-500/10 rounded-full blur-3xl animate-pulse delay-500"></div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Hero Section */}
        <div className="min-h-screen flex flex-col justify-center py-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Column - Content */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="text-left"
            >
              <motion.span 
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-500/10 to-cyan-500/10 dark:from-blue-500/20 dark:to-cyan-500/20 rounded-full mb-6 border border-blue-200 dark:border-blue-700"
              >
                <FaAward className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                <span className="text-sm font-semibold text-blue-700 dark:text-blue-300">HR & OPERATIONS EXPERT</span>
              </motion.span>
              
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6">
                <span className="block">Shiya</span>
                <span className="block bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
                  Pathania
                </span>
              </h1>
              
              <h2 className="text-2xl md:text-3xl font-bold text-gray-700 dark:text-gray-300 mb-8">
                HR cum Operation Executive & Web UI Tester
              </h2>
              
              <p className="text-lg md:text-xl text-gray-600 dark:text-gray-400 mb-8 leading-relaxed">
                Bridging people, processes, and digital experiences with precision and creativity. 
                Specializing in HR operations, project management, and manual web UI testing.
              </p>

              {/* Highlights */}
              <div className="mb-8">
                <div className="flex flex-wrap gap-3">
                  {highlights.map((highlight, index) => (
                    <motion.span
                      key={index}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3, delay: index * 0.1 }}
                      className="inline-flex items-center gap-2 px-4 py-2 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-full text-sm font-medium text-gray-700 dark:text-gray-300 border border-gray-200 dark:border-gray-700"
                    >
                      <FaCheckCircle className="w-4 h-4 text-emerald-500" />
                      {highlight}
                    </motion.span>
                  ))}
                </div>
              </div>

              {/* CTA Buttons */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.8 }}
                className="flex flex-col sm:flex-row gap-4"
              >
                <Link href="#contact" className="group">
                  <button className="px-8 py-4 bg-gradient-to-r from-blue-600 to-cyan-600 text-white font-semibold rounded-2xl hover:shadow-xl hover:shadow-blue-500/25 transition-all duration-300 hover:-translate-y-1 flex items-center gap-3">
                    <span>Get In Touch</span>
                    <FaArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </button>
                </Link>
                <Link href="#about">
                  <button className="px-8 py-4 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm text-gray-800 dark:text-gray-200 font-semibold rounded-2xl border border-gray-200 dark:border-gray-700 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 flex items-center gap-3">
                    <span>Explore Portfolio</span>
                    <FaArrowRight className="w-5 h-5" />
                  </button>
                </Link>
              </motion.div>
            </motion.div>

            {/* Right Column - Stats & Visual */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative"
            >
              {/* Stats Grid */}
              <div className="grid grid-cols-2 gap-6 mb-8">
                {stats.map((stat, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                    whileHover={{ y: -5 }}
                    className={`relative group cursor-pointer`}
                  >
                    <div className={`absolute inset-0 bg-gradient-to-r ${stat.color} rounded-2xl blur opacity-30 group-hover:opacity-50 transition-opacity`}></div>
                    <div className="relative bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-2xl p-6 border border-gray-200 dark:border-gray-700 group-hover:shadow-2xl transition-all">
                      <div className="flex items-center justify-between mb-4">
                        <div className={`p-3 rounded-xl bg-gradient-to-r ${stat.color} text-white`}>
                          {stat.icon}
                        </div>
                        <span className="text-3xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 dark:from-white dark:to-gray-300 bg-clip-text text-transparent">
                          {stat.value}
                        </span>
                      </div>
                      <h4 className="text-sm font-medium text-gray-600 dark:text-gray-400">{stat.label}</h4>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Featured Service Card */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="relative group"
              >
                <div className="absolute -inset-1 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 rounded-3xl blur opacity-30 group-hover:opacity-50 transition-opacity duration-500"></div>
                <div className="relative bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm rounded-3xl p-6 border border-gray-200 dark:border-gray-700">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-r from-blue-500 to-cyan-500 flex items-center justify-center">
                      <FaLightbulb className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-gray-800 dark:text-white">Featured Expertise</h3>
                      <p className="text-gray-600 dark:text-gray-400">DDU-GKY Project Management</p>
                    </div>
                  </div>
                  
                  <p className="text-gray-600 dark:text-gray-400 mb-6">
                    Expert in managing skill development projects under DDU-GKY scheme with 100% compliance and 500+ successful placements.
                  </p>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="text-center">
                        <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">500+</div>
                        <div className="text-xs text-gray-500 dark:text-gray-400">Placements</div>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold text-emerald-600 dark:text-emerald-400">100%</div>
                        <div className="text-xs text-gray-500 dark:text-gray-400">Compliance</div>
                      </div>
                    </div>
                    <Link href="#projects">
                      <button className="px-4 py-2 bg-gradient-to-r from-blue-600 to-cyan-600 text-white text-sm font-semibold rounded-xl hover:shadow-lg hover:shadow-blue-500/25 transition-all">
                        View Projects
                      </button>
                    </Link>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>

          {/* Scroll Indicator */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1.5 }}
            className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
          >
            <div className="flex flex-col items-center">
              <span className="text-sm text-gray-500 dark:text-gray-400 mb-2">Scroll to explore</span>
              <div className="w-6 h-10 border-2 border-gray-300 dark:border-gray-600 rounded-full flex justify-center">
                <motion.div
                  animate={{ y: [0, 12, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                  className="w-1 h-3 bg-gray-400 dark:bg-gray-500 rounded-full mt-2"
                />
              </div>
            </div>
          </motion.div>
        </div>

        {/* Services Preview */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="py-20"
        >
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
                Services
              </span>
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Comprehensive solutions that bridge HR operations, project management, and quality assurance.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.2 }}
                whileHover={{ y: -10 }}
                className="group cursor-pointer"
              >
                <div className="relative h-full">
                  <div className={`absolute -inset-1 bg-gradient-to-r ${service.color} rounded-3xl blur opacity-0 group-hover:opacity-20 transition-opacity duration-500`}></div>
                  <div className="relative bg-white dark:bg-gray-800 rounded-3xl p-6 border border-gray-200 dark:border-gray-700 group-hover:border-transparent transition-all duration-300 h-full">
                    <div className={`inline-flex p-4 rounded-2xl bg-gradient-to-r ${service.color} text-white mb-6`}>
                      {service.icon}
                    </div>
                    
                    <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-4">
                      {service.title}
                    </h3>
                    
                    <p className="text-gray-600 dark:text-gray-400 mb-6">
                      {service.description}
                    </p>
                    
                    <div className="flex flex-wrap gap-2 mb-6">
                      {service.features.map((feature, idx) => (
                        <span 
                          key={idx}
                          className="px-3 py-1.5 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 text-xs font-medium rounded-full"
                        >
                          {feature}
                        </span>
                      ))}
                    </div>
                    
                    <button className="text-sm font-medium text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 flex items-center gap-2">
                      <span>Learn More</span>
                      <FaArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </button>
                    
                    <div className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${service.color} transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left`}></div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Quick Links */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="py-20"
        >
          <div className="bg-gradient-to-r from-gray-50 to-white dark:from-gray-800 dark:to-gray-900 rounded-3xl p-8 md:p-12 border border-gray-200 dark:border-gray-700">
            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  title: 'View Projects',
                  description: 'Explore completed HR, testing, and digital transformation projects',
                  link: '#projects',
                  icon: <FaRocket />,
                  color: 'from-blue-500 to-cyan-500'
                },
                {
                  title: 'Read Testimonials',
                  description: 'See what colleagues and clients say about working together',
                  link: '#testimonials',
                  icon: <FaStar />,
                  color: 'from-purple-500 to-pink-500'
                },
                {
                  title: 'Get In Touch',
                  description: 'Start a conversation about your project requirements',
                  link: '#contact',
                  icon: <FaHandshake />,
                  color: 'from-emerald-500 to-teal-500'
                }
              ].map((item, index) => (
                <Link key={index} href={item.link}>
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="group cursor-pointer"
                  >
                    <div className="flex items-center gap-4 p-6 bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 group-hover:shadow-xl transition-all">
                      <div className={`p-3 rounded-xl bg-gradient-to-r ${item.color} text-white`}>
                        {item.icon}
                      </div>
                      <div>
                        <h4 className="font-bold text-gray-800 dark:text-white mb-1">{item.title}</h4>
                        <p className="text-sm text-gray-600 dark:text-gray-400">{item.description}</p>
                      </div>
                      <FaArrowRight className="w-5 h-5 text-gray-400 group-hover:text-blue-500 transition-colors ml-auto" />
                    </div>
                  </motion.div>
                </Link>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default LandingPage;