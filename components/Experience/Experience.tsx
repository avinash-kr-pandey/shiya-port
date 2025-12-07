// components/Sections/Experience.tsx
"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  FaBriefcase,
  FaCalendar,
  FaMapMarkerAlt,
  FaChevronRight,
  FaRocket,
  FaUsers,
  FaChartLine,
  FaCogs,
  FaAward,
  FaLightbulb,
  FaTasks,
  FaHandshake,
} from "react-icons/fa";

const Experience = () => {
  const [activeCompany, setActiveCompany] = useState("menrol");

  const experiences = [
    {
      id: 1,
      company: "Menrol Skills Pvt. Ltd.",
      role: "HR cum Operation Executive",
      period: "July 2024 – Present",
      type: "Full-time",
      location: "Himachal Pradesh, India",
      description:
        "Leading HR operations and project coordination for DDU-GKY skill development initiatives.",
      color: "from-blue-500 to-cyan-500",
      icon: <FaBriefcase className="w-6 h-6" />,
      achievements: [
        "Managed end-to-end HR operations for 500+ candidates",
        "Achieved 100% compliance with SRLM and MoRD guidelines",
        "Reduced operational costs by 15% through process optimization",
        "Improved team productivity by 30% with new training protocols",
      ],
      skills: [
        "HR Management",
        "Project Coordination",
        "Compliance",
        "Training & Development",
        "Data Analysis",
        "Team Leadership",
      ],
      projects: [
        {
          name: "DDU-GKY Implementation",
          status: "Completed",
          impact: "500+ placements",
        },
        {
          name: "e-SOP Training Program",
          status: "Ongoing",
          impact: "40+ trainers certified",
        },
        {
          name: "Digital HR Transformation",
          status: "Planning",
          impact: "Expected 50% efficiency gain",
        },
      ],
    },
    {
      id: 2,
      company: "Menrol Skills Pvt. Ltd.",
      role: "HR cum Operation Executive Intern",
      period: "Jan 2024 – July 2024",
      type: "Internship",
      location: "Himachal Pradesh, India",
      description:
        "Assisted in HR operations and project coordination, gaining hands-on experience in skill development projects.",
      color: "from-purple-500 to-pink-500",
      icon: <FaBriefcase className="w-6 h-6" />,
      achievements: [
        "Supported recruitment and onboarding of 200+ candidates",
        "Maintained 100% accuracy in documentation and reporting",
        "Assisted in organizing 15+ training sessions",
        'Received "Outstanding Intern" recognition',
      ],
      skills: [
        "Recruitment Support",
        "Documentation",
        "Training Coordination",
        "Data Entry",
        "Communication",
        "Microsoft Office",
      ],
      projects: [
        {
          name: "Candidate Enrollment",
          status: "Completed",
          impact: "200+ enrollments",
        },
        {
          name: "Training Documentation",
          status: "Completed",
          impact: "Zero errors maintained",
        },
      ],
    },
  ];

  const stats = [
    {
      label: "Projects Managed",
      value: "8+",
      icon: <FaRocket />,
      color: "from-blue-500 to-cyan-500",
    },
    {
      label: "Team Members",
      value: "50+",
      icon: <FaUsers />,
      color: "from-purple-500 to-pink-500",
    },
    {
      label: "Efficiency Gain",
      value: "30%",
      icon: <FaChartLine />,
      color: "from-emerald-500 to-teal-500",
    },
    {
      label: "Processes Optimized",
      value: "15+",
      icon: <FaCogs />,
      color: "from-orange-500 to-red-500",
    },
  ];

  const activeExperience =
    experiences.find((exp) =>
      exp.company.toLowerCase().includes(activeCompany)
    ) || experiences[0];

  return (
    <section id="experience" className="relative py-24 overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-gradient-to-b from-white via-blue-50/20 to-white dark:from-gray-900 dark:via-blue-900/10 dark:to-gray-900">
        <div className="absolute top-0 inset-x-0 h-1/3 bg-gradient-to-b from-blue-500/10 via-transparent to-transparent"></div>
        <div className="absolute bottom-0 inset-x-0 h-1/3 bg-gradient-to-t from-cyan-500/10 via-transparent to-transparent"></div>
      </div>

      {/* Floating Elements */}
      <div className="absolute top-20 right-20 w-72 h-72 bg-gradient-to-r from-blue-500/10 to-cyan-500/10 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-20 left-20 w-80 h-80 bg-gradient-to-r from-purple-500/10 to-pink-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>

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
            className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-500/10 to-cyan-500/10 dark:from-blue-500/20 dark:to-cyan-500/20 rounded-full mb-6 border border-blue-200 dark:border-blue-700"
          >
            <FaBriefcase className="w-5 h-5 text-blue-600 dark:text-blue-400" />
            <span className="text-sm font-semibold text-blue-700 dark:text-blue-300">
              PROFESSIONAL JOURNEY
            </span>
          </motion.span>

          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            Work{" "}
            <span className="relative">
              <span className="bg-gradient-to-r from-blue-600 via-cyan-600 to-teal-600 bg-clip-text text-transparent">
                Experience
              </span>
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: "100%" }}
                viewport={{ once: true }}
                transition={{ duration: 1, delay: 0.5 }}
                className="absolute -bottom-2 left-0 h-1 bg-gradient-to-r from-blue-600 to-cyan-600 rounded-full"
              />
            </span>
          </h2>

          <p className="text-lg md:text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            A journey of growth, leadership, and impactful contributions in HR
            operations and project management.
          </p>
        </motion.div>

        {/* Stats Banner */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-16"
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
                  className="text-center group cursor-pointer"
                >
                  <div
                    className={`inline-flex p-4 rounded-2xl bg-gradient-to-r ${stat.color} mb-4 text-white group-hover:scale-110 transition-transform`}
                  >
                    <div className="text-2xl">{stat.icon}</div>
                  </div>
                  <div className="text-3xl md:text-4xl font-bold mb-2 bg-gradient-to-r from-gray-800 to-gray-600 dark:from-white dark:to-gray-300 bg-clip-text text-transparent">
                    {stat.value}
                  </div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">
                    {stat.label}
                  </div>
                  <div className="mt-2 w-12 h-1 bg-gradient-to-r from-gray-300 to-transparent mx-auto group-hover:from-blue-500 group-hover:to-cyan-500 transition-all"></div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-12">
          {/* Left Column - Company Selector */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-1"
          >
            <div className="sticky top-24 space-y-6">
              <div className="bg-gradient-to-br from-white to-gray-50 dark:from-gray-800 dark:to-gray-900 rounded-3xl p-6 border border-gray-200 dark:border-gray-700">
                <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-6">
                  Experience Timeline
                </h3>

                <div className="space-y-4">
                  {experiences.map((exp, index) => (
                    <motion.button
                      key={exp.id}
                      onClick={() =>
                        setActiveCompany(
                          exp.company.toLowerCase().split(" ")[0]
                        )
                      }
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.3, delay: index * 0.1 }}
                      whileHover={{ x: 5 }}
                      whileTap={{ scale: 0.98 }}
                      className={`w-full text-left p-4 rounded-2xl transition-all duration-300 ${
                        activeCompany ===
                        exp.company.toLowerCase().split(" ")[0]
                          ? `bg-gradient-to-r ${exp.color} text-white shadow-lg`
                          : "bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600"
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div
                            className={`p-2 rounded-lg ${
                              activeCompany ===
                              exp.company.toLowerCase().split(" ")[0]
                                ? "bg-white/20"
                                : "bg-white dark:bg-gray-800"
                            }`}
                          >
                            {exp.icon}
                          </div>
                          <div>
                            <div className="font-bold">{exp.company}</div>
                            <div
                              className={`text-sm ${
                                activeCompany ===
                                exp.company.toLowerCase().split(" ")[0]
                                  ? "text-white/80"
                                  : "text-gray-600 dark:text-gray-400"
                              }`}
                            >
                              {exp.role}
                            </div>
                          </div>
                        </div>
                        <FaChevronRight
                          className={`w-4 h-4 transition-transform ${
                            activeCompany ===
                            exp.company.toLowerCase().split(" ")[0]
                              ? "rotate-90"
                              : ""
                          }`}
                        />
                      </div>
                      <div
                        className={`mt-3 text-xs ${
                          activeCompany ===
                          exp.company.toLowerCase().split(" ")[0]
                            ? "text-white/90"
                            : "text-gray-500 dark:text-gray-500"
                        }`}
                      >
                        {exp.period}
                      </div>
                    </motion.button>
                  ))}
                </div>

                {/* Experience Summary */}
                <div className="mt-8 pt-6 border-t border-gray-200 dark:border-gray-700">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-r from-blue-500 to-cyan-500 flex items-center justify-center">
                      <FaAward className="w-4 h-4 text-white" />
                    </div>
                    <h4 className="font-bold text-gray-800 dark:text-white">
                      Career Highlights
                    </h4>
                  </div>
                  <ul className="space-y-2">
                    {[
                      "Led HR operations for 500+ candidates",
                      "Achieved 100% compliance across projects",
                      "Trained 40+ team members in e-SOP",
                      "Reduced operational costs by 15%",
                    ].map((highlight, idx) => (
                      <li
                        key={idx}
                        className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400"
                      >
                        <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                        {highlight}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column - Experience Details */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="lg:col-span-2"
          >
            <div className="space-y-8">
              {/* Main Experience Card */}
              <div className="group">
                <div
                  className={`absolute -inset-1 bg-gradient-to-r ${activeExperience.color} rounded-4xl blur opacity-30 group-hover:opacity-50 transition-opacity duration-500`}
                ></div>
                <div className="relative bg-gradient-to-br from-white to-gray-50 dark:from-gray-800 dark:to-gray-900 rounded-4xl p-8 border border-gray-200 dark:border-gray-700">
                  {/* Header */}
                  <div className="flex flex-col md:flex-row md:items-start justify-between gap-6 mb-8">
                    <div className="flex-1">
                      <div className="flex items-center gap-4 mb-4">
                        <div
                          className={`p-3 rounded-xl bg-gradient-to-r ${activeExperience.color} text-white`}
                        >
                          {activeExperience.icon}
                        </div>
                        <div>
                          <h3 className="text-2xl font-bold text-gray-800 dark:text-white">
                            {activeExperience.role}
                          </h3>
                          <p className="text-lg text-gray-700 dark:text-gray-300">
                            {activeExperience.company}
                          </p>
                        </div>
                      </div>

                      <div className="flex flex-wrap gap-4">
                        <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
                          <FaCalendar className="w-4 h-4" />
                          <span>{activeExperience.period}</span>
                        </div>
                        <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
                          <FaMapMarkerAlt className="w-4 h-4" />
                          <span>{activeExperience.location}</span>
                        </div>
                        <span className="px-3 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 text-sm font-semibold rounded-full">
                          {activeExperience.type}
                        </span>
                      </div>
                    </div>

                    <div className="flex-shrink-0">
                      <div className="text-center">
                        <div className="text-3xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 dark:from-white dark:to-gray-300 bg-clip-text text-transparent">
                          {activeExperience.id === 1 ? "Current" : "Completed"}
                        </div>
                        <div className="text-sm text-gray-600 dark:text-gray-400">
                          Status
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Description */}
                  <div className="mb-8">
                    <p className="text-gray-600 dark:text-gray-400 text-lg leading-relaxed">
                      {activeExperience.description}
                    </p>
                  </div>

                  {/* Achievements */}
                  <div className="mb-8">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-8 h-8 rounded-full bg-gradient-to-r from-emerald-500 to-teal-500 flex items-center justify-center">
                        <FaLightbulb className="w-4 h-4 text-white" />
                      </div>
                      <h4 className="text-xl font-bold text-gray-800 dark:text-white">
                        Key Achievements
                      </h4>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {activeExperience.achievements.map(
                        (achievement, index) => (
                          <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 10 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.3, delay: index * 0.1 }}
                            className="flex items-start gap-3 p-3 bg-gray-50 dark:bg-gray-700/50 rounded-xl"
                          >
                            <div className="w-6 h-6 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center flex-shrink-0 mt-0.5">
                              <FaChevronRight className="w-3 h-3 text-blue-600 dark:text-blue-400" />
                            </div>
                            <span className="text-gray-700 dark:text-gray-300">
                              {achievement}
                            </span>
                          </motion.div>
                        )
                      )}
                    </div>
                  </div>

                  {/* Skills */}
                  <div className="mb-8">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-8 h-8 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center">
                        <FaCogs className="w-4 h-4 text-white" />
                      </div>
                      <h4 className="text-xl font-bold text-gray-800 dark:text-white">
                        Skills Applied
                      </h4>
                    </div>

                    <div className="flex flex-wrap gap-3">
                      {activeExperience.skills.map((skill, index) => (
                        <motion.span
                          key={index}
                          initial={{ opacity: 0, scale: 0.9 }}
                          whileInView={{ opacity: 1, scale: 1 }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.3, delay: index * 0.05 }}
                          whileHover={{ scale: 1.05 }}
                          className="px-4 py-2 bg-gradient-to-r from-gray-100 to-gray-50 dark:from-gray-700 dark:to-gray-800 text-gray-800 dark:text-gray-300 rounded-full font-medium border border-gray-200 dark:border-gray-600"
                        >
                          {skill}
                        </motion.span>
                      ))}
                    </div>
                  </div>

                  {/* Projects */}
                  <div>
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-8 h-8 rounded-full bg-gradient-to-r from-orange-500 to-red-500 flex items-center justify-center">
                        <FaTasks className="w-4 h-4 text-white" />
                      </div>
                      <h4 className="text-xl font-bold text-gray-800 dark:text-white">
                        Key Projects
                      </h4>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      {activeExperience.projects.map((project, index) => (
                        <motion.div
                          key={index}
                          initial={{ opacity: 0, y: 10 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.3, delay: index * 0.1 }}
                          className="bg-white dark:bg-gray-800 rounded-xl p-4 border border-gray-200 dark:border-gray-700"
                        >
                          <div className="flex items-center justify-between mb-3">
                            <h5 className="font-bold text-gray-800 dark:text-white">
                              {project.name}
                            </h5>
                            <span
                              className={`px-2 py-1 text-xs font-semibold rounded-full ${
                                project.status === "Completed"
                                  ? "bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400"
                                  : project.status === "Ongoing"
                                  ? "bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400"
                                  : "bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-400"
                              }`}
                            >
                              {project.status}
                            </span>
                          </div>
                          <p className="text-sm text-gray-600 dark:text-gray-400">
                            {project.impact}
                          </p>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Methodology */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.6 }}
                className="bg-gradient-to-br from-white to-gray-50 dark:from-gray-800 dark:to-gray-900 rounded-3xl p-6 border border-gray-200 dark:border-gray-700"
              >
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 flex items-center justify-center">
                    <FaChartLine className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-800 dark:text-white">
                      Work Methodology
                    </h3>
                    <p className="text-gray-600 dark:text-gray-400">
                      Approach to HR operations and project management
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {[
                    {
                      title: "Data-Driven Decisions",
                      description:
                        "Using analytics to inform HR strategies and measure impact",
                      icon: <FaChartLine className="w-5 h-5" />,
                      color: "from-blue-500 to-cyan-500",
                    },
                    {
                      title: "Process Optimization",
                      description:
                        "Continuously improving workflows for maximum efficiency",
                      icon: <FaCogs className="w-5 h-5" />,
                      color: "from-purple-500 to-pink-500",
                    },
                    {
                      title: "Team Collaboration",
                      description:
                        "Fostering cross-functional teamwork and communication",
                      icon: <FaUsers className="w-5 h-5" />,
                      color: "from-emerald-500 to-teal-500",
                    },
                    {
                      title: "Stakeholder Engagement",
                      description:
                        "Building strong relationships with all project stakeholders",
                      icon: <FaHandshake className="w-5 h-5" />,
                      color: "from-orange-500 to-red-500",
                    },
                  ].map((method, index) => (
                    <div
                      key={index}
                      className="flex items-start gap-4 p-4 bg-gray-50 dark:bg-gray-700/50 rounded-xl"
                    >
                      <div
                        className={`p-3 rounded-lg bg-gradient-to-r ${method.color} text-white`}
                      >
                        {method.icon}
                      </div>
                      <div>
                        <h4 className="font-bold text-gray-800 dark:text-white mb-2">
                          {method.title}
                        </h4>
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                          {method.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="text-center mt-16"
        >
          <div className="inline-flex flex-col items-center gap-6 max-w-3xl mx-auto">
            <div className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 dark:from-white dark:to-gray-300 bg-clip-text text-transparent">
              Ready to Leverage This Experience?
            </div>
            <p className="text-gray-600 dark:text-gray-400">
              Let&rsquo;s discuss how my HR operations and project management
              expertise can benefit your organization.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="px-8 py-4 bg-gradient-to-r from-blue-600 to-cyan-600 text-white font-semibold rounded-2xl hover:shadow-xl hover:shadow-blue-500/25 transition-all duration-300 hover:-translate-y-1">
                <span className="flex items-center gap-3">
                  <FaHandshake className="w-5 h-5" />
                  <span>Discuss Collaboration</span>
                </span>
              </button>
              <button className="px-8 py-4 bg-gradient-to-r from-gray-100 to-gray-50 dark:from-gray-800 dark:to-gray-900 text-gray-800 dark:text-gray-200 font-semibold rounded-2xl border border-gray-200 dark:border-gray-700 hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                <span className="flex items-center gap-3">
                  <FaBriefcase className="w-5 h-5" />
                  <span>View Full Resume</span>
                </span>
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Experience;
