export interface ServiceDTO {
  id: number;
  slug: string;
  title: string;
  short_description: string;
  full_description: string;
  features: string[];
  icon_key: string;
  accent: 'blue' | 'purple' | 'cyan';
  sort_order: number;
}

export interface PortfolioDTO {
  id: number;
  title: string;
  category: string;
  demo_label: string;
  summary: string;
  architecture_notes: string;
  tech_stack: string[];
  image_url: string;
  preview_type: 'image' | 'webapp-ui' | 'ecommerce-ui' | 'marketing-ui';
  sort_order: number;
}

export interface TestimonialDTO {
  id: number;
  client_name: string;
  company_name: string;
  feedback: string;
  rating: number;
  is_placeholder: boolean;
}

export interface ContactInquiryDTO {
  id: number;
  full_name: string;
  email: string;
  phone: string;
  company_name: string;
  service_required: string;
  project_details: string;
  message: string;
  status: 'New' | 'In Review' | 'Responded';
  created_at: string;
}

export interface CareerInquiryDTO {
  id: number;
  full_name: string;
  email: string;
  phone: string;
  track: string;
  experience_level: string;
  portfolio_url: string;
  message: string;
  status: 'New' | 'Reviewed' | 'Contacted';
  created_at: string;
}

export const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Services', to: '/services' },
  { label: 'IT Careers', to: '/careers' },
  { label: 'Business Growth', to: '/business-growth' },
  { label: 'Portfolio', to: '/portfolio' },
  { label: 'Contact Us', to: '/contact' },
];

export const ABOUT_HIGHLIGHTS = [
  'Innovation',
  'Technology',
  'Creativity',
  'Quality',
  'Business Growth',
  'Customer Satisfaction',
];

export const WHY_CHOOSE_ITEMS = [
  {
    number: '01',
    title: 'Innovative Solutions',
    description:
      'Forward-thinking web architectures, AI-assisted workflows, and digital platforms tailored to modern business needs.',
    tag: 'Next-Gen',
  },
  {
    number: '02',
    title: 'Professional Approach',
    description:
      'Transparent communication, milestone-driven planning, and disciplined delivery standards from kickoff to launch.',
    tag: 'Reliability',
  },
  {
    number: '03',
    title: 'Modern Technologies',
    description:
      'Clean, scalable stacks spanning React, Node.js, Python, PHP, ASP.NET, and relational or NoSQL databases.',
    tag: 'Full-Stack',
  },
  {
    number: '04',
    title: 'Customer-Focused Services',
    description:
      'Every sprint and creative decision revolves around your business objectives, usability, and long-term value.',
    tag: 'Partnership',
  },
  {
    number: '05',
    title: 'Quality Development',
    description:
      'Responsive interfaces, clean maintainable codebases, security hygiene, and thorough cross-device testing.',
    tag: 'Craftsmanship',
  },
  {
    number: '06',
    title: 'Business-Oriented Strategies',
    description:
      'Technology paired with SEO and digital marketing insight so your digital assets actively drive growth.',
    tag: 'ROI Mindset',
  },
];

export interface TechGroup {
  category: 'Frontend' | 'Backend' | 'Database' | 'Tools';
  accent: string;
  items: { name: string; code: string; role: string }[];
}

