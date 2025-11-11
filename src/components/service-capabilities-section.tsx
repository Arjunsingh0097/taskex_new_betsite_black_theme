"use client";

import React from "react";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";
import { 
  Code, Cloud, Zap, Shield, BarChart, Settings, Database, Smartphone,
  TrendingUp, Users, Workflow, Target, Rocket, CheckCircle2, Mail
} from "lucide-react";

interface ServiceCapabilitiesSectionProps {
  service: {
    slug: string;
    title: string;
    features: string[];
  };
}

const iconMap: Record<string, React.ReactNode> = {
  "architecture": <Code className="h-6 w-6" />,
  "design": <Code className="h-6 w-6" />,
  "development": <Code className="h-6 w-6" />,
  "cloud": <Cloud className="h-6 w-6" />,
  "integration": <Cloud className="h-6 w-6" />,
  "modernization": <Zap className="h-6 w-6" />,
  "quality": <Shield className="h-6 w-6" />,
  "testing": <Shield className="h-6 w-6" />,
  "maintenance": <Settings className="h-6 w-6" />,
  "strategy": <BarChart className="h-6 w-6" />,
  "consulting": <BarChart className="h-6 w-6" />,
  "intelligence": <BarChart className="h-6 w-6" />,
  "visualization": <BarChart className="h-6 w-6" />,
  "analytics": <TrendingUp className="h-6 w-6" />,
  "predictive": <TrendingUp className="h-6 w-6" />,
  "management": <Database className="h-6 w-6" />,
  "performance": <Target className="h-6 w-6" />,
  "operational": <Target className="h-6 w-6" />,
  "ai": <Rocket className="h-6 w-6" />,
  "insights": <Rocket className="h-6 w-6" />,
  "talent": <Users className="h-6 w-6" />,
  "staffing": <Users className="h-6 w-6" />,
  "teams": <Users className="h-6 w-6" />,
  "skill": <Smartphone className="h-6 w-6" />,
  "workforce": <Workflow className="h-6 w-6" />,
  "compliance": <Shield className="h-6 w-6" />,
  "process": <Workflow className="h-6 w-6" />,
  "optimization": <Zap className="h-6 w-6" />,
  "finance": <TrendingUp className="h-6 w-6" />,
  "accounting": <TrendingUp className="h-6 w-6" />,
  "payroll": <Users className="h-6 w-6" />,
  "customer": <Users className="h-6 w-6" />,
  "experience": <Target className="h-6 w-6" />,
  "procurement": <Database className="h-6 w-6" />,
  "supply": <Workflow className="h-6 w-6" />,
  "automation": <Zap className="h-6 w-6" />,
  "digital": <Rocket className="h-6 w-6" />,
  "enablement": <Rocket className="h-6 w-6" />,
  "marketing": <Rocket className="h-6 w-6" />,
  "seo": <TrendingUp className="h-6 w-6" />,
  "search": <TrendingUp className="h-6 w-6" />,
  "engine": <TrendingUp className="h-6 w-6" />,
  "sem": <BarChart className="h-6 w-6" />,
  "paid": <BarChart className="h-6 w-6" />,
  "campaigns": <BarChart className="h-6 w-6" />,
  "social": <Users className="h-6 w-6" />,
  "media": <Users className="h-6 w-6" />,
  "content": <Rocket className="h-6 w-6" />,
  "email": <Mail className="h-6 w-6" />,
  "crm": <Database className="h-6 w-6" />,
  "conversion": <Target className="h-6 w-6" />,
  "legal": <Shield className="h-6 w-6" />,
  "acquisition": <Users className="h-6 w-6" />,
  "hiring": <Users className="h-6 w-6" />,
  "hr": <Users className="h-6 w-6" />,
  "business": <BarChart className="h-6 w-6" />,
  "partnering": <Users className="h-6 w-6" />,
  "hrbp": <Users className="h-6 w-6" />,
  "infrastructure": <Settings className="h-6 w-6" />,
  "single": <Settings className="h-6 w-6" />,
  "window": <Settings className="h-6 w-6" />,
  "operations": <Workflow className="h-6 w-6" />,
  "outsourcing": <Workflow className="h-6 w-6" />,
};

function getIconForFeature(featureTitle: string): React.ReactNode {
  const titleLower = featureTitle.toLowerCase();
  
  for (const [key, icon] of Object.entries(iconMap)) {
    if (titleLower.includes(key)) {
      return icon;
    }
  }
  
  return <CheckCircle2 className="h-6 w-6" />;
}

export function ServiceCapabilitiesSection({ service }: ServiceCapabilitiesSectionProps) {
  const hasDetailedFeatures = [
    "software-development-saad-services",
    "data-analytics-insights",
    "contractual-tech-workforce",
    "business-process-services",
    "digital-marketing",
    "end-to-end-outsourcing-services"
  ].includes(service.slug);

  if (!hasDetailedFeatures) {
    return null;
  }

  const capabilities = service.features.map((feature) => {
    const [title] = feature.split(" - ");
    return title.trim();
  });

  return (
    <section className="bg-neutral-900 text-white py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-semibold mb-4">
            Our Capabilities
          </h2>
          <p className="text-neutral-400 text-lg max-w-2xl mx-auto">
            Comprehensive solutions designed to transform your business
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {capabilities.map((capability, index) => {
            const icon = getIconForFeature(capability);
            
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                whileHover={{ scale: 1.02, y: -5 }}
                className="group relative"
              >
                <div className="relative h-full bg-neutral-800 border border-neutral-700 rounded-xl p-6 hover:border-[#1EBE9C] transition-all duration-300 cursor-pointer overflow-hidden">
                  {/* Gradient overlay on hover */}
                  <div className="absolute inset-0 bg-gradient-to-br from-[#1EBE9C]/0 to-[#1EBE9C]/0 group-hover:from-[#1EBE9C]/10 group-hover:to-transparent transition-all duration-300" />
                  
                  {/* Animated background pattern */}
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(30,190,156,0.1),transparent_70%)]" />
                  </div>

                  <div className="relative z-10">
                    {/* Icon */}
                    <div className="mb-4 inline-flex items-center justify-center w-12 h-12 rounded-lg bg-[#1EBE9C]/20 text-[#1EBE9C] group-hover:bg-[#1EBE9C] group-hover:text-white transition-all duration-300 group-hover:scale-110">
                      {icon}
                    </div>

                    {/* Capability Title */}
                    <h3 className="text-xl font-semibold text-white mb-2 group-hover:text-[#1EBE9C] transition-colors duration-300">
                      {capability}
                    </h3>

                    {/* Animated bullet indicator */}
                    <div className="flex items-center gap-2 mt-4">
                      <div className="w-2 h-2 rounded-full bg-[#1EBE9C] group-hover:scale-150 transition-transform duration-300" />
                      <div className="flex-1 h-0.5 bg-neutral-700 group-hover:bg-[#1EBE9C] transition-colors duration-300" />
                    </div>
                  </div>

                  {/* Shine effect on hover */}
                  <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/10 to-transparent" />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

