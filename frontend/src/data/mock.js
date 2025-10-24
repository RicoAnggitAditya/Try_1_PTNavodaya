// mock.js
// Mock data for PT Navodaya Multi Solusi
// This will be replaced with backend API calls later

export const companyInfo = {
  name: "PT Navodaya Multi Solusi",
  tagline: "Driven by Purpose, Defined by Progress",
  subline: "Turning ambition into action, and progress into impact.",
  description:
    "PT Navodaya Multi Solusi is a dynamic company engaged in the Business Infrastructure sector, providing integrated solutions across multiple industries. The company operates in areas such as technology and communication systems, and professional consulting, supporting both private and public clients in building efficient and sustainable infrastructures.",
  mission:
    "With a multidisciplinary approach, Navodaya Multi Solusi combines innovation, technical expertise, and reliability to deliver high-quality services—from developing information systems and infrastructure networks to offering professional and technical advisory. The company aims to become a trusted partner in advancing Indonesia's digital and structural development through effective, future-oriented business solutions.",
  phone: "08111020175",
  email: "msnavodaya.office@gmail.com",
  address: "Yogyakarta, Indonesia",
  coordinates: {
    lat: -7.671703,
    lng: 110.339271,
  },
  mapLink: "https://maps.app.goo.gl/cNszGZqh7VKD2NyX9",
  logo: "https://customer-assets.emergentagent.com/job_navodaya-portfolio/artifacts/8lofisbx_LOGO%20WEB%20PT.png",
};

// ======================
// ABOUT DETAIL DATA
// ======================
export const aboutDetails = [
  {
    title: "Innovation",
    image: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=800&q=80",
    description: "Leveraging cutting-edge technology to deliver forward-thinking solutions.",
    details: `
We constantly embrace emerging technologies to create solutions that help clients stay ahead in their industry.
Innovation for us means not only using modern tools but also thinking differently.

Highlights:
- Implementation of AI-driven analytics
- Adopting smart automation and IoT
- Fostering creative R&D environments
- Continuous experimentation with cloud solutions
    `,
  },
  {
    title: "Excellence",
    image: "https://images.unsplash.com/photo-1525182008055-f88b95ff7980?w=800&q=80",
    description: "Committed to delivering high-quality services that exceed expectations.",
    details: `
Excellence defines the standard of every project we deliver.
From planning to execution, we ensure every detail reflects quality and professionalism.

Highlights:
- Certified experts with proven track records
- Quality assurance process in every project phase
- Continuous team skill development
- Measurable impact and customer satisfaction
    `,
  },
  {
    title: "Partnership",
    image: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=800&q=80",
    description: "Building trusted relationships with clients through collaboration.",
    details: `
We believe that collaboration builds success.
Our partnerships are based on transparency, trust, and long-term commitment.

Highlights:
- Co-developing solutions with clients
- Active listening and adaptive strategies
- Long-term service support
- Shared goals for sustainable success
    `,
  },
  {
    title: "Reliability",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80",
    description: "Ensuring sustainable and dependable infrastructure solutions.",
    details: `
Reliability is at the core of everything we deliver.
We design and maintain systems that stand the test of time and performance.

Highlights:
- 24/7 infrastructure monitoring
- Redundant system architectures
- Disaster recovery planning
- Sustainable, energy-efficient designs
    `,
  },
];


// ======================
// SERVICES DATA
// ======================

export const services = [
  {
    id: 1,
    category: "Technology Infrastructure",
    icon: "server",
    description:
      "Comprehensive technology infrastructure solutions including networking, data centers, and IoT systems. We design and implement robust infrastructure that scales with your business needs.",
    features: [
      "Network Architecture & Design",
      "Data Center Solutions",
      "IoT Systems Integration",
      "Cloud Infrastructure",
    ],
    detailedContent: `
Our Technology Infrastructure service provides complete solutions for building and managing your IT backbone. 
From secure and scalable network design to smart IoT integration, we help your business stay connected and efficient.

We ensure:
- High-availability network environments
- Scalable cloud-based infrastructure
- Robust cybersecurity measures
- Seamless hardware-software integration

This service is ideal for organizations looking to modernize their digital ecosystem or implement enterprise-level infrastructure upgrades.
    `,
  },
  {
    id: 2,
    category: "Information & Communication Solutions",
    icon: "network",
    description:
      "End-to-end IT support, digital transformation strategies, and seamless system integration. We help organizations modernize their information systems and communication channels.",
    features: [
      "IT Support & Maintenance",
      "Digital Transformation",
      "System Integration",
      "Communication Systems",
    ],
    detailedContent: `
Our Information & Communication Solutions focus on enabling smarter business operations through reliable technology.
We provide digital transformation strategies and integrate multiple systems into one efficient workflow.

Core capabilities include:
- Migrating legacy systems to modern platforms
- Unifying communication systems (VoIP, intranet, collaboration tools)
- Streamlining IT operations for efficiency
- Offering managed services for long-term sustainability

Perfect for clients seeking modernization, automation, and improved digital communication flow.
    `,
  },
  {
    id: 3,
    category: "Professional Services",
    icon: "briefcase",
    description:
      "Expert project management, consultancy, and compliance services. Our team provides strategic guidance to ensure your projects meet industry standards and business objectives.",
    features: [
      "Project Management",
      "Technical Consultancy",
      "Compliance & Audit",
      "Strategic Planning",
    ],
    detailedContent: `
Our Professional Services division delivers expert consulting and management solutions across multiple business sectors.
We guide clients through every phase of implementation with efficiency and precision.

What we offer:
- Comprehensive project lifecycle management
- Industry-compliant audits and assessments
- Strategy alignment with corporate goals
- Technical documentation and planning support

This service is best suited for enterprises seeking structured project governance and expert insight into infrastructure or IT implementations.
    `,
  },
];

// ======================
// PROJECTS DATA
// ======================

export const projects = [
  {
    id: 1,
    title: "Enterprise Network Modernization",
    category: "Technology Infrastructure",
    description:
      "Complete network infrastructure overhaul for a large manufacturing company, implementing modern switching and routing solutions.",
    year: "2024",
    image:
      "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&q=80",
  },
  {
    id: 2,
    title: "Digital Transformation Initiative",
    category: "Information & Communication",
    description:
      "Led digital transformation project for government agency, integrating cloud solutions and modernizing legacy systems.",
    year: "2024",
    image:
      "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&q=80",
  },
  {
    id: 3,
    title: "Smart Building IoT Implementation",
    category: "Technology Infrastructure",
    description:
      "Deployed IoT sensors and automation systems for intelligent building management and energy optimization.",
    year: "2023",
    image:
      "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80",
  },
  {
    id: 4,
    title: "IT Infrastructure Consulting",
    category: "Professional Services",
    description:
      "Provided comprehensive IT infrastructure assessment and roadmap for healthcare organization expansion.",
    year: "2023",
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80",
  },
  {
    id: 5,
    title: "Data Center Setup",
    category: "Technology Infrastructure",
    description:
      "Designed and implemented secure data center facility with redundancy and disaster recovery capabilities.",
    year: "2023",
    image:
      "https://images.unsplash.com/photo-1558346490-a72e53ae2d4f?w=800&q=80",
  },
  {
    id: 6,
    title: "System Integration Project",
    category: "Information & Communication",
    description:
      "Integrated multiple business systems including ERP, CRM, and financial platforms for seamless operations.",
    year: "2022",
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80",
  },
];
