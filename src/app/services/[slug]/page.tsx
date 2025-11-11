"use client";

import React, { useState, useRef } from "react";
import { motion } from "motion/react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { AlignJustify, X, ChevronDown, ChevronUp, Mail, Phone, MapPin, Linkedin, Twitter, Facebook, Instagram, Check, Rocket, Shield, Zap, Target, Users, TrendingUp, Award, Sparkles, ArrowRight } from "lucide-react";
import { Drawer } from "vaul";
import { useMediaQuery } from "@/hooks/use-media-query";
import { TimelineContent } from "@/components/ui/timeline-animation";
import VerticalCutReveal from "@/components/ui/vertical-cut-reveal";
import { getServiceBySlug, services } from "@/data/services";
import { ServiceFeaturesSection } from "@/components/service-features-section";
import { ServiceCapabilitiesSection } from "@/components/service-capabilities-section";
import { ServiceTechnologiesSection } from "@/components/service-technologies-section";

export default function ServicePage() {
  const params = useParams();
  const slug = params?.slug as string;
  const service = getServiceBySlug(slug);

  if (!service) {
    return (
      <main className="min-h-screen bg-black text-white flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4">Service Not Found</h1>
          <p className="text-gray-400 mb-8">The service you're looking for doesn't exist.</p>
          <Link href="/" className="text-[#1EBE9C] hover:underline">
            Return to Home
          </Link>
        </div>
      </main>
    );
  }

  const hasDetailedCapabilities = [
    "software-development-saad-services",
    "data-analytics-insights",
    "contractual-tech-workforce",
    "business-process-services",
    "digital-marketing",
    "end-to-end-outsourcing-services"
  ].includes(service.slug);

  return (
    <main className="min-h-screen bg-black">
      <ServiceHero service={service} />
      <ServiceContent service={service} />
      {hasDetailedCapabilities && <ServiceCapabilitiesSection service={service} />}
      <ServiceFeaturesSection service={service} />
      <ServiceTechnologiesSection service={service} />
      <ServiceBenefits service={service} />
      <CTASection />
      <Footer />
    </main>
  );
}

