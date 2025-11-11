"use client";

import React, { useState, useRef } from "react";
import { motion } from "motion/react";
import { AlignJustify, X, Mail, Phone, MapPin, Linkedin, Twitter, Facebook, Instagram, Send, ChevronDown, ChevronUp } from "lucide-react";
import { Drawer } from "vaul";
import { useMediaQuery } from "@/hooks/use-media-query";
import { TimelineContent } from "@/components/ui/timeline-animation";
import VerticalCutReveal from "@/components/ui/vertical-cut-reveal";
import Link from "next/link";
import { services } from "@/data/services";

export default function GetInTouchPage() {
  return (
    <main className="min-h-screen bg-black">
      <GetInTouchHero />
      <ContactFormSection />
      <Footer />
    </main>
  );
}

function GetInTouchHero() {
  const heroRef = useRef<HTMLDivElement>(null);
  const isMobile = useMediaQuery("(max-width: 992px)");
  const [isOpen, setIsOpen] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const [isServicesOpenMobile, setIsServicesOpenMobile] = useState(false);
  
  const revealVariants = {
    visible: (i: number) => ({
      y: 0,
      opacity: 1,
      filter: "blur(0px)",
      transition: {
        delay: i * 0.4,
        duration: 0.5,
      },
    }),
    hidden: {
      filter: "blur(10px)",
      y: -20,
      opacity: 0,
    },
  };

  const svgVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 1.5,
        ease: [0.4, 0, 0.2, 1] as const,
      },
    },
  };

  const pathVariants = {
    hidden: { pathLength: 0, opacity: 0 },
    visible: {
      pathLength: 1,
      opacity: 1,
      transition: {
        duration: 2,
        ease: [0.4, 0, 0.6, 1] as const,
      },
    },
  };

  return (
    <section
      className="bg-black relative min-h-screen flex flex-col"
      ref={heroRef}
    >
      <div className="absolute bottom-0 left-0 -inset-0 right-0 top-0 bg-[radial-gradient(#53535333_1px,#000000_1px)] bg-[size:20px_20px] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_0%,#000_70%,transparent_110%)]"></div>

      <motion.svg
        width="1440"
        height="697"
        viewBox="0 0 1440 697"
        className="absolute top-0 w-full h-full"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        variants={svgVariants}
        initial="hidden"
        animate="visible"
        transition={{ delay: 0.8 }}
      >
        <motion.g
          initial={{ opacity: 0.5 }}
          animate={{
            opacity: [0.5, 0.8, 0.6, 0.9, 0.5],
            y: [0, -5, 2, -3, 0],
            scale: [1, 1.02, 0.98, 1.01, 1],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            repeatType: "loop",
          }}
        >
          <motion.ellipse
            cx="720"
            cy="348.5"
            rx="720"
            ry="348.5"
            fill="url(#paint0_radial_1_2)"
            variants={pathVariants}
            initial="hidden"
            animate="visible"
          />
          <defs>
            <radialGradient
              id="paint0_radial_1_2"
              cx="0"
              cy="0"
              r="1"
              gradientUnits="userSpaceOnUse"
              gradientTransform="translate(720 348.5) rotate(90) scale(348.5 720)"
            >
              <stop stopColor="#1EBE9C" stopOpacity="0.4" />
              <stop offset="1" stopColor="#1EBE9C" stopOpacity="0" />
            </radialGradient>
          </defs>
        </motion.g>

        <motion.g
          initial={{ opacity: 0.3 }}
          animate={{
            opacity: [0.3, 0.6, 0.4, 0.7, 0.3],
            x: [0, 10, -5, 8, 0],
            y: [0, -8, 5, -6, 0],
          }}
          transition={{
            duration: 5,
            repeat: Infinity,
            repeatType: "loop",
            delay: 0.5,
          }}
        >
          <motion.path
            d="M0 348.5L1440 348.5"
            stroke="url(#paint1_linear_1_2)"
            strokeWidth="2"
            variants={pathVariants}
            initial="hidden"
            animate="visible"
          />
          <defs>
            <linearGradient
              id="paint1_linear_1_2"
              x1="0"
              y1="348.5"
              x2="1440"
              y2="348.5"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="#1EBE9C" stopOpacity="0" />
              <stop offset="0.5" stopColor="#1EBE9C" stopOpacity="0.5" />
              <stop offset="1" stopColor="#1EBE9C" stopOpacity="0" />
            </linearGradient>
          </defs>
        </motion.g>
      </motion.svg>

      <TimelineContent
        as="header"
        animationNum={0}
        timelineRef={heroRef}
        customVariants={revealVariants}
        className="relative flex z-50 text-white max-w-6xl items-center mx-auto px-6 py-4 sticky top-1"
      >
        {isMobile && (
          <Drawer.Root direction="left" open={isOpen} onOpenChange={setIsOpen}>
            <Drawer.Trigger className="px-2 text-white h-9 grid place-content-center bg-[#1EBE9C] w-fit rounded-lg">
              <AlignJustify />
            </Drawer.Trigger>
            <Drawer.Portal>
              <Drawer.Overlay className="fixed inset-0 bg-black/40 z-50" />
              <Drawer.Content
                className="left-2 top-2 bottom-2 fixed z-50 outline-none w-72 flex"
                style={
                  {
                    "--initial-transform": "calc(100% + 8px)",
                  } as React.CSSProperties
                }
              >
                <div className="bg-gradient-to-t from-green-900 via-neutral-900 to-neutral-900 border border-neutral-800 text-white p-2 h-full w-full grow flex flex-col rounded-[16px]">
                  <div className="w-full flex justify-between items-center py-3 px-4 border-b border-neutral-800">
                    <Link href="/" onClick={() => setIsOpen(false)} className="flex-shrink-0">
                      <div className="bg-white/10 backdrop-blur-sm rounded-lg p-2 border border-white/20 hover:bg-white/20 transition-colors">
                        <img
                          src="/images/taskex.png"
                          alt="Taskex Logo"
                          className="h-12 w-auto object-contain"
                          style={{
                            display: "block",
                          }}
                        />
                      </div>
                    </Link>
                    <button
                      className="rounded-md w-fit bg-neutral-950 px-3.5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-neutral-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gray-600 flex-shrink-0"
                      onClick={() => setIsOpen(false)}
                    >
                      <X />
                    </button>
                  </div>
                  <div className="rounded-b-md py-2 px-3">
                    <ul className="space-y-2">
                      <li className="hover:bg-neutral-800 cursor-pointer p-1.5 px-2 rounded-md">
                        <a href="/">Home</a>
                      </li>
                      <li className="hover:bg-neutral-800 cursor-pointer p-1.5 px-2 rounded-md">
                        <a href="/about">About</a>
                      </li>
                      <li>
                        <button
                          onClick={() => setIsServicesOpenMobile(!isServicesOpenMobile)}
                          className="w-full hover:bg-neutral-800 cursor-pointer p-1.5 px-2 rounded-md flex items-center justify-between"
                        >
                          <span>Services</span>
                          {isServicesOpenMobile ? (
                            <ChevronUp className="h-4 w-4" />
                          ) : (
                            <ChevronDown className="h-4 w-4" />
                          )}
                        </button>
                        {isServicesOpenMobile && (
                          <ul className="ml-4 mt-2 space-y-2">
                            {services.map((service) => (
                              <li key={service.slug} className="hover:bg-neutral-800 cursor-pointer p-1.5 px-2 rounded-md">
                                <Link href={`/services/${service.slug}`} onClick={() => setIsOpen(false)}>
                                  {service.title}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        )}
                      </li>
                    </ul>
                    <div className="mt-4">
                      <Link href="/get-in-touch" onClick={() => setIsOpen(false)}>
                        <button className="w-full text-lg h-10 px-4 rounded-lg text-white flex items-center justify-center gap-2 bg-[#1EBE9C] hover:bg-[#1aa085] transition-colors">
                          Get in touch
                        </button>
                      </Link>
                    </div>
                  </div>
                </div>
              </Drawer.Content>
            </Drawer.Portal>
          </Drawer.Root>
        )}
        {!isMobile && (
          <div className="w-full grid grid-cols-3 items-center">
            <div className="flex justify-start pr-32">
              <img
                src="/images/taskex.png"
                alt="Taskex Logo"
                className="h-20 w-auto object-contain"
                style={{
                  display: "block",
                  mixBlendMode: "multiply",
                  filter: "contrast(1.2) brightness(1.1)",
                }}
              />
            </div>
            <nav className="flex justify-center gap-10 font-medium">
              <a
                href="/"
                className="hover:opacity-80 transition-opacity whitespace-nowrap"
              >
                Home
              </a>
              <a
                href="/about"
                className="hover:opacity-80 transition-opacity whitespace-nowrap"
              >
                About
              </a>
              <div
                className="relative group"
                onMouseEnter={() => setIsServicesOpen(true)}
                onMouseLeave={() => setIsServicesOpen(false)}
              >
                <button
                  className="hover:opacity-80 transition-opacity whitespace-nowrap flex items-center gap-1"
                  onClick={() => setIsServicesOpen(!isServicesOpen)}
                  onMouseEnter={() => setIsServicesOpen(true)}
                >
                  Services
                  {isServicesOpen ? (
                    <ChevronUp className="h-4 w-4" />
                  ) : (
                    <ChevronDown className="h-4 w-4" />
                  )}
                </button>
                {isServicesOpen && (
                  <div 
                    className="absolute top-full left-1/2 transform -translate-x-1/2 pt-2 w-72 z-50"
                    onMouseEnter={() => setIsServicesOpen(true)}
                    onMouseLeave={() => setIsServicesOpen(false)}
                  >
                    <div className="bg-neutral-900 border border-neutral-800 rounded-lg shadow-lg">
                      <ul className="py-2">
                        {services.map((service) => (
                          <li key={service.slug}>
                            <Link
                              href={`/services/${service.slug}`}
                              className="block px-4 py-2.5 text-sm text-gray-300 hover:bg-neutral-800 hover:text-[#1EBE9C] transition-colors"
                              onClick={() => setIsServicesOpen(false)}
                            >
                              {service.title}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )}
              </div>
            </nav>
            <div className="flex justify-end">
              <Link href="/get-in-touch">
                <button className="text-lg h-10 px-4 rounded-lg text-white flex items-center gap-2 bg-[#1EBE9C] hover:bg-[#1aa085] transition-colors">
                  Get in touch
                </button>
              </Link>
            </div>
          </div>
        )}
      </TimelineContent>

      <article className="text-white py-32 w-fit max-w-4xl mx-auto text-center space-y-4 relative z-10 flex-1 flex flex-col justify-center">
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl capitalize font-medium leading-[120%]">
          <VerticalCutReveal
            splitBy="words"
            staggerDuration={0.15}
            staggerFrom="first"
            containerClassName="justify-center"
            reverse={true}
            transition={{
              type: "spring",
              stiffness: 250,
              damping: 40,
              delay: 0.3,
            }}
          >
            get in touch
          </VerticalCutReveal>
        </h1>

        <TimelineContent
          as="p"
          animationNum={1}
          timelineRef={heroRef}
          customVariants={revealVariants}
          className="text-xl md:text-2xl text-gray-300 max-w-2xl mx-auto"
        >
          We&apos;d love to hear from you. Send us a message and we&apos;ll respond as soon as possible.
        </TimelineContent>
      </article>
    </section>
  );
}

function ContactFormSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    subject: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus("idle");

    // Simulate form submission
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitStatus("success");
      setFormData({
        name: "",
        email: "",
        phone: "",
        company: "",
        subject: "",
        message: "",
      });
      
      setTimeout(() => {
        setSubmitStatus("idle");
      }, 5000);
    }, 1500);
  };

  return (
    <section className="py-20 px-6 bg-gradient-to-b from-black to-neutral-900">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Information */}
          <div className="space-y-8">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <h2 className="text-4xl font-bold text-white mb-6">Let&apos;s Connect</h2>
              <p className="text-gray-400 text-lg mb-8">
                Have a question or want to work together? We&apos;re here to help. Reach out to us through any of the channels below.
              </p>
            </motion.div>

            <div className="space-y-6">
              <motion.div
                className="flex items-start gap-4 p-4 bg-neutral-800/50 rounded-lg hover:bg-neutral-800 transition-colors"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 }}
              >
                <div className="w-12 h-12 rounded-full bg-[#1EBE9C]/20 flex items-center justify-center flex-shrink-0">
                  <Mail className="w-6 h-6 text-[#1EBE9C]" />
                </div>
                <div>
                  <h3 className="text-white font-semibold mb-1">Email</h3>
                  <a href="mailto:info@taskex.com" className="text-gray-400 hover:text-[#1EBE9C] transition-colors">
                    info@taskex.com
                  </a>
                </div>
              </motion.div>

              <motion.div
                className="flex items-start gap-4 p-4 bg-neutral-800/50 rounded-lg hover:bg-neutral-800 transition-colors"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 }}
              >
                <div className="w-12 h-12 rounded-full bg-[#1EBE9C]/20 flex items-center justify-center flex-shrink-0">
                  <Phone className="w-6 h-6 text-[#1EBE9C]" />
                </div>
                <div>
                  <h3 className="text-white font-semibold mb-1">Phone</h3>
                  <a href="tel:+1234567890" className="text-gray-400 hover:text-[#1EBE9C] transition-colors">
                    +1 (234) 567-890
                  </a>
                </div>
              </motion.div>

              <motion.div
                className="flex items-start gap-4 p-4 bg-neutral-800/50 rounded-lg hover:bg-neutral-800 transition-colors"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.3 }}
              >
                <div className="w-12 h-12 rounded-full bg-[#1EBE9C]/20 flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-6 h-6 text-[#1EBE9C]" />
                </div>
                <div>
                  <h3 className="text-white font-semibold mb-1">Address</h3>
                  <p className="text-gray-400">
                    123 Business Street
                    <br />
                    City, State 12345
                  </p>
                </div>
              </motion.div>
            </div>

            {/* Social Media */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.4 }}
            >
              <h3 className="text-white font-semibold mb-4">Follow Us</h3>
              <div className="flex gap-4">
                <a
                  href="#"
                  className="w-12 h-12 rounded-full bg-neutral-800 flex items-center justify-center hover:bg-[#1EBE9C] transition-colors"
                  aria-label="LinkedIn"
                >
                  <Linkedin className="w-6 h-6" />
                </a>
                <a
                  href="#"
                  className="w-12 h-12 rounded-full bg-neutral-800 flex items-center justify-center hover:bg-[#1EBE9C] transition-colors"
                  aria-label="Twitter"
                >
                  <Twitter className="w-6 h-6" />
                </a>
                <a
                  href="#"
                  className="w-12 h-12 rounded-full bg-neutral-800 flex items-center justify-center hover:bg-[#1EBE9C] transition-colors"
                  aria-label="Facebook"
                >
                  <Facebook className="w-6 h-6" />
                </a>
                <a
                  href="#"
                  className="w-12 h-12 rounded-full bg-neutral-800 flex items-center justify-center hover:bg-[#1EBE9C] transition-colors"
                  aria-label="Instagram"
                >
                  <Instagram className="w-6 h-6" />
                </a>
              </div>
            </motion.div>
          </div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="bg-neutral-900 p-8 rounded-lg border border-neutral-800"
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-white font-medium mb-2">
                    Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-neutral-800 border border-neutral-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-[#1EBE9C] transition-colors"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-white font-medium mb-2">
                    Email *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-neutral-800 border border-neutral-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-[#1EBE9C] transition-colors"
                    placeholder="your.email@example.com"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="phone" className="block text-white font-medium mb-2">
                    Phone
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-neutral-800 border border-neutral-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-[#1EBE9C] transition-colors"
                    placeholder="+1 (234) 567-890"
                  />
                </div>
                <div>
                  <label htmlFor="company" className="block text-white font-medium mb-2">
                    Company
                  </label>
                  <input
                    type="text"
                    id="company"
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-neutral-800 border border-neutral-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-[#1EBE9C] transition-colors"
                    placeholder="Your company"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="subject" className="block text-white font-medium mb-2">
                  Subject *
                </label>
                <select
                  id="subject"
                  name="subject"
                  required
                  value={formData.subject}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-neutral-800 border border-neutral-700 rounded-lg text-white focus:outline-none focus:border-[#1EBE9C] transition-colors"
                >
                  <option value="">Select a subject</option>
                  <option value="general">General Inquiry</option>
                  <option value="services">Services</option>
                  <option value="support">Support</option>
                  <option value="partnership">Partnership</option>
                  <option value="careers">Careers</option>
                </select>
              </div>

              <div>
                <label htmlFor="message" className="block text-white font-medium mb-2">
                  Message *
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={6}
                  value={formData.message}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-neutral-800 border border-neutral-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-[#1EBE9C] transition-colors resize-none"
                  placeholder="Tell us about your project or inquiry..."
                />
              </div>

              {submitStatus === "success" && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="p-4 bg-green-500/20 border border-green-500/50 rounded-lg text-green-400"
                >
                  Thank you! Your message has been sent successfully. We&apos;ll get back to you soon.
                </motion.div>
              )}

              {submitStatus === "error" && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="p-4 bg-red-500/20 border border-red-500/50 rounded-lg text-red-400"
                >
                  Something went wrong. Please try again later.
                </motion.div>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-4 px-6 bg-[#1EBE9C] hover:bg-[#1aa085] text-white font-semibold rounded-lg transition-colors flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    Sending...
                  </>
                ) : (
                  <>
                    <Send className="w-5 h-5" />
                    Send Message
                  </>
                )}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-black border-t border-neutral-800 text-white">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center mb-4">
              <img
                src="/images/taskex.png"
                alt="Taskex Logo"
                className="h-20 w-auto object-contain"
                style={{ display: "block" }}
              />
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Transforming businesses with cutting-edge technology solutions and
              expert-driven development.
            </p>
            <div className="flex gap-4">
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-neutral-800 flex items-center justify-center hover:bg-[#1EBE9C] transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-neutral-800 flex items-center justify-center hover:bg-[#1EBE9C] transition-colors"
                aria-label="Twitter"
              >
                <Twitter className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-neutral-800 flex items-center justify-center hover:bg-[#1EBE9C] transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-neutral-800 flex items-center justify-center hover:bg-[#1EBE9C] transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-white">Services</h3>
            <ul className="space-y-3">
              <li>
                <a
                  href="#"
                  className="text-gray-400 hover:text-[#1EBE9C] transition-colors text-sm"
                >
                  Software Development
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-gray-400 hover:text-[#1EBE9C] transition-colors text-sm"
                >
                  Data Analytics & Insights
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-gray-400 hover:text-[#1EBE9C] transition-colors text-sm"
                >
                  Payroll & HR Services
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-gray-400 hover:text-[#1EBE9C] transition-colors text-sm"
                >
                  Digital Marketing & PPC
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-gray-400 hover:text-[#1EBE9C] transition-colors text-sm"
                >
                  Contractual Tech Work
                </a>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-white">Company</h3>
            <ul className="space-y-3">
              <li>
                <a
                  href="/about"
                  className="text-gray-400 hover:text-[#1EBE9C] transition-colors text-sm"
                >
                  About Us
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-gray-400 hover:text-[#1EBE9C] transition-colors text-sm"
                >
                  Careers
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-gray-400 hover:text-[#1EBE9C] transition-colors text-sm"
                >
                  Blog
                </a>
              </li>
              <li>
                <a
                  href="/get-in-touch"
                  className="text-gray-400 hover:text-[#1EBE9C] transition-colors text-sm"
                >
                  Contact
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-gray-400 hover:text-[#1EBE9C] transition-colors text-sm"
                >
                  Privacy Policy
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-gray-400 hover:text-[#1EBE9C] transition-colors text-sm"
                >
                  Terms of Service
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-white">Contact</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-[#1EBE9C] mt-0.5 flex-shrink-0" />
                <a
                  href="mailto:info@taskex.com"
                  className="text-gray-400 hover:text-[#1EBE9C] transition-colors text-sm"
                >
                  info@taskex.com
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-[#1EBE9C] mt-0.5 flex-shrink-0" />
                <a
                  href="tel:+1234567890"
                  className="text-gray-400 hover:text-[#1EBE9C] transition-colors text-sm"
                >
                  +1 (234) 567-890
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#1EBE9C] mt-0.5 flex-shrink-0" />
                <span className="text-gray-400 text-sm">
                  123 Business Street
                  <br />
                  City, State 12345
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-neutral-800 pt-8 mt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-400 text-sm text-center md:text-left">
              © {new Date().getFullYear()} Taskex Technologies Private Limited.
              All rights reserved.
            </p>
            <div className="flex gap-6 text-sm">
              <a
                href="#"
                className="text-gray-400 hover:text-[#1EBE9C] transition-colors"
              >
                Privacy
              </a>
              <a
                href="#"
                className="text-gray-400 hover:text-[#1EBE9C] transition-colors"
              >
                Terms
              </a>
              <a
                href="#"
                className="text-gray-400 hover:text-[#1EBE9C] transition-colors"
              >
                Cookies
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

