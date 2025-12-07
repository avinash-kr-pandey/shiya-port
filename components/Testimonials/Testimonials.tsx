// components/Sections/Testimonials.tsx
"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  FaQuoteLeft,
  FaStar,
  FaUser,
  FaLinkedin,
  FaBriefcase,
  FaCalendar,
  FaArrowLeft,
  FaArrowRight,
  FaPlay,
  FaPause,
} from "react-icons/fa";

const Testimonials = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);

  const testimonials = [
    {
      id: 1,
      name: "Bikesh Pandey",
      position: "State Head",
      company: "Menrol Skills Pvt. Ltd.",
      rating: 5,
      quote:
        "Shiya demonstrated exceptional skills in HR operations and project coordination. Her attention to detail and ability to manage multiple tasks simultaneously made her an invaluable asset to our team. The DDU-GKY project implementation under her coordination saw remarkable improvements in efficiency and compliance.",
      date: "December 2024",
      relationship: "Supervisor",
      avatar:
        "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=400&q=80",
      color: "from-blue-500 to-cyan-500",
      achievements: [
        "Improved operational efficiency by 30%",
        "Maintained 100% compliance",
        "Trained 40+ team members",
      ],
    },
    {
      id: 2,
      name: "Project Manager",
      position: "Platform Lead",
      company: "Slanster Platform",
      rating: 5,
      quote:
        "Her testing skills brought significant improvements to our web platforms. Shiya's meticulous approach to UI testing helped us identify critical issues before deployment. The detailed bug reports and constructive feedback greatly enhanced our product quality and user experience.",
      date: "October 2024",
      relationship: "Client",
      avatar:
        "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=400&q=80",
      color: "from-purple-500 to-pink-500",
      achievements: [
        "Identified 50+ critical bugs",
        "Improved UX scores by 40%",
        "Enhanced accessibility compliance",
      ],
    },
    {
      id: 3,
      name: "Team Member",
      position: "Training Coordinator",
      company: "Menrol Skills Pvt. Ltd.",
      rating: 5,
      quote:
        "Shiya's training sessions were comprehensive and engaging. She effectively communicated complex SOPs and ensured team members understood and implemented them correctly. Her patient approach and practical examples made complex concepts easily understandable.",
      date: "November 2024",
      relationship: "Colleague",
      avatar:
        "https://images.unsplash.com/photo-1494790108755-2616b786d4d1?auto=format&fit=crop&w=400&q=80",
      color: "from-emerald-500 to-teal-500",
      achievements: [
        "Certified 40+ trainers",
        "Reduced training time by 40%",
        "Improved process adherence by 60%",
      ],
    },
    {
      id: 4,
      name: "Project Director",
      position: "Government Liaison",
      company: "DDU-GKY Initiative",
      rating: 5,
      quote:
        "The project documentation and compliance management under Shiya's supervision was impeccable. Her systematic approach to maintaining records and ensuring adherence to guidelines made our audit processes smooth and hassle-free.",
      date: "September 2024",
      relationship: "Stakeholder",
      avatar:
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80",
      color: "from-orange-500 to-red-500",
      achievements: [
        "100% audit compliance",
        "Streamlined documentation",
        "Improved reporting efficiency",
      ],
    },
    {
      id: 5,
      name: "HR Manager",
      position: "Operations Lead",
      company: "Skill Development Partner",
      rating: 4.5,
      quote:
        "Working with Shiya on HR digital transformation was a great experience. Her understanding of both HR processes and technology implementation helped us bridge gaps between departments. The automation solutions she suggested saved us significant time.",
      date: "August 2024",
      relationship: "Collaborator",
      avatar:
        "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80",
      color: "from-indigo-500 to-purple-500",
      achievements: [
        "Automated 10+ processes",
        "Reduced paperwork by 70%",
        "Improved data accuracy",
      ],
    },
  ];

  const stats = [
    {
      label: "Satisfaction Rate",
      value: "98%",
      color: "from-emerald-500 to-teal-500",
    },
    {
      label: "Projects Completed",
      value: "8+",
      color: "from-blue-500 to-cyan-500",
    },
    {
      label: "Team Members Trained",
      value: "40+",
      color: "from-purple-500 to-pink-500",
    },
    {
      label: "Repeat Collaboration",
      value: "90%",
      color: "from-orange-500 to-red-500",
    },
  ];

  const nextTestimonial = () => {
    setActiveIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setActiveIndex(
      (prev) => (prev - 1 + testimonials.length) % testimonials.length
    );
  };

  const selectTestimonial = (index: number) => {
    setActiveIndex(index);
  };

  React.useEffect(() => {
    if (!autoPlay) return;

    const interval = setInterval(() => {
      nextTestimonial();
    }, 5000);

    return () => clearInterval(interval);
  }, [autoPlay, activeIndex]);

  const activeTestimonial = testimonials[activeIndex];

  return (
    <section id="testimonials" className="relative py-24 overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-gradient-to-b from-white via-rose-50/20 to-white dark:from-gray-900 dark:via-rose-900/10 dark:to-gray-900">
        <div className="absolute top-0 inset-x-0 h-1/3 bg-gradient-to-b from-rose-500/10 via-transparent to-transparent"></div>
        <div className="absolute bottom-0 inset-x-0 h-1/3 bg-gradient-to-t from-purple-500/10 via-transparent to-transparent"></div>
      </div>

      {/* Floating Elements */}
      <div className="absolute top-20 right-20 w-72 h-72 bg-gradient-to-r from-rose-500/10 to-pink-500/10 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-20 left-20 w-80 h-80 bg-gradient-to-r from-purple-500/10 to-indigo-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>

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
            className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-rose-500/10 to-pink-500/10 dark:from-rose-500/20 dark:to-pink-500/20 rounded-full mb-6 border border-rose-200 dark:border-rose-700"
          >
            <FaQuoteLeft className="w-5 h-5 text-rose-600 dark:text-rose-400" />
            <span className="text-sm font-semibold text-rose-700 dark:text-rose-300">
              CLIENT TESTIMONIALS
            </span>
          </motion.span>

          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            What{" "}
            <span className="relative">
              <span className="bg-gradient-to-r from-rose-600 via-pink-600 to-purple-600 bg-clip-text text-transparent">
                People Say
              </span>
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: "100%" }}
                viewport={{ once: true }}
                transition={{ duration: 1, delay: 0.5 }}
                className="absolute -bottom-2 left-0 h-1 bg-gradient-to-r from-rose-600 to-pink-600 rounded-full"
              />
            </span>
          </h2>

          <p className="text-lg md:text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Hear from colleagues, clients, and supervisors about collaborative
            experiences and professional impact.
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
                  <div className="mt-2 w-12 h-1 bg-gradient-to-r from-gray-300 to-transparent mx-auto group-hover:from-rose-500 group-hover:to-pink-500 transition-all"></div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Main Testimonial */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-16"
        >
          <div className="group relative">
            <div
              className={`absolute -inset-1 bg-gradient-to-r ${activeTestimonial.color} rounded-4xl blur opacity-30 group-hover:opacity-50 transition-opacity duration-500`}
            ></div>
            <div className="relative bg-gradient-to-br from-white to-gray-50 dark:from-gray-800 dark:to-gray-900 rounded-4xl overflow-hidden border border-gray-200 dark:border-gray-700">
              <div className="p-8 md:p-12">
                {/* Quote Icon */}
                <div className="mb-8">
                  <div
                    className={`inline-flex p-4 rounded-2xl bg-gradient-to-r ${activeTestimonial.color} text-white`}
                  >
                    <FaQuoteLeft className="w-8 h-8" />
                  </div>
                </div>

                {/* Quote */}
                <div className="mb-8">
                  <p className="text-xl md:text-2xl text-gray-700 dark:text-gray-300 leading-relaxed italic">
                    {activeTestimonial.quote}
                  </p>
                </div>

                <div className="grid lg:grid-cols-2 gap-8">
                  {/* Author Info */}
                  <div>
                    <div className="flex items-center gap-4 mb-6">
                      <div className="relative">
                        <div className="w-16 h-16 rounded-2xl overflow-hidden border-4 border-white dark:border-gray-800">
                          <img
                            src={activeTestimonial.avatar}
                            alt={activeTestimonial.name}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div
                          className={`absolute -bottom-2 -right-2 w-8 h-8 rounded-full bg-gradient-to-r ${activeTestimonial.color} flex items-center justify-center`}
                        >
                          <FaUser className="w-4 h-4 text-white" />
                        </div>
                      </div>
                      <div>
                        <h3 className="text-2xl font-bold text-gray-800 dark:text-white">
                          {activeTestimonial.name}
                        </h3>
                        <p className="text-gray-600 dark:text-gray-400">
                          {activeTestimonial.position}
                        </p>
                        <div className="flex items-center gap-2 mt-1">
                          <FaBriefcase className="w-4 h-4 text-gray-400" />
                          <span className="text-sm text-gray-500 dark:text-gray-400">
                            {activeTestimonial.company}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Rating */}
                    <div className="flex items-center gap-4 mb-4">
                      <div className="flex">
                        {[...Array(5)].map((_, i) => (
                          <FaStar
                            key={i}
                            className={`w-5 h-5 ${
                              i < activeTestimonial.rating
                                ? "text-yellow-500 fill-yellow-500"
                                : "text-gray-300 dark:text-gray-700"
                            }`}
                          />
                        ))}
                      </div>
                      <span className="text-sm text-gray-600 dark:text-gray-400">
                        {activeTestimonial.rating}/5 Rating
                      </span>
                    </div>

                    {/* Details */}
                    <div className="space-y-3">
                      <div className="flex items-center gap-3 text-gray-600 dark:text-gray-400">
                        <FaCalendar className="w-4 h-4" />
                        <span>{activeTestimonial.date}</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="px-3 py-1 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 text-sm font-medium rounded-full">
                          {activeTestimonial.relationship}
                        </span>
                        <button className="p-2 rounded-full bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 hover:bg-rose-100 dark:hover:bg-rose-900/20 hover:text-rose-600 dark:hover:text-rose-400 transition-colors">
                          <FaLinkedin className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Achievements */}
                  <div className="bg-gradient-to-br from-gray-50 to-white dark:from-gray-800 dark:to-gray-900 rounded-3xl p-6 border border-gray-200 dark:border-gray-700">
                    <h4 className="text-lg font-bold mb-4 text-gray-800 dark:text-white">
                      Key Contributions
                    </h4>
                    <ul className="space-y-3">
                      {activeTestimonial.achievements.map(
                        (achievement, index) => (
                          <li key={index} className="flex items-start gap-3">
                            <div className="w-6 h-6 rounded-full bg-rose-100 dark:bg-rose-900/30 flex items-center justify-center flex-shrink-0 mt-0.5">
                              <div className="w-2 h-2 bg-rose-600 dark:bg-rose-400 rounded-full"></div>
                            </div>
                            <span className="text-gray-700 dark:text-gray-300">
                              {achievement}
                            </span>
                          </li>
                        )
                      )}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Testimonial Navigation */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mb-12"
        >
          <div className="flex flex-col items-center">
            {/* Controls */}
            <div className="flex items-center gap-6 mb-8">
              <button
                onClick={prevTestimonial}
                className="p-3 rounded-full bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-rose-100 dark:hover:bg-rose-900/20 hover:text-rose-600 dark:hover:text-rose-400 transition-all hover:-translate-x-1"
              >
                <FaArrowLeft className="w-5 h-5" />
              </button>

              <div className="flex items-center gap-4">
                {testimonials.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => selectTestimonial(index)}
                    className={`w-3 h-3 rounded-full transition-all ${
                      index === activeIndex
                        ? "bg-gradient-to-r from-rose-600 to-pink-600 scale-125"
                        : "bg-gray-300 dark:bg-gray-700 hover:bg-gray-400 dark:hover:bg-gray-600"
                    }`}
                  />
                ))}
              </div>

              <button
                onClick={nextTestimonial}
                className="p-3 rounded-full bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-rose-100 dark:hover:bg-rose-900/20 hover:text-rose-600 dark:hover:text-rose-400 transition-all hover:translate-x-1"
              >
                <FaArrowRight className="w-5 h-5" />
              </button>

              <button
                onClick={() => setAutoPlay(!autoPlay)}
                className="p-3 rounded-full bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-rose-100 dark:hover:bg-rose-900/20 hover:text-rose-600 dark:hover:text-rose-400 transition-all"
              >
                {autoPlay ? (
                  <FaPause className="w-5 h-5" />
                ) : (
                  <FaPlay className="w-5 h-5" />
                )}
              </button>
            </div>

            {/* Current Indicator */}
            <div className="text-sm text-gray-600 dark:text-gray-400">
              Testimonial {activeIndex + 1} of {testimonials.length}
            </div>
          </div>
        </motion.div>

        {/* All Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              onClick={() => selectTestimonial(index)}
              className={`group cursor-pointer ${
                index === activeIndex ? "scale-95" : ""
              }`}
            >
              <div className="relative h-full">
                {/* Glow Effect */}
                <div
                  className={`absolute -inset-1 bg-gradient-to-r ${testimonial.color} rounded-3xl blur opacity-0 group-hover:opacity-20 transition-opacity duration-500`}
                ></div>

                {/* Testimonial Card */}
                <div
                  className={`relative h-full bg-white dark:bg-gray-800 rounded-3xl p-6 border border-gray-200 dark:border-gray-700 group-hover:border-transparent transition-all duration-300 ${
                    index === activeIndex
                      ? "ring-2 ring-rose-500 dark:ring-rose-400"
                      : ""
                  }`}
                >
                  {/* Quote */}
                  <div className="mb-6">
                    <div
                      className={`inline-flex p-2 rounded-lg bg-gradient-to-r ${testimonial.color} text-white mb-4`}
                    >
                      <FaQuoteLeft className="w-4 h-4" />
                    </div>
                    <p className="text-gray-600 dark:text-gray-400 text-sm line-clamp-4">
                      {testimonial.quote.substring(0, 150)}...
                    </p>
                  </div>

                  {/* Author */}
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-xl overflow-hidden">
                      <img
                        src={testimonial.avatar}
                        alt={testimonial.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-bold text-gray-800 dark:text-white">
                        {testimonial.name}
                      </h4>
                      <p className="text-xs text-gray-600 dark:text-gray-400">
                        {testimonial.position}
                      </p>
                    </div>
                  </div>

                  {/* Rating & Details */}
                  <div className="flex items-center justify-between pt-4 border-t border-gray-100 dark:border-gray-700">
                    <div className="flex items-center gap-2">
                      <div className="flex">
                        {[...Array(5)].map((_, i) => (
                          <FaStar
                            key={i}
                            className={`w-3 h-3 ${
                              i < testimonial.rating
                                ? "text-yellow-500 fill-yellow-500"
                                : "text-gray-300 dark:text-gray-700"
                            }`}
                          />
                        ))}
                      </div>
                    </div>
                    <div className="text-xs text-gray-500 dark:text-gray-400">
                      {testimonial.date}
                    </div>
                  </div>

                  {/* View More */}
                  <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-gray-300 to-transparent transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Trust Indicators */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative mb-16"
        >
          <div className="absolute -inset-1 bg-gradient-to-r from-rose-500 via-pink-500 to-purple-500 rounded-4xl blur opacity-20"></div>
          <div className="relative bg-gradient-to-r from-gray-50 to-white dark:from-gray-800 dark:to-gray-900 rounded-4xl p-8 md:p-12 overflow-hidden">
            <div className="grid lg:grid-cols-2 gap-8 items-center">
              <div>
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-r from-rose-500 to-pink-500 flex items-center justify-center">
                    <FaStar className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-gray-800 dark:text-white">
                      Building Trust
                    </h3>
                    <p className="text-gray-600 dark:text-gray-400">
                      Consistent delivery, reliable partnerships
                    </p>
                  </div>
                </div>

                <div className="space-y-6">
                  {[
                    {
                      title: "Professional Integrity",
                      description:
                        "Maintaining highest standards of ethics and transparency in all collaborations",
                      icon: "✓",
                    },
                    {
                      title: "Timely Delivery",
                      description:
                        "Consistently meeting deadlines and exceeding expectations",
                      icon: "⏰",
                    },
                    {
                      title: "Quality Focus",
                      description:
                        "Uncompromising commitment to excellence in every project",
                      icon: "⭐",
                    },
                    {
                      title: "Clear Communication",
                      description:
                        "Transparent and regular updates throughout project lifecycle",
                      icon: "💬",
                    },
                  ].map((item, idx) => (
                    <div key={idx} className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-xl bg-rose-100 dark:bg-rose-900/30 flex items-center justify-center text-rose-600 dark:text-rose-400 font-bold text-lg">
                        {item.icon}
                      </div>
                      <div>
                        <h4 className="font-bold text-gray-800 dark:text-white mb-1">
                          {item.title}
                        </h4>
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
                  Testimonial Insights
                </h4>

                <div className="space-y-6">
                  {[
                    {
                      aspect: "Professionalism",
                      score: 98,
                      color: "from-rose-500 to-pink-500",
                    },
                    {
                      aspect: "Communication",
                      score: 96,
                      color: "from-purple-500 to-indigo-500",
                    },
                    {
                      aspect: "Problem Solving",
                      score: 95,
                      color: "from-blue-500 to-cyan-500",
                    },
                    {
                      aspect: "Team Collaboration",
                      score: 97,
                      color: "from-emerald-500 to-teal-500",
                    },
                  ].map((item, idx) => (
                    <div key={idx}>
                      <div className="flex justify-between text-sm mb-2">
                        <span className="text-gray-600 dark:text-gray-400">
                          {item.aspect}
                        </span>
                        <span className="font-bold text-rose-600 dark:text-rose-400">
                          {item.score}%
                        </span>
                      </div>
                      <div className="w-full h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                        <div
                          className={`h-full bg-gradient-to-r ${item.color} rounded-full`}
                          style={{ width: `${item.score}%` }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-8 p-4 bg-rose-50 dark:bg-rose-900/20 rounded-xl border border-rose-100 dark:border-rose-800">
                  <p className="text-sm text-rose-700 dark:text-rose-300 text-center">
                    Based on feedback from {testimonials.length} testimonials
                  </p>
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
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-r from-rose-500 to-pink-500 flex items-center justify-center">
              <FaQuoteLeft className="w-8 h-8 text-white" />
            </div>

            <div>
              <h3 className="text-2xl font-bold mb-2 text-gray-800 dark:text-white">
                Ready to Share Your Experience?
              </h3>
              <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto mb-6">
                If we&rsquo;ve worked together, I&rsquo;d love to hear about
                your experience and add your testimonial here.
              </p>
            </div>

            <button className="group px-8 py-4 bg-gradient-to-r from-rose-600 to-pink-600 text-white font-semibold rounded-2xl hover:shadow-2xl hover:shadow-rose-500/30 transition-all duration-300 hover:-translate-y-1">
              <span className="flex items-center gap-3">
                <span>Share Your Feedback</span>
                <FaArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </span>
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Testimonials;
