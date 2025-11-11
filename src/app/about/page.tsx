"use client";

import React, { useState, useRef } from "react";
import { motion } from "motion/react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { AlignJustify, X, RefreshCw, Eye, Heart, Play, Building2, Code, BarChart3, Globe, Mail, Phone, MapPin, Linkedin, Twitter, Facebook, Instagram, ChevronDown, ChevronUp } from "lucide-react";
import { Drawer } from "vaul";
import { useMediaQuery } from "@/hooks/use-media-query";
import { TimelineContent } from "@/components/ui/timeline-animation";
import VerticalCutReveal from "@/components/ui/vertical-cut-reveal";
import { services } from "@/data/services";

const World = dynamic(() => import("@/components/ui/globe").then((m) => m.World), {
  ssr: false,
});

export function GlobeDemo() {
  const globeConfig = {
    pointSize: 4,
    globeColor: "#062056",
    showAtmosphere: true,
    atmosphereColor: "#FFFFFF",
    atmosphereAltitude: 0.1,
    emissive: "#062056",
    emissiveIntensity: 0.1,
    shininess: 0.9,
    polygonColor: "rgba(255,255,255,0.7)",
    ambientLight: "#38bdf8",
    directionalLeftLight: "#ffffff",
    directionalTopLight: "#ffffff",
    pointLight: "#ffffff",
    arcTime: 1000,
    arcLength: 0.9,
    rings: 1,
    maxRings: 3,
    initialPosition: { lat: 22.3193, lng: 114.1694 },
    autoRotate: true,
    autoRotateSpeed: 0.5,
  };

  const colors = ["#06b6d4", "#3b82f6", "#6366f1"];

  const sampleArcs = [
    {
      order: 1,
      startLat: -19.885592,
      startLng: -43.951191,
      endLat: -22.9068,
      endLng: -43.1729,
      arcAlt: 0.1,
      color: colors[Math.floor(Math.random() * (colors.length - 1))],
    },
    {
      order: 1,
      startLat: 28.6139,
      startLng: 77.209,
      endLat: 3.139,
      endLng: 101.6869,
      arcAlt: 0.2,
      color: colors[Math.floor(Math.random() * (colors.length - 1))],
    },
    {
      order: 1,
      startLat: -19.885592,
      startLng: -43.951191,
      endLat: -1.303396,
      endLng: 36.852443,
      arcAlt: 0.5,
      color: colors[Math.floor(Math.random() * (colors.length - 1))],
    },
    {
      order: 2,
      startLat: 1.3521,
      startLng: 103.8198,
      endLat: 35.6762,
      endLng: 139.6503,
      arcAlt: 0.2,
      color: colors[Math.floor(Math.random() * (colors.length - 1))],
    },
    {
      order: 2,
      startLat: 51.5072,
      startLng: -0.1276,
      endLat: 3.139,
      endLng: 101.6869,
      arcAlt: 0.3,
      color: colors[Math.floor(Math.random() * (colors.length - 1))],
    },
    {
      order: 2,
      startLat: -15.785493,
      startLng: -47.909029,
      endLat: 36.162809,
      endLng: -115.119411,
      arcAlt: 0.3,
      color: colors[Math.floor(Math.random() * (colors.length - 1))],
    },
    {
      order: 3,
      startLat: -33.8688,
      startLng: 151.2093,
      endLat: 22.3193,
      endLng: 114.1694,
      arcAlt: 0.3,
      color: colors[Math.floor(Math.random() * (colors.length - 1))],
    },
    {
      order: 3,
      startLat: 21.3099,
      startLng: -157.8581,
      endLat: 40.7128,
      endLng: -74.006,
      arcAlt: 0.3,
      color: colors[Math.floor(Math.random() * (colors.length - 1))],
    },
    {
      order: 3,
      startLat: -6.2088,
      startLng: 106.8456,
      endLat: 51.5072,
      endLng: -0.1276,
      arcAlt: 0.3,
      color: colors[Math.floor(Math.random() * (colors.length - 1))],
    },
    {
      order: 4,
      startLat: 11.986597,
      startLng: 8.571831,
      endLat: -15.595412,
      endLng: -56.05918,
      arcAlt: 0.5,
      color: colors[Math.floor(Math.random() * (colors.length - 1))],
    },
    {
      order: 4,
      startLat: -34.6037,
      startLng: -58.3816,
      endLat: 22.3193,
      endLng: 114.1694,
      arcAlt: 0.7,
      color: colors[Math.floor(Math.random() * (colors.length - 1))],
    },
    {
      order: 4,
      startLat: 51.5072,
      startLng: -0.1276,
      endLat: 48.8566,
      endLng: -2.3522,
      arcAlt: 0.1,
      color: colors[Math.floor(Math.random() * (colors.length - 1))],
    },
    {
      order: 5,
      startLat: 14.5995,
      startLng: 120.9842,
      endLat: 51.5072,
      endLng: -0.1276,
      arcAlt: 0.3,
      color: colors[Math.floor(Math.random() * (colors.length - 1))],
    },
    {
      order: 5,
      startLat: 1.3521,
      startLng: 103.8198,
      endLat: -33.8688,
      endLng: 151.2093,
      arcAlt: 0.2,
      color: colors[Math.floor(Math.random() * (colors.length - 1))],
    },
    {
      order: 5,
      startLat: 34.0522,
      startLng: -118.2437,
      endLat: 48.8566,
      endLng: -2.3522,
      arcAlt: 0.2,
      color: colors[Math.floor(Math.random() * (colors.length - 1))],
    },
    {
      order: 6,
      startLat: -15.432563,
      startLng: 28.315853,
      endLat: 1.094136,
      endLng: -63.34546,
      arcAlt: 0.7,
      color: colors[Math.floor(Math.random() * (colors.length - 1))],
    },
    {
      order: 6,
      startLat: 37.5665,
      startLng: 126.978,
      endLat: 35.6762,
      endLng: 139.6503,
      arcAlt: 0.1,
      color: colors[Math.floor(Math.random() * (colors.length - 1))],
    },
    {
      order: 6,
      startLat: 22.3193,
      startLng: 114.1694,
      endLat: 51.5072,
      endLng: -0.1276,
      arcAlt: 0.3,
      color: colors[Math.floor(Math.random() * (colors.length - 1))],
    },
    {
      order: 7,
      startLat: -19.885592,
      startLng: -43.951191,
      endLat: -15.595412,
      endLng: -56.05918,
      arcAlt: 0.1,
      color: colors[Math.floor(Math.random() * (colors.length - 1))],
    },
    {
      order: 7,
      startLat: 48.8566,
      startLng: -2.3522,
      endLat: 52.52,
      endLng: 13.405,
      arcAlt: 0.1,
      color: colors[Math.floor(Math.random() * (colors.length - 1))],
    },
    {
      order: 7,
      startLat: 52.52,
      startLng: 13.405,
      endLat: 34.0522,
      endLng: -118.2437,
      arcAlt: 0.2,
      color: colors[Math.floor(Math.random() * (colors.length - 1))],
    },
    {
      order: 8,
      startLat: -8.833221,
      startLng: 13.264837,
      endLat: -33.936138,
      endLng: 18.436529,
      arcAlt: 0.2,
      color: colors[Math.floor(Math.random() * (colors.length - 1))],
    },
    {
      order: 8,
      startLat: 49.2827,
      startLng: -123.1207,
      endLat: 52.3676,
      endLng: 4.9041,
      arcAlt: 0.2,
      color: colors[Math.floor(Math.random() * (colors.length - 1))],
    },
    {
      order: 8,
      startLat: 1.3521,
      startLng: 103.8198,
      endLat: 40.7128,
      endLng: -74.006,
      arcAlt: 0.5,
      color: colors[Math.floor(Math.random() * (colors.length - 1))],
    },
    {
      order: 9,
      startLat: 51.5072,
      startLng: -0.1276,
      endLat: 34.0522,
      endLng: -118.2437,
      arcAlt: 0.2,
      color: colors[Math.floor(Math.random() * (colors.length - 1))],
    },
    {
      order: 9,
      startLat: 22.3193,
      startLng: 114.1694,
      endLat: -22.9068,
      endLng: -43.1729,
      arcAlt: 0.7,
      color: colors[Math.floor(Math.random() * (colors.length - 1))],
    },
    {
      order: 9,
      startLat: 1.3521,
      startLng: 103.8198,
      endLat: -34.6037,
      endLng: -58.3816,
      arcAlt: 0.5,
      color: colors[Math.floor(Math.random() * (colors.length - 1))],
    },
    {
      order: 10,
      startLat: -22.9068,
      startLng: -43.1729,
      endLat: 28.6139,
      endLng: 77.209,
      arcAlt: 0.7,
      color: colors[Math.floor(Math.random() * (colors.length - 1))],
    },
    {
      order: 10,
      startLat: 34.0522,
      startLng: -118.2437,
      endLat: 31.2304,
      endLng: 121.4737,
      arcAlt: 0.3,
      color: colors[Math.floor(Math.random() * (colors.length - 1))],
    },
    {
      order: 10,
      startLat: -6.2088,
      startLng: 106.8456,
      endLat: 52.3676,
      endLng: 4.9041,
      arcAlt: 0.3,
      color: colors[Math.floor(Math.random() * (colors.length - 1))],
    },
    {
      order: 11,
      startLat: 41.9028,
      startLng: 12.4964,
      endLat: 34.0522,
      endLng: -118.2437,
      arcAlt: 0.2,
      color: colors[Math.floor(Math.random() * (colors.length - 1))],
    },
    {
      order: 11,
      startLat: -6.2088,
      startLng: 106.8456,
      endLat: 31.2304,
      endLng: 121.4737,
      arcAlt: 0.2,
      color: colors[Math.floor(Math.random() * (colors.length - 1))],
    },
    {
      order: 11,
      startLat: 22.3193,
      startLng: 114.1694,
      endLat: 1.3521,
      endLng: 103.8198,
      arcAlt: 0.2,
      color: colors[Math.floor(Math.random() * (colors.length - 1))],
    },
    {
      order: 12,
      startLat: 34.0522,
      startLng: -118.2437,
      endLat: 37.7749,
      endLng: -122.4194,
      arcAlt: 0.1,
      color: colors[Math.floor(Math.random() * (colors.length - 1))],
    },
    {
      order: 12,
      startLat: 35.6762,
      startLng: 139.6503,
      endLat: 22.3193,
      endLng: 114.1694,
      arcAlt: 0.2,
      color: colors[Math.floor(Math.random() * (colors.length - 1))],
    },
    {
      order: 12,
      startLat: 22.3193,
      startLng: 114.1694,
      endLat: 34.0522,
      endLng: -118.2437,
      arcAlt: 0.3,
      color: colors[Math.floor(Math.random() * (colors.length - 1))],
    },
    {
      order: 13,
      startLat: 52.52,
      startLng: 13.405,
      endLat: 22.3193,
      endLng: 114.1694,
      arcAlt: 0.3,
      color: colors[Math.floor(Math.random() * (colors.length - 1))],
    },
    {
      order: 13,
      startLat: 11.986597,
      startLng: 8.571831,
      endLat: 35.6762,
      endLng: 139.6503,
      arcAlt: 0.3,
      color: colors[Math.floor(Math.random() * (colors.length - 1))],
    },
    {
      order: 13,
      startLat: -22.9068,
      startLng: -43.1729,
      endLat: -34.6037,
      endLng: -58.3816,
      arcAlt: 0.1,
      color: colors[Math.floor(Math.random() * (colors.length - 1))],
    },
    {
      order: 14,
      startLat: -33.936138,
      startLng: 18.436529,
      endLat: 21.395643,
      endLng: 39.883798,
      arcAlt: 0.3,
      color: colors[Math.floor(Math.random() * (colors.length - 1))],
    },
  ];

  return (
    <div className="flex flex-row items-center justify-center py-20 h-screen md:h-auto dark:bg-black bg-white relative w-full">
      <div className="max-w-7xl mx-auto w-full relative overflow-hidden h-full md:h-[40rem] px-4">
        <motion.div
          initial={{
            opacity: 0,
            y: 20,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 1,
          }}
          className="div"
        >
          <h2 className="text-center text-xl md:text-4xl font-bold text-black dark:text-white">
            Our Global Reach
          </h2>
          <p className="text-center text-base md:text-lg font-normal text-neutral-700 dark:text-neutral-200 max-w-md mt-2 mx-auto">
            Connecting businesses worldwide with innovative solutions and exceptional service.
          </p>
        </motion.div>

        <div className="absolute w-full bottom-0 inset-x-0 h-40 bg-gradient-to-b pointer-events-none select-none from-transparent dark:to-black to-white z-40" />

        <div className="absolute w-full -bottom-20 h-72 md:h-full z-10">
          <World data={sampleArcs} globeConfig={globeConfig} />
        </div>
      </div>
    </div>
  );
}

