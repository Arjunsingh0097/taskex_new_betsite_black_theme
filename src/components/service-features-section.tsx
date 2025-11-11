"use client";

import React, { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";
import createGlobe from "cobe";
import { motion } from "motion/react";
import { Code, Cloud, Zap, Shield, BarChart, Settings, Database, Smartphone } from "lucide-react";

interface ServiceFeature {
  title: string;
  description: string;
  icon: React.ReactNode;
  skeleton: React.ReactNode;
  className: string;
}

interface ServiceFeaturesSectionProps {
  service: {
    slug: string;
    title: string;
    features: string[];
    imageUrl?: string;
  };
}

export function ServiceFeaturesSection({ service }: ServiceFeaturesSectionProps) {
  // Map service features to visual components
  const getFeatureSkeletons = (): ServiceFeature[] => {
    const features: ServiceFeature[] = [];
    const icons = [
      <Code className="h-6 w-6 text-[#1EBE9C]" />,
      <Smartphone className="h-6 w-6 text-[#1EBE9C]" />,
      <Cloud className="h-6 w-6 text-[#1EBE9C]" />,
      <Settings className="h-6 w-6 text-[#1EBE9C]" />,
      <Shield className="h-6 w-6 text-[#1EBE9C]" />,
      <BarChart className="h-6 w-6 text-[#1EBE9C]" />,
      <Database className="h-6 w-6 text-[#1EBE9C]" />,
      <Zap className="h-6 w-6 text-[#1EBE9C]" />,
    ];

    service.features.forEach((feature, index) => {
      // Handle features with or without " - " separator
      const hasSeparator = feature.includes(" - ");
      const [title, ...descriptionParts] = hasSeparator 
        ? feature.split(" - ") 
        : [feature, ""];
      const description = hasSeparator 
        ? descriptionParts.join(" - ").trim() 
        : "";
      
      let skeleton: React.ReactNode;
      let className: string;

      // Different layouts for different features
      if (index === 0) {
        skeleton = <SkeletonOne service={service} />;
        className = "col-span-1 lg:col-span-4 border-b lg:border-r border-neutral-800";
      } else if (index === 1) {
        skeleton = <SkeletonTwo service={service} />;
        className = "border-b col-span-1 lg:col-span-2 border-neutral-800";
      } else if (index === 2) {
        skeleton = <SkeletonThree service={service} />;
        className = "col-span-1 lg:col-span-3 lg:border-r border-neutral-800";
      } else if (index === 3) {
        skeleton = <SkeletonFour />;
        className = "col-span-1 lg:col-span-3 border-b lg:border-none border-neutral-800";
      } else {
        // For additional features, use simpler skeleton
        skeleton = <SkeletonSimple icon={icons[index % icons.length]} />;
        className = index % 2 === 0 
          ? "col-span-1 lg:col-span-3 border-b lg:border-r border-neutral-800"
          : "col-span-1 lg:col-span-3 border-b lg:border-none border-neutral-800";
      }

      // Only use description if it's different from title and not empty
      const finalDescription = description && description !== title.trim() 
        ? description 
        : "";
      
      features.push({
        title: title.trim(),
        description: finalDescription,
        icon: icons[index % icons.length],
        skeleton,
        className,
      });
    });

    return features.slice(0, 4); // Limit to 4 features for the grid layout
  };

  const features = getFeatureSkeletons();

  const hasDetailedCapabilities = [
    "software-development-saad-services",
    "data-analytics-insights",
    "contractual-tech-workforce",
    "business-process-services",
    "digital-marketing",
    "end-to-end-outsourcing-services"
  ].includes(service.slug);

  return (
    <div className="relative z-20 py-10 lg:py-40 max-w-7xl mx-auto bg-black">
      <div className="px-8">
        <h4 className="text-3xl lg:text-5xl lg:leading-tight max-w-5xl mx-auto text-center tracking-tight font-medium text-white">
          {hasDetailedCapabilities ? "Key Features" : "Key Features"}
        </h4>
        <p className="text-sm lg:text-base max-w-2xl my-4 mx-auto text-neutral-400 text-center font-normal">
          {hasDetailedCapabilities 
            ? "Discover how our solutions transform your business with cutting-edge technology and innovation"
            : "Explore the comprehensive solutions we offer to transform your business and drive innovation."}
        </p>
      </div>
      <div className="relative">
        <div className="grid grid-cols-1 lg:grid-cols-6 mt-12 border rounded-md border-neutral-800 bg-neutral-900/50">
          {features.map((feature) => (
            <FeatureCard key={feature.title} className={feature.className}>
              <FeatureTitle>{feature.title}</FeatureTitle>
              <FeatureDescription>{feature.description}</FeatureDescription>
              <div className="h-full w-full">{feature.skeleton}</div>
            </FeatureCard>
          ))}
        </div>
      </div>
    </div>
  );
}

const FeatureCard = ({
  children,
  className,
}: {
  children?: React.ReactNode;
  className?: string;
}) => {
  return (
    <div className={cn(`p-4 sm:p-8 relative overflow-hidden bg-neutral-900/30`, className)}>
      {children}
    </div>
  );
};

const FeatureTitle = ({ children }: { children?: React.ReactNode }) => {
  return (
    <p className="max-w-5xl mx-auto text-left tracking-tight text-white text-xl md:text-2xl md:leading-snug font-semibold mb-2">
      {children}
    </p>
  );
};

const FeatureDescription = ({ children }: { children?: React.ReactNode }) => {
  if (!children || (typeof children === "string" && children.trim() === "")) {
    return null;
  }
  return (
    <p className="text-sm md:text-base max-w-4xl text-left mx-auto text-neutral-400 font-normal mb-4">
      {children}
    </p>
  );
};

const SkeletonOne = ({ service }: { service: { imageUrl?: string } }) => {
  return (
    <div className="relative flex py-8 px-2 gap-10 h-full">
      <div className="w-full p-5 mx-auto bg-neutral-800 shadow-2xl group h-full rounded-lg">
        <div className="flex flex-1 w-full h-full flex-col space-y-2">
          {service.imageUrl ? (
            <img
              src={service.imageUrl}
              alt="service"
              width={800}
              height={800}
              className="h-full w-full aspect-square object-cover object-left-top rounded-sm"
            />
          ) : (
            <div className="h-full w-full aspect-square bg-gradient-to-br from-[#1EBE9C]/20 to-neutral-800 rounded-sm flex items-center justify-center">
              <Code className="h-24 w-24 text-[#1EBE9C]/50" />
            </div>
          )}
        </div>
      </div>
      <div className="absolute bottom-0 z-40 inset-x-0 h-60 bg-gradient-to-t from-black via-black to-transparent w-full pointer-events-none" />
      <div className="absolute top-0 z-40 inset-x-0 h-60 bg-gradient-to-b from-black via-transparent to-transparent w-full pointer-events-none" />
    </div>
  );
};

const SkeletonTwo = ({ service }: { service?: { slug?: string } }) => {
  // Different image sets based on service type
  const getServiceImages = () => {
    const serviceSlug = service?.slug || "";
    
    if (serviceSlug.includes("software") || serviceSlug.includes("saad")) {
      return [
        "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=3000&auto=format&fit=crop&ixlib=rb-4.0.3",
        "https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?q=80&w=3000&auto=format&fit=crop&ixlib=rb-4.0.3",
        "https://images.unsplash.com/photo-1551650975-87deedd944c3?q=80&w=3000&auto=format&fit=crop&ixlib=rb-4.0.3",
        "https://images.unsplash.com/photo-1531746790731-6c087fecd65a?q=80&w=3000&auto=format&fit=crop&ixlib=rb-4.0.3",
        "https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=3000&auto=format&fit=crop&ixlib=rb-4.0.3",
      ];
    } else if (serviceSlug.includes("data") || serviceSlug.includes("analytics")) {
      return [
        "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=3000&auto=format&fit=crop&ixlib=rb-4.0.3",
        "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=3000&auto=format&fit=crop&ixlib=rb-4.0.3",
        "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=3000&auto=format&fit=crop&ixlib=rb-4.0.3",
        "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=3000&auto=format&fit=crop&ixlib=rb-4.0.3",
        "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=3000&auto=format&fit=crop&ixlib=rb-4.0.3",
      ];
    } else if (serviceSlug.includes("contractual") || serviceSlug.includes("workforce")) {
      return [
        "https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=3000&auto=format&fit=crop&ixlib=rb-4.0.3",
        "https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=3000&auto=format&fit=crop&ixlib=rb-4.0.3",
        "https://images.unsplash.com/photo-1573164713714-d95e436ab8d6?q=80&w=3000&auto=format&fit=crop&ixlib=rb-4.0.3",
        "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=3000&auto=format&fit=crop&ixlib=rb-4.0.3",
        "https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=3000&auto=format&fit=crop&ixlib=rb-4.0.3",
      ];
    } else if (serviceSlug.includes("business") || serviceSlug.includes("process")) {
      return [
        "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?q=80&w=3000&auto=format&fit=crop&ixlib=rb-4.0.3",
        "https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=3000&auto=format&fit=crop&ixlib=rb-4.0.3",
        "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?q=80&w=3000&auto=format&fit=crop&ixlib=rb-4.0.3",
        "https://images.unsplash.com/photo-1556761175-4b46a572b786?q=80&w=3000&auto=format&fit=crop&ixlib=rb-4.0.3",
        "https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=3000&auto=format&fit=crop&ixlib=rb-4.0.3",
      ];
    } else if (serviceSlug.includes("digital") || serviceSlug.includes("marketing")) {
      return [
        "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=3000&auto=format&fit=crop&ixlib=rb-4.0.3",
        "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=3000&auto=format&fit=crop&ixlib=rb-4.0.3",
        "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=3000&auto=format&fit=crop&ixlib=rb-4.0.3",
        "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?q=80&w=3000&auto=format&fit=crop&ixlib=rb-4.0.3",
        "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=3000&auto=format&fit=crop&ixlib=rb-4.0.3",
      ];
    } else if (serviceSlug.includes("end-to-end") || serviceSlug.includes("outsourcing")) {
      return [
        "https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=3000&auto=format&fit=crop&ixlib=rb-4.0.3",
        "https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=3000&auto=format&fit=crop&ixlib=rb-4.0.3",
        "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?q=80&w=3000&auto=format&fit=crop&ixlib=rb-4.0.3",
        "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?q=80&w=3000&auto=format&fit=crop&ixlib=rb-4.0.3",
        "https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=3000&auto=format&fit=crop&ixlib=rb-4.0.3",
      ];
    } else {
      // Default tech images
      return [
        "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=3000&auto=format&fit=crop&ixlib=rb-4.0.3",
        "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?q=80&w=3000&auto=format&fit=crop&ixlib=rb-4.0.3",
        "https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=3000&auto=format&fit=crop&ixlib=rb-4.0.3",
        "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=3000&auto=format&fit=crop&ixlib=rb-4.0.3",
        "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?q=80&w=3000&auto=format&fit=crop&ixlib=rb-4.0.3",
      ];
    }
  };

  const images = getServiceImages();

  const imageVariants = {
    whileHover: {
      scale: 1.1,
      rotate: 0,
      zIndex: 100,
    },
    whileTap: {
      scale: 1.1,
      rotate: 0,
      zIndex: 100,
    },
  };

  return (
    <div className="relative flex flex-col items-start p-8 gap-10 h-full overflow-hidden">
      <div className="flex flex-row -ml-20">
        {images.slice(0, 5).map((image, idx) => (
          <motion.div
            variants={imageVariants}
            key={"images-first" + idx}
            style={{
              rotate: Math.random() * 20 - 10,
            }}
            whileHover="whileHover"
            whileTap="whileTap"
            className="rounded-xl -mr-4 mt-4 p-1 bg-neutral-800 border border-neutral-700 shrink-0 overflow-hidden"
          >
            <img
              src={image}
              alt="feature"
              width="500"
              height="500"
              className="rounded-lg h-20 w-20 md:h-40 md:w-40 object-cover shrink-0"
            />
          </motion.div>
        ))}
      </div>
      <div className="flex flex-row">
        {images.slice(0, 3).map((image, idx) => (
          <motion.div
            key={"images-second" + idx}
            style={{
              rotate: Math.random() * 20 - 10,
            }}
            variants={imageVariants}
            whileHover="whileHover"
            whileTap="whileTap"
            className="rounded-xl -mr-4 mt-4 p-1 bg-neutral-800 border border-neutral-700 shrink-0 overflow-hidden"
          >
            <img
              src={image}
              alt="feature"
              width="500"
              height="500"
              className="rounded-lg h-20 w-20 md:h-40 md:w-40 object-cover shrink-0"
            />
          </motion.div>
        ))}
      </div>
      <div className="absolute left-0 z-[100] inset-y-0 w-20 bg-gradient-to-r from-black to-transparent h-full pointer-events-none" />
      <div className="absolute right-0 z-[100] inset-y-0 w-20 bg-gradient-to-l from-black to-transparent h-full pointer-events-none" />
    </div>
  );
};

const SkeletonThree = ({ service }: { service?: { slug?: string } }) => {
  // Different images based on service type or use generic tech/business images
  const getServiceImages = () => {
    const serviceSlug = service?.slug || "";
    
    if (serviceSlug.includes("software") || serviceSlug.includes("saad")) {
      return [
        "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?q=80&w=3000&auto=format&fit=crop&ixlib=rb-4.0.3",
        "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=3000&auto=format&fit=crop&ixlib=rb-4.0.3",
        "https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=3000&auto=format&fit=crop&ixlib=rb-4.0.3",
        "https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=3000&auto=format&fit=crop&ixlib=rb-4.0.3",
      ];
    } else if (serviceSlug.includes("data") || serviceSlug.includes("analytics")) {
      return [
        "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=3000&auto=format&fit=crop&ixlib=rb-4.0.3",
        "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=3000&auto=format&fit=crop&ixlib=rb-4.0.3",
        "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=3000&auto=format&fit=crop&ixlib=rb-4.0.3",
        "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=3000&auto=format&fit=crop&ixlib=rb-4.0.3",
      ];
    } else if (serviceSlug.includes("contractual") || serviceSlug.includes("workforce")) {
      return [
        "https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=3000&auto=format&fit=crop&ixlib=rb-4.0.3",
        "https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=3000&auto=format&fit=crop&ixlib=rb-4.0.3",
        "https://images.unsplash.com/photo-1573164713714-d95e436ab8d6?q=80&w=3000&auto=format&fit=crop&ixlib=rb-4.0.3",
        "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=3000&auto=format&fit=crop&ixlib=rb-4.0.3",
      ];
    } else if (serviceSlug.includes("business") || serviceSlug.includes("process")) {
      return [
        "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?q=80&w=3000&auto=format&fit=crop&ixlib=rb-4.0.3",
        "https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=3000&auto=format&fit=crop&ixlib=rb-4.0.3",
        "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?q=80&w=3000&auto=format&fit=crop&ixlib=rb-4.0.3",
        "https://images.unsplash.com/photo-1556761175-4b46a572b786?q=80&w=3000&auto=format&fit=crop&ixlib=rb-4.0.3",
      ];
    } else if (serviceSlug.includes("end-to-end") || serviceSlug.includes("outsourcing")) {
      return [
        "https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=3000&auto=format&fit=crop&ixlib=rb-4.0.3",
        "https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=3000&auto=format&fit=crop&ixlib=rb-4.0.3",
        "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?q=80&w=3000&auto=format&fit=crop&ixlib=rb-4.0.3",
        "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?q=80&w=3000&auto=format&fit=crop&ixlib=rb-4.0.3",
      ];
    } else {
      // Default tech/business images
      return [
        "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=3000&auto=format&fit=crop&ixlib=rb-4.0.3",
        "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?q=80&w=3000&auto=format&fit=crop&ixlib=rb-4.0.3",
        "https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=3000&auto=format&fit=crop&ixlib=rb-4.0.3",
        "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=3000&auto=format&fit=crop&ixlib=rb-4.0.3",
      ];
    }
  };

  const images = getServiceImages();

  return (
    <div className="relative flex flex-col gap-4 h-full group/image p-4">
      <div className="grid grid-cols-2 gap-3 h-full">
        {images.map((image, idx) => (
          <motion.div
            key={`skeleton-three-img-${idx}`}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.1, duration: 0.4 }}
            whileHover={{ scale: 1.05, zIndex: 10 }}
            className="relative rounded-lg overflow-hidden aspect-square"
          >
            <img
              src={image}
              alt={`Feature ${idx + 1}`}
              className="w-full h-full object-cover group-hover/image:brightness-110 transition-all duration-300"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </motion.div>
        ))}
      </div>
    </div>
  );
};

