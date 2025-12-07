// components/Sections/Certificates.tsx
"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  FaCertificate,
  FaDownload,
  FaEye,
  FaShare,
  FaStar,
  FaCalendar,
  FaAward,
  FaGraduationCap,
  FaCogs,
  FaChartLine,
  FaCode,
  FaUsers,
} from "react-icons/fa";
import { BsCheckCircleFill } from "react-icons/bs";

interface Certificate {
  id: number;
  title: string;
  issuer: string;
  date: string;
  category: string;
  level: string;
  duration: string;
  skills: string[];
  verification: string;
  image: string;
  downloadUrl: string;
  description: string;
  impact: string;
}

interface Category {
  id: string;
  name: string;
  icon: React.ReactNode;
  count: number;
}

interface Stat {
  label: string;
  value: string | number;
  color: string;
}

const Certificates = () => {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedCertificate, setSelectedCertificate] =
    useState<Certificate | null>(null);

  const certificates: Certificate[] = [
    {
      id: 1,
      title: "e-SOP Master Trainer",
      issuer: "Menrol Skills Pvt. Ltd.",
      date: "June 2024",
      category: "training",
      level: "Advanced",
      duration: "3 Months",
      skills: [
        "SOP Development",
        "Training Delivery",
        "Compliance",
        "Process Improvement",
      ],
      verification: "VERIFIED",
      image:
        "https://images.unsplash.com/photo-1553877522-43269d4ea984?auto=format&fit=crop&w=800&q=80",
      downloadUrl: "#",
      description:
        "Certified as Master Trainer for implementing electronic Standard Operating Procedures across organizational teams.",
      impact: "Enhanced training efficiency by 60% across 5 departments",
    },
    {
      id: 2,
      title: "HR Operations Executive",
      issuer: "Menrol Skills Pvt. Ltd.",
      date: "Jan 2024",
      category: "hr",
      level: "Professional",
      duration: "6 Months",
      skills: [
        "HR Management",
        "Recruitment",
        "Employee Relations",
        "Operations",
      ],
      verification: "VERIFIED",
      image:
        "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=800&q=80",
      downloadUrl: "#",
      description:
        "Professional certification in HR Operations with focus on DDU-GKY project management and compliance.",
      impact: "Managed 500+ candidate placements successfully",
    },
    {
      id: 3,
      title: "Manual Web UI Testing",
      issuer: "Great Learning",
      date: "Mar 2024",
      category: "testing",
      level: "Intermediate",
      duration: "2 Months",
      skills: [
        "UI Testing",
        "Quality Assurance",
        "Bug Reporting",
        "Test Cases",
      ],
      verification: "VERIFIED",
      image:
        "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80",
      downloadUrl: "#",
      description:
        "Comprehensive training in manual web UI testing methodologies and best practices.",
      impact: "Improved testing efficiency by 40% for web applications",
    },
    {
      id: 4,
      title: "Project Management Professional",
      issuer: "Google & Coursera",
      date: "Feb 2024",
      category: "management",
      level: "Professional",
      duration: "4 Months",
      skills: [
        "Project Planning",
        "Risk Management",
        "Team Leadership",
        "Budgeting",
      ],
      verification: "VERIFIED",
      image:
        "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=800&q=80",
      downloadUrl: "#",
      description:
        "Professional certification in project management methodologies and best practices.",
      impact: "Delivered 8 projects on time and within budget",
    },
    {
      id: 5,
      title: "Data Management & Analytics",
      issuer: "Microsoft",
      date: "Dec 2023",
      category: "analytics",
      level: "Advanced",
      duration: "3 Months",
      skills: ["Excel Advanced", "Data Analysis", "Reporting", "Dashboard"],
      verification: "VERIFIED",
      image:
        "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80",
      downloadUrl: "#",
      description:
        "Advanced certification in data management and analytics using modern tools.",
      impact: "Reduced reporting time by 70% through automation",
    },
    {
      id: 6,
      title: "Organizational Behavior",
      issuer: "Swayam",
      date: "Nov 2023",
      category: "hr",
      level: "Intermediate",
      duration: "2 Months",
      skills: ["Team Dynamics", "Leadership", "Communication", "Motivation"],
      verification: "VERIFIED",
      image:
        "https://images.unsplash.com/photo-1559136555-9303baea8ebd?auto=format&fit=crop&w=800&q=80",
      downloadUrl: "#",
      description:
        "Certification in understanding organizational behavior and team management.",
      impact: "Improved team productivity by 35%",
    },
    {
      id: 7,
      title: "Digital HR Transformation",
      issuer: "LinkedIn Learning",
      date: "Oct 2023",
      category: "digital",
      level: "Advanced",
      duration: "1 Month",
      skills: ["HR Tech", "Automation", "Digital Tools", "Transformation"],
      verification: "VERIFIED",
      image:
        "https://images.unsplash.com/photo-1551836026-d5c2c5af78e4?auto=format&fit=crop&w=800&q=80",
      downloadUrl: "#",
      description:
        "Certification in digital transformation strategies for HR operations.",
      impact: "Implemented 3 digital tools reducing manual work by 50%",
    },
    {
      id: 8,
      title: "Compliance Management",
      issuer: "MoRD Certified",
      date: "Sep 2023",
      category: "compliance",
      level: "Professional",
      duration: "2 Months",
      skills: ["SRLM Guidelines", "MoRD Compliance", "Audit", "Documentation"],
      verification: "VERIFIED",
      image:
        "https://images.unsplash.com/photo-1553877522-43269d4ea984?auto=format&fit=crop&w=800&q=80",
      downloadUrl: "#",
      description:
        "Specialized certification in government compliance and regulatory requirements.",
      impact: "Maintained 100% compliance across all projects",
    },
  ];

  const categories: Category[] = [
    {
      id: "all",
      name: "All Certificates",
      icon: <FaCertificate />,
      count: certificates.length,
    },
    {
      id: "hr",
      name: "HR & Operations",
      icon: <FaUsers />,
      count: certificates.filter((c) => c.category === "hr").length,
    },
    {
      id: "training",
      name: "Training",
      icon: <FaGraduationCap />,
      count: certificates.filter((c) => c.category === "training").length,
    },
    {
      id: "testing",
      name: "Testing",
      icon: <FaCode />,
      count: certificates.filter((c) => c.category === "testing").length,
    },
    {
      id: "management",
      name: "Management",
      icon: <FaChartLine />,
      count: certificates.filter((c) => c.category === "management").length,
    },
    {
      id: "digital",
      name: "Digital Skills",
      icon: <FaCogs />,
      count: certificates.filter((c) => c.category === "digital").length,
    },
    {
      id: "compliance",
      name: "Compliance",
      icon: <FaAward />,
      count: certificates.filter((c) => c.category === "compliance").length,
    },
  ];

  const filteredCertificates =
    selectedCategory === "all"
      ? certificates
      : certificates.filter((cert) => cert.category === selectedCategory);

  const stats: Stat[] = [
    {
      label: "Total Certificates",
      value: certificates.length,
      color: "from-blue-500 to-cyan-500",
    },
    {
      label: "Verified Badges",
      value: certificates.length,
      color: "from-green-500 to-emerald-500",
    },
    {
      label: "Training Hours",
      value: "500+",
      color: "from-purple-500 to-pink-500",
    },
    {
      label: "Skill Categories",
      value: categories.length - 1,
      color: "from-orange-500 to-red-500",
    },
  ];

  return (
    <section id="certificates" className="relative py-24 overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-gradient-to-b from-white via-emerald-50/20 to-white dark:from-gray-900 dark:via-emerald-900/10 dark:to-gray-900">
        <div className="absolute top-0 inset-x-0 h-1/3 bg-gradient-to-b from-emerald-500/10 via-transparent to-transparent"></div>
        <div className="absolute bottom-0 inset-x-0 h-1/3 bg-gradient-to-t from-blue-500/10 via-transparent to-transparent"></div>
      </div>

      {/* Floating Elements */}
      <div className="absolute top-1/4 left-10 w-80 h-80 bg-gradient-to-r from-emerald-500/10 to-teal-500/10 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-1/4 right-10 w-96 h-96 bg-gradient-to-r from-blue-500/10 to-indigo-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>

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
            <FaCertificate className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
            <span className="text-sm font-semibold text-emerald-700 dark:text-emerald-300">
              CERTIFICATIONS & CREDENTIALS
            </span>
          </motion.span>

          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            Professional{" "}
            <span className="relative">
              <span className="bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-600 bg-clip-text text-transparent">
                Credentials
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
            Validating expertise through certified learning and professional
            development achievements.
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
                    className={`text-4xl md:text-5xl font-bold mb-2 bg-gradient-to-r ${stat.color} bg-clip-text text-transparent group-hover:scale-110 transition-transform`}
                  >
                    {stat.value}
                  </div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">
                    {stat.label}
                  </div>
                  <div className="mt-2 w-12 h-1 bg-gradient-to-r from-gray-300 to-transparent mx-auto group-hover:from-emerald-500 group-hover:to-teal-500 transition-all"></div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Categories Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-12"
        >
          <div className="flex flex-col items-center mb-8">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-8 rounded-full bg-gradient-to-r from-emerald-500 to-teal-500 flex items-center justify-center">
                <FaStar className="w-4 h-4 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-800 dark:text-white">
                Browse by Category
              </h3>
            </div>
            <p className="text-gray-600 dark:text-gray-400 text-center max-w-2xl">
              Explore certified expertise across different professional domains
            </p>
          </div>

          <div className="flex flex-wrap gap-3 justify-center">
            {categories.map((category) => (
              <motion.button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`group relative px-5 py-3 rounded-xl font-medium transition-all duration-300 flex items-center gap-2 ${
                  selectedCategory === category.id
                    ? "bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-lg shadow-emerald-500/25"
                    : "bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700"
                }`}
              >
                <span className="text-lg">{category.icon}</span>
                <span>{category.name}</span>
                <span
                  className={`text-xs px-2 py-1 rounded-full ${
                    selectedCategory === category.id
                      ? "bg-white/20 text-white"
                      : "bg-gray-200 dark:bg-gray-700 text-gray-600 dark:text-gray-400"
                  }`}
                >
                  {category.count}
                </span>
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* Certificates Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {filteredCertificates.map((cert, index) => (
            <motion.div
              key={cert.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="group cursor-pointer"
              onClick={() => setSelectedCertificate(cert)}
            >
              <div className="relative h-full">
                {/* Glow Effect */}
                <div className="absolute -inset-1 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-3xl blur opacity-0 group-hover:opacity-20 transition-opacity duration-500"></div>

                {/* Certificate Card */}
                <div className="relative h-full bg-white dark:bg-gray-800 rounded-3xl overflow-hidden border border-gray-200 dark:border-gray-700 group-hover:border-emerald-300 dark:group-hover:border-emerald-500 transition-all duration-300">
                  {/* Header */}
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={cert.image}
                      alt={cert.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>

                    {/* Badges */}
                    <div className="absolute top-4 left-4 flex gap-2">
                      <span className="px-3 py-1.5 bg-emerald-500 text-white text-xs font-semibold rounded-full flex items-center gap-1.5">
                        <BsCheckCircleFill className="w-3 h-3" />
                        {cert.verification}
                      </span>
                      <span className="px-3 py-1.5 bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm text-emerald-700 dark:text-emerald-400 text-xs font-semibold rounded-full">
                        {cert.level}
                      </span>
                    </div>

                    {/* Issuer */}
                    <div className="absolute bottom-4 left-4">
                      <div className="px-3 py-1.5 bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm rounded-lg">
                        <div className="text-xs text-gray-600 dark:text-gray-400">
                          Issued by
                        </div>
                        <div className="text-sm font-bold text-gray-800 dark:text-white">
                          {cert.issuer}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
                        <FaCalendar className="w-4 h-4" />
                        <span>{cert.date}</span>
                        <span className="mx-2">•</span>
                        <span>{cert.duration}</span>
                      </div>
                      <FaCertificate className="w-5 h-5 text-emerald-500" />
                    </div>

                    <h3 className="text-xl font-bold mb-3 text-gray-800 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors line-clamp-2">
                      {cert.title}
                    </h3>

                    <p className="text-gray-600 dark:text-gray-400 text-sm mb-4 line-clamp-2">
                      {cert.description}
                    </p>

                    {/* Skills */}
                    <div className="mb-6">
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

                    {/* Impact */}
                    <div className="mb-6 p-3 bg-emerald-50 dark:bg-emerald-900/20 rounded-lg border border-emerald-100 dark:border-emerald-800">
                      <div className="text-xs text-emerald-700 dark:text-emerald-300 font-semibold mb-1">
                        Impact
                      </div>
                      <div className="text-sm text-emerald-800 dark:text-emerald-200">
                        {cert.impact}
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex items-center justify-between pt-4 border-t border-gray-100 dark:border-gray-700">
                      <button className="flex items-center gap-2 text-sm font-medium text-emerald-600 dark:text-emerald-400 hover:text-emerald-700 dark:hover:text-emerald-300">
                        <FaEye className="w-4 h-4" />
                        View Details
                      </button>

                      <div className="flex items-center gap-3">
                        <button className="p-2 rounded-full bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 hover:bg-emerald-100 dark:hover:bg-emerald-900/20 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">
                          <FaShare className="w-4 h-4" />
                        </button>
                        <a
                          href={cert.downloadUrl}
                          download
                          className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-emerald-600 to-teal-600 text-white text-sm font-semibold rounded-lg hover:shadow-lg hover:shadow-emerald-500/25 transition-all"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <FaDownload className="w-4 h-4" />
                          Download
                        </a>
                      </div>
                    </div>
                  </div>

                  {/* Bottom Gradient */}
                  <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-emerald-500 to-teal-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Certificate Verification */}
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
                    <BsCheckCircleFill className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-gray-800 dark:text-white">
                      Verified Credentials
                    </h3>
                    <p className="text-gray-600 dark:text-gray-400">
                      All certifications are verified and authentic
                    </p>
                  </div>
                </div>

                <ul className="space-y-4 mb-8">
                  {[
                    "Digital verification available for all certificates",
                    "Issued by accredited institutions and organizations",
                    "Real-world project experience validation",
                    "Continuous skill assessment and updates",
                  ].map((item, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <div className="w-6 h-6 rounded-full bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <BsCheckCircleFill className="w-3 h-3 text-emerald-600 dark:text-emerald-400" />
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
                  <div className="text-4xl font-bold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
                    100%
                  </div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">
                    Verification Rate
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-gray-600 dark:text-gray-400">
                        HR Certifications
                      </span>
                      <span className="font-semibold text-emerald-600 dark:text-emerald-400">
                        2/2 Verified
                      </span>
                    </div>
                    <div className="w-full h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                      <div className="w-full h-full bg-gradient-to-r from-emerald-500 to-teal-500"></div>
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-gray-600 dark:text-gray-400">
                        Training Certifications
                      </span>
                      <span className="font-semibold text-emerald-600 dark:text-emerald-400">
                        1/1 Verified
                      </span>
                    </div>
                    <div className="w-full h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                      <div className="w-full h-full bg-gradient-to-r from-emerald-500 to-teal-500"></div>
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-gray-600 dark:text-gray-400">
                        Testing Certifications
                      </span>
                      <span className="font-semibold text-emerald-600 dark:text-emerald-400">
                        1/1 Verified
                      </span>
                    </div>
                    <div className="w-full h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                      <div className="w-full h-full bg-gradient-to-r from-emerald-500 to-teal-500"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Download All Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="text-center"
        >
          <div className="inline-flex flex-col items-center gap-6 bg-gradient-to-r from-gray-50 to-white dark:from-gray-800 dark:to-gray-900 rounded-3xl p-8 border border-gray-200 dark:border-gray-700 shadow-xl">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-500 flex items-center justify-center">
              <FaDownload className="w-8 h-8 text-white" />
            </div>

            <div>
              <h3 className="text-2xl font-bold mb-2 text-gray-800 dark:text-white">
                Download All Certificates
              </h3>
              <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto mb-6">
                Get a complete portfolio of all verified certifications in a
                single PDF document.
              </p>
            </div>

            <button className="group px-8 py-4 bg-gradient-to-r from-emerald-600 to-teal-600 text-white font-semibold rounded-2xl hover:shadow-2xl hover:shadow-emerald-500/30 transition-all duration-300 hover:-translate-y-1">
              <span className="flex items-center gap-3">
                <span>Download Complete Portfolio (PDF)</span>
                <FaDownload className="w-5 h-5 group-hover:animate-bounce" />
              </span>
            </button>

            <p className="text-sm text-gray-500 dark:text-gray-400">
              Includes all {certificates.length} certificates • Updated
              regularly
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Certificates;