function AboutHero() {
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
            ease: "easeInOut",
            delay: 3,
          }}
        >
          <g opacity="0.4" filter="url(#filter0_f_4775_1318)">
            <motion.ellipse
              cx="420.574"
              cy="358.073"
              rx="420.574"
              ry="358.073"
              transform="matrix(-1 8.74228e-08 8.74228e-08 1 1124.43 -565.671)"
              fill="url(#paint0_linear_4775_1318)"
              initial={{ scale: 0 }}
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
          <g opacity="0.6" filter="url(#filter1_f_4775_1318)">
            <motion.path
              d="M411.846 -176.193C594.686 103.757 675.083 492.136 692.426 651.332C673.102 100.236 330.089 -479.179 160.998 -700C168.431 -642.044 229.006 -456.144 411.846 -176.193Z"
              fill="url(#paint1_linear_4775_1318)"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{
                pathLength: [0, 1, 1],
                opacity: [0, 0.6, 0.9, 0.5, 0.8],
              }}
              transition={{
                pathLength: { delay: 1.2, duration: 2 },
                opacity: {
                  delay: 3.2,
                  duration: 2.5,
                  repeat: Infinity,
                  repeatType: "loop",
                  ease: "easeInOut",
                },
              }}
            />
          </g>
          <g opacity="0.6" filter="url(#filter2_f_4775_1318)">
            <motion.path
              d="M995.865 -176.194C813.025 103.757 732.628 492.136 715.285 651.332C734.61 100.236 1077.62 -479.179 1246.71 -700C1239.28 -642.044 1178.7 -456.144 995.865 -176.194Z"
              fill="url(#paint2_linear_4775_1318)"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{
                pathLength: [0, 1, 1],
                opacity: [0, 0.6, 0.8, 0.5, 0.9],
              }}
              transition={{
                pathLength: { delay: 1.4, duration: 2 },
                opacity: {
                  delay: 3.4,
                  duration: 2.8,
                  repeat: Infinity,
                  repeatType: "loop",
                  ease: "easeInOut",
                },
              }}
            />
          </g>
          <g opacity="0.3" filter="url(#filter3_f_4775_1318)">
            <motion.path
              d="M667.946 521.393C663.014 375.579 638.801 12.7186 581.4 -272.21C617.399 -173.194 685.108 124.148 667.946 521.393Z"
              fill="url(#paint3_linear_4775_1318)"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{
                pathLength: [0, 1, 1],
                opacity: [0, 0.3, 0.6, 0.2, 0.5],
              }}
              transition={{
                pathLength: { delay: 1.6, duration: 1.8 },
                opacity: {
                  delay: 3.6,
                  duration: 3.2,
                  repeat: Infinity,
                  repeatType: "loop",
                  ease: "easeInOut",
                },
              }}
            />
          </g>
          <g opacity="0.3" filter="url(#filter4_f_4775_1318)">
            <motion.path
              d="M739.761 521.393C744.693 375.579 768.906 12.7186 826.307 -272.21C790.308 -173.194 722.6 124.148 739.761 521.393Z"
              fill="url(#paint4_linear_4775_1318)"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{
                pathLength: [0, 1, 1],
                opacity: [0, 0.3, 0.5, 0.2, 0.6],
              }}
              transition={{
                pathLength: { delay: 1.8, duration: 1.8 },
                opacity: {
                  delay: 3.8,
                  duration: 3.5,
                  repeat: Infinity,
                  repeatType: "loop",
                  ease: "easeInOut",
                },
              }}
            />
          </g>
          <g opacity="0.6" filter="url(#filter5_f_4775_1318)">
            <motion.path
              d="M649.453 323.53C608.277 125.668 468.818 -283.176 240.399 -335.653C363.189 -423.115 616.906 -413.724 649.453 323.53Z"
              fill="url(#paint5_linear_4775_1318)"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{
                pathLength: [0, 1, 1],
                opacity: [0, 0.6, 0.9, 0.4, 0.7],
              }}
              transition={{
                pathLength: { delay: 2.0, duration: 2.2 },
                opacity: {
                  delay: 4.0,
                  duration: 2.2,
                  repeat: Infinity,
                  repeatType: "loop",
                  ease: "easeInOut",
                },
              }}
            />
          </g>
          <g opacity="0.6" filter="url(#filter6_f_4775_1318)">
            <motion.path
              d="M758.258 323.53C799.434 125.668 938.892 -283.176 1167.31 -335.653C1044.52 -423.115 790.805 -413.724 758.258 323.53Z"
              fill="url(#paint6_linear_4775_1318)"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{
                pathLength: [0, 1, 1],
                opacity: [0, 0.6, 0.8, 0.4, 0.9],
              }}
              transition={{
                pathLength: { delay: 2.2, duration: 2.2 },
                opacity: {
                  delay: 4.2,
                  duration: 2.7,
                  repeat: Infinity,
                  repeatType: "loop",
                  ease: "easeInOut",
                },
              }}
            />
          </g>
          <g opacity="0.6" filter="url(#filter7_f_4775_1318)">
            <motion.path
              d="M703.856 537.591C703.997 539.6 704.135 541.608 704.269 543.615C704.516 534.83 704.955 525.323 705.577 515.169C734.382 168.435 865.029 -201.635 906.386 -282.666C914.106 -289.102 921.802 -310.429 929.426 -310.429L478.286 -310.429C485.91 -310.429 493.606 -289.102 501.325 -282.666C542.683 -201.635 673.33 168.435 702.135 515.169C702.757 525.323 703.196 534.83 703.443 543.615C703.577 541.608 703.715 539.6 703.856 537.591Z"
              fill="url(#paint7_linear_4775_1318)"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{
                pathLength: [0, 1, 1],
                opacity: [0, 0.6, 1, 0.5, 0.8],
              }}
              transition={{
                pathLength: { delay: 2.4, duration: 2.5 },
                opacity: {
                  delay: 4.4,
                  duration: 3,
                  repeat: Infinity,
                  repeatType: "loop",
                  ease: "easeInOut",
                },
              }}
            />
          </g>
          <g opacity="0.6" filter="url(#filter8_f_4775_1318)">
            <motion.ellipse
              cx="225.57"
              cy="100.198"
              rx="225.57"
              ry="100.198"
              transform="matrix(-1 8.74228e-08 8.74228e-08 1 929.426 -417.015)"
              fill="url(#paint8_linear_4775_1318)"
              initial={{ scale: 0 }}
              animate={{
                scale: [0, 1, 1],
                opacity: [0, 0.6, 0.9, 0.4, 0.7],
              }}
              transition={{
                scale: { delay: 2.6, duration: 1 },
                opacity: {
                  delay: 3.6,
                  duration: 2.8,
                  repeat: Infinity,
                  repeatType: "loop",
                  ease: "easeInOut",
                },
              }}
            />
          </g>
        </motion.g>
        <defs>
          <filter
            id="filter0_f_4775_1318"
            x="-129.719"
            y="-978.671"
            width="1667.15"
            height="1542.15"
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
              stdDeviation="206.5"
              result="effect1_foregroundBlur_4775_1318"
            />
          </filter>
          <filter
            id="filter1_f_4775_1318"
            x="116.3"
            y="-744.7"
            width="620.826"
            height="1440.73"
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
              stdDeviation="22.35"
              result="effect1_foregroundBlur_4775_1318"
            />
          </filter>
          <filter
            id="filter2_f_4775_1318"
            x="670.585"
            y="-744.7"
            width="620.826"
            height="1440.73"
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
              stdDeviation="22.35"
              result="effect1_foregroundBlur_4775_1318"
            />
          </filter>
          <filter
            id="filter3_f_4775_1318"
            x="553.598"
            y="-300.01"
            width="144.885"
            height="849.203"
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
              stdDeviation="13.9"
              result="effect1_foregroundBlur_4775_1318"
            />
          </filter>
          <filter
            id="filter4_f_4775_1318"
            x="709.223"
            y="-300.01"
            width="144.885"
            height="849.203"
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
              stdDeviation="13.9"
              result="effect1_foregroundBlur_4775_1318"
            />
          </filter>
          <filter
            id="filter5_f_4775_1318"
            x="168.498"
            y="-445.13"
            width="552.855"
            height="840.561"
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
              stdDeviation="35.95"
              result="effect1_foregroundBlur_4775_1318"
            />
          </filter>
          <filter
            id="filter6_f_4775_1318"
            x="686.358"
            y="-445.13"
            width="552.855"
            height="840.561"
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
              stdDeviation="35.95"
              result="effect1_foregroundBlur_4775_1318"
            />
          </filter>
          <filter
            id="filter7_f_4775_1318"
            x="424.485"
            y="-364.229"
            width="558.741"
            height="961.644"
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
              stdDeviation="26.9"
              result="effect1_foregroundBlur_4775_1318"
            />
          </filter>
          <filter
            id="filter8_f_4775_1318"
            x="252.985"
            y="-642.315"
            width="901.741"
            height="650.996"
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
              stdDeviation="112.65"
              result="effect1_foregroundBlur_4775_1318"
            />
          </filter>
          <linearGradient
            id="paint0_linear_4775_1318"
            x1="420.574"
            y1="105.144"
            x2="420.574"
            y2="872.299"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="#1EBE9C" />
            <stop offset="1" stopColor="#1EBE9C" />
          </linearGradient>
          <linearGradient
            id="paint1_linear_4775_1318"
            x1="426.712"
            y1="-700"
            x2="426.712"
            y2="651.332"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="#1EBE9C" />
            <stop offset="1" stopColor="#1EBE9C" stopOpacity="0" />
          </linearGradient>
          <linearGradient
            id="paint2_linear_4775_1318"
            x1="980.999"
            y1="-700"
            x2="980.999"
            y2="651.332"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="#1EBE9C" />
            <stop offset="1" stopColor="#1EBE9C" stopOpacity="0" />
          </linearGradient>
          <linearGradient
            id="paint3_linear_4775_1318"
            x1="626.042"
            y1="-272.21"
            x2="626.042"
            y2="521.393"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="#1EBE9C" />
            <stop offset="1" stopColor="#1EBE9C" stopOpacity="0" />
          </linearGradient>
          <linearGradient
            id="paint4_linear_4775_1318"
            x1="781.665"
            y1="-272.21"
            x2="781.665"
            y2="521.393"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="#1EBE9C" />
            <stop offset="1" stopColor="#1EBE9C" stopOpacity="0" />
          </linearGradient>
          <linearGradient
            id="paint5_linear_4775_1318"
            x1="444.926"
            y1="-373.23"
            x2="444.926"
            y2="323.53"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="#1EBE9C" />
            <stop offset="1" stopColor="#1EBE9C" stopOpacity="0" />
          </linearGradient>
          <linearGradient
            id="paint6_linear_4775_1318"
            x1="962.785"
            y1="-373.23"
            x2="962.785"
            y2="323.53"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="#1EBE9C" />
            <stop offset="1" stopColor="#1EBE9C" stopOpacity="0" />
          </linearGradient>
          <linearGradient
            id="paint7_linear_4775_1318"
            x1="703.856"
            y1="-292.531"
            x2="703.856"
            y2="543.615"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="#1EBE9C" />
            <stop offset="1" stopColor="#1EBE9C" stopOpacity="0" />
          </linearGradient>
          <linearGradient
            id="paint8_linear_4775_1318"
            x1="224.593"
            y1="5.47467e-06"
            x2="224.593"
            y2="200.396"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="#1EBE9C" />
            <stop offset="1" stopColor="#1EBE9C" />
          </linearGradient>
        </defs>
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
            About Taskex
          </VerticalCutReveal>
        </h1>

        <TimelineContent
          as="p"
          animationNum={1}
          timelineRef={heroRef}
          customVariants={revealVariants}
          className="max-w-xl mx-auto text-sm sm:text-base"
        >
          <span className="block font-semibold text-white/90">
            Your Complete Business Solutions Partner Across All Industries
          </span>
          <span className="block mt-3 text-gray-300">
            From contractual tech work and business process services to payroll,
            HR solutions, digital marketing, and PPC campaigns—we provide
            end-to-end business solutions that drive growth and efficiency
            across every industry.
          </span>
        </TimelineContent>

        <TimelineContent
          as="div"
          animationNum={2}
          timelineRef={heroRef}
          customVariants={revealVariants}
          className="flex flex-col sm:flex-row gap-4 sm:gap-6 mt-8 sm:mt-10 mx-auto w-fit px-4"
        >
          <button className="text-lg h-12 px-4 rounded-lg text-white flex items-center gap-2 bg-[#1EBE9C] relative before:content-[''] before:absolute before:top-0 before:left-0 before:w-full before:h-2 before:bg-gradient-to-t before:from-[#1EBE9C] before:to-[#4ECFB0] before:rounded-t-lg transition-all group">
            Learn More
          </button>
          <button className="text-lg h-12 px-4 text-white flex items-center gap-1 rounded-lg group">
            Contact Us
            <Play className="w-5 h-5 mr-2 fill-white" />
          </button>
        </TimelineContent>
      </article>

      <motion.svg
        width="1440"
        height="941"
        className="absolute top-0 left-0 w-full h-full"
        viewBox="0 0 1440 941"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        variants={svgVariants}
        initial="hidden"
        animate="visible"
        transition={{ delay: 3.2 }}
      >
        <g opacity="0.3">
          <g filter="url(#filter0_f_4775_1366)">
            <motion.path
              d="M709.8 22.2412L768.26 314.596C794.078 443.705 861.646 560.738 960.55 647.651L1184.51 844.457L709.8 683.851L235.094 844.457L459.05 647.651C557.954 560.738 625.523 443.706 651.34 314.596L709.8 22.2412Z"
              fill="url(#paint0_linear_4775_1366)"
              variants={pathVariants}
              initial="hidden"
              animate="visible"
              transition={{ delay: 3.4 }}
            />
          </g>
          <g opacity="0.4" filter="url(#filter1_f_4775_1366)">
            <motion.path
              d="M700.804 -48.0352L776.779 331.91C802.596 461.02 870.165 578.052 969.068 664.965L1260.12 920.734L700.804 731.501L141.484 920.734L432.539 664.965C531.443 578.052 599.011 461.02 624.829 331.91L700.804 -48.0352Z"
              fill="url(#paint1_linear_4775_1366)"
              variants={pathVariants}
              initial="hidden"
              animate="visible"
              transition={{ delay: 3.6 }}
            />
          </g>
          <g filter="url(#filter2_f_4775_1366)">
            <motion.ellipse
              cx="709.802"
              cy="780.559"
              rx="267.912"
              ry="189.309"
              fill="url(#paint2_linear_4775_1366)"
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 3.8, duration: 1.2 }}
            />
          </g>
        </g>
        <defs>
          <filter
            id="filter0_f_4775_1366"
            x="35.0938"
            y="-177.759"
            width="1349.41"
            height="1222.22"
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
              result="effect1_foregroundBlur_4775_1366"
            />
          </filter>
          <filter
            id="filter1_f_4775_1366"
            x="-58.5156"
            y="-248.035"
            width="1518.64"
            height="1368.77"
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
              result="effect1_foregroundBlur_4775_1366"
            />
          </filter>
          <filter
            id="filter2_f_4775_1366"
            x="211.191"
            y="360.55"
            width="997.224"
            height="840.018"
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
              stdDeviation="115.35"
              result="effect1_foregroundBlur_4775_1366"
            />
          </filter>
          <linearGradient
            id="paint0_linear_4775_1366"
            x1="707.745"
            y1="22.2412"
            x2="707.745"
            y2="844.457"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="#1EBE9C" />
            <stop offset="1" stopColor="#1EBE9C" />
          </linearGradient>
          <linearGradient
            id="paint1_linear_4775_1366"
            x1="707.382"
            y1="-51.0351"
            x2="707.382"
            y2="917.734"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="#1EBE9C" />
            <stop offset="1" stopColor="#1EBE9C" />
          </linearGradient>
          <linearGradient
            id="paint2_linear_4775_1366"
            x1="708.643"
            y1="591.25"
            x2="708.643"
            y2="969.868"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="#1EBE9C" />
            <stop offset="1" stopColor="#1EBE9C" />
          </linearGradient>
        </defs>
      </motion.svg>
    </section>
  );
}

