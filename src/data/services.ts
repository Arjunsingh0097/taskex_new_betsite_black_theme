export interface Service {
  slug: string;
  title: string;
  shortDescription: string;
  description: string;
  features: string[];
  benefits: string[];
  imageUrl?: string;
  icon?: string;
  technologies?: string[];
}

export const services: Service[] = [
  {
    slug: "data-analytics-insights",
    title: "Data Analytics & Insights",
    shortDescription: "Turning Data into Decisions. Decisions into Growth.",
    description: "In a world driven by information, data is one of your most powerful assets — but only when transformed into actionable insights. Our Data Analytics & Insights services help organizations unlock the full potential of their data, enabling smarter decisions, optimized performance, and sustained growth. We combine advanced analytics, machine learning, and business intelligence to convert complex datasets into clear, meaningful narratives that drive real business outcomes. From strategy to implementation, we help you harness data to anticipate trends, enhance customer experiences, and improve operational efficiency. Our Data Analytics & Insights vertical enables organizations to move beyond hindsight and operate with foresight. Whether you're optimizing operations, enhancing customer experiences, or driving innovation — we help you make decisions backed by data, not assumptions.",
    features: [
      "Data Strategy & Architecture - Build a strong data foundation with well-defined architecture, governance frameworks, and secure data pipelines that ensure integrity, accessibility, and scalability.",
      "Business Intelligence & Visualization - Transform raw data into intuitive dashboards and reports that empower your teams with real-time, actionable insights.",
      "Advanced Analytics & Predictive Modelling - Apply statistical models and machine learning algorithms to uncover hidden patterns, forecast future trends, and guide proactive decision-making.",
      "Data Integration & Management - Seamlessly consolidate data from multiple sources — internal and external — into unified, high-quality datasets for consistent and accurate analysis.",
      "Performance & Operational Analytics - Identify inefficiencies, track KPIs, and optimize processes through tailored analytics frameworks that drive measurable improvements.",
      "AI-Powered Insights - Leverage artificial intelligence and automation to scale analytics, uncover deeper insights, and create adaptive intelligence systems that evolve with your business."
    ],
    benefits: [
      "End-to-End Expertise: From data collection to strategic insight delivery",
      "Industry-Focused Solutions: Customized analytics for domain-specific challenges",
      "Cutting-Edge Tools: Leveraging leading BI and AI technologies",
      "Data-Driven Culture: Helping organizations evolve into insight-led enterprises",
      "Scalable & Secure: Solutions designed to grow with your data and business needs"
    ],
    imageUrl: "/images/Data_Analytics_Insights.png",
    icon: "📊",
    technologies: [
      "Python", "R", "SQL", "Tableau", "Power BI", "Apache Spark", 
      "Hadoop", "AWS", "Azure", "Google Cloud", "TensorFlow", "PyTorch",
      "Apache Kafka", "Snowflake", "MongoDB", "PostgreSQL", "Excel", "Jupyter"
    ]
  },
  {
    slug: "end-to-end-outsourcing-services",
    title: "End-to-End Outsourcing Services",
    shortDescription: "Your Business. Fully Supported. Seamlessly Managed.",
    description: "Building and running an organization takes more than a great idea — it requires reliable operations, compliant frameworks, and efficient management. Our End-to-End Outsourcing Services are designed to help businesses focus on what they do best while we take care of everything else. From setting up your legal and compliance structure to managing hiring, payroll, HR operations, and workplace infrastructure, we act as your extended operations partner. Whether you're a growing startup, a scaling enterprise, or a global company entering a new market, we provide a ready ecosystem for smooth, compliant, and cost-efficient operations. Our End-to-End Outsourcing Services vertical empowers organizations to operate seamlessly and scale confidently. With our integrated approach, you gain a ready operational backbone — enabling faster setup, stronger compliance, and smoother growth from day one.",
    features: [
      "Legal & Compliance Management - Establish and manage your organization within a robust legal and regulatory framework — ensuring full compliance with local laws, policies, and industry standards.",
      "Talent Acquisition & Hiring Support - Access recruitment expertise to attract, assess, and onboard the right talent aligned with your business goals and culture.",
      "Payroll & HR Operations - Streamline employee lifecycle management, from payroll processing and benefits administration to HR policies and employee engagement.",
      "HR Business Partnering (HRBP) - Strategic HR support to align people strategy with business objectives — driving productivity, retention, and organizational health.",
      "Infrastructure Management - End-to-end support for office space setup, facilities management, and IT infrastructure — from hardware and networking to secure digital environments.",
      "Single-Window Operations Management - A unified service model that ensures seamless coordination across all operational functions, backed by transparent governance and service-level accountability."
    ],
    benefits: [
      "One Partner, Complete Support: Simplify operations with a single, trusted outsourcing partner",
      "Compliance Confidence: Navigate legal and regulatory complexities with ease",
      "Scalable & Flexible: Tailored models that adapt as your business grows",
      "Cost & Efficiency Advantage: Reduce overhead while maintaining operational excellence",
      "Focus on Core Business: We handle the backend so you can focus on growth and innovation"
    ],
    imageUrl: "/images/Payroll_HR_Services.png",
    icon: "🏢",
    technologies: [
      "SAP", "Oracle", "Workday", "ADP", "BambooHR", "Zenefits",
      "Salesforce", "Microsoft Dynamics", "QuickBooks", "Xero", 
      "Slack", "Microsoft Teams", "Zoom", "Jira", "Confluence"
    ]
  },
  {
    slug: "digital-marketing",
    title: "Digital Marketing",
    shortDescription: "Connecting Brands with Audiences That Matter",
    description: "In a digital-first world, visibility, engagement, and conversion define success. Our Digital Marketing services help businesses build strong online presence, attract the right audience, and drive measurable growth through data-led strategies and creative storytelling. We blend strategy, design, technology, and analytics to craft campaigns that not only capture attention but also deliver results. From awareness to conversion and retention, we help you engage your customers across every stage of their journey. Our Digital Marketing vertical helps brands cut through the noise and connect meaningfully with their audiences. Whether it's building awareness, generating leads, or scaling conversions — we turn your digital presence into a measurable growth engine.",
    features: [
      "Digital Strategy & Consulting - Develop tailored marketing roadmaps that align with your business goals and customer expectations.",
      "Search Engine Optimization (SEO) - Improve visibility and organic reach through smart keyword strategy, technical optimization, and high-quality content.",
      "Performance Marketing (SEM & Paid Campaigns) - Maximize ROI with data-driven campaigns across Google Ads, Meta, LinkedIn, and other platforms.",
      "Social Media Marketing & Management - Build brand awareness and engagement with impactful storytelling and consistent, audience-relevant content.",
      "Content Marketing - Create and distribute valuable, targeted content that builds authority, trust, and loyalty.",
      "Email & CRM Campaigns - Personalize communication to nurture leads, retain customers, and drive repeat business.",
      "Analytics & Conversion Optimization - Measure performance, track KPIs, and optimize campaigns for better engagement and conversions."
    ],
    benefits: [
      "Integrated Approach: Strategy, creativity, and analytics under one roof",
      "Data-Driven Execution: Every decision backed by measurable insights",
      "Cross-Channel Expertise: Consistent brand storytelling across platforms",
      "Performance Focus: Clear metrics, transparent reporting, real results",
      "Scalable Solutions: Designed to grow with your business needs"
    ],
    imageUrl: "/images/Digital_Marketing_PPC.png",
    icon: "📈",
    technologies: [
      "Google Analytics", "Google Ads", "Meta Ads", "LinkedIn Ads", 
      "HubSpot", "Salesforce Marketing Cloud", "Mailchimp", "SendGrid",
      "WordPress", "Shopify", "Magento", "Adobe Creative Suite",
      "Hootsuite", "Buffer", "SEMrush", "Ahrefs", "Google Tag Manager"
    ]
  },
  {
    slug: "business-process-services",
    title: "Business Process Services (BPS)",
    shortDescription: "Streamlining Operations. Enhancing Efficiency. Driving Growth.",
    description: "In today's competitive landscape, operational excellence is the foundation of business success. Our Business Process Services (BPS) help organizations optimize, digitize, and transform their core and support processes — improving efficiency, reducing costs, and enabling teams to focus on strategic priorities. We combine process expertise, automation, analytics, and technology-led innovation to reimagine how work gets done. From front-office customer operations to back-office administration, we deliver measurable outcomes through process excellence and continuous improvement. Our Business Process Services vertical helps organizations achieve more with less — by simplifying operations, improving accuracy, and creating agile business ecosystems. Whether your goal is cost efficiency, better customer experience, or operational agility, we make your processes work smarter for lasting impact.",
    features: [
      "Process Consulting & Optimization - Analyze, redesign, and streamline workflows to eliminate inefficiencies and enhance productivity.",
      "Finance & Accounting Services - End-to-end support across accounts payable, receivable, reconciliations, and reporting — ensuring accuracy, transparency, and compliance.",
      "HR & Payroll Operations - Manage the full employee lifecycle — from onboarding to payroll and compliance — through efficient, tech-enabled processes.",
      "Customer Experience Management - Deliver seamless, high-quality customer interactions through multichannel support and data-driven engagement strategies.",
      "Procurement & Supply Chain Operations - Simplify procurement cycles, optimize vendor management, and strengthen supply chain visibility and performance.",
      "Automation & Digital Enablement - Leverage RPA, AI, and analytics to automate repetitive tasks, enhance decision-making, and drive intelligent operations."
    ],
    benefits: [
      "Process Expertise: Deep domain knowledge across industries and functions",
      "Digital Transformation Focus: Technology-driven process excellence",
      "Flexible Engagement Models: Scalable solutions tailored to your business needs",
      "Data-Driven Insights: Analytics-backed process optimization",
      "Operational Resilience: Secure, compliant, and reliable delivery"
    ],
    imageUrl: "/images/Business_Process_Services.png",
    icon: "📋",
    technologies: [
      "UiPath", "Automation Anywhere", "Blue Prism", "Microsoft Power Automate",
      "SAP", "Oracle ERP", "Salesforce", "ServiceNow", "Zendesk",
      "Microsoft Dynamics", "QuickBooks", "Xero", "Workday", "Tableau"
    ]
  },
  {
    slug: "software-development-saad-services",
    title: "Software Development (SAAD) Services",
    shortDescription: "Transforming Ideas into Intelligent Digital Solutions",
    description: "In today's fast-evolving digital landscape, businesses need more than just technology — they need scalable, secure, and future-ready software solutions. Our Software Architecture and Application Development (SAAD) services are designed to turn complex business challenges into seamless digital experiences. From conceptualization to deployment and ongoing support, we partner with you at every stage of the software lifecycle. Whether it's building custom enterprise applications, modernizing legacy systems, or developing cloud-native platforms, our approach ensures agility, performance, and long-term scalability. Our SAAD vertical bridges technology and strategy to help organizations innovate with confidence. Whether you're launching a new product, automating workflows, or building next-generation digital ecosystems — we make technology your competitive advantage.",
    features: [
      "Software Architecture & Design - We create robust, modular, and scalable architectures that form the foundation of resilient software systems — ensuring your applications perform optimally as your business grows.",
      "Custom Application Development - Tailored solutions that align perfectly with your business needs — from web and mobile apps to complex enterprise platforms.",
      "Cloud & Integration Services - We help you leverage the power of the cloud and connect disparate systems for smooth data flow and unified business operations.",
      "Legacy Modernization - Transform outdated systems into agile, modern platforms that improve performance, usability, and maintainability.",
      "Quality Engineering & Testing - Comprehensive testing strategies to ensure reliability, speed, and flawless user experiences across all environments.",
      "Maintenance & Continuous Improvement - Beyond delivery, we provide ongoing optimization and support, ensuring your solutions evolve with your business."
    ],
    benefits: [
      "End-to-End Expertise: From idea to implementation and beyond",
      "Agile Delivery: Rapid, flexible development cycles",
      "Scalable Solutions: Designed to grow with your business",
      "User-Centric Approach: Seamless functionality and engaging experiences",
      "Future-Ready Tech: Built on modern frameworks, cloud platforms, and DevOps best practices"
    ],
    imageUrl: "/images/Software_Development.png",
    icon: "</>",
    technologies: [
      "React", "Next.js", "Node.js", "TypeScript", "JavaScript", "Python",
      "Java", "C#", ".NET", "AWS", "Azure", "Google Cloud", "Docker",
      "Kubernetes", "MongoDB", "PostgreSQL", "Redis", "GraphQL", "REST API",
      "Git", "CI/CD", "Microservices", "Angular", "Vue.js"
    ]
  },
  {
    slug: "contractual-tech-workforce",
    title: "Contractual Tech Workforce",
    shortDescription: "Flexible. Skilled. Scalable.",
    description: "In the fast-changing world of technology, having the right talent at the right time can make all the difference. Our Contractual Tech Workforce services empower businesses to scale quickly, access specialized expertise, and stay agile — without the long-term overheads of permanent hiring. We provide qualified technology professionals on flexible engagement models to meet your project, operational, and strategic requirements. Whether you need short-term specialists, long-term contractors, or an entire dedicated team, we help you build the right workforce to deliver results — efficiently and on time. Our Contractual Tech Workforce vertical bridges the gap between talent needs and project delivery. We help organizations adapt faster, innovate better, and execute confidently — backed by the right people, at the right time.",
    features: [
      "On-Demand Tech Talent - Quickly augment your existing teams with pre-vetted professionals across development, design, data, cloud, cybersecurity, and emerging technologies.",
      "Project-Based Staffing - Get the right mix of skills for specific initiatives — from software development to system integrations and digital transformations.",
      "Dedicated Remote Teams - Build fully managed, remote or hybrid tech teams aligned with your delivery goals and organizational culture.",
      "Specialized Skill Deployment - Access niche talent in cutting-edge domains like AI/ML, DevOps, IoT, blockchain, analytics, and more.",
      "Workforce Management & Compliance - We handle recruitment, onboarding, payroll, and compliance — so you can focus on outcomes, not administration."
    ],
    benefits: [
      "Speed & Agility: Rapid deployment of skilled professionals",
      "Quality Assured: Pre-assessed talent with proven technical expertise",
      "Flexible Engagements: Contract, contract-to-hire, or dedicated team models",
      "Global Reach: Access to diverse talent pools across geographies",
      "Cost Efficiency: Optimize operational costs without compromising capability"
    ],
    imageUrl: "/images/Contractual_Tech_Work.png",
    icon: "👥",
    technologies: [
      "React", "Angular", "Vue.js", "Node.js", "Python", "Java", "C#",
      "AWS", "Azure", "GCP", "Docker", "Kubernetes", "Jenkins", "GitLab",
      "Terraform", "Ansible", "Machine Learning", "AI/ML", "Blockchain",
      "IoT", "Cybersecurity", "DevOps", "Agile", "Scrum"
    ]
  }
];

export function getServiceBySlug(slug: string): Service | undefined {
  return services.find(service => service.slug === slug);
}

export function getAllServiceSlugs(): string[] {
  return services.map(service => service.slug);
}

