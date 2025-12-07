"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FiMenu,
  FiX,
  FiHome,
  FiUser,
  FiAward,
  FiBriefcase,
  FiCode,
  FiBookOpen,
  FiMail,
  FiStar,
  FiFileText,
  FiTarget,
  FiBook,
  FiChevronDown,
  FiGrid,
  FiMoreHorizontal,
} from "react-icons/fi";
import {
  FaGraduationCap,
  FaCertificate,
  FaProjectDiagram,
  FaBlog,
} from "react-icons/fa";

// Import navLinks from your data.ts file
import { navLinks } from "../../data";

// Map icons based on label/id
const getIcon = (label: string) => {
  switch (label.toLowerCase()) {
    case "home":
      return <FiHome />;
    case "about":
      return <FiUser />;
    case "skills":
      return <FiAward />;
    case "experience":
      return <FiBriefcase />;
    case "testing":
      return <FiTarget />;
    case "projects":
      return <FaProjectDiagram />;
    case "testimonials":
      return <FiStar />;
    case "blog":
      return <FaBlog />;
    case "achievements":
      return <FiAward />;
    case "education":
      return <FaGraduationCap />;
    case "certificate":
    case "certificates":
      return <FaCertificate />;
    case "contact":
      return <FiMail />;
    default:
      return <FiHome />;
  }
};

// Map colors based on label/id
const getColor = (label: string) => {
  switch (label.toLowerCase()) {
    case "home":
      return "from-blue-500 to-cyan-500";
    case "about":
      return "from-purple-500 to-pink-500";
    case "skills":
      return "from-emerald-500 to-teal-500";
    case "experience":
      return "from-orange-500 to-amber-500";
    case "testing":
      return "from-rose-500 to-pink-500";
    case "projects":
      return "from-indigo-500 to-blue-500";
    case "testimonials":
      return "from-yellow-500 to-orange-500";
    case "blog":
      return "from-green-500 to-emerald-500";
    case "achievements":
      return "from-red-500 to-rose-500";
    case "education":
      return "from-violet-500 to-purple-500";
    case "certificate":
    case "certificates":
      return "from-cyan-500 to-blue-500";
    case "contact":
      return "from-pink-500 to-rose-500";
    default:
      return "from-gray-500 to-gray-600";
  }
};

// Convert navLinks to include full path, icon, and color
const enhancedNavLinks = navLinks.map((item) => ({
  ...item,
  path: item.id === "home" ? "/" : `/${item.id}`,
  icon: getIcon(item.label),
  color: getColor(item.label),
}));