export default function AboutPage() {
  return (
    <main className="relative min-h-screen bg-black">
      {/* Hero Section */}
      <AboutHero />

      {/* Globe Section */}
      <GlobeDemo />

      {/* Why We're Different Section */}
      <section className="relative z-10 bg-gray-100 py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Left Column - Image */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <img
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&h=600&fit=crop"
                alt="Team collaboration"
                className="w-full h-auto rounded-lg object-cover"
              />
            </motion.div>

            {/* Right Column - Content */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="space-y-8"
            >
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                Why we&apos;re <span className="text-[#1EBE9C]">different</span>
              </h2>
              <p className="text-lg text-gray-700 leading-relaxed">
                Trusted by industry leaders! We empower businesses worldwide with our comprehensive expertise and personalized approach.
              </p>

              <div className="space-y-6">
                {/* Feature 1 */}
                <div className="border-b border-gray-300 pb-6">
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-12 h-12 bg-[#1EBE9C]/10 rounded-lg flex items-center justify-center">
                      <Building2 className="w-6 h-6 text-[#1EBE9C]" />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-gray-900 mb-2">
                        Comprehensive business solutions
                      </h3>
                      <p className="text-gray-700">
                        From software development to payroll services, we provide end-to-end solutions that cover all your business needs.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Feature 2 */}
                <div className="border-b border-gray-300 pb-6">
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-12 h-12 bg-[#1EBE9C]/10 rounded-lg flex items-center justify-center">
                      <Code className="w-6 h-6 text-[#1EBE9C]" />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-gray-900 mb-2">
                        Cutting-edge technology
                      </h3>
                      <p className="text-gray-700">
                        We leverage the latest technologies and frameworks to deliver innovative solutions that drive business growth.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Feature 3 */}
                <div className="border-b border-gray-300 pb-6">
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-12 h-12 bg-[#1EBE9C]/10 rounded-lg flex items-center justify-center">
                      <BarChart3 className="w-6 h-6 text-[#1EBE9C]" />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-gray-900 mb-2">
                        Data-driven insights
                      </h3>
                      <p className="text-gray-700">
                        Transform your data into actionable insights with our advanced analytics and business intelligence solutions.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Feature 4 */}
                <div className="pb-6">
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-12 h-12 bg-[#1EBE9C]/10 rounded-lg flex items-center justify-center">
                      <Globe className="w-6 h-6 text-[#1EBE9C]" />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-gray-900 mb-2">
                        Global reach, local expertise
                      </h3>
                      <p className="text-gray-700">
                        Serving businesses worldwide with 24/7 support and localized solutions tailored to your market needs.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Mission, Vision, and Promise Section */}
      <section className="relative z-10 bg-[#0a1628] py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center text-4xl md:text-5xl font-bold mb-16 text-[#1EBE9C]"
          >
            Our mission, vision, and promise
          </motion.h2>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Mission Card */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="bg-neutral-800/50 rounded-lg overflow-hidden border border-neutral-700"
            >
              <div className="h-64 relative overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&h=400&fit=crop"
                  alt="Team collaboration"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
              </div>
              <div className="p-6 text-center">
                <div className="w-16 h-16 mx-auto mb-4 bg-[#1EBE9C] rounded-full flex items-center justify-center">
                  <RefreshCw className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-4">Our mission</h3>
                <p className="text-gray-300 leading-relaxed">
                  To provide comprehensive business solutions that drive growth and efficiency. We empower businesses across all industries with cutting-edge technology, expert services, and innovative approaches to solve complex challenges.
                </p>
              </div>
            </motion.div>

            {/* Vision Card */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-neutral-800/50 rounded-lg overflow-hidden border border-neutral-700"
            >
              <div className="h-64 relative overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&h=400&fit=crop"
                  alt="Team brainstorming"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
              </div>
              <div className="p-6 text-center">
                <div className="w-16 h-16 mx-auto mb-4 bg-[#1EBE9C] rounded-full flex items-center justify-center">
                  <Eye className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-4">Our vision</h3>
                <p className="text-gray-300 leading-relaxed">
                  To be the world&apos;s leading business solutions partner, transforming how companies operate through innovative technology, data-driven insights, and exceptional service. We envision a future where every business thrives with our comprehensive support.
                </p>
              </div>
            </motion.div>

            {/* Promise Card */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="bg-neutral-800/50 rounded-lg overflow-hidden border border-neutral-700"
            >
              <div className="h-64 relative overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1521791136064-7986c2920216?w=800&h=400&fit=crop"
                  alt="Business handshake"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
              </div>
              <div className="p-6 text-center">
                <div className="w-16 h-16 mx-auto mb-4 bg-[#1EBE9C] rounded-full flex items-center justify-center">
                  <Heart className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-4">Our promise</h3>
                <p className="text-gray-300 leading-relaxed">
                  We promise to deliver excellence in every project, maintain the highest standards of quality, and provide 24/7 support. Our commitment is to your success—delivering measurable results, innovative solutions, and exceptional value in every engagement.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Meet Our Team Section */}
      <section className="relative z-10 bg-black py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-sm uppercase tracking-wider text-gray-400 mb-4">
              THE PEOPLE BEHIND TASKEX
            </p>
            <h2 className="text-4xl md:text-5xl font-bold text-[#1EBE9C] mb-6">
              Meet our team
            </h2>
            <p className="text-lg text-gray-300 max-w-3xl mx-auto">
              Our diverse team of experts brings together decades of experience in technology, business solutions, and client success to deliver exceptional results.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Team Member 1 */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-center"
            >
              <div className="mb-4">
                <img
                  src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop"
                  alt="Arjun Singh"
                  className="w-full aspect-square object-cover rounded-lg mx-auto"
                />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Arjun Singh</h3>
              <p className="text-gray-400">Founder & CEO</p>
            </motion.div>

            {/* Team Member 2 */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-center"
            >
              <div className="mb-4">
                <img
                  src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop"
                  alt="Sarah Johnson"
                  className="w-full aspect-square object-cover rounded-lg mx-auto"
                />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Sarah Johnson</h3>
              <p className="text-gray-400">CTO</p>
            </motion.div>

            {/* Team Member 3 */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-center"
            >
              <div className="mb-4">
                <img
                  src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop"
                  alt="Michael Chen"
                  className="w-full aspect-square object-cover rounded-lg mx-auto"
                />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Michael Chen</h3>
              <p className="text-gray-400">Head of Operations</p>
            </motion.div>

            {/* Team Member 4 */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="text-center"
            >
              <div className="mb-4">
                <img
                  src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&h=400&fit=crop"
                  alt="Lisa Rodriguez"
                  className="w-full aspect-square object-cover rounded-lg mx-auto"
                />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Lisa Rodriguez</h3>
              <p className="text-gray-400">Head of Client Success</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </main>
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
                  href="#"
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