function ServiceHero({ service }: { service: typeof services[0] }) {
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
        <defs>
          <filter
            id="filter0_f_service"
            x="0"
            y="0"
            width="1440"
            height="697"
            filterUnits="userSpaceOnUse"
            colorInterpolationFilters="sRGB"
          >
            <feFlood floodOpacity="0" result="BackgroundImageFix" />
            <feBlend
              mode="normal"
              in="SourceGraphic"
              in2="BackgroundImageFix"
              result="shape"
            />
            <feGaussianBlur
              stdDeviation="100"
              result="effect1_foregroundBlur"
            />
          </filter>
          <linearGradient
            id="paint0_linear_service"
            x1="420.574"
            y1="358.073"
            x2="420.574"
            y2="358.073"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="#1EBE9C" />
            <stop offset="1" stopColor="#1EBE9C" />
          </linearGradient>
        </defs>
        <g opacity="0.4" filter="url(#filter0_f_service)">
          <motion.ellipse
            cx="420.574"
            cy="358.073"
            rx="420.574"
            ry="358.073"
            fill="url(#paint0_linear_service)"
            initial={{ scale: 0, opacity: 0 }}
            animate={{
              scale: [0, 1, 1],
              opacity: [0, 0.4, 0.7, 0.4],
            }}
            transition={{
              scale: { delay: 1, duration: 1.5 },
              opacity: {
                delay: 2.5,
                duration: 3,
                repeat: Infinity,
                repeatType: "reverse",
                ease: "easeInOut",
              },
            }}
          />
        </g>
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
                        <Link href="/" onClick={() => setIsOpen(false)}>Home</Link>
                      </li>
                      <li className="hover:bg-neutral-800 cursor-pointer p-1.5 px-2 rounded-md">
                        <Link href="/about" onClick={() => setIsOpen(false)}>About</Link>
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
                            {services.map((s) => (
                              <li key={s.slug} className="hover:bg-neutral-800 cursor-pointer p-1.5 px-2 rounded-md">
                                <Link href={`/services/${s.slug}`} onClick={() => setIsOpen(false)}>
                                  {s.title}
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
              <Link href="/">
                <img
                  src="/images/taskex.png"
                  alt="Taskex Logo"
                  className="h-20 w-auto object-contain cursor-pointer"
                  style={{
                    display: "block",
                    mixBlendMode: "multiply",
                    filter: "contrast(1.2) brightness(1.1)",
                  }}
                />
              </Link>
            </div>
            <nav className="flex justify-center gap-10 font-medium">
              <Link
                href="/"
                className="hover:opacity-80 transition-opacity whitespace-nowrap"
              >
                Home
              </Link>
              <Link
                href="/about"
                className="hover:opacity-80 transition-opacity whitespace-nowrap"
              >
                About
              </Link>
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
                        {services.map((s) => (
                          <li key={s.slug}>
                            <Link
                              href={`/services/${s.slug}`}
                              className="block px-4 py-2.5 text-sm text-gray-300 hover:bg-neutral-800 hover:text-[#1EBE9C] transition-colors"
                              onClick={() => setIsServicesOpen(false)}
                            >
                              {s.title}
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
        <TimelineContent
          as="h1"
          animationNum={1}
          timelineRef={heroRef}
          customVariants={revealVariants}
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl capitalize font-medium leading-[120%]"
        >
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
            {service.title}
          </VerticalCutReveal>
        </TimelineContent>

        <TimelineContent
          as="div"
          animationNum={2}
          timelineRef={heroRef}
          customVariants={revealVariants}
          className="max-w-2xl mx-auto text-sm sm:text-base"
        >
          {(service.slug === "software-development-saad-services" || service.slug === "data-analytics-insights" || service.slug === "contractual-tech-workforce" || service.slug === "business-process-services" || service.slug === "digital-marketing" || service.slug === "end-to-end-outsourcing-services") ? (
            <>
              <p className="text-xl sm:text-2xl font-semibold text-white mb-4">
                {service.shortDescription}
              </p>
              <p className="text-gray-300 leading-relaxed">
                {service.slug === "software-development-saad-services"
                  ? service.description.split("Our SAAD vertical")[0]
                  : service.slug === "data-analytics-insights"
                  ? service.description.split("Our Data Analytics & Insights vertical")[0]
                  : service.slug === "contractual-tech-workforce"
                  ? service.description.split("Our Contractual Tech Workforce vertical")[0]
                  : service.slug === "business-process-services"
                  ? service.description.split("Our Business Process Services vertical")[0]
                  : service.slug === "digital-marketing"
                  ? service.description.split("Our Digital Marketing vertical")[0]
                  : service.description.split("Our End-to-End Outsourcing Services vertical")[0]}
              </p>
            </>
          ) : (
            <p className="text-gray-300">{service.description}</p>
          )}
        </TimelineContent>

        <TimelineContent
          as="div"
          animationNum={3}
          timelineRef={heroRef}
          customVariants={revealVariants}
          className="flex flex-col sm:flex-row gap-4 sm:gap-6 mt-8 sm:mt-10 mx-auto w-fit px-4"
        >
          <Link href="/get-in-touch">
            <button className="text-lg h-12 px-6 rounded-lg text-white flex items-center gap-2 bg-[#1EBE9C] hover:bg-[#1aa085] transition-colors">
              Get Started
            </button>
          </Link>
          <Link href="/about">
            <button className="text-lg h-12 px-6 rounded-lg text-white flex items-center gap-2 border border-white/20 hover:border-white/40 transition-colors">
              Learn More
            </button>
          </Link>
        </TimelineContent>
      </article>
    </section>
  );
}

function ServiceContent({ service }: { service: typeof services[0] }) {
  const isSAAD = service.slug === "software-development-saad-services";
  const isDataAnalytics = service.slug === "data-analytics-insights";
  const isContractualTech = service.slug === "contractual-tech-workforce";
  const isBPS = service.slug === "business-process-services";
  const isDigitalMarketing = service.slug === "digital-marketing";
  const isEndToEnd = service.slug === "end-to-end-outsourcing-services";
  
  let descriptionParts: string[] = [];
  if (isSAAD) {
    descriptionParts = service.description.split("Our SAAD vertical");
  } else if (isDataAnalytics) {
    descriptionParts = service.description.split("Our Data Analytics & Insights vertical");
  } else if (isContractualTech) {
    descriptionParts = service.description.split("Our Contractual Tech Workforce vertical");
  } else if (isBPS) {
    descriptionParts = service.description.split("Our Business Process Services vertical");
  } else if (isDigitalMarketing) {
    descriptionParts = service.description.split("Our Digital Marketing vertical");
  } else if (isEndToEnd) {
    descriptionParts = service.description.split("Our End-to-End Outsourcing Services vertical");
  } else {
    descriptionParts = [service.description];
  }
  
  return (
    <section className="bg-black text-white py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {service.imageUrl && (
            <div className="order-2 md:order-1">
              <img
                src={service.imageUrl}
                alt={service.title}
                className="w-full h-auto rounded-lg"
              />
            </div>
          )}
          <div className={`order-1 md:order-2 ${!service.imageUrl ? 'md:col-span-2' : ''}`}>
            <h2 className="text-3xl md:text-4xl font-semibold mb-6">
              {isSAAD 
                ? "Empowering Digital Transformation" 
                : isDataAnalytics 
                ? "Empowering Intelligent Decision-Making"
                : isContractualTech
                ? "Empowering Businesses with Tech Talent on Demand"
                : isBPS
                ? "Transforming Processes into Competitive Advantage"
                : isDigitalMarketing
                ? "Driving Digital Impact That Matters"
                : isEndToEnd
                ? "Enabling Businesses to Scale Without Boundaries"
                : `About ${service.title}`}
            </h2>
            {isSAAD ? (
              <>
                <p className="text-gray-300 text-lg leading-relaxed mb-4">
                  {descriptionParts[0]}
                </p>
                {descriptionParts[1] && (
                  <p className="text-gray-300 text-lg leading-relaxed">
                    Our SAAD vertical{descriptionParts[1]}
                  </p>
                )}
              </>
            ) : isDataAnalytics ? (
              <>
                <p className="text-gray-300 text-lg leading-relaxed mb-4">
                  {descriptionParts[0]}
                </p>
                {descriptionParts[1] && (
                  <p className="text-gray-300 text-lg leading-relaxed">
                    Our Data Analytics & Insights vertical{descriptionParts[1]}
                  </p>
                )}
              </>
            ) : isContractualTech ? (
              <>
                <p className="text-gray-300 text-lg leading-relaxed mb-4">
                  {descriptionParts[0]}
                </p>
                {descriptionParts[1] && (
                  <p className="text-gray-300 text-lg leading-relaxed">
                    Our Contractual Tech Workforce vertical{descriptionParts[1]}
                  </p>
                )}
              </>
            ) : isBPS ? (
              <>
                <p className="text-gray-300 text-lg leading-relaxed mb-4">
                  {descriptionParts[0]}
                </p>
                {descriptionParts[1] && (
                  <p className="text-gray-300 text-lg leading-relaxed">
                    Our Business Process Services vertical{descriptionParts[1]}
                  </p>
                )}
              </>
            ) : isDigitalMarketing ? (
              <>
                <p className="text-gray-300 text-lg leading-relaxed mb-4">
                  {descriptionParts[0]}
                </p>
                {descriptionParts[1] && (
                  <p className="text-gray-300 text-lg leading-relaxed">
                    Our Digital Marketing vertical{descriptionParts[1]}
                  </p>
                )}
              </>
            ) : isEndToEnd ? (
              <>
                <p className="text-gray-300 text-lg leading-relaxed mb-4">
                  {descriptionParts[0]}
                </p>
                {descriptionParts[1] && (
                  <p className="text-gray-300 text-lg leading-relaxed">
                    Our End-to-End Outsourcing Services vertical{descriptionParts[1]}
                  </p>
                )}
              </>
            ) : (
              <>
                <p className="text-gray-300 text-lg leading-relaxed mb-6">
                  {service.description}
                </p>
                <p className="text-gray-400 leading-relaxed">
                  {service.shortDescription}
                </p>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

function ServiceBenefits({ service }: { service: typeof services[0] }) {
  const isSAAD = service.slug === "software-development-saad-services";
  const isDataAnalytics = service.slug === "data-analytics-insights";
  const isContractualTech = service.slug === "contractual-tech-workforce";
  const isBPS = service.slug === "business-process-services";
  const isDigitalMarketing = service.slug === "digital-marketing";
  const isEndToEnd = service.slug === "end-to-end-outsourcing-services";
  const hasFormattedBenefits = isSAAD || isDataAnalytics || isContractualTech || isBPS || isDigitalMarketing || isEndToEnd;
  
  // Icon mapping for benefits
  const getBenefitIcon = (index: number, title: string): React.ReactNode => {
    const titleLower = title.toLowerCase();
    const icons = [
      <Rocket className="h-6 w-6" />,
      <Shield className="h-6 w-6" />,
      <Zap className="h-6 w-6" />,
      <Target className="h-6 w-6" />,
      <Users className="h-6 w-6" />,
      <TrendingUp className="h-6 w-6" />,
      <Award className="h-6 w-6" />,
      <Sparkles className="h-6 w-6" />,
    ];

    if (titleLower.includes("expertise") || titleLower.includes("end-to-end")) {
      return <Rocket className="h-6 w-6" />;
    } else if (titleLower.includes("agile") || titleLower.includes("delivery")) {
      return <Zap className="h-6 w-6" />;
    } else if (titleLower.includes("scalable") || titleLower.includes("scalable")) {
      return <TrendingUp className="h-6 w-6" />;
    } else if (titleLower.includes("user") || titleLower.includes("centric")) {
      return <Users className="h-6 w-6" />;
    } else if (titleLower.includes("future") || titleLower.includes("tech")) {
      return <Sparkles className="h-6 w-6" />;
    } else if (titleLower.includes("compliance") || titleLower.includes("secure")) {
      return <Shield className="h-6 w-6" />;
    } else if (titleLower.includes("performance") || titleLower.includes("focus")) {
      return <Target className="h-6 w-6" />;
    } else if (titleLower.includes("approach") || titleLower.includes("integrated")) {
      return <Award className="h-6 w-6" />;
    } else if (titleLower.includes("data") || titleLower.includes("driven")) {
      return <TrendingUp className="h-6 w-6" />;
    } else if (titleLower.includes("speed") || titleLower.includes("agility")) {
      return <Zap className="h-6 w-6" />;
    } else if (titleLower.includes("quality") || titleLower.includes("assured")) {
      return <Award className="h-6 w-6" />;
    } else if (titleLower.includes("flexible") || titleLower.includes("engagement")) {
      return <Zap className="h-6 w-6" />;
    } else if (titleLower.includes("global") || titleLower.includes("reach")) {
      return <Target className="h-6 w-6" />;
    } else if (titleLower.includes("cost") || titleLower.includes("efficiency")) {
      return <TrendingUp className="h-6 w-6" />;
    } else if (titleLower.includes("partner") || titleLower.includes("support")) {
      return <Users className="h-6 w-6" />;
    } else if (titleLower.includes("process") || titleLower.includes("expertise")) {
      return <Award className="h-6 w-6" />;
    } else if (titleLower.includes("digital") || titleLower.includes("transformation")) {
      return <Sparkles className="h-6 w-6" />;
    } else if (titleLower.includes("operational") || titleLower.includes("resilience")) {
      return <Shield className="h-6 w-6" />;
    } else if (titleLower.includes("focus") || titleLower.includes("core")) {
      return <Target className="h-6 w-6" />;
    }
    
    return icons[index % icons.length];
  };
  
  return (
    <section className="bg-gradient-to-b from-black via-neutral-900 to-black text-white py-24 px-6 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-72 h-72 bg-[#1EBE9C] rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-[#1EBE9C] rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
      </div>
      
      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-semibold mb-4 bg-gradient-to-r from-white to-neutral-400 bg-clip-text text-transparent">
            {hasFormattedBenefits ? "Why Choose Us" : "Benefits"}
          </h2>
          <p className="text-neutral-400 text-lg max-w-2xl mx-auto">
            Discover what sets us apart and how we deliver exceptional value
          </p>
        </motion.div>
        
        <div className={`grid ${hasFormattedBenefits ? 'md:grid-cols-2 lg:grid-cols-3' : 'md:grid-cols-2 lg:grid-cols-3'} gap-6`}>
          {service.benefits.map((benefit, index) => {
            const [title, description] = benefit.split(": ");
            const icon = getBenefitIcon(index, title || benefit);
            const hasDescription = hasFormattedBenefits && description;
            
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30, scale: 0.95 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5, type: "spring", stiffness: 100 }}
                whileHover={{ y: -8, scale: 1.02 }}
                className="group relative"
              >
                <div className="relative h-full bg-gradient-to-br from-neutral-900 to-neutral-800 border border-neutral-700 rounded-2xl p-6 hover:border-[#1EBE9C] transition-all duration-300 cursor-pointer overflow-hidden">
                  {/* Animated gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-br from-[#1EBE9C]/0 to-[#1EBE9C]/0 group-hover:from-[#1EBE9C]/10 group-hover:to-transparent transition-all duration-500 rounded-2xl" />
                  
                  {/* Shimmer effect */}
                  <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/5 to-transparent" />
                  
                  {/* Content */}
                  <div className="relative z-10">
                    {/* Icon */}
                    <motion.div
                      whileHover={{ rotate: 360, scale: 1.1 }}
                      transition={{ duration: 0.6, type: "spring" }}
                      className="mb-4 inline-flex items-center justify-center w-14 h-14 rounded-xl bg-gradient-to-br from-[#1EBE9C]/20 to-[#1EBE9C]/10 text-[#1EBE9C] group-hover:bg-gradient-to-br group-hover:from-[#1EBE9C] group-hover:to-[#1aa085] group-hover:text-white transition-all duration-300 shadow-lg group-hover:shadow-[#1EBE9C]/50"
                    >
                      {icon}
                    </motion.div>
                    
                    {/* Number badge */}
                    <div className="absolute top-4 right-4 w-8 h-8 rounded-full bg-[#1EBE9C]/20 group-hover:bg-[#1EBE9C] flex items-center justify-center transition-all duration-300">
                      <span className="text-xs font-bold text-[#1EBE9C] group-hover:text-white transition-colors">{index + 1}</span>
                    </div>
                    
                    {/* Title and Description */}
                    <div className="space-y-2">
                      {hasDescription ? (
                        <>
                          <h3 className="text-xl font-semibold text-white group-hover:text-[#1EBE9C] transition-colors duration-300 flex items-center gap-2">
                            {title}
                            <ArrowRight className="h-4 w-4 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all duration-300" />
                          </h3>
                          <p className="text-gray-300 text-sm leading-relaxed group-hover:text-gray-200 transition-colors duration-300">
                            {description}
                          </p>
                        </>
                      ) : (
                        <p className="text-gray-300 text-lg group-hover:text-[#1EBE9C] transition-colors duration-300">
                          {benefit}
                        </p>
                      )}
                    </div>
                    
                    {/* Animated underline */}
                    <div className="mt-4 h-0.5 bg-neutral-700 group-hover:bg-gradient-to-r group-hover:from-[#1EBE9C] group-hover:to-transparent transition-all duration-300 w-0 group-hover:w-full" />
                  </div>
                  
                  {/* Corner accent */}
                  <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-bl from-[#1EBE9C]/0 to-[#1EBE9C]/0 group-hover:from-[#1EBE9C]/20 group-hover:to-transparent rounded-bl-3xl transition-all duration-300" />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function CTASection() {
  return (
    <section className="bg-gradient-to-r from-[#1EBE9C] to-[#1aa085] text-white py-24 px-6">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-semibold mb-6">
          Ready to Get Started?
        </h2>
        <p className="text-xl mb-8 text-white/90">
          Contact us today to learn how we can help transform your business.
        </p>
        <Link href="/get-in-touch">
          <button className="text-lg h-12 px-8 rounded-lg text-[#1EBE9C] bg-white hover:bg-gray-100 transition-colors font-semibold">
            Get in Touch
          </button>
        </Link>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-neutral-900 text-white py-16 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          {/* Company Info */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Taskex</h3>
            <p className="text-gray-400 text-sm">
              Your Complete Business Solutions Partner Across All Industries
            </p>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-white">Services</h3>
            <ul className="space-y-3">
              {services.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/services/${service.slug}`}
                    className="text-gray-400 hover:text-[#1EBE9C] transition-colors text-sm"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-white">Company</h3>
            <ul className="space-y-3">
              <li>
                <Link
                  href="/about"
                  className="text-gray-400 hover:text-[#1EBE9C] transition-colors text-sm"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/get-in-touch"
                  className="text-gray-400 hover:text-[#1EBE9C] transition-colors text-sm"
                >
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-white">Contact</h3>
            <ul className="space-y-3">
              <li className="text-gray-400 text-sm flex items-center gap-2">
                <Mail className="h-4 w-4" />
                <a href="mailto:info@taskex.com" className="hover:text-[#1EBE9C] transition-colors">
                  info@taskex.com
                </a>
              </li>
              <li className="text-gray-400 text-sm flex items-center gap-2">
                <Phone className="h-4 w-4" />
                <a href="tel:+1234567890" className="hover:text-[#1EBE9C] transition-colors">
                  +1 (234) 567-890
                </a>
              </li>
            </ul>
            <div className="flex gap-4 mt-4">
              <a href="#" className="text-gray-400 hover:text-[#1EBE9C] transition-colors">
                <Linkedin className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-[#1EBE9C] transition-colors">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-[#1EBE9C] transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-[#1EBE9C] transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>
        <div className="border-t border-neutral-800 pt-8 text-center text-gray-400 text-sm">
          <p>&copy; {new Date().getFullYear()} Taskex. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