export const TECHNOLOGY_GROUPS: TechGroup[] = [
  {
    category: 'Frontend',
    accent: '#2563EB',
    items: [
      { name: 'HTML5', code: 'H5', role: 'Semantic Web Structure' },
      { name: 'CSS3', code: 'C3', role: 'Responsive Layout & Motion' },
      { name: 'JavaScript', code: 'JS', role: 'Interactive Logic & APIs' },
      { name: 'React.js', code: 'Re', role: 'Component UI Architecture' },
      { name: 'Bootstrap', code: 'Bs', role: 'Rapid Grid Systems' },
      { name: 'Tailwind CSS', code: 'Tw', role: 'Utility-First Design Systems' },
    ],
  },
  {
    category: 'Backend',
    accent: '#7C3AED',
    items: [
      { name: 'PHP', code: 'PHP', role: 'Server-Side Web Apps' },
      { name: 'Node.js', code: 'Nd', role: 'Scalable Event APIs' },
      { name: 'Python', code: 'Py', role: 'Automation & Data Services' },
      { name: 'ASP.NET', code: '.NET', role: 'Enterprise Web Backends' },
    ],
  },
  {
    category: 'Database',
    accent: '#06B6D4',
    items: [
      { name: 'MySQL', code: 'SQL', role: 'Relational Data Integrity' },
      { name: 'MongoDB', code: 'MDB', role: 'Flexible Document Stores' },
      { name: 'SQL Server', code: 'MS', role: 'Enterprise Reporting & Storage' },
    ],
  },
  {
    category: 'Tools',
    accent: '#2563EB',
    items: [
      { name: 'Git', code: 'Git', role: 'Distributed Version Control' },
      { name: 'GitHub', code: 'GH', role: 'Collaboration & CI Workflows' },
      { name: 'VS Code', code: 'VS', role: 'Modern Engineering IDE' },
      { name: 'Figma', code: 'Fg', role: 'UI/UX Prototyping & Systems' },
    ],
  },
];

export const CAREER_PILLARS = [
  {
    title: 'IT Career Guidance',
    description:
      'Structured mentoring to help students and aspiring engineers navigate modern software and digital career paths.',
  },
  {
    title: 'Technical Skill Development',
    description:
      'Hands-on focus on clean HTML/CSS/JavaScript, React, backend APIs, database modeling, and version control.',
  },
  {
    title: 'Digital Marketing Careers',
    description:
      'Learn social media strategy, Instagram & Facebook campaign frameworks, content planning, and SEO fundamentals.',
  },
  {
    title: 'Web Development Careers',
    description:
      'Build real-world responsive interfaces, component architectures, and full-stack deployment discipline.',
  },
  {
    title: 'Internship Opportunities',
    description:
      'Submit a general career enquiry to express interest in future learning tracks and mentorship cohorts when open.',
  },
  {
    title: 'Professional Growth',
    description:
      'Develop client communication, problem-solving, and portfolio presentation skills valued across international teams.',
  },
];

export const BUSINESS_OPPORTUNITIES = [
  {
    title: 'Business Growth Strategies',
    description:
      'Actionable roadmaps aligning your website, search presence, and social outreach to attract qualified customers.',
  },
  {
    title: 'Digital Transformation',
    description:
      'Modernize legacy workflows with custom web applications, cloud databases, and automated customer portals.',
  },
  {
    title: 'Online Business Development',
    description:
      'Launch e-commerce storefronts, service funnels, and booking platforms built to serve local and global audiences.',
  },
  {
    title: 'Marketing Opportunities',
    description:
      'Reach entrepreneurs and consumers across Instagram, Facebook, and search engines with cohesive brand messaging.',
  },
  {
    title: 'Entrepreneur Support',
    description:
      'Dedicated technical and strategic guidance for founders turning early-stage concepts into digital businesses.',
  },
];

export const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Discover',
    description: "Understand the client's business, goals and requirements.",
    detail: 'Stakeholder discovery, audience analysis, and technical scoping.',
  },
  {
    step: '02',
    title: 'Plan',
    description: 'Prepare the project strategy and development roadmap.',
    detail: 'Information architecture, stack selection, and milestone timeline.',
  },
  {
    step: '03',
    title: 'Design',
    description: 'Create modern and user-friendly designs.',
    detail: 'Interactive Figma wireframes, UI systems, and responsive layouts.',
  },
  {
    step: '04',
    title: 'Develop',
    description: 'Build responsive and high-quality digital solutions.',
    detail: 'Frontend craft, backend APIs, database integration, and SEO setup.',
  },
  {
    step: '05',
    title: 'Deliver',
    description: 'Test, launch and provide project support.',
    detail: 'QA verification, production deployment, and ongoing optimization.',
  },
];

export const PORTFOLIO_CATEGORIES = [
  'All',
  'Website Development',
  'Web Applications',
  'Digital Marketing',
  'Business Websites',
  'E-commerce Solutions',
];