const Header = () => {
  const pathname = usePathname();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeLink, setActiveLink] = useState<string>("/");
  const [hoveredItem, setHoveredItem] = useState<string | null>(null);
  const [showMegaMenu, setShowMegaMenu] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  // Initialize active link from pathname
  const getInitialActiveLink = () => {
    if (!pathname) return "/";

    // Find matching nav link
    const matchingLink = enhancedNavLinks.find(
      (link) =>
        pathname === link.path ||
        (pathname.startsWith(link.path) && link.path !== "/")
    );

    return matchingLink ? matchingLink.path : "/";
  };

  // Initialize active link on mount and when pathname changes
  useEffect(() => {
    const newActiveLink = getInitialActiveLink();
    setActiveLink(newActiveLink);
  }, [pathname]);

  // Handle scroll effects
  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 80);
    window.addEventListener("scroll", onScroll);

    // Close menus on scroll
    const handleScroll = () => {
      setIsMenuOpen(false);
      setShowMegaMenu(false);
    };
    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // Close menus when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsMenuOpen(false);
        setShowMegaMenu(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Handle link click
  const handleLinkClick = (path: string) => {
    setActiveLink(path);
    setIsMenuOpen(false);
    setShowMegaMenu(false);
  };

  // Desktop navigation: Show 5 primary items, rest in dropdown
  const primaryItems = enhancedNavLinks.slice(0, 5);
  const dropdownItems = enhancedNavLinks.slice(5);

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
        isScrolled
          ? "backdrop-blur-xl bg-white/95 dark:bg-gray-900/95 shadow-2xl py-2"
          : "bg-gradient-to-b from-white/98 via-white/95 to-white/90 dark:from-gray-900/98 dark:via-gray-900/95 dark:to-gray-900/90 py-3 border-b border-gray-100/50 dark:border-gray-800/50"
      }`}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <nav className="flex justify-between items-center gap-4">
          {/* Logo with animated gradient */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="flex items-center gap-2 group"
          >
            <div className="relative">
              <div className="absolute -inset-3 bg-gradient-to-r from-purple-500 via-blue-500 to-cyan-500 rounded-2xl blur opacity-0 group-hover:opacity-50 transition duration-500"></div>
              <Link
                href="/"
                className="relative flex items-center gap-2"
                onClick={() => handleLinkClick("/")}
              >
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-gradient-to-br from-purple-500 to-blue-500 p-0.5 shadow-lg">
                  <div className="w-full h-full rounded-xl bg-white dark:bg-gray-900 flex items-center justify-center shadow-inner">
                    <Image
                      src="/img/logo2.png"
                      alt="Logo"
                      width={32}
                      height={32}
                      className="object-contain"
                    />
                  </div>
                </div>
                <div className="hidden sm:block">
                  <span className="text-xl font-bold bg-gradient-to-r from-purple-600 via-blue-600 to-cyan-600 bg-clip-text text-transparent">
                    Portfolio
                  </span>
                  <div className="text-xs text-gray-500 dark:text-gray-400 font-medium tracking-wide">
                    HR & Operations Specialist
                  </div>
                </div>
              </Link>
            </div>
          </motion.div>

          {/* Desktop Navigation - Compact Design */}
          <div className="hidden lg:flex items-center gap-1 flex-1 justify-center">
            {/* Primary Navigation Items */}
            <div className="flex items-center gap-1">
              {primaryItems.map((item, idx) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.05 }}
                  className="relative"
                  onMouseEnter={() => setHoveredItem(item.id)}
                  onMouseLeave={() => setHoveredItem(null)}
                >
                  <Link
                    href={item.path}
                    onClick={() => handleLinkClick(item.path)}
                    className={`relative px-3 py-2 rounded-xl font-medium transition-all duration-200 group min-w-[70px] flex flex-col items-center ${
                      activeLink === item.path
                        ? "text-white"
                        : "text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white"
                    }`}
                  >
                    {/* Background Gradient for Active/Hover */}
                    {(activeLink === item.path || hoveredItem === item.id) && (
                      <motion.div
                        layoutId="navBackground"
                        className={`absolute inset-0 rounded-xl bg-gradient-to-r ${item.color} shadow-lg`}
                        initial={false}
                        transition={{
                          type: "spring",
                          stiffness: 300,
                          damping: 30,
                        }}
                      />
                    )}

                    {/* Icon */}
                    <div className="relative z-10 mb-1">
                      <div
                        className={`text-lg transition-transform duration-200 ${
                          activeLink === item.path
                            ? "scale-110"
                            : "group-hover:scale-110"
                        }`}
                      >
                        {item.icon}
                      </div>
                    </div>

                    {/* Label */}
                    <span className="relative z-10 text-xs font-medium tracking-tight">
                      {item.label}
                    </span>

                    {/* Active Indicator */}
                    {activeLink === item.path && (
                      <motion.div
                        layoutId="activeDot"
                        className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-white shadow-md"
                      />
                    )}
                  </Link>
                </motion.div>
              ))}

              {/* Dropdown Menu for Remaining Items */}
              <div className="relative" ref={menuRef}>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setShowMegaMenu(!showMegaMenu)}
                  onMouseEnter={() => setShowMegaMenu(true)}
                  className="relative px-3 py-2 rounded-xl font-medium transition-all duration-200 group min-w-[70px] flex flex-col items-center text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white"
                >
                  {/* Background Gradient */}
                  {showMegaMenu && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="absolute inset-0 rounded-xl bg-gradient-to-r from-gray-200 to-gray-100 dark:from-gray-800 dark:to-gray-700 shadow-lg"
                    />
                  )}

                  {/* Icon and Label */}
                  <div className="relative z-10 mb-1">
                    <FiGrid className="text-lg transition-transform duration-200 group-hover:scale-110" />
                  </div>
                  <span className="relative z-10 text-xs font-medium tracking-tight">
                    More
                  </span>

                  {/* Chevron */}
                  <div className="relative z-10 mt-0.5">
                    <FiChevronDown
                      className={`w-3 h-3 transition-transform duration-200 ${
                        showMegaMenu ? "rotate-180" : ""
                      }`}
                    />
                  </div>
                </motion.button>

                {/* Mega Menu Dropdown */}
                <AnimatePresence>
                  {showMegaMenu && (
                    <motion.div
                      initial={{ opacity: 0, y: 10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 10, scale: 0.95 }}
                      transition={{ duration: 0.2 }}
                      className="absolute left-0 top-full mt-2 w-64"
                    >
                      <div className="bg-white/95 dark:bg-gray-900/95 backdrop-blur-xl rounded-2xl shadow-2xl border border-gray-200 dark:border-gray-800 overflow-hidden p-2">
                        <div className="grid grid-cols-2 gap-1">
                          {dropdownItems.map((item) => (
                            <Link
                              key={item.id}
                              href={item.path}
                              onClick={() => handleLinkClick(item.path)}
                              className={`flex items-center gap-2 p-3 rounded-xl transition-all duration-200 hover:scale-[1.02] ${
                                activeLink === item.path
                                  ? `bg-gradient-to-r ${item.color} text-white shadow-lg`
                                  : "hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-700 dark:text-gray-300"
                              }`}
                            >
                              <div
                                className={`text-lg ${
                                  activeLink === item.path
                                    ? "text-white"
                                    : item.color
                                        .replace("from-", "text-")
                                        .split(" ")[0]
                                }`}
                              >
                                {item.icon}
                              </div>
                              <span className="text-sm font-medium">
                                {item.label}
                              </span>
                            </Link>
                          ))}
                        </div>

                        {/* Quick Contact */}
                        <div className="mt-3 pt-3 border-t border-gray-100 dark:border-gray-800">
                          <Link
                            href="/contact"
                            onClick={() => handleLinkClick("/contact")}
                            className="w-full px-4 py-2.5 bg-gradient-to-r from-purple-600 to-blue-600 text-white font-semibold rounded-xl hover:shadow-lg hover:shadow-purple-500/25 transition-all duration-300 flex items-center justify-center gap-2"
                          >
                            <FiMail className="w-4 h-4" />
                            Quick Contact
                          </Link>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>

          {/* Contact CTA Button */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="hidden lg:block"
          >
            <Link
              href="/contact"
              onClick={() => handleLinkClick("/contact")}
              className="px-6 py-2.5 bg-gradient-to-r from-purple-600 to-blue-600 text-white font-semibold rounded-xl hover:shadow-xl hover:shadow-purple-500/30 transition-all duration-300 hover:-translate-y-0.5 flex items-center gap-2 group"
            >
              <FiMail className="w-4 h-4 group-hover:scale-110 transition-transform" />
              <span>Get In Touch</span>
            </Link>
          </motion.div>

          {/* Mobile Menu Button */}
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="lg:hidden relative w-10 h-10 rounded-xl bg-gradient-to-r from-purple-500 to-blue-500 text-white flex items-center justify-center hover:shadow-lg hover:shadow-purple-500/30 transition-all duration-300"
            whileTap={{ scale: 0.95 }}
          >
            <AnimatePresence mode="wait">
              {isMenuOpen ? (
                <motion.div
                  key="close"
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <FiX className="w-5 h-5" />
                </motion.div>
              ) : (
                <motion.div
                  key="menu"
                  initial={{ rotate: 90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: -90, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <FiMenu className="w-5 h-5" />
                </motion.div>
              )}
            </AnimatePresence>
          </motion.button>
        </nav>

        {/* Mobile Menu - Grid Layout */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -20, height: 0 }}
              animate={{ opacity: 1, y: 0, height: "auto" }}
              exit={{ opacity: 0, y: -20, height: 0 }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
              className="lg:hidden mt-3 overflow-hidden"
            >
              <motion.div
                initial={{ scale: 0.95 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.1 }}
                className="bg-white/95 dark:bg-gray-900/95 backdrop-blur-xl rounded-2xl shadow-2xl border border-gray-200 dark:border-gray-800 overflow-hidden p-4"
              >
                {/* Grid Layout for Mobile */}
                <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
                  {enhancedNavLinks.map((item, idx) => (
                    <motion.div
                      key={item.id}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: idx * 0.02 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <Link
                        href={item.path}
                        onClick={() => handleLinkClick(item.path)}
                        className={`flex flex-col items-center justify-center p-3 rounded-xl transition-all duration-200 ${
                          activeLink === item.path
                            ? `bg-gradient-to-r ${item.color} text-white shadow-lg`
                            : "hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-700 dark:text-gray-300"
                        }`}
                      >
                        <div
                          className={`text-xl mb-2 ${
                            activeLink === item.path
                              ? "text-white"
                              : item.color
                                  .replace("from-", "text-")
                                  .split(" ")[0]
                          }`}
                        >
                          {item.icon}
                        </div>
                        <span className="text-xs font-medium text-center leading-tight">
                          {item.label}
                        </span>
                      </Link>
                    </motion.div>
                  ))}
                </div>

                {/* Mobile Contact CTA */}
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="mt-4"
                >
                  <Link
                    href="/contact"
                    onClick={() => handleLinkClick("/contact")}
                    className="block w-full px-6 py-3.5 bg-gradient-to-r from-purple-600 to-blue-600 text-white font-semibold rounded-xl hover:shadow-lg hover:shadow-purple-500/25 transition-all duration-300 active:scale-95 text-center"
                  >
                    Contact Me
                  </Link>
                </motion.div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Scroll Progress Indicator */}
      <motion.div
        className="absolute bottom-0 left-0 h-0.5 bg-gradient-to-r from-purple-500 via-blue-500 to-cyan-500"
        style={{
          width: `${
            ((enhancedNavLinks.findIndex((item) => item.path === activeLink) +
              1) /
              enhancedNavLinks.length) *
            100
          }%`,
        }}
        transition={{ duration: 0.3 }}
      />
    </header>
  );
};

export default Header;
