// components/Sections/Projects.tsx
'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaProjectDiagram, FaRocket, FaUsers, FaChartLine, FaCogs, FaExternalLinkAlt, FaGithub, FaEye, FaStar, FaCalendar, FaCheckCircle, FaLightbulb, FaCode, FaServer } from 'react-icons/fa';

const Projects = () => {
  const [activeFilter, setActiveFilter] = useState('all');

  const projects = [
    {
      id: 1,
      title: 'DDU-GKY Project Management',
      category: 'hr',
      status: 'completed',
      year: '2024',
      description: 'End-to-end management of skill development project under DDU-GKY scheme, ensuring compliance with SRLM and MoRD guidelines.',
      longDescription: 'Managed comprehensive HR operations and project coordination for skill development initiatives targeting 500+ candidates. Implemented digital tracking systems and compliance protocols.',
      technologies: ['HR Management', 'Project Coordination', 'Compliance', 'Data Analytics', 'Microsoft Office'],
      achievements: [
        '500+ candidates successfully placed',
        '100% compliance with government guidelines',
        '30% improvement in operational efficiency',
        '15% reduction in administrative costs'
      ],
      role: 'Lead HR & Operations Executive',
      teamSize: '15+ members',
      duration: '8 months',
      color: 'from-blue-500 to-cyan-500',
      icon: <FaUsers className="w-6 h-6" />,
      links: {
        demo: '#',
        github: '#',
        caseStudy: '#'
      },
      metrics: {
        successRate: '98%',
        impact: '500+ lives',
        efficiency: '+30%',
        satisfaction: '95%'
      }
    },
    {
      id: 2,
      title: 'e-SOP Training Program',
      category: 'training',
      status: 'completed',
      year: '2024',
      description: 'Developed and delivered comprehensive e-SOP training sessions for teams, improving operational efficiency and compliance.',
      longDescription: 'Created and implemented electronic Standard Operating Procedures training program for 40+ team members across 5 departments.',
      technologies: ['SOP Development', 'Training Delivery', 'Process Documentation', 'Compliance', 'E-learning'],
      achievements: [
        '40+ team members certified',
        '60% improvement in process adherence',
        'Standardized 15+ operational procedures',
        'Reduced training time by 40%'
      ],
      role: 'Master Trainer & Developer',
      teamSize: '40+ trainees',
      duration: '3 months',
      color: 'from-purple-500 to-pink-500',
      icon: <FaLightbulb className="w-6 h-6" />,
      links: {
        demo: '#',
        github: '#',
        caseStudy: '#'
      },
      metrics: {
        successRate: '100%',
        impact: '40+ trained',
        efficiency: '+60%',
        satisfaction: '98%'
      }
    },
    {
      id: 3,
      title: 'Website UI Testing Suite',
      category: 'testing',
      status: 'completed',
      year: '2024',
      description: 'Comprehensive manual UI testing for multiple websites, identifying and reporting critical usability issues.',
      longDescription: 'Developed and executed detailed test cases for web applications, focusing on user experience, functionality, and cross-browser compatibility.',
      technologies: ['Manual Testing', 'UI/UX Evaluation', 'Bug Reporting', 'Cross-browser Testing', 'Test Documentation'],
      achievements: [
        'Identified 50+ critical bugs',
        'Improved user experience scores by 40%',
        'Reduced bounce rates by 25%',
        'Enhanced accessibility compliance'
      ],
      role: 'Lead UI Tester',
      teamSize: '5 members',
      duration: '2 months',
      color: 'from-emerald-500 to-teal-500',
      icon: <FaCode className="w-6 h-6" />,
      links: {
        demo: '#',
        github: '#',
        caseStudy: '#'
      },
      metrics: {
        successRate: '95%',
        impact: '50+ bugs fixed',
        efficiency: '+40%',
        satisfaction: '90%'
      }
    },
    {
      id: 4,
      title: 'HR Digital Transformation',
      category: 'digital',
      status: 'ongoing',
      year: '2024',
      description: 'Digital transformation of HR processes through automation and cloud-based solutions.',
      longDescription: 'Implementing digital tools and platforms to automate HR workflows, improve data management, and enhance employee experience.',
      technologies: ['HR Tech', 'Automation', 'Cloud Solutions', 'Data Migration', 'System Integration'],
      achievements: [
        'Automated 10+ manual processes',
        'Reduced paperwork by 70%',
        'Improved data accuracy by 95%',
        'Enhanced reporting capabilities'
      ],
      role: 'Digital Transformation Lead',
      teamSize: '8 members',
      duration: '6 months',
      color: 'from-orange-500 to-red-500',
      icon: <FaServer className="w-6 h-6" />,
      links: {
        demo: '#',
        github: '#',
        caseStudy: '#'
      },
      metrics: {
        successRate: '85%',
        impact: '10+ processes',
        efficiency: '+70%',
        satisfaction: '88%'
      }
    },
    {
      id: 5,
      title: 'Performance Analytics Dashboard',
      category: 'analytics',
      status: 'completed',
      year: '2023',
      description: 'Development of real-time performance tracking dashboard for HR metrics and KPIs.',
      longDescription: 'Created interactive dashboard for monitoring key HR performance indicators and generating actionable insights.',
      technologies: ['Data Analytics', 'Dashboard Design', 'Excel Advanced', 'Reporting', 'Data Visualization'],
      achievements: [
        'Reduced reporting time by 80%',
        'Improved decision-making speed',
        'Enhanced data accessibility',
        'Automated 15+ reports'
      ],
      role: 'Analytics Specialist',
      teamSize: '3 members',
      duration: '3 months',
      color: 'from-indigo-500 to-purple-500',
      icon: <FaChartLine className="w-6 h-6" />,
      links: {
        demo: '#',
        github: '#',
        caseStudy: '#'
      },
      metrics: {
        successRate: '92%',
        impact: '15+ reports',
        efficiency: '+80%',
        satisfaction: '94%'
      }
    },
    {
      id: 6,
      title: 'Compliance Management System',
      category: 'compliance',
      status: 'completed',
      year: '2023',
      description: 'System for managing and tracking compliance with SRLM and MoRD guidelines.',
      longDescription: 'Developed comprehensive system to ensure 100% compliance with government regulations and maintain audit-ready documentation.',
      technologies: ['Compliance', 'Documentation', 'Audit Management', 'Regulatory', 'Process Control'],
      achievements: [
        'Achieved 100% compliance rate',
        'Reduced audit preparation time',
        'Improved documentation accuracy',
        'Enhanced regulatory reporting'
      ],
      role: 'Compliance Manager',
      teamSize: '6 members',
      duration: '4 months',
      color: 'from-rose-500 to-pink-500',
      icon: <FaCheckCircle className="w-6 h-6" />,
      links: {
        demo: '#',
        github: '#',
        caseStudy: '#'
      },
      metrics: {
        successRate: '100%',
        impact: '100% compliance',
        efficiency: '+60%',
        satisfaction: '96%'
      }
    }
  ];

  const filters = [
    { id: 'all', label: 'All Projects', count: projects.length },
    { id: 'hr', label: 'HR Projects', count: projects.filter(p => p.category === 'hr').length },
    { id: 'training', label: 'Training', count: projects.filter(p => p.category === 'training').length },
    { id: 'testing', label: 'Testing', count: projects.filter(p => p.category === 'testing').length },
    { id: 'digital', label: 'Digital', count: projects.filter(p => p.category === 'digital').length },
    { id: 'analytics', label: 'Analytics', count: projects.filter(p => p.category === 'analytics').length }
  ];

  const filteredProjects = activeFilter === 'all' 
    ? projects 
    : projects.filter(project => project.category === activeFilter);

  const featuredProject = projects[0];

  return (
    <section id="projects" className="relative py-24 overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-gradient-to-b from-white via-emerald-50/20 to-white dark:from-gray-900 dark:via-emerald-900/10 dark:to-gray-900">
        <div className="absolute top-0 inset-x-0 h-1/3 bg-gradient-to-b from-emerald-500/10 via-transparent to-transparent"></div>
        <div className="absolute bottom-0 inset-x-0 h-1/3 bg-gradient-to-t from-blue-500/10 via-transparent to-transparent"></div>
      </div>

      {/* Floating Elements */}
      <div className="absolute top-20 right-20 w-72 h-72 bg-gradient-to-r from-emerald-500/10 to-teal-500/10 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-20 left-20 w-80 h-80 bg-gradient-to-r from-blue-500/10 to-cyan-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <motion.span
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-emerald-500/10 to-teal-500/10 dark:from-emerald-500/20 dark:to-teal-500/20 rounded-full mb-6 border border-emerald-200 dark:border-emerald-700"
          >
            <FaProjectDiagram className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
            <span className="text-sm font-semibold text-emerald-700 dark:text-emerald-300">
              PORTFOLIO SHOWCASE
            </span>
          </motion.span>

          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            Featured{" "}
            <span className="relative">
              <span className="bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-600 bg-clip-text text-transparent">
                Projects
              </span>
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: "100%" }}
                viewport={{ once: true }}
                transition={{ duration: 1, delay: 0.5 }}
                className="absolute -bottom-2 left-0 h-1 bg-gradient-to-r from-emerald-600 to-teal-600 rounded-full"
              />
            </span>
          </h2>

          <p className="text-lg md:text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Real-world projects demonstrating expertise in HR operations,
            training, testing, and digital transformation.
          </p>
        </motion.div>

        {/* Featured Project */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-16"
        >
          <div className="group relative">
            <div
              className={`absolute -inset-1 bg-gradient-to-r ${featuredProject.color} rounded-4xl blur opacity-30 group-hover:opacity-50 transition-opacity duration-500`}
            ></div>
            <div className="relative bg-gradient-to-br from-white to-gray-50 dark:from-gray-800 dark:to-gray-900 rounded-4xl overflow-hidden border border-gray-200 dark:border-gray-700">
              <div className="grid lg:grid-cols-2 gap-0">
                {/* Left Column - Content */}
                <div className="p-8 lg:p-12">
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center gap-3">
                      <div
                        className={`p-3 rounded-xl bg-gradient-to-r ${featuredProject.color} text-white`}
                      >
                        {featuredProject.icon}
                      </div>
                      <div>
                        <span className="px-3 py-1.5 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 text-xs font-semibold rounded-full">
                          Featured Project
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <FaCalendar className="w-4 h-4 text-gray-400" />
                      <span className="text-sm text-gray-600 dark:text-gray-400">
                        {featuredProject.year}
                      </span>
                    </div>
                  </div>

                  <h3 className="text-2xl md:text-3xl font-bold mb-4 text-gray-800 dark:text-white">
                    {featuredProject.title}
                  </h3>

                  <p className="text-gray-600 dark:text-gray-400 mb-6 leading-relaxed">
                    {featuredProject.longDescription}
                  </p>

                  {/* Metrics */}
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                    {Object.entries(featuredProject.metrics).map(
                      ([key, value], index) => (
                        <div
                          key={key}
                          className="text-center p-3 bg-gray-50 dark:bg-gray-700/50 rounded-xl"
                        >
                          <div className="text-2xl font-bold text-emerald-600 dark:text-emerald-400 mb-1">
                            {value}
                          </div>
                          <div className="text-xs text-gray-600 dark:text-gray-400 capitalize">
                            {key.replace(/([A-Z])/g, " $1")}
                          </div>
                        </div>
                      )
                    )}
                  </div>

                  {/* Technologies */}
                  <div className="mb-8">
                    <h4 className="text-lg font-semibold mb-3 text-gray-800 dark:text-white">
                      Technologies & Tools
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {featuredProject.technologies.map((tech, index) => (
                        <span
                          key={index}
                          className="px-3 py-1.5 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 text-sm font-medium rounded-full"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Links */}
                  <div className="flex flex-wrap gap-4">
                    <a
                      href={featuredProject.links.demo}
                      className="px-6 py-3 bg-gradient-to-r from-emerald-600 to-teal-600 text-white font-semibold rounded-xl hover:shadow-lg hover:shadow-emerald-500/25 transition-all"
                    >
                      <span className="flex items-center gap-2">
                        <FaExternalLinkAlt className="w-4 h-4" />
                        View Case Study
                      </span>
                    </a>
                    <a
                      href={featuredProject.links.github}
                      className="px-6 py-3 bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200 font-semibold rounded-xl hover:bg-gray-200 dark:hover:bg-gray-600 transition-all"
                    >
                      <span className="flex items-center gap-2">
                        <FaGithub className="w-4 h-4" />
                        Project Details
                      </span>
                    </a>
                  </div>
                </div>

                {/* Right Column - Achievements */}
                <div className="p-8 lg:p-12 bg-gradient-to-br from-gray-50 to-white dark:from-gray-800 dark:to-gray-900">
                  <h4 className="text-xl font-bold mb-6 text-gray-800 dark:text-white">
                    Key Achievements
                  </h4>

                  <div className="space-y-4 mb-8">
                    {featuredProject.achievements.map((achievement, index) => (
                      <div key={index} className="flex items-start gap-3">
                        <div className="w-6 h-6 rounded-full bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center flex-shrink-0 mt-0.5">
                          <FaStar className="w-3 h-3 text-emerald-600 dark:text-emerald-400" />
                        </div>
                        <span className="text-gray-700 dark:text-gray-300">
                          {achievement}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* Project Info */}
                  <div className="space-y-4">
                    <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700/50 rounded-xl">
                      <span className="text-gray-600 dark:text-gray-400">
                        Role
                      </span>
                      <span className="font-semibold text-gray-800 dark:text-white">
                        {featuredProject.role}
                      </span>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700/50 rounded-xl">
                      <span className="text-gray-600 dark:text-gray-400">
                        Team Size
                      </span>
                      <span className="font-semibold text-gray-800 dark:text-white">
                        {featuredProject.teamSize}
                      </span>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700/50 rounded-xl">
                      <span className="text-gray-600 dark:text-gray-400">
                        Duration
                      </span>
                      <span className="font-semibold text-gray-800 dark:text-white">
                        {featuredProject.duration}
                      </span>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700/50 rounded-xl">
                      <span className="text-gray-600 dark:text-gray-400">
                        Status
                      </span>
                      <span className="px-3 py-1 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 text-sm font-semibold rounded-full">
                        {featuredProject.status === "completed"
                          ? "Completed"
                          : "In Progress"}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Filter Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-12"
        >
          <div className="flex flex-col items-center">
            <div className="flex items-center gap-3 mb-4">
              <FaCogs className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
              <h3 className="text-xl font-bold text-gray-800 dark:text-white">
                Browse by Category
              </h3>
            </div>
            <p className="text-gray-600 dark:text-gray-400 text-center max-w-2xl mb-8">
              Filter projects based on your area of interest
            </p>

            <div className="flex flex-wrap gap-3 justify-center">
              {filters.map((filter) => (
                <motion.button
                  key={filter.id}
                  onClick={() => setActiveFilter(filter.id)}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3 }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className={`group relative px-5 py-3 rounded-xl font-medium transition-all duration-300 flex items-center gap-2 ${
                    activeFilter === filter.id
                      ? "bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-lg shadow-emerald-500/25"
                      : "bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700"
                  }`}
                >
                  <span>{filter.label}</span>
                  <span
                    className={`text-xs px-2 py-1 rounded-full ${
                      activeFilter === filter.id
                        ? "bg-white/20 text-white"
                        : "bg-gray-200 dark:bg-gray-700 text-gray-600 dark:text-gray-400"
                    }`}
                  >
                    {filter.count}
                  </span>
                </motion.button>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {filteredProjects.slice(1).map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="group cursor-pointer"
            >
              <div className="relative h-full">
                {/* Glow Effect */}
                <div
                  className={`absolute -inset-1 bg-gradient-to-r ${project.color} rounded-3xl blur opacity-0 group-hover:opacity-20 transition-opacity duration-500`}
                ></div>

                {/* Project Card */}
                <div className="relative h-full bg-white dark:bg-gray-800 rounded-3xl overflow-hidden border border-gray-200 dark:border-gray-700 group-hover:border-transparent transition-all duration-300">
                  {/* Header */}
                  <div className="p-6 border-b border-gray-100 dark:border-gray-700">
                    <div className="flex items-start justify-between mb-4">
                      <div
                        className={`p-3 rounded-xl bg-gradient-to-r ${project.color} text-white`}
                      >
                        {project.icon}
                      </div>
                      <div className="flex items-center gap-2">
                        <span
                          className={`px-3 py-1 text-xs font-semibold rounded-full ${
                            project.status === "completed"
                              ? "bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400"
                              : "bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400"
                          }`}
                        >
                          {project.status === "completed"
                            ? "Completed"
                            : "In Progress"}
                        </span>
                        <span className="text-xs text-gray-500 dark:text-gray-400">
                          {project.year}
                        </span>
                      </div>
                    </div>

                    <h3 className="text-xl font-bold mb-3 text-gray-800 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                      {project.title}
                    </h3>

                    <p className="text-gray-600 dark:text-gray-400 text-sm line-clamp-3">
                      {project.description}
                    </p>
                  </div>

                  {/* Content */}
                  <div className="p-6">
                    {/* Technologies */}
                    <div className="mb-4">
                      <div className="flex flex-wrap gap-2">
                        {project.technologies.slice(0, 3).map((tech, idx) => (
                          <span
                            key={idx}
                            className="px-2.5 py-1 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 text-xs font-medium rounded-full"
                          >
                            {tech}
                          </span>
                        ))}
                        {project.technologies.length > 3 && (
                          <span className="px-2.5 py-1 bg-gray-100 dark:bg-gray-700 text-gray-500 dark:text-gray-400 text-xs font-medium rounded-full">
                            +{project.technologies.length - 3}
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Quick Metrics */}
                    <div className="grid grid-cols-2 gap-3 mb-6">
                      <div className="text-center p-2 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
                        <div className="text-sm font-bold text-emerald-600 dark:text-emerald-400">
                          {project.metrics.successRate}
                        </div>
                        <div className="text-xs text-gray-600 dark:text-gray-400">
                          Success
                        </div>
                      </div>
                      <div className="text-center p-2 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
                        <div className="text-sm font-bold text-emerald-600 dark:text-emerald-400">
                          {project.metrics.impact}
                        </div>
                        <div className="text-xs text-gray-600 dark:text-gray-400">
                          Impact
                        </div>
                      </div>
                    </div>

                    {/* Achievements Preview */}
                    <div className="mb-6">
                      <div className="flex items-center gap-2 mb-2">
                        <FaStar className="w-4 h-4 text-yellow-500" />
                        <span className="text-sm font-semibold text-gray-700 dark:text-gray-300">
                          Key Achievement
                        </span>
                      </div>
                      <p className="text-sm text-gray-600 dark:text-gray-400 line-clamp-2">
                        {project.achievements[0]}
                      </p>
                    </div>

                    {/* Actions */}
                    <div className="flex items-center justify-between pt-4 border-t border-gray-100 dark:border-gray-700">
                      <button className="text-sm font-medium text-emerald-600 dark:text-emerald-400 hover:text-emerald-700 dark:hover:text-emerald-300">
                        <span className="flex items-center gap-2">
                          <FaEye className="w-4 h-4" />
                          View Details
                        </span>
                      </button>

                      <div className="flex items-center gap-3">
                        <button className="p-2 rounded-full bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 hover:bg-emerald-100 dark:hover:bg-emerald-900/20 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">
                          <FaExternalLinkAlt className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Bottom Gradient */}
                  <div
                    className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${project.color} transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left`}
                  ></div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Project Methodology */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative mb-16"
        >
          <div className="absolute -inset-1 bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500 rounded-4xl blur opacity-20"></div>
          <div className="relative bg-gradient-to-r from-gray-50 to-white dark:from-gray-800 dark:to-gray-900 rounded-4xl p-8 md:p-12 overflow-hidden">
            <div className="grid lg:grid-cols-2 gap-8 items-center">
              <div>
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-500 flex items-center justify-center">
                    <FaRocket className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-gray-800 dark:text-white">
                      Project Methodology
                    </h3>
                    <p className="text-gray-600 dark:text-gray-400">
                      Structured approach to successful project delivery
                    </p>
                  </div>
                </div>

                <div className="space-y-6">
                  {[
                    {
                      phase: "Discovery",
                      description:
                        "Understanding requirements, stakeholders, and project goals",
                      color: "from-blue-500 to-cyan-500",
                    },
                    {
                      phase: "Planning",
                      description:
                        "Detailed roadmap, resource allocation, and timeline",
                      color: "from-purple-500 to-pink-500",
                    },
                    {
                      phase: "Execution",
                      description:
                        "Implementation with regular progress tracking",
                      color: "from-emerald-500 to-teal-500",
                    },
                    {
                      phase: "Delivery",
                      description:
                        "Quality assurance, documentation, and handover",
                      color: "from-orange-500 to-red-500",
                    },
                  ].map((phase, idx) => (
                    <div key={idx} className="flex items-start gap-4">
                      <div
                        className={`w-10 h-10 rounded-xl bg-gradient-to-r ${phase.color} flex items-center justify-center text-white font-bold`}
                      >
                        {idx + 1}
                      </div>
                      <div>
                        <h4 className="font-bold text-gray-800 dark:text-white mb-1">
                          {phase.phase}
                        </h4>
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                          {phase.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-white dark:bg-gray-800 rounded-3xl p-6 border border-gray-200 dark:border-gray-700">
                <h4 className="text-xl font-bold mb-6 text-gray-800 dark:text-white">
                  Project Success Metrics
                </h4>

                <div className="space-y-6">
                  {[
                    {
                      metric: "On-time Delivery",
                      value: "95%",
                      color: "from-emerald-500 to-teal-500",
                    },
                    {
                      metric: "Budget Adherence",
                      value: "92%",
                      color: "from-blue-500 to-cyan-500",
                    },
                    {
                      metric: "Client Satisfaction",
                      value: "96%",
                      color: "from-purple-500 to-pink-500",
                    },
                    {
                      metric: "Quality Score",
                      value: "94%",
                      color: "from-orange-500 to-red-500",
                    },
                  ].map((item, idx) => (
                    <div key={idx}>
                      <div className="flex justify-between text-sm mb-2">
                        <span className="text-gray-600 dark:text-gray-400">
                          {item.metric}
                        </span>
                        <span className="font-bold bg-gradient-to-r bg-clip-text text-transparent bg-gradient-to-r from-gray-800 to-gray-600 dark:from-white dark:to-gray-300">
                          {item.value}
                        </span>
                      </div>
                      <div className="w-full h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                        <div
                          className={`h-full bg-gradient-to-r ${item.color} rounded-full`}
                          style={{ width: item.value }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="text-center"
        >
          <div className="inline-flex flex-col items-center gap-6 bg-gradient-to-r from-gray-50 to-white dark:from-gray-800 dark:to-gray-900 rounded-3xl p-8 border border-gray-200 dark:border-gray-700 shadow-xl">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-500 flex items-center justify-center">
              <FaProjectDiagram className="w-8 h-8 text-white" />
            </div>

            <div>
              <h3 className="text-2xl font-bold mb-2 text-gray-800 dark:text-white">
                Have a Project in Mind?
              </h3>
              <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto mb-6">
                Let&rsquo;s collaborate to bring your HR, training, or digital
                transformation project to life.
              </p>
            </div>

            <button className="group px-8 py-4 bg-gradient-to-r from-emerald-600 to-teal-600 text-white font-semibold rounded-2xl hover:shadow-2xl hover:shadow-emerald-500/30 transition-all duration-300 hover:-translate-y-1">
              <span className="flex items-center gap-3">
                <span>Start a Project Discussion</span>
                <FaRocket className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </span>
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;