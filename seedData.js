export const SEED_SERVICES = [
  {
    slug: 'website-development',
    title: 'Website Development',
    short_description:
      'Responsive business websites, e-commerce storefronts, and high-converting landing pages built for performance.',
    full_description:
      'We engineer modern, responsive websites tailored to entrepreneurs, SMBs, and growing enterprises—combining crisp UX architecture, fast load speeds, and scalable frontend foundations.',
    features: [
      'Business Websites',
      'E-commerce Websites',
      'Responsive Web Design',
      'Custom Website Development',
      'Landing Page Development',
    ],
    icon_key: 'website',
    accent: 'blue',
    sort_order: 1,
  },
  {
    slug: 'web-application-development',
    title: 'Web Application Development',
    short_description:
      'Custom full-stack web applications with clean frontend interfaces, secure APIs, and robust database integration.',
    full_description:
      'From client portals and SaaS dashboards to internal operations platforms, we architect custom web applications powered by React, Node.js, PHP, Python, or ASP.NET with MySQL, MongoDB, or SQL Server.',
    features: [
      'Custom Web Applications',
      'Frontend Development',
      'Backend Development',
      'Database Integration',
      'API Integration',
    ],
    icon_key: 'webapp',
    accent: 'purple',
    sort_order: 2,
  },
  {
    slug: 'digital-marketing',
    title: 'Digital Marketing',
    short_description:
      'Targeted social media, Instagram, Facebook, and content marketing strategies designed to build online visibility.',
    full_description:
      'We help entrepreneurs and businesses stand out across social platforms through structured content calendars, brand storytelling, and audience-focused promotional campaigns.',
    features: [
      'Social Media Marketing',
      'Instagram Marketing',
      'Facebook Marketing',
      'Content Marketing',
      'Online Brand Promotion',
    ],
    icon_key: 'marketing',
    accent: 'cyan',
    sort_order: 3,
  },
  {
    slug: 'seo',
    title: 'Search Engine Optimization (SEO)',
    short_description:
      'Comprehensive on-page, off-page, and technical SEO audits with keyword research to boost search rankings.',
    full_description:
      'Sustainable organic discovery starts with clean site structure and search-intent clarity. We optimize site speed, metadata, schema markup, and keyword architecture for long-term visibility.',
    features: [
      'On-Page SEO',
      'Off-Page SEO',
      'Technical SEO',
      'Keyword Research',
      'Website Optimization',
    ],
    icon_key: 'seo',
    accent: 'blue',
    sort_order: 4,
  },
  {
    slug: 'software-development',
    title: 'Software Development',
    short_description:
      'Tailored business software, database management systems, and cross-platform software integrations.',
    full_description:
      'We build dependable custom software tools that streamline daily workflows, connect disparate databases, and automate manual business reporting.',
    features: [
      'Custom Software Solutions',
      'Business Applications',
      'Database Management',
      'Software Integration',
    ],
    icon_key: 'software',
    accent: 'purple',
    sort_order: 5,
  },
  {
    slug: 'business-growth-solutions',
    title: 'Business Growth Solutions',
    short_description:
      'Strategic digital roadmaps, lead generation funnels, branding, and consultation for ambitious founders.',
    full_description:
      'Technology works best when paired with business strategy. We partner with entrepreneurs to align digital branding, conversion funnels, and online presence management.',
    features: [
      'Online Business Strategy',
      'Lead Generation',
      'Digital Branding',
      'Business Consultation',
      'Online Presence Management',
    ],
    icon_key: 'growth',
    accent: 'cyan',
    sort_order: 6,
  },
];

export const SEED_PORTFOLIO = [
  {
    title: 'Cloud Operations & Analytics Portal',
    category: 'Web Applications',
    demo_label: 'Demo Project',
    summary:
      'Sample multi-tenant SaaS dashboard concept featuring role-based access, REST API pipelines, and interactive dark-mode analytics.',
    architecture_notes:
      'Modular React + Tailwind frontend connected to a Node.js API layer and relational MySQL schema.',
    tech_stack: ['React.js', 'Tailwind CSS', 'Node.js', 'MySQL'],
    image_url: '/images/portfolio-webapp.jpg',
    preview_type: 'image',
    sort_order: 1,
  },
  {
    title: 'Modern Direct-to-Consumer Storefront',
    category: 'E-commerce Solutions',
    demo_label: 'Demo Project',
    summary:
      'Sample responsive e-commerce architecture with fast product filtering, dynamic cart state, and streamlined mobile checkout.',
    architecture_notes:
      'Responsive grid architecture, structured catalog tables, and SEO-ready product metadata.',
    tech_stack: ['React.js', 'Node.js', 'MySQL', 'REST API'],
    image_url: '',
    preview_type: 'ecommerce-ui',
    sort_order: 2,
  },
  {
    title: 'Enterprise Corporate Web Flagship',
    category: 'Business Websites',
    demo_label: 'Demo Project',
    summary:
      'Sample B2B corporate platform built to communicate service credibility, capture qualified leads, and rank cleanly on search.',
    architecture_notes:
      'Semantic HTML5 structure, schema.org markup, responsive layout, and CMS-managed service modules.',
    tech_stack: ['HTML5', 'CSS3', 'React.js', 'PHP / MySQL'],
    image_url: '/images/tech-team-office.jpg',
    preview_type: 'image',
    sort_order: 3,
  },
  {
    title: 'Omnichannel Social & SEO Growth Suite',
    category: 'Digital Marketing',
    demo_label: 'Demo Project',
    summary:
      'Sample campaign framework uniting Instagram Reels hooks, Facebook lead funnels, and technical SEO landing pages.',
    architecture_notes:
      'Keyword-mapped landing architecture paired with conversion tracking and editorial content cadence.',
    tech_stack: ['Technical SEO', 'Instagram', 'Content Strategy', 'Analytics'],
    image_url: '',
    preview_type: 'marketing-ui',
    sort_order: 4,
  },
  {
    title: 'Founder Launchpad & Service Booking Site',
    category: 'Website Development',
    demo_label: 'Demo Project',
    summary:
      'Sample high-speed business website concept with interactive service discovery and database-backed inquiry management.',
    architecture_notes:
      'Componentized UI paired with Express/MySQL inquiry persistence and automated admin review queues.',
    tech_stack: ['React.js', 'Tailwind CSS', 'GSAP', 'Express'],
    image_url: '',
    preview_type: 'webapp-ui',
    sort_order: 5,
  },
];

export const SEED_TESTIMONIALS = [
  {
    client_name: 'Client Name (Placeholder)',
    company_name: 'Company Name — Replace in Admin',
    feedback:
      '[Placeholder Testimonial] Replace this sample review with verified feedback from a Tenacious Techies web development or software client via the Admin Dashboard.',
    rating: 5,
    is_placeholder: true,
  },
  {
    client_name: 'Business Owner (Placeholder)',
    company_name: 'Partner Brand — Replace in Admin',
    feedback:
      '[Placeholder Testimonial] Replace this sample review with verified feedback highlighting SEO, social media marketing, and online business growth support.',
    rating: 5,
    is_placeholder: true,
  },
  {
    client_name: 'Entrepreneur Name (Placeholder)',
    company_name: 'Startup Venture — Replace in Admin',
    feedback:
      '[Placeholder Testimonial] Replace this sample review with verified feedback once live project testimonials are published.',
    rating: 5,
    is_placeholder: true,
  },
];
