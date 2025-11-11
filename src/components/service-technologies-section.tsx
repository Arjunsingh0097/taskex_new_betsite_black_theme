"use client";

import React from "react";
import { motion } from "motion/react";

interface ServiceTechnologiesSectionProps {
  service: {
    slug: string;
    title: string;
    technologies?: string[];
  };
}

// Mapping technology names to their logo URLs
const getTechnologyLogo = (tech: string): string => {
  // Normalize technology name - handle spaces, special characters, etc.
  const normalized = tech.toLowerCase()
    .replace(/\s+/g, "")
    .replace(/[&]/g, "")
    .replace(/[()]/g, "")
    .replace(/\//g, "");
  
  const techMap: Record<string, string> = {
    // Programming Languages & Frameworks
    "python": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg",
    "r": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/r/r-original.svg",
    "sql": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg",
    "react": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
    "next.js": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg",
    "node.js": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg",
    "nodejs": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg",
    "typescript": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg",
    "javascript": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg",
    "java": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg",
    "c#": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/csharp/csharp-original.svg",
    "csharp": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/csharp/csharp-original.svg",
    ".net": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/dotnetcore/dotnetcore-original.svg",
    "angular": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/angularjs/angularjs-original.svg",
    "vue.js": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vuejs/vuejs-original.svg",
    "vuejs": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vuejs/vuejs-original.svg",
    
    // Cloud & Infrastructure
    "aws": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/amazonwebservices/amazonwebservices-original.svg",
    "azure": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/azure/azure-original.svg",
    "googlecloud": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/googlecloud/googlecloud-original.svg",
    "gcp": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/googlecloud/googlecloud-original.svg",
    "google cloud": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/googlecloud/googlecloud-original.svg",
    "docker": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg",
    "kubernetes": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/kubernetes/kubernetes-plain.svg",
    "terraform": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/terraform/terraform-original.svg",
    "ansible": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/ansible/ansible-original.svg",
    
    // Databases
    "mongodb": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg",
    "postgresql": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg",
    "redis": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/redis/redis-original.svg",
    
    // Tools & Platforms
    "git": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg",
    "jenkins": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/jenkins/jenkins-original.svg",
    "gitlab": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/gitlab/gitlab-original.svg",
    "jira": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/jira/jira-original.svg",
    "confluence": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/confluence/confluence-original.svg",
    "slack": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/slack/slack-original.svg",
    
    // Data & Analytics
    "tableau": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tableau/tableau-original.svg",
    "powerbi": "https://cdn.simpleicons.org/powerbi/f2c811",
    "apachespark": "https://cdn.simpleicons.org/apachespark/e25a1c",
    "spark": "https://cdn.simpleicons.org/apachespark/e25a1c",
    "hadoop": "https://cdn.simpleicons.org/apachehadoop/66ccff",
    "apachekafka": "https://cdn.simpleicons.org/apachekafka/231f20",
    "kafka": "https://cdn.simpleicons.org/apachekafka/231f20",
    "tensorflow": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tensorflow/tensorflow-original.svg",
    "pytorch": "https://cdn.simpleicons.org/pytorch/ee4c2c",
    "snowflake": "https://cdn.simpleicons.org/snowflake/29b5e8",
    "jupyter": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/jupyter/jupyter-original.svg",
    "excel": "https://cdn.simpleicons.org/microsoftexcel/217346",
    
    // Business Tools
    "sap": "https://cdn.simpleicons.org/sap/0faa00",
    "oracle": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/oracle/oracle-original.svg",
    "salesforce": "https://cdn.simpleicons.org/salesforce/00a1e0",
    "workday": "https://cdn.simpleicons.org/workday/d2181f",
    "quickbooks": "https://cdn.simpleicons.org/quickbooks/0077d5",
    "xero": "https://cdn.simpleicons.org/xero/13b5ea",
    "microsoftdynamics": "https://cdn.simpleicons.org/microsoftdynamics365/002050",
    "microsoftdynamics365": "https://cdn.simpleicons.org/microsoftdynamics365/002050",
    "servicenow": "https://cdn.simpleicons.org/servicenow/81b5a1",
    "zendesk": "https://cdn.simpleicons.org/zendesk/03363d",
    "oracleerp": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/oracle/oracle-original.svg",
    
    // Marketing Tools
    "googleanalytics": "https://cdn.simpleicons.org/googleanalytics/e37400",
    "googleads": "https://cdn.simpleicons.org/googleads/4285f4",
    "metaads": "https://cdn.simpleicons.org/meta/0081fb",
    "linkedinads": "https://cdn.simpleicons.org/linkedin/0a66c2",
    "linkedin": "https://cdn.simpleicons.org/linkedin/0a66c2",
    "hubspot": "https://cdn.simpleicons.org/hubspot/ff7a59",
    "mailchimp": "https://cdn.simpleicons.org/mailchimp/ffe01b",
    "sendgrid": "https://cdn.simpleicons.org/sendgrid/1a82e2",
    "wordpress": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/wordpress/wordpress-original.svg",
    "shopify": "https://cdn.simpleicons.org/shopify/96bf48",
    "magento": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/magento/magento-original.svg",
    "adobecreativesuite": "https://cdn.simpleicons.org/adobecreativecloud/ff0000",
    "adobecreativecloud": "https://cdn.simpleicons.org/adobecreativecloud/ff0000",
    "hootsuite": "https://cdn.simpleicons.org/hootsuite/1da1f2",
    "buffer": "https://cdn.simpleicons.org/buffer/231e20",
    "semrush": "https://cdn.simpleicons.org/semrush/000000",
    "ahrefs": "https://cdn.simpleicons.org/ahrefs/ff6600",
    "googletagmanager": "https://cdn.simpleicons.org/googletagmanager/4285f4",
    "salesforcemarketingcloud": "https://cdn.simpleicons.org/salesforce/00a1e0",
    
    // Automation & RPA
    "uipath": "https://cdn.simpleicons.org/uipath/230039",
    "automationanywhere": "https://cdn.simpleicons.org/automationanywhere/0078d4",
    "blueprism": "https://cdn.simpleicons.org/blueprism/0078d4",
    "microsoftpowerautomate": "https://cdn.simpleicons.org/microsoftpowerautomate/0066ff",
    "powerautomate": "https://cdn.simpleicons.org/microsoftpowerautomate/0066ff",
    
    // Communication
    "microsoftteams": "https://cdn.simpleicons.org/microsoftteams/6264a7",
    "teams": "https://cdn.simpleicons.org/microsoftteams/6264a7",
    "zoom": "https://cdn.simpleicons.org/zoom/2d8cff",
    
    // Other
    "graphql": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/graphql/graphql-plain.svg",
    "restapi": "https://cdn.simpleicons.org/apirest/ff6c37",
    "rest": "https://cdn.simpleicons.org/apirest/ff6c37",
    "api": "https://cdn.simpleicons.org/apirest/ff6c37",
    "cicd": "https://cdn.simpleicons.org/jenkins/d24939",
    "microservices": "https://cdn.simpleicons.org/microservices/ff6b6b",
    "machinelearning": "https://cdn.simpleicons.org/tensorflow/ff6f00",
    "ml": "https://cdn.simpleicons.org/tensorflow/ff6f00",
    "aiml": "https://cdn.simpleicons.org/tensorflow/ff6f00",
    "blockchain": "https://cdn.simpleicons.org/ethereum/627eea",
    "iot": "https://cdn.simpleicons.org/raspberrypi/c51a4a",
    "cybersecurity": "https://cdn.simpleicons.org/cybersecurity/00a8e8",
    "devops": "https://cdn.simpleicons.org/kubernetes/326ce5",
    "agile": "https://cdn.simpleicons.org/agile/0099d5",
    "scrum": "https://cdn.simpleicons.org/scrumalliance/009639",
    "adp": "https://cdn.simpleicons.org/adp/dd0031",
    "bamboohr": "https://cdn.simpleicons.org/bamboohr/00a652",
    "zenefits": "https://cdn.simpleicons.org/zenefits/0080ff",
  };

  // Handle special cases with spaces
  const spaceVariants = [
    tech.replace(/\s+/g, ""),
    tech.replace(/\s+/g, "-"),
    tech.toLowerCase().replace(/\s+/g, ""),
    tech.toLowerCase().replace(/\s+/g, "-"),
  ];
  
  for (const variant of spaceVariants) {
    if (techMap[variant]) {
      return techMap[variant];
    }
  }
  
  // Try normalized version
  if (techMap[normalized]) {
    return techMap[normalized];
  }
  
  // Try original lowercase
  const techLower = tech.toLowerCase().replace(/\s+/g, "");
  if (techMap[techLower]) {
    return techMap[techLower];
  }
  
  // Handle multi-word technology names
  const techLowerFull = tech.toLowerCase();
  
  if (techLowerFull.includes("power") && techLowerFull.includes("bi")) {
    return techMap["powerbi"];
  }
  if (techLowerFull.includes("apache") && techLowerFull.includes("spark")) {
    return techMap["apachespark"];
  }
  if (techLowerFull.includes("apache") && techLowerFull.includes("kafka")) {
    return techMap["apachekafka"];
  }
  if (techLowerFull.includes("google") && techLowerFull.includes("cloud")) {
    return techMap["googlecloud"];
  }
  if (techLowerFull.includes("microsoft") && techLowerFull.includes("dynamics")) {
    return techMap["microsoftdynamics"];
  }
  if (techLowerFull.includes("salesforce") && techLowerFull.includes("marketing")) {
    return techMap["salesforcemarketingcloud"];
  }
  if (techLowerFull.includes("oracle") && techLowerFull.includes("erp")) {
    return techMap["oracleerp"];
  }
  if (techLowerFull.includes("microsoft") && techLowerFull.includes("power") && techLowerFull.includes("automate")) {
    return techMap["microsoftpowerautomate"];
  }
  if (techLowerFull.includes("microsoft") && techLowerFull.includes("teams")) {
    return techMap["microsoftteams"];
  }
  if (techLowerFull.includes("adobe") && (techLowerFull.includes("creative") || techLowerFull.includes("suite"))) {
    return techMap["adobecreativesuite"];
  }
  if (techLowerFull.includes("linkedin") && techLowerFull.includes("ads")) {
    return techMap["linkedinads"];
  }
  if (techLowerFull.includes("google") && techLowerFull.includes("ads")) {
    return techMap["googleads"];
  }
  if (techLowerFull.includes("google") && techLowerFull.includes("analytics")) {
    return techMap["googleanalytics"];
  }
  if (techLowerFull.includes("google") && techLowerFull.includes("tag") && techLowerFull.includes("manager")) {
    return techMap["googletagmanager"];
  }
  if (techLowerFull.includes("rest") && techLowerFull.includes("api")) {
    return techMap["restapi"];
  }
  if ((techLowerFull.includes("ai") || techLowerFull.includes("machine learning") || techLowerFull.includes("ml")) && (tech.includes("/") || techLowerFull.includes("machine"))) {
    return techMap["aiml"] || techMap["machinelearning"];
  }
  if (techLowerFull.includes("automation") && techLowerFull.includes("anywhere")) {
    return techMap["automationanywhere"];
  }
  if (techLowerFull.includes("blue") && techLowerFull.includes("prism")) {
    return techMap["blueprism"];
  }
  if (techLowerFull.includes("machine") && techLowerFull.includes("learning")) {
    return techMap["machinelearning"];
  }

  // Try with domain extension for company logos (handle common variations)
  const domainMap: Record<string, string> = {
    "powerbi": "microsoft.com",
    "googlecloud": "google.com",
    "gcp": "google.com",
  };

  if (domainMap[normalized] || domainMap[techLower]) {
    return `https://logo.clearbit.com/${domainMap[normalized] || domainMap[techLower]}`;
  }

  // Try to construct domain from tech name for company tools
  const companyNames = ["google", "microsoft", "meta", "salesforce", "oracle", "sap", "adobe"];
  const isCompany = companyNames.some(name => normalized.includes(name) || techLower.includes(name));
  
  if (isCompany && (tech.includes(" ") || tech.length > 3)) {
    // Extract company name and try clearbit
    for (const company of companyNames) {
      if (normalized.includes(company)) {
        return `https://logo.clearbit.com/${company}.com`;
      }
    }
  }

  // Final fallback - use a generic icon with tech name
  return `https://ui-avatars.com/api/?name=${encodeURIComponent(tech.substring(0, 2).toUpperCase())}&background=1EBE9C&color=fff&size=128&bold=true`;
};

export function ServiceTechnologiesSection({ service }: ServiceTechnologiesSectionProps) {
  if (!service.technologies || service.technologies.length === 0) {
    return null;
  }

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
            Technologies We Use
          </h2>
          <p className="text-neutral-400 text-lg max-w-2xl mx-auto">
            Cutting-edge tools and technologies powering our solutions
          </p>
        </motion.div>

        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 xl:grid-cols-8 gap-6">
          {service.technologies.map((tech, index) => {
            const logoUrl = getTechnologyLogo(tech);
            
            return (
              <motion.div
                key={tech}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.03, duration: 0.4 }}
                whileHover={{ scale: 1.1, y: -5 }}
                className="group"
              >
                <div className="bg-neutral-800 border border-neutral-700 rounded-xl p-4 hover:border-[#1EBE9C] transition-all duration-300 cursor-pointer h-full flex flex-col items-center justify-center gap-2 aspect-square min-h-[100px]">
                  <div className="w-12 h-12 md:w-14 md:h-14 flex items-center justify-center relative flex-shrink-0">
                    <img
                      src={logoUrl}
                      alt={tech}
                      className="max-w-full max-h-full object-contain"
                      style={{
                        filter: logoUrl.includes('ui-avatars') ? 'none' : 'brightness(0) invert(1)',
                        transition: 'filter 0.3s ease',
                      }}
                      onMouseEnter={(e) => {
                        if (!logoUrl.includes('ui-avatars')) {
                          e.currentTarget.style.filter = 'brightness(1) invert(0)';
                        }
                      }}
                      onMouseLeave={(e) => {
                        if (!logoUrl.includes('ui-avatars')) {
                          e.currentTarget.style.filter = 'brightness(0) invert(1)';
                        }
                      }}
                      onError={(e) => {
                        // Fallback to text if image fails to load
                        const target = e.target as HTMLImageElement;
                        const parent = target.parentElement;
                        if (parent) {
                          parent.innerHTML = `<div class="w-full h-full flex items-center justify-center"><span class="text-lg font-bold text-[#1EBE9C]">${tech.substring(0, 2).toUpperCase()}</span></div>`;
                        }
                      }}
                      loading="lazy"
                    />
                  </div>
                  <span className="text-xs font-medium text-neutral-400 group-hover:text-[#1EBE9C] transition-colors duration-300 text-center leading-tight line-clamp-2">
                    {tech}
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="mt-12 text-center"
        >
          <p className="text-neutral-400 text-sm">
            Our team continuously evaluates and adopts the latest technologies to deliver the best solutions for our clients.
          </p>
        </motion.div>
      </div>
    </section>
  );
}

