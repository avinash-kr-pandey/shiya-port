// components/Sections/Testing.tsx
"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  FaBug,
  FaDesktop,
  FaMobileAlt,
  FaCheckCircle,
  FaRocket,
  FaCode,
  FaChartLine,
  FaTools,
  FaLightbulb,
  FaSearch,
  FaClipboardCheck,
  FaRegClock,
  FaRegStar,
  FaExternalLinkAlt,
  FaPlay,
} from "react-icons/fa";

const Testing = () => {
  const [activeTab, setActiveTab] = useState("methodologies");

  const testingProjects = [
    {
      id: 1,
      title: "Slanster Website Testing",
      category: "Freelance Platform",
      type: "Manual UI Testing",
      status: "completed",
      description:
        "Comprehensive manual testing of a freelance marketplace platform, focusing on user experience, functionality, and performance.",
      tools: [
        "Cross-browser Testing",
        "Usability Testing",
        "Functional Testing",
        "Regression Testing",
      ],
      issues: 45,
      severity: "Critical",
      impact: "Improved user satisfaction by 40%",
      color: "from-blue-500 to-cyan-500",
      icon: <FaDesktop className="w-6 h-6" />,
      achievements: [
        "Identified 15+ critical UI issues",
        "Enhanced mobile responsiveness",
        "Improved form validation",
        "Reduced page load time by 30%",
      ],
    },
    {
      id: 2,
      title: "HR Portal Testing",
      category: "Internal System",
      type: "Functional Testing",
      status: "completed",
      description:
        "End-to-end testing of HR management portal with focus on workflow automation and data integrity.",
      tools: [
        "Workflow Testing",
        "Data Validation",
        "Security Testing",
        "Integration Testing",
      ],
      issues: 28,
      severity: "High",
      impact: "Achieved 99.8% data accuracy",
      color: "from-purple-500 to-pink-500",
      icon: <FaClipboardCheck className="w-6 h-6" />,
      achievements: [
        "Ensured 100% compliance with workflows",
        "Prevented data loss scenarios",
        "Improved system response time",
        "Enhanced error handling",
      ],
    },
    {
      id: 3,
      title: "E-commerce Mobile App",
      category: "Mobile Application",
      type: "Mobile Testing",
      status: "ongoing",
      description:
        "Mobile app testing across multiple devices and platforms with focus on checkout process and payment integration.",
      tools: [
        "Device Testing",
        "Payment Gateway",
        "Performance Testing",
        "API Testing",
      ],
      issues: 32,
      severity: "Medium",
      impact: "Increased conversion rate by 25%",
      color: "from-emerald-500 to-teal-500",
      icon: <FaMobileAlt className="w-6 h-6" />,
      achievements: [
        "Tested on 15+ mobile devices",
        "Optimized checkout flow",
        "Enhanced payment security",
        "Improved app stability",
      ],
    },
  ];

  const methodologies = [
    {
      title: "Functional Testing",
      description:
        "Verifying all features work as expected according to requirements specifications.",
      steps: [
        "Requirement Analysis",
        "Test Case Design",
        "Execution",
        "Defect Reporting",
      ],
      color: "from-blue-500 to-cyan-500",
      icon: <FaCheckCircle className="w-6 h-6" />,
    },
    {
      title: "UI Testing",
      description:
        "Ensuring visual elements are consistent, responsive, and user-friendly across platforms.",
      steps: [
        "Visual Inspection",
        "Responsive Testing",
        "Accessibility Check",
        "Usability Analysis",
      ],
      color: "from-purple-500 to-pink-500",
      icon: <FaDesktop className="w-6 h-6" />,
    },
    {
      title: "Cross-browser Testing",
      description:
        "Testing website functionality across different browsers and devices for consistency.",
      steps: [
        "Browser Selection",
        "Compatibility Check",
        "Feature Validation",
        "Performance Comparison",
      ],
      color: "from-emerald-500 to-teal-500",
      icon: <FaMobileAlt className="w-6 h-6" />,
    },
    {
      title: "Regression Testing",
      description:
        "Verifying that new changes don't break existing functionality.",
      steps: [
        "Impact Analysis",
        "Test Suite Selection",
        "Execution",
        "Results Analysis",
      ],
      color: "from-orange-500 to-red-500",
      icon: <FaCode className="w-6 h-6" />,
    },
  ];

  const tools = [
    {
      name: "Chrome DevTools",
      category: "Development",
      usage: "High",
      icon: "🔧",
    },
    {
      name: "BrowserStack",
      category: "Cross-browser",
      usage: "Medium",
      icon: "🌐",
    },
    { name: "JIRA", category: "Bug Tracking", usage: "High", icon: "🐞" },
    {
      name: "TestRail",
      category: "Test Management",
      usage: "Medium",
      icon: "📋",
    },
    { name: "Postman", category: "API Testing", usage: "Medium", icon: "📬" },
    { name: "Figma", category: "UI Design", usage: "High", icon: "🎨" },
  ];

  const stats = [
    {
      label: "Projects Tested",
      value: "15+",
      icon: <FaRocket />,
      color: "from-blue-500 to-cyan-500",
    },
    {
      label: "Bugs Identified",
      value: "200+",
      icon: <FaBug />,
      color: "from-purple-500 to-pink-500",
    },
    {
      label: "Test Coverage",
      value: "95%",
      icon: <FaChartLine />,
      color: "from-emerald-500 to-teal-500",
    },
    {
      label: "Efficiency Gain",
      value: "40%",
      icon: <FaLightbulb />,
      color: "from-orange-500 to-red-500",
    },
  ];

  return (
    <section id="testing" className="relative py-24 overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-gradient-to-b from-white via-indigo-50/20 to-white dark:from-gray-900 dark:via-indigo-900/10 dark:to-gray-900">
        <div className="absolute top-0 inset-x-0 h-1/3 bg-gradient-to-b from-indigo-500/10 via-transparent to-transparent"></div>
        <div className="absolute bottom-0 inset-x-0 h-1/3 bg-gradient-to-t from-cyan-500/10 via-transparent to-transparent"></div>
      </div>

      {/* Floating Elements */}
      <div className="absolute top-20 right-20 w-72 h-72 bg-gradient-to-r from-indigo-500/10 to-purple-500/10 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-20 left-20 w-80 h-80 bg-gradient-to-r from-cyan-500/10 to-blue-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>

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
            className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-indigo-500/10 to-purple-500/10 dark:from-indigo-500/20 dark:to-purple-500/20 rounded-full mb-6 border border-indigo-200 dark:border-indigo-700"
          >
            <FaBug className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
            <span className="text-sm font-semibold text-indigo-700 dark:text-indigo-300">
              TESTING EXPERTISE
            </span>
          </motion.span>

          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            Manual{" "}
            <span className="relative">
              <span className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
                UI Testing
              </span>
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: "100%" }}
                viewport={{ once: true }}
                transition={{ duration: 1, delay: 0.5 }}
                className="absolute -bottom-2 left-0 h-1 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-full"
              />
            </span>
          </h2>

          <p className="text-lg md:text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Ensuring quality, usability, and flawless user experiences through
            comprehensive manual testing methodologies.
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
                  <div className="mt-2 w-12 h-1 bg-gradient-to-r from-gray-300 to-transparent mx-auto group-hover:from-indigo-500 group-hover:to-purple-500 transition-all"></div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-12"
        >
          <div className="flex flex-wrap gap-3 justify-center">
            {[
              {
                id: "methodologies",
                label: "Methodologies",
                icon: <FaCheckCircle />,
              },
              { id: "projects", label: "Projects", icon: <FaRocket /> },
              { id: "tools", label: "Tools", icon: <FaTools /> },
              { id: "process", label: "Process", icon: <FaPlay /> },
            ].map((tab) => (
              <motion.button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`group relative px-6 py-3 rounded-xl font-medium transition-all duration-300 flex items-center gap-2 ${
                  activeTab === tab.id
                    ? "bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg shadow-indigo-500/25"
                    : "bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700"
                }`}
              >
                <span className="text-lg">{tab.icon}</span>
                <span>{tab.label}</span>
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* Content based on active tab */}
        {activeTab === "methodologies" && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="mb-16"
          >
            <div className="grid md:grid-cols-2 gap-8">
              {methodologies.map((method, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  whileHover={{ y: -10 }}
                  className="group cursor-pointer"
                >
                  <div className="relative h-full">
                    <div
                      className={`absolute -inset-1 bg-gradient-to-r ${method.color} rounded-3xl blur opacity-0 group-hover:opacity-20 transition-opacity duration-500`}
                    ></div>
                    <div className="relative bg-white dark:bg-gray-800 rounded-3xl p-6 border border-gray-200 dark:border-gray-700 group-hover:border-transparent transition-all duration-300 h-full">
                      <div className="flex items-start gap-4 mb-6">
                        <div
                          className={`p-3 rounded-xl bg-gradient-to-r ${method.color} text-white`}
                        >
                          {method.icon}
                        </div>
                        <div className="flex-1">
                          <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-2">
                            {method.title}
                          </h3>
                          <p className="text-gray-600 dark:text-gray-400">
                            {method.description}
                          </p>
                        </div>
                      </div>

                      <div className="mb-6">
                        <h4 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3">
                          Testing Steps
                        </h4>
                        <div className="space-y-2">
                          {method.steps.map((step, idx) => (
                            <div key={idx} className="flex items-center gap-3">
                              <div className="w-6 h-6 rounded-full bg-indigo-100 dark:bg-indigo-900/30 flex items-center justify-center flex-shrink-0">
                                <span className="text-xs font-bold text-indigo-600 dark:text-indigo-400">
                                  {idx + 1}
                                </span>
                              </div>
                              <span className="text-sm text-gray-600 dark:text-gray-400">
                                {step}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div
                        className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${method.color} transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left`}
                      ></div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}

        {activeTab === "projects" && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="mb-16"
          >
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {testingProjects.map((project, index) => (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  whileHover={{ y: -10, scale: 1.02 }}
                  className="group cursor-pointer"
                >
                  <div className="relative h-full">
                    <div
                      className={`absolute -inset-1 bg-gradient-to-r ${project.color} rounded-3xl blur opacity-0 group-hover:opacity-20 transition-opacity duration-500`}
                    ></div>
                    <div className="relative bg-white dark:bg-gray-800 rounded-3xl overflow-hidden border border-gray-200 dark:border-gray-700 group-hover:border-transparent transition-all duration-300 h-full">
                      {/* Header */}
                      <div className="p-6 border-b border-gray-100 dark:border-gray-700">
                        <div className="flex items-start justify-between mb-4">
                          <div
                            className={`p-3 rounded-xl bg-gradient-to-r ${project.color} text-white`}
                          >
                            {project.icon}
                          </div>
                          <div className="flex flex-col items-end">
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
                            <span className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                              {project.type}
                            </span>
                          </div>
                        </div>

                        <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-2">
                          {project.title}
                        </h3>
                        <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                          {project.category}
                        </p>
                        <p className="text-gray-600 dark:text-gray-400 text-sm line-clamp-2">
                          {project.description}
                        </p>
                      </div>

                      {/* Content */}
                      <div className="p-6">
                        {/* Tools */}
                        <div className="mb-6">
                          <div className="flex flex-wrap gap-2">
                            {project.tools.map((tool, idx) => (
                              <span
                                key={idx}
                                className="px-3 py-1.5 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 text-xs font-medium rounded-full"
                              >
                                {tool}
                              </span>
                            ))}
                          </div>
                        </div>

                        {/* Metrics */}
                        <div className="grid grid-cols-2 gap-4 mb-6">
                          <div className="text-center p-3 bg-gray-50 dark:bg-gray-700/50 rounded-xl">
                            <div className="text-lg font-bold text-indigo-600 dark:text-indigo-400">
                              {project.issues}
                            </div>
                            <div className="text-xs text-gray-600 dark:text-gray-400">
                              Issues Found
                            </div>
                          </div>
                          <div className="text-center p-3 bg-gray-50 dark:bg-gray-700/50 rounded-xl">
                            <div className="text-lg font-bold text-emerald-600 dark:text-emerald-400">
                              {project.severity}
                            </div>
                            <div className="text-xs text-gray-600 dark:text-gray-400">
                              Severity
                            </div>
                          </div>
                        </div>

                        {/* Impact */}
                        <div className="mb-6">
                          <div className="p-3 bg-gradient-to-r from-indigo-50 to-purple-50 dark:from-indigo-900/20 dark:to-purple-900/20 rounded-xl border border-indigo-100 dark:border-indigo-800">
                            <div className="text-sm font-semibold text-indigo-700 dark:text-indigo-300 mb-1">
                              Key Impact
                            </div>
                            <div className="text-sm text-indigo-600 dark:text-indigo-400">
                              {project.impact}
                            </div>
                          </div>
                        </div>

                        {/* View Details */}
                        <button className="w-full py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold rounded-xl hover:shadow-lg hover:shadow-indigo-500/25 transition-all">
                          View Detailed Report
                        </button>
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
          </motion.div>
        )}

        {activeTab === "tools" && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="mb-16"
          >
            <div className="bg-gradient-to-br from-white to-gray-50 dark:from-gray-800 dark:to-gray-900 rounded-3xl p-8 border border-gray-200 dark:border-gray-700">
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {tools.map((tool, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.3, delay: index * 0.1 }}
                    whileHover={{ y: -5 }}
                    className="group"
                  >
                    <div className="relative p-6 bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 group-hover:border-indigo-300 dark:group-hover:border-indigo-500 transition-all">
                      <div className="flex items-start justify-between mb-4">
                        <div className="text-3xl">{tool.icon}</div>
                        <span
                          className={`px-3 py-1 text-xs font-semibold rounded-full ${
                            tool.usage === "High"
                              ? "bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400"
                              : "bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400"
                          }`}
                        >
                          {tool.usage} Usage
                        </span>
                      </div>

                      <h4 className="text-lg font-bold text-gray-800 dark:text-white mb-2">
                        {tool.name}
                      </h4>
                      <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                        {tool.category}
                      </p>

                      <div className="flex items-center justify-between">
                        <div className="text-sm text-gray-500 dark:text-gray-400">
                          Proficiency
                        </div>
                        <div className="flex">
                          {[...Array(3)].map((_, i) => (
                            <FaRegStar
                              key={i}
                              className={`w-4 h-4 ${
                                i <
                                (tool.usage === "High"
                                  ? 3
                                  : tool.usage === "Medium"
                                  ? 2
                                  : 1)
                                  ? "text-yellow-500 fill-yellow-500"
                                  : "text-gray-300 dark:text-gray-700"
                              }`}
                            />
                          ))}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        )}

        {activeTab === "process" && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="mb-16"
          >
            <div className="relative">
              <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 rounded-4xl blur opacity-20"></div>
              <div className="relative bg-gradient-to-br from-white to-gray-50 dark:from-gray-800 dark:to-gray-900 rounded-4xl p-8 md:p-12 overflow-hidden">
                <div className="grid lg:grid-cols-2 gap-8 items-center">
                  <div>
                    <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-6">
                      Testing Process Workflow
                    </h3>

                    <div className="space-y-6">
                      {[
                        {
                          step: "Requirement Analysis",
                          description:
                            "Understanding project requirements and creating test objectives",
                          duration: "1-2 Days",
                          icon: "🔍",
                        },
                        {
                          step: "Test Planning",
                          description:
                            "Developing test strategy and creating detailed test cases",
                          duration: "2-3 Days",
                          icon: "📋",
                        },
                        {
                          step: "Test Execution",
                          description:
                            "Manual testing, bug identification, and reporting",
                          duration: "3-5 Days",
                          icon: "🚀",
                        },
                        {
                          step: "Reporting & Review",
                          description:
                            "Detailed bug reports and recommendations for improvements",
                          duration: "1-2 Days",
                          icon: "📊",
                        },
                      ].map((item, idx) => (
                        <div
                          key={idx}
                          className="flex items-start gap-4 p-4 bg-gray-50 dark:bg-gray-700/50 rounded-xl"
                        >
                          <div className="w-12 h-12 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-500 flex items-center justify-center text-white text-xl">
                            {item.icon}
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center justify-between mb-2">
                              <h4 className="font-bold text-gray-800 dark:text-white">
                                {item.step}
                              </h4>
                              <span className="text-sm text-gray-500 dark:text-gray-400 flex items-center gap-1">
                                <FaRegClock className="w-3 h-3" />
                                {item.duration}
                              </span>
                            </div>
                            <p className="text-sm text-gray-600 dark:text-gray-400">
                              {item.description}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="bg-white dark:bg-gray-800 rounded-3xl p-6 border border-gray-200 dark:border-gray-700">
                    <h4 className="text-xl font-bold mb-6 text-gray-800 dark:text-white">
                      Quality Metrics
                    </h4>

                    <div className="space-y-6">
                      {[
                        {
                          metric: "Bug Detection Rate",
                          value: "95%",
                          color: "from-indigo-500 to-purple-500",
                        },
                        {
                          metric: "Test Coverage",
                          value: "98%",
                          color: "from-emerald-500 to-teal-500",
                        },
                        {
                          metric: "Regression Prevention",
                          value: "90%",
                          color: "from-blue-500 to-cyan-500",
                        },
                        {
                          metric: "Client Satisfaction",
                          value: "96%",
                          color: "from-rose-500 to-pink-500",
                        },
                      ].map((item, idx) => (
                        <div key={idx}>
                          <div className="flex justify-between text-sm mb-2">
                            <span className="text-gray-600 dark:text-gray-400">
                              {item.metric}
                            </span>
                            <span className="font-bold text-indigo-600 dark:text-indigo-400">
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

                    <div className="mt-8 p-4 bg-indigo-50 dark:bg-indigo-900/20 rounded-xl border border-indigo-100 dark:border-indigo-800">
                      <p className="text-sm text-indigo-700 dark:text-indigo-300">
                        <strong>Average turnaround:</strong> 7-10 days for
                        complete testing cycle
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="text-center"
        >
          <div className="inline-flex flex-col items-center gap-6 bg-gradient-to-r from-gray-50 to-white dark:from-gray-800 dark:to-gray-900 rounded-3xl p-8 border border-gray-200 dark:border-gray-700 shadow-xl">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-r from-indigo-500 to-purple-500 flex items-center justify-center">
              <FaBug className="w-8 h-8 text-white" />
            </div>

            <div>
              <h3 className="text-2xl font-bold mb-2 text-gray-800 dark:text-white">
                Need Expert Testing?
              </h3>
              <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto mb-6">
                Lets&rsquo; ensure your web application delivers flawless user
                experiences through comprehensive manual testing.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <button className="px-8 py-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold rounded-2xl hover:shadow-xl hover:shadow-indigo-500/25 transition-all duration-300 hover:-translate-y-1">
                <span className="flex items-center gap-3">
                  <FaPlay className="w-5 h-5" />
                  <span>Start Testing Project</span>
                </span>
              </button>
              <button className="px-8 py-4 bg-gradient-to-r from-gray-100 to-gray-50 dark:from-gray-800 dark:to-gray-900 text-gray-800 dark:text-gray-200 font-semibold rounded-2xl border border-gray-200 dark:border-gray-700 hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                <span className="flex items-center gap-3">
                  <FaExternalLinkAlt className="w-5 h-5" />
                  <span>View Sample Reports</span>
                </span>
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Testing;
