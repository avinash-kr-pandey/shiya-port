// components/Sections/Skills.tsx
"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  FaUsers,
  FaToolbox,
  FaBug,
  FaChartLine,
  FaBrain,
  FaCogs,
  FaHandshake,
  FaClipboardCheck,
} from "react-icons/fa";
import portfolioData from "@/data";


const Skills = () => {
  // Map skills to icons and colors
  const skillCategories = [
    {
      title: "Professional Skills",
      skills: portfolioData.skills.professional,
      icon: <FaChartLine />,
      color: "from-blue-500 to-cyan-500",
      description: "Core operational and management competencies",
    },
    {
      title: "Interpersonal Skills",
      skills: portfolioData.skills.interpersonal,
      icon: <FaUsers />,
      color: "from-purple-500 to-pink-500",
      description: "People skills and communication abilities",
    },
    {
      title: "Tools & Technologies",
      skills: portfolioData.skills.tools,
      icon: <FaToolbox />,
      color: "from-green-500 to-emerald-500",
      description: "Technical tools and platforms expertise",
    },
    {
      title: "Testing Skills",
      skills: portfolioData.skills.testing,
      icon: <FaBug />,
      color: "from-orange-500 to-red-500",
      description: "Quality assurance and testing methodologies",
    },
  ];

  // Additional skill metrics
  const skillMetrics = [
    {
      label: "HR Operations",
      value: 95,
      color: "bg-gradient-to-r from-blue-500 to-cyan-500",
    },
    {
      label: "Project Management",
      value: 90,
      color: "bg-gradient-to-r from-purple-500 to-pink-500",
    },
    {
      label: "UI Testing",
      value: 88,
      color: "bg-gradient-to-r from-green-500 to-emerald-500",
    },
    {
      label: "Training & Development",
      value: 92,
      color: "bg-gradient-to-r from-orange-500 to-red-500",
    },
  ];

  // Specialized skills with icons
  const specializedSkills = [
    { name: "Data Management", icon: <FaClipboardCheck />, level: "Expert" },
    { name: "Problem Solving", icon: <FaBrain />, level: "Advanced" },
    { name: "Process Improvement", icon: <FaCogs />, level: "Expert" },
    { name: "Team Collaboration", icon: <FaHandshake />, level: "Advanced" },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
      },
    },
  };

  return (
    <section id="skills" className="relative py-24 overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-gradient-to-b from-gray-50 via-white to-gray-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
        <div className="absolute inset-0 bg-grid-pattern opacity-5 dark:opacity-10"></div>
      </div>

      {/* Floating Elements */}
      <div className="absolute top-20 right-10 w-96 h-96 bg-gradient-to-r from-blue-500/10 to-cyan-500/10 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-20 left-10 w-96 h-96 bg-gradient-to-r from-purple-500/10 to-pink-500/10 rounded-full blur-3xl animate-pulse delay-500"></div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-2 bg-gradient-to-r from-blue-500 to-cyan-500 text-white text-sm font-semibold rounded-full mb-4">
            Skills & Expertise
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            Professional{" "}
            <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
              Capabilities
            </span>
          </h2>
          <p className="text-lg md:text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto leading-relaxed">
            A comprehensive skill set combining HR operations, project
            management, technical testing, and interpersonal excellence.
          </p>
        </motion.div>

        {/* Skill Categories Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16"
        >
          {skillCategories.map((category, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ y: -10 }}
              className="relative group"
            >
              <div
                className={`absolute -inset-1 bg-gradient-to-r ${category.color} rounded-3xl blur opacity-30 group-hover:opacity-50 transition duration-500`}
              ></div>
              <div className="relative bg-white dark:bg-gray-800 rounded-3xl p-8 shadow-2xl border border-gray-100 dark:border-gray-700">
                {/* Category Header */}
                <div className="flex items-start justify-between mb-6">
                  <div
                    className={`p-4 rounded-2xl bg-gradient-to-r ${category.color} text-white text-2xl`}
                  >
                    {category.icon}
                  </div>
                  <span className="text-xs font-semibold px-3 py-1 rounded-full bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300">
                    {category.skills.length} Skills
                  </span>
                </div>

                {/* Category Content */}
                <h3 className="text-2xl font-bold mb-3">{category.title}</h3>
                <p className="text-gray-600 dark:text-gray-400 mb-6">
                  {category.description}
                </p>

                {/* Skills List */}
                <div className="flex flex-wrap gap-3">
                  {category.skills.map((skill, skillIndex) => (
                    <motion.span
                      key={skillIndex}
                      initial={{ opacity: 0, scale: 0.9 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.3, delay: skillIndex * 0.05 }}
                      whileHover={{ scale: 1.05, rotate: 2 }}
                      className={`px-4 py-2 rounded-full text-sm font-medium cursor-default
                        bg-gradient-to-r from-gray-50 to-gray-100 dark:from-gray-700 dark:to-gray-800
                        border border-gray-200 dark:border-gray-600
                        hover:bg-gradient-to-r ${category.color}
                        hover:text-white hover:border-transparent
                        transition-all duration-300`}
                    >
                      {skill}
                    </motion.span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Skill Proficiency Bars */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-16"
        >
          <div className="bg-gradient-to-r from-white to-gray-50 dark:from-gray-800 dark:to-gray-900 rounded-3xl p-8 shadow-xl border border-gray-100 dark:border-gray-700">
            <h3 className="text-2xl font-bold mb-8 text-center">
              Skill Proficiency
            </h3>

            <div className="space-y-6">
              {skillMetrics.map((metric, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="space-y-2"
                >
                  <div className="flex justify-between items-center">
                    <span className="font-semibold text-gray-700 dark:text-gray-300">
                      {metric.label}
                    </span>
                    <span className="font-bold text-lg bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                      {metric.value}%
                    </span>
                  </div>
                  <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${metric.value}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, delay: 0.5 + index * 0.1 }}
                      className={`h-full ${metric.color} rounded-full`}
                    />
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Specialized Skills */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <h3 className="text-2xl font-bold mb-8 text-center">
            Specialized Expertise
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {specializedSkills.map((skill, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                whileHover={{ y: -8 }}
                className="group"
              >
                <div className="relative h-full bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg border border-gray-100 dark:border-gray-700 hover:shadow-2xl transition-all duration-300">
                  <div className="absolute top-4 right-4">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-r from-blue-500/10 to-purple-500/10 flex items-center justify-center">
                      {skill.icon}
                    </div>
                  </div>

                  <h4 className="text-lg font-bold mb-2">{skill.name}</h4>
                  <div className="flex items-center justify-between mt-4">
                    <span
                      className={`text-xs font-bold px-3 py-1 rounded-full ${
                        skill.level === "Expert"
                          ? "bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 text-green-700 dark:text-green-400"
                          : "bg-gradient-to-r from-blue-50 to-cyan-50 dark:from-blue-900/20 dark:to-cyan-900/20 text-blue-700 dark:text-blue-400"
                      }`}
                    >
                      {skill.level}
                    </span>
                    <div className="flex gap-1">
                      {[...Array(skill.level === "Expert" ? 5 : 4)].map(
                        (_, i) => (
                          <div
                            key={i}
                            className="w-2 h-2 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full"
                          ></div>
                        )
                      )}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="text-center mt-16"
        >
          <div className="inline-flex flex-col sm:flex-row items-center gap-6 p-8 bg-gradient-to-r from-white to-gray-50 dark:from-gray-800 dark:to-gray-900 rounded-3xl shadow-2xl border border-gray-100 dark:border-gray-700">
            <div className="text-left">
              <h3 className="text-2xl font-bold mb-2">
                Ready to Leverage These Skills?
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                Let&rsquo;s discuss how my expertise can contribute to your
                organization&rsquo;s success.
              </p>
            </div>
            <div className="flex gap-4">
              <a
                href="#contact"
                className="px-8 py-3 bg-gradient-to-r from-blue-600 to-cyan-600 text-white font-semibold rounded-xl hover:shadow-xl hover:shadow-blue-500/25 transition-all duration-300 hover:-translate-y-1"
              >
                Contact Me
              </a>
              <a
                href="#projects"
                className="px-8 py-3 bg-gradient-to-r from-gray-100 to-gray-50 dark:from-gray-700 dark:to-gray-800 text-gray-800 dark:text-gray-200 font-semibold rounded-xl border border-gray-200 dark:border-gray-600 hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
              >
                View Projects
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
