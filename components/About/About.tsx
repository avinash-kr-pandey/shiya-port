// components/Sections/About.tsx
"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  FaBriefcase,
  FaProjectDiagram,
  FaAward,
  FaGraduationCap,
} from "react-icons/fa";

const About = () => {
  const stats = [
    {
      value: "8+",
      label: "Months Experience",
      icon: <FaBriefcase />,
      color: "from-blue-500 to-cyan-400",
    },
    {
      value: "5+",
      label: "Projects Completed",
      icon: <FaProjectDiagram />,
      color: "from-purple-500 to-pink-500",
    },
    {
      value: "4",
      label: "Certifications",
      icon: <FaAward />,
      color: "from-orange-500 to-red-500",
    },
    {
      value: "100%",
      label: "Client Satisfaction",
      icon: <FaGraduationCap />,
      color: "from-green-500 to-emerald-400",
    },
  ];

  const skills = [
    "HR Operations",
    "Project Management",
    "Web UI Testing",
    "Training & Development",
    "Compliance Management",
    "Team Collaboration",
    "Data Management",
    "Process Improvement",
  ];

  return (
    <section id="about" className="relative py-24 overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-gradient-to-br from-white via-gray-50 to-white dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
        <div className="absolute inset-0 bg-grid-pattern opacity-5 dark:opacity-10"></div>
      </div>

      {/* Floating Elements */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-gradient-to-r from-blue-500/10 to-cyan-500/10 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-gradient-to-r from-purple-500/10 to-pink-500/10 rounded-full blur-3xl animate-pulse"></div>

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
            About Me
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            Crafting{" "}
            <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
              Excellence
            </span>{" "}
            in HR & Operations
          </h2>
          <p className="text-lg md:text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto leading-relaxed">
            A passionate professional bridging the gap between people,
            processes, and technology to create seamless organizational
            experiences.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
          {/* Left Column - Content */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="space-y-6">
              <div>
                <h3 className="text-2xl font-bold mb-4 flex items-center gap-3">
                  <div className="w-3 h-8 bg-gradient-to-b from-blue-500 to-purple-500 rounded-full"></div>
                  Professional Journey
                </h3>
                <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                  I am a multi-skilled professional with extensive experience in
                  HR operations, training coordination, and project support
                  under the DDU-GKY project at{" "}
                  <span className="font-semibold text-blue-600 dark:text-blue-400">
                    Menrol Skills Pvt. Ltd.
                  </span>
                </p>
              </div>

              <div>
                <h3 className="text-2xl font-bold mb-4 flex items-center gap-3">
                  <div className="w-3 h-8 bg-gradient-to-b from-green-500 to-emerald-500 rounded-full"></div>
                  Expertise & Specialization
                </h3>
                <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                  Certified as an{" "}
                  <span className="font-semibold text-purple-600 dark:text-purple-400">
                    e-SOP Master Trainer
                  </span>
                  , I effectively train teams, implement SOPs, and maintain
                  compliance with{" "}
                  <span className="font-semibold text-green-600 dark:text-green-400">
                    SRLM and MoRD guidelines
                  </span>
                  .
                </p>
              </div>

              <div>
                <h3 className="text-2xl font-bold mb-4 flex items-center gap-3">
                  <div className="w-3 h-8 bg-gradient-to-b from-orange-500 to-red-500 rounded-full"></div>
                  Unique Value Proposition
                </h3>
                <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                  This unique blend of{" "}
                  <span className="font-semibold">HR expertise</span>,{" "}
                  <span className="font-semibold">training skills</span>,{" "}
                  <span className="font-semibold">testing precision</span>, and{" "}
                  <span className="font-semibold">content support</span> enables
                  me to bridge people, processes, and digital experiences
                  seamlessly.
                </p>
              </div>

              {/* Skills Tags */}
              <div className="pt-4">
                <h4 className="text-lg font-semibold mb-4">
                  Core Competencies
                </h4>
                <div className="flex flex-wrap gap-3">
                  {skills.map((skill, index) => (
                    <span
                      key={index}
                      className="px-4 py-2 bg-gradient-to-r from-gray-100 to-gray-50 dark:from-gray-800 dark:to-gray-900 
                                 border border-gray-200 dark:border-gray-700 rounded-full text-sm font-medium
                                 hover:from-blue-50 hover:to-cyan-50 dark:hover:from-blue-900/20 dark:hover:to-cyan-900/20
                                 hover:border-blue-200 dark:hover:border-blue-500
                                 transition-all duration-300 hover:-translate-y-1 cursor-default"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column - Stats & Image */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="relative"
          >
            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-6 mb-8">
              {stats.map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  whileHover={{ y: -5 }}
                  className={`relative group cursor-pointer`}
                >
                  <div
                    className={`absolute inset-0 bg-gradient-to-r ${stat.color} rounded-2xl blur opacity-30 group-hover:opacity-50 transition-opacity`}
                  ></div>
                  <div className="relative bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-xl border border-gray-100 dark:border-gray-700 group-hover:shadow-2xl transition-all">
                    <div className="flex items-center justify-between mb-4">
                      <div
                        className={`p-3 rounded-xl bg-gradient-to-r ${stat.color} text-white text-xl`}
                      >
                        {stat.icon}
                      </div>
                      <span className="text-3xl font-bold bg-gradient-to-r bg-clip-text text-transparent bg-gradient-to-r from-gray-800 to-gray-600 dark:from-white dark:to-gray-300">
                        {stat.value}
                      </span>
                    </div>
                    <h4 className="text-sm font-medium text-gray-600 dark:text-gray-400">
                      {stat.label}
                    </h4>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Profile Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="relative"
            >
              <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 rounded-3xl blur opacity-30 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
              <div className="relative bg-white dark:bg-gray-800 rounded-3xl p-6 shadow-2xl border border-gray-100 dark:border-gray-700">
                <div className="flex items-start gap-4">
                  <div className="relative">
                    <div className="w-20 h-20 rounded-2xl bg-gradient-to-r from-blue-500 to-purple-500 p-1">
                      <div className="w-full h-full rounded-xl bg-white dark:bg-gray-800 flex items-center justify-center">
                        <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-blue-100 to-purple-100 dark:from-blue-900 dark:to-purple-900 flex items-center justify-center">
                          <span className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                            SP
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold mb-2">Shiya Pathania</h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
                      HR & Operations Executive | Web UI Tester | e-SOP Master
                      Trainer
                    </p>
                    <div className="flex items-center gap-2">
                      <span className="px-3 py-1 bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 text-green-700 dark:text-green-400 text-xs font-medium rounded-full border border-green-200 dark:border-green-700">
                        Available
                      </span>
                      <span className="text-xs text-gray-500 dark:text-gray-400">
                        Himachal Pradesh, India
                      </span>
                    </div>
                  </div>
                </div>

                <div className="mt-6 pt-6 border-t border-gray-100 dark:border-gray-700">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="text-center">
                      <div className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                        8+
                      </div>
                      <div className="text-xs text-gray-500 dark:text-gray-400">
                        Months Exp
                      </div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold bg-gradient-to-r from-pink-600 to-rose-600 bg-clip-text text-transparent">
                        100%
                      </div>
                      <div className="text-xs text-gray-500 dark:text-gray-400">
                        On Time
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="text-center"
        >
          <div className="inline-flex flex-col sm:flex-row items-center gap-6 p-8 bg-gradient-to-r from-white to-gray-50 dark:from-gray-800 dark:to-gray-900 rounded-3xl shadow-2xl border border-gray-100 dark:border-gray-700">
            <div className="text-left">
              <h3 className="text-2xl font-bold mb-2">
                Ready to Transform Your Operations?
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                Let&rsquo;s collaborate to streamline your HR processes and
                enhance operational efficiency.
              </p>
            </div>
            <div className="flex gap-4">
              <button className="px-8 py-3 bg-gradient-to-r from-blue-600 to-cyan-600 text-white font-semibold rounded-xl hover:shadow-xl hover:shadow-blue-500/25 transition-all duration-300 hover:-translate-y-1">
                <span className="flex items-center gap-2">
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"
                    />
                  </svg>
                  Hire Me
                </span>
              </button>
              <button className="px-8 py-3 bg-gradient-to-r from-gray-100 to-gray-50 dark:from-gray-700 dark:to-gray-800 text-gray-800 dark:text-gray-200 font-semibold rounded-xl border border-gray-200 dark:border-gray-600 hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                <span className="flex items-center gap-2">
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                    />
                  </svg>
                  View Resume
                </span>
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