const SkeletonFour = () => {
  return (
    <div className="h-60 md:h-60 flex flex-col items-center relative bg-transparent mt-10">
      <Globe className="absolute -right-10 md:-right-10 -bottom-80 md:-bottom-72" />
    </div>
  );
};

const SkeletonSimple = ({ icon }: { icon: React.ReactNode }) => {
  return (
    <div className="h-full w-full flex items-center justify-center p-8">
      <div className="w-full h-full bg-gradient-to-br from-[#1EBE9C]/20 to-neutral-800 rounded-lg flex items-center justify-center">
        <div className="text-6xl">{icon}</div>
      </div>
    </div>
  );
};

export const Globe = ({ className }: { className?: string }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    let phi = 0;
    if (!canvasRef.current) return;

    const globe = createGlobe(canvasRef.current, {
      devicePixelRatio: 2,
      width: 600 * 2,
      height: 600 * 2,
      phi: 0,
      theta: 0,
      dark: 1,
      diffuse: 1.2,
      mapSamples: 16000,
      mapBrightness: 6,
      baseColor: [0.3, 0.3, 0.3],
      markerColor: [0.1, 0.8, 1],
      glowColor: [1, 1, 1],
      markers: [
        { location: [37.7595, -122.4367], size: 0.03 },
        { location: [40.7128, -74.006], size: 0.1 },
        { location: [51.5074, -0.1278], size: 0.05 },
        { location: [35.6762, 139.6503], size: 0.05 },
      ],
      onRender: (state) => {
        state.phi = phi;
        phi += 0.01;
      },
    });

    return () => {
      globe.destroy();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{ width: 600, height: 600, maxWidth: "100%", aspectRatio: 1 }}
      className={className}
    />
  );
};

