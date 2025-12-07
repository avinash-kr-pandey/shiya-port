// components/Layout/Footer.tsx
"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  FaLinkedin,
  FaTwitter,
  FaGithub,
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
  FaArrowUp,
  FaHeart,
  FaRocket,
  FaShieldAlt,
  FaHandshake,
} from "react-icons/fa";
import Link from "next/link";

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const footerLinks = {
    quickLinks: [
      { name: "Home", href: "#home" },
      { name: "About", href: "#about" },
      { name: "Services", href: "#skills" },
      { name: "Projects", href: "#projects" },
      { name: "Testimonials", href: "#testimonials" },
      { name: "Contact", href: "#contact" },
    ],
    services: [
      { name: "HR Operations", href: "#skills" },
      { name: "Project Management", href: "#projects" },
      { name: "Web UI Testing", href: "#testing" },
      { name: "Training & Development", href: "#education" },
      { name: "Digital Transformation", href: "#projects" },
      { name: "Compliance Management", href: "#certificates" },
    ],
    resources: [
      { name: "Portfolio", href: "#projects" },
      { name: "Certificates", href: "#certificates" },
      { name: "Blog", href: "#blog" },
      { name: "Testimonials", href: "#testimonials" },
      { name: "Resume", href: "#certificate" },
      { name: "Case Studies", href: "#projects" },
    ],
  };

  const contactInfo = [
    { icon: <FaPhone />, text: "+91 7876648408", href: "tel:+917876648408" },
    {
      icon: <FaEnvelope />,
      text: "pathaniashiya@gmail.com",
      href: "mailto:pathaniashiya@gmail.com",
    },
    { icon: <FaMapMarkerAlt />, text: "Himachal Pradesh, India", href: "#" },
  ];

  const socialLinks = [
    {
      icon: <FaLinkedin />,
      href: "#",
      label: "LinkedIn",
      color: "hover:bg-blue-600",
    },
    {
      icon: <FaTwitter />,
      href: "#",
      label: "Twitter",
      color: "hover:bg-sky-500",
    },
    {
      icon: <FaGithub />,
      href: "#",
      label: "GitHub",
      color: "hover:bg-gray-800",
    },
    {
      icon: <FaEnvelope />,
      href: "mailto:pathaniashiya@gmail.com",
      label: "Email",
      color: "hover:bg-red-500",
    },
  ];

  return (
    <footer className="relative bg-gradient-to-b from-gray-900 via-gray-900 to-black text-white overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-grid-pattern opacity-10"></div>
      <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500"></div>

      {/* Floating Elements */}
      <div className="absolute top-1/4 left-10 w-64 h-64 bg-gradient-to-r from-blue-500/10 to-purple-500/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-1/4 right-10 w-80 h-80 bg-gradient-to-r from-cyan-500/10 to-emerald-500/10 rounded-full blur-3xl"></div>

      {/* Scroll to Top Button */}
      <motion.button
        onClick={scrollToTop}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="fixed bottom-8 right-8 z-50 w-12 h-12 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center shadow-2xl shadow-blue-500/30 hover:shadow-purple-500/30 transition-all duration-300"
      >
        <FaArrowUp className="w-5 h-5" />
      </motion.button>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Main Footer Content */}
        <div className="py-16">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
            {/* Brand Section */}
            <div className="lg:col-span-1">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <Link href="#home" className="inline-block mb-6">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-r from-blue-500 to-purple-500 flex items-center justify-center">
                      <span className="text-xl font-bold">SP</span>
                    </div>
                    <div>
                      <h2 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                        Shiya Pathania
                      </h2>
                      <p className="text-sm text-gray-400">
                        HR & Operations Executive
                      </p>
                    </div>
                  </div>
                </Link>

                <p className="text-gray-400 mb-6 leading-relaxed">
                  Bridging people, processes, and digital experiences with
                  precision and creativity. Specializing in HR operations,
                  project management, and manual web UI testing.
                </p>

                {/* Social Links */}
                <div className="flex gap-4 mb-8">
                  {socialLinks.map((social, index) => (
                    <motion.a
                      key={index}
                      href={social.href}
                      initial={{ opacity: 0, scale: 0.9 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.3, delay: index * 0.1 }}
                      whileHover={{ y: -5 }}
                      className={`w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center text-gray-300 ${social.color} transition-all duration-300 hover:text-white`}
                      aria-label={social.label}
                    >
                      {social.icon}
                    </motion.a>
                  ))}
                </div>

                {/* Trust Badges */}
                <div className="flex flex-wrap gap-3">
                  <span className="px-3 py-1.5 bg-blue-900/30 text-blue-300 text-xs font-medium rounded-full border border-blue-700/30">
                    <FaShieldAlt className="inline mr-1.5" />
                    Verified Professional
                  </span>
                  <span className="px-3 py-1.5 bg-emerald-900/30 text-emerald-300 text-xs font-medium rounded-full border border-emerald-700/30">
                    <FaHandshake className="inline mr-1.5" />
                    Available for Work
                  </span>
                </div>
              </motion.div>
            </div>

            {/* Quick Links */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="lg:col-span-1"
            >
              <h3 className="text-lg font-bold mb-6 flex items-center gap-2">
                <div className="w-2 h-6 bg-gradient-to-b from-blue-500 to-purple-500 rounded-full"></div>
                Quick Links
              </h3>
              <ul className="space-y-3">
                {footerLinks.quickLinks.map((link, index) => (
                  <motion.li
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.3, delay: index * 0.05 }}
                  >
                    <Link
                      href={link.href}
                      className="text-gray-400 hover:text-white transition-colors duration-300 flex items-center gap-2 group"
                    >
                      <div className="w-1.5 h-1.5 bg-blue-500 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></div>
                      {link.name}
                    </Link>
                  </motion.li>
                ))}
              </ul>
            </motion.div>

            {/* Services */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="lg:col-span-1"
            >
              <h3 className="text-lg font-bold mb-6 flex items-center gap-2">
                <div className="w-2 h-6 bg-gradient-to-b from-purple-500 to-pink-500 rounded-full"></div>
                Services
              </h3>
              <ul className="space-y-3">
                {footerLinks.services.map((service, index) => (
                  <motion.li
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.3, delay: index * 0.05 }}
                  >
                    <Link
                      href={service.href}
                      className="text-gray-400 hover:text-white transition-colors duration-300 flex items-center gap-2 group"
                    >
                      <div className="w-1.5 h-1.5 bg-purple-500 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></div>
                      {service.name}
                    </Link>
                  </motion.li>
                ))}
              </ul>
            </motion.div>

            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="lg:col-span-1"
            >
              <h3 className="text-lg font-bold mb-6 flex items-center gap-2">
                <div className="w-2 h-6 bg-gradient-to-b from-cyan-500 to-emerald-500 rounded-full"></div>
                Get In Touch
              </h3>
              <div className="space-y-4 mb-8">
                {contactInfo.map((info, index) => (
                  <motion.a
                    key={index}
                    href={info.href}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.3, delay: index * 0.1 }}
                    className="flex items-center gap-3 text-gray-400 hover:text-white transition-colors duration-300 group"
                  >
                    <div className="w-10 h-10 rounded-lg bg-gray-800 flex items-center justify-center group-hover:bg-gradient-to-r group-hover:from-blue-500 group-hover:to-purple-500 transition-all">
                      {info.icon}
                    </div>
                    <span>{info.text}</span>
                  </motion.a>
                ))}
              </div>

              {/* Newsletter */}
              <div className="bg-gradient-to-r from-gray-800 to-gray-900 rounded-xl p-4 border border-gray-700">
                <h4 className="font-semibold mb-3 text-gray-300">
                  Stay Updated
                </h4>
                <div className="flex">
                  <input
                    type="email"
                    placeholder="Your email"
                    className="flex-1 px-4 py-2 bg-gray-900 border border-gray-700 rounded-l-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-white"
                  />
                  <button className="px-4 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-r-lg hover:opacity-90 transition-opacity">
                    <FaRocket className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-800"></div>

        {/* Bottom Bar */}
        <div className="py-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            {/* Copyright */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-gray-500 text-sm"
            >
              &copy; {new Date().getFullYear()} Shiya Pathania. All rights
              reserved.
            </motion.div>

            {/* Additional Links */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="flex flex-wrap gap-6 text-sm"
            >
              <Link
                href="#"
                className="text-gray-400 hover:text-white transition-colors"
              >
                Privacy Policy
              </Link>
              <Link
                href="#"
                className="text-gray-400 hover:text-white transition-colors"
              >
                Terms of Service
              </Link>
              <Link
                href="#"
                className="text-gray-400 hover:text-white transition-colors"
              >
                Cookie Policy
              </Link>
              <Link
                href="#"
                className="text-gray-400 hover:text-white transition-colors"
              >
                Disclaimer
              </Link>
            </motion.div>

            {/* Made With */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="text-gray-500 text-sm flex items-center gap-2"
            >
              <span>Made with</span>
              <FaHeart className="w-4 h-4 text-red-500 animate-pulse" />
              <span>in India</span>
            </motion.div>
          </div>

          {/* Reference */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="mt-8 pt-6 border-t border-gray-800 text-center"
          >
            <div className="inline-block p-4 bg-gray-800/50 rounded-xl border border-gray-700">
              <p className="text-gray-400 text-sm">
                <span className="text-gray-300 font-semibold">
                  Professional Reference:
                </span>{" "}
                Bikesh Pandey (State Head) - Menrol Skills Pvt. Ltd. | +91
                9682662039
              </p>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Background Pattern */}
      <div className="absolute bottom-0 inset-x-0 h-32 bg-gradient-to-t from-black to-transparent"></div>
    </footer>
  );
};

export default Footer;
