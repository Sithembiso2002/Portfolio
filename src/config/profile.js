export const profile = {
  name: 'Sethembiso Sehlabane',
  shortName: 'Sethembiso',
  title: 'Software Engineer | Web Developer | Technology Enthusiast',
  greeting:
    "Hi, I'm Sethembiso, a Software Engineer building practical, scalable and user-focused digital solutions.",
  cta: 'SEE MY WORK',
  ctaSecondary: 'DOWNLOAD CV',
  
  contactLabel: 'Contact me',
  location: 'Maseru, Lesotho',
  email: 'sehlabanesethembiso@gmail.com',
  github: 'https://github.com/Sithembiso2002',
  linkedin: 'https://www.linkedin.com/', // replace with your LinkedIn URL
  cvUrl: '', // set to '/Sethembiso-Sehlabane-CV.pdf' after placing the PDF in /public
  
  nav: [
    { label: 'Work', href: '#work', active: true },
    { label: 'Experience', href: '#experience' },
    { label: 'Skills', href: '#skills' },
    { label: 'About', href: '#about' },
  ],

  heroWords: ['Ideas', 'Solutions', 'Platforms', 'Products', 'Systems'],

  about: {
    heading: 'About Me',
    paragraphs: [
      'I am a Software Engineering graduate from Limkokwing University of Creative Technology, Lesotho, with a Diploma in Multimedia with Software Engineering.',
      'My academic background gave me a strong foundation in programming, software development, database applications, networking, system analysis and multimedia technologies.',
      'Through academic projects, internship activities and independent development, I have learned the full software lifecycle — from requirements and design to implementation, testing and deployment.',
      'I am especially interested in backend development, software architecture, database systems and cloud-native technologies, and my long-term ambition is to design and maintain reliable, secure and scalable systems.',
    ],
    stats: [
      { num: '3+', label: 'Featured projects' },
      { num: '10+', label: 'Languages & frameworks' },
      { num: '2026', label: 'LEAP Programme' },
      { num: '∞', label: 'Continuous learning' },
    ],
  },

  projects: [
    {
      id: 'skymal',
      featured: true,
      tag: 'TOURISM MARKETPLACE · LESOTHO',
      title: 'SKYMAL — Explore Lesotho, End to End',
      shortTitle: 'SKYMAL — Tourism Marketplace Platform',
      summary:
        'A Lesotho-only tourism marketplace connecting travellers with stays, car rentals, tours and local operators.',
      overview:
        'SKYMAL is a tourism marketplace built specifically for Lesotho. Travellers explore destinations, book accommodation and connect with local tourism businesses — while operators manage their listings, orders and payments from a business portal.',
      contribution:
        'Full-stack architecture, database design, authentication, traveller booking flows, business portal and admin dashboard.',
      features: [
        'Lesotho destination discovery across all 10 districts',
        'Stays, car rentals, tours & transport listings',
        'Traveller accounts, bookings, payments & records',
        'Business portal — manage listings, orders & track payments',
        'Admin dashboard — full platform control',
      ],
      tech: ['Next.js', 'React', 'TypeScript', 'NestJS', 'Supabase', 'PostgreSQL','SQLite', 'Tailwind CSS', 'Vercel'],
      links: {
        live: 'https://skymal.vercel.app/',
        github: 'https://github.com/Sithembiso2002',
      },
      accent: '#8fd3ff',
      mockup: 'skymal',
      images: [
        '/skymal1.png',
        '/skymal2.png',
        '/skymal3.png',
        
      ],
    },
    {
      id: 'autorise',
      featured: false,
      tag: 'E-COMMERCE · AUTOMOTIVE',
      title: 'AutoRise — Buy Cars Online',
      shortTitle: 'AutoRise — Car Sales & Order Platform',
      summary:
        'A car-shopping platform where customers browse categories, buy vehicles online and track orders, shipping and payments.',
      overview:
        'AutoRise is a full e-commerce platform for a car dealership selling vehicles across different categories and models. Customers purchase online and follow their order from purchase through shipping to payment — with an admin dashboard managing inventory and records.',
      contribution:
        'Storefront, vehicle catalogue, order & shipping tracking, payments flow, customer records and admin dashboard.',
      features: [
        'Vehicle catalogue by category and model',
        'Online car purchasing & checkout',
        'Order, shipping & payment tracking for customers',
        'Customer records and purchase history',
        'Admin dashboard — inventory, orders & records',
      ],
      tech: ['Javascript','PHP', 'Node.js', 'PostgreSQL', 'Tailwind CSS', 'Infinityfree'],
      links: {
        live: 'https://autorise.infinityfreeapp.com/', // replace with your real AutoRise URL
        github: 'https://github.com/Sithembiso2002',
      },
      accent: '#f7ead9',
      mockup: 'skymal',
      images: [
        '/autorise1.png',
        '/autorise2.png',
        '/autorise3.png',
      ],
    },
    {
      id: 'forgetech',
      featured: false,
      tag: 'COMPANY WEBSITE · IT SERVICES',
      title: 'ForgeTech Nobles — Integrated Digital Solutions',
      shortTitle: 'ForgeTech Nobles — Company Website',
      summary:
        'A modern business website showcasing software, cloud, cybersecurity and digital transformation services.',
      overview:
        'ForgeTech Nobles is a corporate digital presence for a Maseru-based technology partner. It presents services, industries served and the five-step delivery methodology — while informing clients and promoting the business online.',
      contribution:
        'Corporate site design, responsive frontend, service architecture, content structure and admin dashboard.',
      features: [
        'Corporate branding and service presentation',
        'Solutions, industries & methodology pages',
        'News & insights section',
        'Responsive, user-friendly UI',
        'Admin dashboard — manage site content',
      ],
      tech: ['Javascript' ,'Next.js', 'NestJS', 'Tailwind CSS', 'Vercel','PostgreSQL'],
      links: {
        live: 'https://forgetech-nobles.vercel.app/',
        github: 'https://github.com/Sithembiso2002',
      },
      accent: '#e9d5ff',
      mockup: 'forgetech',
      images: [
        '/forgetechnobles1.png',
        '/forgetechnobles2.png',
        '/forgetechnobles3.png',
        
      ],
    },
    {
      id: 'threeranges',
      featured: false,
      tag: 'TOURISM & HOSPITALITY',
      title: '3 Ranges Trail — Adventure & Hospitality',
      shortTitle: '3 Ranges Trail — Tourism Website',
      summary:
        'A tourism and hospitality platform presenting guided trails, packages and online ticket payments.',
      overview:
        '3 Ranges Trail is a tourism and hospitality business website promoting a 300 km hiking trail across three ranges. Visitors explore packages, services and places of interest — and can order tickets and pay online for an easier journey.',
      contribution:
        'Website design and development, package presentation, gallery, online ticket ordering, payment integration and content management.',
      features: [
        'Trail packages, services & destinations',
        'Online ticket ordering and payments',
        'Image gallery and rich media',
        'Places of interest — Sehlabathebe, Katse Dam, Maletsunyane Falls',
        'Content management for packages and events',
      ],
      tech: ['React', 'JavaScript', 'Tailwind CSS', 'PostgreSQL'],
      links: {
        live: 'https://3rangestrail.co.ls',
        github: 'https://github.com/Sithembiso2002',
      },
      accent: '#ffd6e7',
      mockup: 'threeranges',
      images: [
        '/threeranges.png',
        '/threeranges-2.png',
        '/threeranges-1.png',
      ],
    },
  ],

  experience: [
    {
      role: 'LEAP Internship Programme',
      org: 'Limkokwing University of Creative Technology',
      period: 'Start date: 16 February 2026',
      description:
        'Participated in the LEAP programme gaining practical exposure to entrepreneurship, professional collaboration and real-world industry projects in software development, web development and networking.',
      points: [
        'Practical software and web development',
        'Collaborative project development',
        'Technical problem-solving and documentation',
        'Exposure to real-world project requirements',
        'Project presentations and professional communication',
        'Key project exposure: ForgeTech Solutions and tourism platform development',
      ],
    },
  ],

  skills: [
    { category: 'Languages', items: ['Java', 'Python', 'JavaScript', 'TypeScript', 'C++', 'PHP'] },
    { category: 'Frontend', items: ['HTML5', 'CSS3', 'React', 'Next.js', 'Vite', 'Tailwind CSS'] },
    { category: 'Backend', items: ['Node.js', 'NestJS', 'REST APIs', 'PHP', 'Authentication'] },
    { category: 'Databases', items: ['MySQL', 'PostgreSQL', 'Supabase', 'SQL', 'Database Design'] },
    { category: 'Tools & Platforms', items: ['Git', 'GitHub', 'VS Code', 'Vercel', 'Docker', 'Linux'] },
    { category: 'Cloud & Infrastructure', items: ['Cloud Computing', 'Networking', 'Cloud Storage', 'Deployment', 'System Architecture'] },
  ],

  education: [
    {
      qualification: 'Diploma in Multimedia with Software Engineering',
      institution: 'Limkokwing University of Creative Technology, Lesotho',
      status: 'Completed qualification',
    },
    {
      qualification: 'Lesotho General Certificate of Secondary Education (LGCSE)',
      institution: 'Matric — 2021',
      status: 'High school qualification',
    },
  ],

  services: [
    { title: 'Web Development', desc: 'Responsive websites and modern web applications.' },
    { title: 'Software Development', desc: 'Application development and scalable software solutions.' },
    { title: 'Database Solutions', desc: 'Database design, SQL and data management.' },
    { title: 'Cloud Solutions', desc: 'Application deployment and cloud technologies.' },
  ],

  contactMessage:
    "Let's Build Something Meaningful. Always open to professional opportunities, software collaborations and impactful digital projects.",
}