// components/Sections/Achievements.tsx
"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  FaTrophy,
  FaAward,
  FaCertificate,
  FaStar,
  FaMedal,
  FaRocket,
  FaLightbulb,
  FaUsers,
} from "react-icons/fa";

const Achievements = () => {
  const achievements = [
    {
      id: 1,
      title: "e-SOP Master Trainer",
      description:
        "Certified as Master Trainer for implementing electronic Standard Operating Procedures across teams",
      icon: <FaAward className="w-8 h-8" />,
      color: "from-yellow-500 to-amber-500",
      bgColor:
        "bg-gradient-to-br from-yellow-50 to-amber-50 dark:from-yellow-900/20 dark:to-amber-900/20",
      year: "2024",
      category: "Training Excellence",
    },
    {
      id: 2,
      title: "Project Excellence Award",
      description:
        "Recognized for outstanding contribution to DDU-GKY project implementation and management",
      icon: <FaTrophy className="w-8 h-8" />,
      color: "from-purple-500 to-pink-500",
      bgColor:
        "bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20",
      year: "2024",
      category: "Project Management",
    },
    {
      id: 3,
      title: "Quality Testing Excellence",
      description:
        "Acknowledged for identifying critical UI issues that significantly improved platform user experience",
      icon: <FaCertificate className="w-8 h-8" />,
      color: "from-blue-500 to-cyan-500",
      bgColor:
        "bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-blue-900/20 dark:to-cyan-900/20",
      year: "2024",
      category: "Quality Assurance",
    },
    {
      id: 4,
      title: "Training Excellence Award",
      description:
        "Received positive feedback for effective training delivery and team skill development",
      icon: <FaStar className="w-8 h-8" />,
      color: "from-green-500 to-emerald-500",
      bgColor:
        "bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20",
      year: "2023",
      category: "Training & Development",
    },
    {
      id: 5,
      title: "Process Innovation Award",
      description:
        "Implemented innovative HR processes that improved operational efficiency by 40%",
      icon: <FaRocket className="w-8 h-8" />,
      color: "from-orange-500 to-red-500",
      bgColor:
        "bg-gradient-to-br from-orange-50 to-red-50 dark:from-orange-900/20 dark:to-red-900/20",
      year: "2023",
      category: "Process Improvement",
    },
    {
      id: 6,
      title: "Team Leadership Recognition",
      description:
        "Recognized for exceptional leadership in managing cross-functional teams",
      icon: <FaUsers className="w-8 h-8" />,
      color: "from-indigo-500 to-purple-500",
      bgColor:
        "bg-gradient-to-br from-indigo-50 to-purple-50 dark:from-indigo-900/20 dark:to-purple-900/20",
      year: "2023",
      category: "Leadership",
    },
    {
      id: 7,
      title: "Innovation in HR Practices",
      description:
        "Introduced innovative HR practices that enhanced employee engagement and satisfaction",
      icon: <FaLightbulb className="w-8 h-8" />,
      color: "from-teal-500 to-blue-500",
      bgColor:
        "bg-gradient-to-br from-teal-50 to-blue-50 dark:from-teal-900/20 dark:to-blue-900/20",
      year: "2023",
      category: "Innovation",
    },
    {
      id: 8,
      title: "Compliance Excellence",
      description:
        "Achieved 100% compliance in SRLM and MoRD guidelines for all projects",
      icon: <FaMedal className="w-8 h-8" />,
      color: "from-rose-500 to-pink-500",
      bgColor:
        "bg-gradient-to-br from-rose-50 to-pink-50 dark:from-rose-900/20 dark:to-pink-900/20",
      year: "2023",
      category: "Compliance",
    },
  ];

  const stats = [
    { value: "100%", label: "Project Success Rate", change: "+5%" },
    { value: "40+", label: "Team Members Trained", change: "Monthly" },
    { value: "98%", label: "Client Satisfaction", change: "+3%" },
    { value: "50+", label: "Process Improvements", change: "Implemented" },
  ];

  return (
    <section id="achievements" className="relative py-24 overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-gradient-to-b from-white via-gray-50/50 to-white dark:from-gray-900 dark:via-gray-800/50 dark:to-gray-900">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-blue-500/5 via-transparent to-transparent"></div>
        <div className="absolute bottom-0 inset-x-0 h-1/3 bg-gradient-to-t from-white dark:from-gray-900 via-transparent to-transparent"></div>
      </div>

      {/* Animated Orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gradient-to-r from-yellow-500/10 to-amber-500/10 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-gradient-to-r from-purple-500/10 to-pink-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>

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
            className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-yellow-500/10 to-amber-500/10 dark:from-yellow-500/20 dark:to-amber-500/20 rounded-full mb-6 border border-yellow-200 dark:border-yellow-700"
          >
            <FaTrophy className="w-5 h-5 text-yellow-600 dark:text-yellow-400" />
            <span className="text-sm font-semibold text-yellow-700 dark:text-yellow-300">
              ACHIEVEMENTS & RECOGNITIONS
            </span>
          </motion.span>

          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            Celebrating{" "}
            <span className="relative">
              <span className="bg-gradient-to-r from-yellow-500 via-amber-500 to-orange-500 bg-clip-text text-transparent">
                Excellence
              </span>
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: "100%" }}
                viewport={{ once: true }}
                transition={{ duration: 1, delay: 0.5 }}
                className="absolute -bottom-2 left-0 h-1 bg-gradient-to-r from-yellow-500 to-orange-500 rounded-full"
              />
            </span>
          </h2>

          <p className="text-lg md:text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Recognitions and milestones that reflect dedication, innovation, and
            exceptional performance in HR operations and project management.
          </p>
        </motion.div>

        {/* Stats Banner */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-20"
        >
          <div className="bg-gradient-to-r from-gray-50 to-white dark:from-gray-800 dark:to-gray-900 rounded-3xl p-8 border border-gray-100 dark:border-gray-700 shadow-2xl">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {stats.map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  whileHover={{ y: -5 }}
                  className="text-center"
                >
                  <div className="text-4xl md:text-5xl font-bold mb-2 bg-gradient-to-r from-gray-800 to-gray-600 dark:from-white dark:to-gray-300 bg-clip-text text-transparent">
                    {stat.value}
                  </div>
                  <div className="text-sm text-gray-600 dark:text-gray-400 mb-1">
                    {stat.label}
                  </div>
                  <div className="inline-flex items-center gap-1 px-3 py-1 bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-400 text-xs font-medium rounded-full">
                    <span>↑</span>
                    <span>{stat.change}</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Achievements Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {achievements.map((achievement, index) => (
            <motion.div
              key={achievement.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -10, scale: 1.02 }}
              className="group cursor-pointer"
            >
              <div className="relative h-full">
                {/* Background Glow */}
                <div
                  className={`absolute inset-0 bg-gradient-to-r ${achievement.color} rounded-3xl blur opacity-0 group-hover:opacity-20 transition-opacity duration-500`}
                ></div>

                {/* Card */}
                <div
                  className={`relative h-full ${achievement.bgColor} rounded-3xl p-6 border border-gray-200 dark:border-gray-700 group-hover:border-transparent transition-all duration-300 overflow-hidden`}
                >
                  {/* Year Badge */}
                  <div className="absolute top-4 right-4">
                    <span className="px-3 py-1 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm text-xs font-semibold rounded-full border border-gray-200 dark:border-gray-700">
                      {achievement.year}
                    </span>
                  </div>

                  {/* Icon */}
                  <div
                    className={`mb-6 inline-flex p-4 rounded-2xl bg-gradient-to-r ${achievement.color} text-white shadow-lg`}
                  >
                    {achievement.icon}
                  </div>

                  {/* Category */}
                  <div className="mb-2">
                    <span className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                      {achievement.category}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="text-xl font-bold mb-3 text-gray-800 dark:text-white">
                    {achievement.title}
                  </h3>

                  {/* Description */}
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-6 leading-relaxed">
                    {achievement.description}
                  </p>

                  {/* Bottom Gradient Line */}
                  <div
                    className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${achievement.color} transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500`}
                  ></div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Featured Achievement */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative"
        >
          <div className="absolute -inset-1 bg-gradient-to-r from-yellow-500 via-amber-500 to-orange-500 rounded-4xl blur opacity-30 animate-pulse"></div>
          <div className="relative bg-gradient-to-r from-gray-50 to-white dark:from-gray-800 dark:to-gray-900 rounded-4xl p-8 md:p-12 overflow-hidden">
            <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
              <div className="lg:w-2/3">
                <div className="flex items-center gap-4 mb-6">
                  <div className="p-4 bg-gradient-to-r from-yellow-500 to-amber-500 rounded-2xl text-white">
                    <FaTrophy className="w-10 h-10" />
                  </div>
                  <div>
                    <span className="text-sm font-semibold text-amber-600 dark:text-amber-400">
                      FEATURED ACHIEVEMENT
                    </span>
                    <h3 className="text-2xl md:text-3xl font-bold mt-1">
                      e-SOP Master Trainer Certification
                    </h3>
                  </div>
                </div>

                <p className="text-gray-600 dark:text-gray-300 mb-6 text-lg leading-relaxed">
                  This prestigious certification recognizes exceptional
                  expertise in developing and implementing electronic Standard
                  Operating Procedures. It demonstrates advanced skills in
                  process optimization, team training, and compliance management
                  across complex organizational structures.
                </p>

                <div className="flex flex-wrap gap-4">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <span className="text-sm font-medium">
                      Enhanced operational efficiency by 45%
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                    <span className="text-sm font-medium">
                      Trained 40+ team members
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                    <span className="text-sm font-medium">
                      100% compliance achievement
                    </span>
                  </div>
                </div>
              </div>

              <div className="lg:w-1/3">
                <div className="bg-gradient-to-br from-yellow-50 to-amber-50 dark:from-yellow-900/30 dark:to-amber-900/30 rounded-3xl p-6 border border-yellow-200 dark:border-yellow-700">
                  <div className="text-center mb-4">
                    <div className="text-5xl font-bold bg-gradient-to-r from-yellow-600 to-amber-600 bg-clip-text text-transparent">
                      #1
                    </div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">
                      Top Achievement
                    </div>
                  </div>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600 dark:text-gray-400">
                        Impact Score
                      </span>
                      <span className="font-bold text-yellow-600 dark:text-yellow-400">
                        95/100
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600 dark:text-gray-400">
                        Teams Impacted
                      </span>
                      <span className="font-bold text-yellow-600 dark:text-yellow-400">
                        8+
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600 dark:text-gray-400">
                        Process Improved
                      </span>
                      <span className="font-bold text-yellow-600 dark:text-yellow-400">
                        15+
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="text-center mt-20"
        >
          <div className="inline-flex flex-col items-center gap-6">
            <div className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 dark:from-white dark:to-gray-300 bg-clip-text text-transparent">
              Ready to Achieve Together?
            </div>
            <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Let&rsquo;s collaborate to achieve remarkable results and create
              new milestones in HR excellence.
            </p>
            <button className="group px-8 py-4 bg-gradient-to-r from-yellow-500 to-amber-500 text-white font-semibold rounded-2xl hover:shadow-2xl hover:shadow-yellow-500/30 transition-all duration-300 hover:-translate-y-1">
              <span className="flex items-center gap-3">
                <span>Start a Conversation</span>
                <svg
                  className="w-5 h-5 group-hover:translate-x-1 transition-transform"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M13 7l5 5m0 0l-5 5m5-5H6"
                  />
                </svg>
              </span>
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Achievements;
