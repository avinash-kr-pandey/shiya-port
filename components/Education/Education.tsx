// components/Sections/Education.tsx
"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  FaGraduationCap,
  FaCertificate,
  FaBookOpen,
  FaCalendar,
  FaUniversity,
  FaMapMarkerAlt,
  FaStar,
  FaTrophy,
  FaMedal,
  FaAward,
  FaChevronRight,
  FaDownload,
  FaCheckCircle,
} from "react-icons/fa";

// Define types for better TypeScript support
interface BaseEducationItem {
  id: number;
  type: "academic" | "certification";
  description: string;
  icon: React.ReactNode;
  color: string;
  logo: string;
}

interface AcademicItem extends BaseEducationItem {
  type: "academic";
  degree: string;
  institution: string;
  location: string;
  period: string;
  duration: string;
  grade: string;
  courses?: string[];
  skills?: string[];
  achievements?: string[];
}

interface CertificationItem extends BaseEducationItem {
  type: "certification";
  title: string;
  issuer: string;
  period: string;
  duration: string;
  skills?: string[];
  verification?: string;
  // Optional fields for certifications
  institution?: string;
  location?: string;
  grade?: string;
}

type EducationItem = AcademicItem | CertificationItem;

const Education = () => {
  const [activeTab, setActiveTab] = useState<
    "all" | "academic" | "certification"
  >("academic");

  const educationData: EducationItem[] = [
    {
      id: 1,
      type: "academic",
      degree: "MBA (Human Resources)",
      institution: "Govt. PG College, Dharamshala",
      location: "Dharamshala, Himachal Pradesh",
      period: "2023 - 2025",
      duration: "2 Years",
      grade: "CGPA: 8.5/10",
      description:
        "Specialized in Human Resource Management, Organizational Behavior, and Strategic HR Planning.",
      courses: [
        "Strategic HRM",
        "Organizational Behavior",
        "Talent Management",
        "HR Analytics",
        "Employment Law",
      ],
      achievements: [
        "Class Representative",
        "HR Club President",
        "Best Research Paper Award",
      ],
      icon: <FaGraduationCap className="w-8 h-8" />,
      color: "from-blue-500 to-cyan-500",
      logo: "https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=400&q=80",
    },
    {
      id: 2,
      type: "academic",
      degree: "B.Sc. (Mathematics)",
      institution: "MCM DAV College, Kangra",
      location: "Kangra, Himachal Pradesh",
      period: "2020 - 2023",
      duration: "3 Years",
      grade: "CGPA: 8.2/10",
      description:
        "Major in Mathematics with focus on Analytical Reasoning, Statistics, and Computational Methods.",
      courses: [
        "Advanced Calculus",
        "Linear Algebra",
        "Probability Theory",
        "Statistical Methods",
        "Numerical Analysis",
      ],
      achievements: [
        "Mathematics Club Head",
        "Academic Excellence Award",
        "Math Olympiad Participant",
      ],
      icon: <FaBookOpen className="w-8 h-8" />,
      color: "from-purple-500 to-pink-500",
      logo: "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?auto=format&fit=crop&w=400&q=80",
    },
    {
      id: 3,
      type: "certification",
      title: "HR cum Operations Executive",
      issuer: "Menrol Skills Pvt. Ltd.",
      period: "Jan 2024 - Present",
      duration: "6 Months",
      description:
        "Professional certification in HR Operations with specialization in DDU-GKY project management.",
      skills: [
        "HR Management",
        "Project Coordination",
        "Compliance",
        "Team Leadership",
      ],
      verification: "VERIFIED",
      icon: <FaCertificate className="w-8 h-8" />,
      color: "from-emerald-500 to-teal-500",
      logo: "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=400&q=80",
    },
    {
      id: 4,
      type: "certification",
      title: "Organizational Behavior",
      issuer: "Swayam (Govt. of India)",
      period: "Nov 2023",
      duration: "3 Months",
      description:
        "Certification in understanding organizational dynamics, team behavior, and leadership principles.",
      skills: ["Team Dynamics", "Leadership", "Motivation", "Communication"],
      verification: "VERIFIED",
      icon: <FaCertificate className="w-8 h-8" />,
      color: "from-orange-500 to-red-500",
      logo: "https://images.unsplash.com/photo-1559136555-9303baea8ebd?auto=format&fit=crop&w=400&q=80",
    },
    {
      id: 5,
      type: "certification",
      title: "Excel for Business",
      issuer: "Great Learning",
      period: "Oct 2023",
      duration: "2 Months",
      description:
        "Advanced Excel training for business analytics, data management, and reporting.",
      skills: [
        "Data Analysis",
        "Pivot Tables",
        "Advanced Formulas",
        "Dashboard Creation",
      ],
      verification: "VERIFIED",
      icon: <FaCertificate className="w-8 h-8" />,
      color: "from-indigo-500 to-purple-500",
      logo: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=400&q=80",
    },
    {
      id: 6,
      type: "certification",
      title: "Project Management",
      issuer: "Great Learning",
      period: "Sep 2023",
      duration: "2 Months",
      description:
        "Professional project management certification covering methodologies, tools, and best practices.",
      skills: [
        "Project Planning",
        "Risk Management",
        "Agile Methodologies",
        "Stakeholder Management",
      ],
      verification: "VERIFIED",
      icon: <FaCertificate className="w-8 h-8" />,
      color: "from-rose-500 to-pink-500",
      logo: "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=400&q=80",
    },
  ];

  const filteredData =
    activeTab === "all"
      ? educationData
      : educationData.filter((item) => item.type === activeTab);

  const stats = [
    {
      label: "Degrees",
      value: "2",
      icon: <FaGraduationCap />,
      color: "from-blue-500 to-cyan-500",
    },
    {
      label: "Certifications",
      value: "4",
      icon: <FaCertificate />,
      color: "from-purple-500 to-pink-500",
    },
    {
      label: "Years of Study",
      value: "5+",
      icon: <FaCalendar />,
      color: "from-emerald-500 to-teal-500",
    },
    {
      label: "Courses Completed",
      value: "25+",
      icon: <FaBookOpen />,
      color: "from-orange-500 to-red-500",
    },
  ];

  const timelineData = educationData.filter(
    (item): item is AcademicItem => item.type === "academic"
  );

  return (
    <section id="education" className="relative py-24 overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-gradient-to-b from-white via-purple-50/20 to-white dark:from-gray-900 dark:via-purple-900/10 dark:to-gray-900">
        <div className="absolute top-0 inset-x-0 h-1/3 bg-gradient-to-b from-purple-500/10 via-transparent to-transparent"></div>
        <div className="absolute bottom-0 inset-x-0 h-1/3 bg-gradient-to-t from-blue-500/10 via-transparent to-transparent"></div>
      </div>

      {/* Floating Elements */}
      <div className="absolute top-1/4 left-10 w-80 h-80 bg-gradient-to-r from-purple-500/10 to-pink-500/10 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-1/4 right-10 w-96 h-96 bg-gradient-to-r from-blue-500/10 to-cyan-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>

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
            className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-purple-500/10 to-pink-500/10 dark:from-purple-500/20 dark:to-pink-500/20 rounded-full mb-6 border border-purple-200 dark:border-purple-700"
          >
            <FaGraduationCap className="w-5 h-5 text-purple-600 dark:text-purple-400" />
            <span className="text-sm font-semibold text-purple-700 dark:text-purple-300">
              ACADEMIC & PROFESSIONAL
            </span>
          </motion.span>

          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            Educational{" "}
            <span className="relative">
              <span className="bg-gradient-to-r from-purple-600 via-pink-600 to-rose-600 bg-clip-text text-transparent">
                Journey
              </span>
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: "100%" }}
                viewport={{ once: true }}
                transition={{ duration: 1, delay: 0.5 }}
                className="absolute -bottom-2 left-0 h-1 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full"
              />
            </span>
          </h2>

          <p className="text-lg md:text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            A blend of academic excellence and professional certifications that
            shape my expertise in HR and operations.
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
                    className={`inline-flex p-4 rounded-2xl bg-gradient-to-r ${stat.color} mb-4 text-white`}
                  >
                    <div className="text-2xl">{stat.icon}</div>
                  </div>
                  <div className="text-3xl md:text-4xl font-bold mb-2 bg-gradient-to-r from-gray-800 to-gray-600 dark:from-white dark:to-gray-300 bg-clip-text text-transparent">
                    {stat.value}
                  </div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">
                    {stat.label}
                  </div>
                  <div className="mt-2 w-12 h-1 bg-gradient-to-r from-gray-300 to-transparent mx-auto group-hover:from-purple-500 group-hover:to-pink-500 transition-all"></div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Timeline for Academic Journey */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-20"
        >
          <div className="flex items-center gap-3 mb-8">
            <div className="w-8 h-8 rounded-full bg-gradient-to-r from-blue-500 to-cyan-500 flex items-center justify-center">
              <FaUniversity className="w-4 h-4 text-white" />
            </div>
            <h3 className="text-2xl font-bold text-gray-800 dark:text-white">
              Academic Timeline
            </h3>
          </div>

          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-0 md:left-1/2 md:-translate-x-1/2 h-full w-1 bg-gradient-to-b from-blue-500 via-purple-500 to-pink-500 hidden md:block"></div>

            {timelineData.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.2 }}
                className={`relative mb-12 md:mb-16 ${
                  index % 2 === 0
                    ? "md:pr-1/2 md:pl-0 md:text-right"
                    : "md:pl-1/2 md:pr-0"
                }`}
              >
                {/* Timeline Dot */}
                <div
                  className={`absolute left-0 md:left-1/2 w-4 h-4 ${item.color} rounded-full border-4 border-white dark:border-gray-900 transform -translate-x-1.5 md:-translate-x-1/2 -translate-y-1/2 z-10`}
                ></div>

                <div
                  className={`ml-8 md:ml-0 ${
                    index % 2 === 0 ? "md:pr-12" : "md:pl-12"
                  }`}
                >
                  <div className="group">
                    <div
                      className={`absolute -inset-1 bg-gradient-to-r ${item.color} rounded-3xl blur opacity-0 group-hover:opacity-20 transition-opacity duration-500`}
                    ></div>
                    <div className="relative bg-white dark:bg-gray-800 rounded-3xl p-6 border border-gray-200 dark:border-gray-700 group-hover:border-transparent transition-all duration-300">
                      <div className="flex flex-col md:flex-row md:items-start gap-4">
                        {/* Institution Logo */}
                        <div className="w-16 h-16 rounded-xl overflow-hidden flex-shrink-0">
                          <img
                            src={item.logo}
                            alt={item.institution}
                            className="w-full h-full object-cover"
                          />
                        </div>

                        <div className="flex-1">
                          <div className="flex flex-col md:flex-row md:items-center justify-between mb-3">
                            <h4 className="text-xl font-bold text-gray-800 dark:text-white">
                              {item.degree}
                            </h4>
                            <div className="flex items-center gap-2 text-sm">
                              <FaCalendar className="w-4 h-4 text-gray-400" />
                              <span className="text-gray-600 dark:text-gray-400">
                                {item.period}
                              </span>
                            </div>
                          </div>

                          <div className="flex items-center gap-2 mb-3">
                            <FaUniversity className="w-4 h-4 text-purple-500" />
                            <span className="font-medium text-gray-700 dark:text-gray-300">
                              {item.institution}
                            </span>
                          </div>

                          <div className="flex items-center gap-2 mb-4">
                            <FaMapMarkerAlt className="w-4 h-4 text-blue-500" />
                            <span className="text-gray-600 dark:text-gray-400">
                              {item.location}
                            </span>
                          </div>

                          <p className="text-gray-600 dark:text-gray-400 mb-4">
                            {item.description}
                          </p>

                          {/* Courses Section */}
                          {item.courses && item.courses.length > 0 && (
                            <div className="mb-4">
                              <div className="flex items-center gap-2 mb-2">
                                <FaBookOpen className="w-4 h-4 text-blue-500" />
                                <span className="text-sm font-semibold text-gray-700 dark:text-gray-300">
                                  Key Courses:
                                </span>
                              </div>
                              <div className="flex flex-wrap gap-2">
                                {item.courses.slice(0, 3).map((course, idx) => (
                                  <span
                                    key={idx}
                                    className="px-3 py-1.5 bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-400 text-xs font-medium rounded-full"
                                  >
                                    {course}
                                  </span>
                                ))}
                                {item.courses.length > 3 && (
                                  <span className="px-3 py-1.5 bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 text-xs font-medium rounded-full">
                                    +{item.courses.length - 3} more
                                  </span>
                                )}
                              </div>
                            </div>
                          )}

                          {/* Achievements Section */}
                          {item.achievements &&
                            item.achievements.length > 0 && (
                              <div className="mb-4">
                                <div className="flex items-center gap-2 mb-2">
                                  <FaTrophy className="w-4 h-4 text-yellow-500" />
                                  <span className="text-sm font-semibold text-gray-700 dark:text-gray-300">
                                    Achievements:
                                  </span>
                                </div>
                                <ul className="space-y-1">
                                  {item.achievements.map((achievement, idx) => (
                                    <li
                                      key={idx}
                                      className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400"
                                    >
                                      <FaChevronRight className="w-3 h-3 text-purple-500" />
                                      {achievement}
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            )}

                          <div className="flex items-center justify-between pt-4 border-t border-gray-100 dark:border-gray-700">
                            <div className="flex items-center gap-3">
                              <span className="px-3 py-1.5 bg-gradient-to-r from-green-500 to-emerald-500 text-white text-sm font-semibold rounded-full">
                                {item.grade}
                              </span>
                              <span className="text-sm text-gray-600 dark:text-gray-400">
                                {item.duration}
                              </span>
                            </div>
                            <button className="flex items-center gap-2 text-sm font-medium text-purple-600 dark:text-purple-400 hover:text-purple-700 dark:hover:text-purple-300">
                              <span>View Details</span>
                              <FaChevronRight className="w-3 h-3" />
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Certifications Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-gradient-to-r from-emerald-500 to-teal-500 flex items-center justify-center">
                <FaCertificate className="w-4 h-4 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-800 dark:text-white">
                Professional Certifications
              </h3>
            </div>

            <div className="flex gap-2">
              {["all", "academic", "certification"].map((tab) => (
                <button
                  key={tab}
                  onClick={() =>
                    setActiveTab(tab as "all" | "academic" | "certification")
                  }
                  className={`px-4 py-2 text-sm font-medium rounded-full transition-all ${
                    activeTab === tab
                      ? "bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg shadow-purple-500/25"
                      : "bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700"
                  }`}
                >
                  {tab === "all"
                    ? "All"
                    : tab === "academic"
                    ? "Academic"
                    : "Certifications"}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
            {filteredData
              .filter(
                (item) => item.type === "certification" || activeTab === "all"
              )
              .map((cert, index) => {
                if (cert.type === "certification") {
                  return (
                    <motion.div
                      key={cert.id}
                      initial={{ opacity: 0, scale: 0.9 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                      whileHover={{ y: -8 }}
                      className="group cursor-pointer"
                    >
                      <div className="relative h-full">
                        <div
                          className={`absolute -inset-1 bg-gradient-to-r ${cert.color} rounded-3xl blur opacity-0 group-hover:opacity-20 transition-opacity duration-500`}
                        ></div>
                        <div className="relative bg-white dark:bg-gray-800 rounded-3xl p-6 border border-gray-200 dark:border-gray-700 group-hover:border-transparent transition-all duration-300 h-full">
                          <div className="flex items-start gap-4 mb-4">
                            <div
                              className={`p-3 rounded-xl bg-gradient-to-r ${cert.color} text-white`}
                            >
                              {cert.icon}
                            </div>
                            <div className="flex-1">
                              <h4 className="text-lg font-bold text-gray-800 dark:text-white mb-1">
                                {cert.title}
                              </h4>
                              <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                                {cert.issuer}
                              </p>
                              <div className="flex items-center gap-3">
                                <span className="text-xs px-2 py-1 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 rounded-full">
                                  {cert.verification || "VERIFIED"}
                                </span>
                                <span className="text-xs text-gray-500 dark:text-gray-400 flex items-center gap-1">
                                  <FaCalendar className="w-3 h-3" />
                                  {cert.period}
                                </span>
                              </div>
                            </div>
                          </div>

                          <p className="text-gray-600 dark:text-gray-400 text-sm mb-4 line-clamp-2">
                            {cert.description}
                          </p>

                          {/* Skills Section */}
                          {cert.skills && cert.skills.length > 0 && (
                            <div className="mb-4">
                              <div className="flex flex-wrap gap-2">
                                {cert.skills.slice(0, 3).map((skill, idx) => (
                                  <span
                                    key={idx}
                                    className="px-2.5 py-1 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 text-xs font-medium rounded-full"
                                  >
                                    {skill}
                                  </span>
                                ))}
                                {cert.skills.length > 3 && (
                                  <span className="px-2.5 py-1 bg-gray-100 dark:bg-gray-700 text-gray-500 dark:text-gray-400 text-xs font-medium rounded-full">
                                    +{cert.skills.length - 3} more
                                  </span>
                                )}
                              </div>
                            </div>
                          )}

                          <div className="flex items-center justify-between pt-4 border-t border-gray-100 dark:border-gray-700">
                            <div className="text-sm text-gray-600 dark:text-gray-400">
                              {cert.duration}
                            </div>
                            <div className="flex items-center gap-2">
                              <button className="p-2 rounded-full bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 hover:bg-purple-100 dark:hover:bg-purple-900/20 hover:text-purple-600 dark:hover:text-purple-400 transition-colors">
                                <FaDownload className="w-4 h-4" />
                              </button>
                              <button className="text-sm font-medium text-purple-600 dark:text-purple-400 hover:text-purple-700 dark:hover:text-purple-300">
                                View Certificate
                              </button>
                            </div>
                          </div>

                          <div
                            className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${cert.color} transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left`}
                          ></div>
                        </div>
                      </div>
                    </motion.div>
                  );
                }
                return null;
              })}
          </div>
        </motion.div>

        {/* Learning Philosophy */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative mb-16"
        >
          <div className="absolute -inset-1 bg-gradient-to-r from-purple-500 via-pink-500 to-rose-500 rounded-4xl blur opacity-20"></div>
          <div className="relative bg-gradient-to-r from-gray-50 to-white dark:from-gray-800 dark:to-gray-900 rounded-4xl p-8 md:p-12 overflow-hidden">
            <div className="grid lg:grid-cols-2 gap-8 items-center">
              <div>
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center">
                    <FaStar className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-gray-800 dark:text-white">
                      Learning Philosophy
                    </h3>
                    <p className="text-gray-600 dark:text-gray-400">
                      Continuous growth and skill development
                    </p>
                  </div>
                </div>

                <ul className="space-y-4 mb-8">
                  {[
                    "Combining theoretical knowledge with practical application",
                    "Focus on industry-relevant skills and certifications",
                    "Continuous learning through online platforms and workshops",
                    "Applying academic concepts to real-world HR challenges",
                  ].map((item, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <div className="w-6 h-6 rounded-full bg-purple-100 dark:bg-purple-900/30 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <FaCheckCircle className="w-3 h-3 text-purple-600 dark:text-purple-400" />
                      </div>
                      <span className="text-gray-700 dark:text-gray-300">
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-white dark:bg-gray-800 rounded-3xl p-6 border border-gray-200 dark:border-gray-700">
                <div className="text-center mb-6">
                  <div className="text-4xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                    100%
                  </div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">
                    Practical Application
                  </div>
                </div>

                <div className="space-y-4">
                  {[
                    { skill: "HR Operations", progress: 90 },
                    { skill: "Project Management", progress: 85 },
                    { skill: "Web UI Testing", progress: 80 },
                    { skill: "Training & Development", progress: 95 },
                  ].map((item, idx) => (
                    <div key={idx}>
                      <div className="flex justify-between text-sm mb-1">
                        <span className="text-gray-600 dark:text-gray-400">
                          {item.skill}
                        </span>
                        <span className="font-semibold text-purple-600 dark:text-purple-400">
                          {item.progress}%
                        </span>
                      </div>
                      <div className="w-full h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-purple-500 to-pink-500 rounded-full"
                          style={{ width: `${item.progress}%` }}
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
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center">
              <FaGraduationCap className="w-8 h-8 text-white" />
            </div>

            <div>
              <h3 className="text-2xl font-bold mb-2 text-gray-800 dark:text-white">
                Ready to Learn Together?
              </h3>
              <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto mb-6">
                Whether you&rsquo;re looking to share knowledge or discuss
                educational opportunities, let&rsquo;s connect and grow
                together.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <button className="px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-semibold rounded-2xl hover:shadow-xl hover:shadow-purple-500/25 transition-all duration-300 hover:-translate-y-1">
                <span className="flex items-center gap-3">
                  <span>Discuss Opportunities</span>
                  <FaChevronRight className="w-5 h-5" />
                </span>
              </button>
              <button className="px-8 py-4 bg-gradient-to-r from-gray-100 to-gray-50 dark:from-gray-800 dark:to-gray-900 text-gray-800 dark:text-gray-200 font-semibold rounded-2xl border border-gray-200 dark:border-gray-700 hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                <span className="flex items-center gap-3">
                  <FaDownload className="w-5 h-5" />
                  <span>Download Transcript</span>
                </span>
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Education;
