import { ServicesData } from '@/types';

export const servicesData: ServicesData = {
  categories: [
    {
      id: 'it-consulting',
      title: 'IT Consulting & Support',
      description: 'Expert technology advisory and support services to optimize your IT infrastructure and operations.',
      services: [
        {
          id: 'tech-advisory',
          title: 'Technology Advisory',
          description: 'Strategic technology planning and advisory services to align IT with your business goals.',
        },
        {
          id: 'it-infrastructure',
          title: 'IT Infrastructure Consulting',
          description: 'Comprehensive assessment and optimization of your IT infrastructure for maximum efficiency.',
        },
        {
          id: 'software-maintenance',
          title: 'Software Maintenance & Support',
          description: 'Ongoing software maintenance, updates, and technical support to ensure smooth operations.',
        },
        {
          id: 'digital-optimization',
          title: 'Digital System Optimization',
          description: 'Enhance performance and efficiency of your existing digital systems and workflows.',
        },
      ],
    },
    {
      id: 'it-design-development',
      title: 'IT Design & Development',
      description: 'Custom software solutions and system integration to drive your digital transformation.',
      services: [
        {
          id: 'custom-software',
          title: 'Custom Software Development',
          description: 'Tailored software solutions designed to meet your specific business requirements.',
        },
        {
          id: 'web-applications',
          title: 'Web Application Development',
          description: 'Modern, scalable web applications built with cutting-edge technologies.',
        },
        {
          id: 'system-integration',
          title: 'System Integration Services',
          description: 'Seamless integration of disparate systems for unified and efficient operations.',
        },
        {
          id: 'platform-design',
          title: 'Technology Platform Design',
          description: 'Architectural design and implementation of robust technology platforms.',
        },
      ],
    },
    {
      id: 'commission-agency',
      title: 'Commission & Agency Services',
      description: 'Business facilitation and representation services to expand your market reach.',
      services: [
        {
          id: 'business-facilitation',
          title: 'Business Facilitation Services',
          description: 'Streamlined business processes and facilitation services for smoother operations.',
        },
        {
          id: 'commission-representation',
          title: 'Commission-Based Representation',
          description: 'Professional representation services on a commission basis for mutual benefit.',
        },
        {
          id: 'trade-coordination',
          title: 'Trade Coordination Services',
          description: 'End-to-end trade coordination and management services for domestic and international markets.',
        },
        {
          id: 'partnership-support',
          title: 'Partnership & Collaboration Support',
          description: 'Facilitating strategic partnerships and collaborative business opportunities.',
        },
      ],
    },
    {
      id: 'brand-promotion',
      title: 'Brand Promotion & Sponsorship Services',
      description: 'Marketing and brand promotion services to enhance your market presence and visibility.',
      services: [
        {
          id: 'brand-promotion',
          title: 'Brand Promotion Services',
          description: 'Comprehensive brand promotion strategies and execution to increase market visibility.',
        },
        {
          id: 'marketing-coordination',
          title: 'Marketing Coordination Support',
          description: 'Coordinated marketing efforts across multiple channels for maximum impact.',
        },
        {
          id: 'sponsorship-management',
          title: 'Sponsorship Management',
          description: 'Professional sponsorship acquisition and management services.',
        },
        {
          id: 'campaign-support',
          title: 'Campaign Support Services',
          description: 'End-to-end campaign planning, execution, and monitoring support.',
        },
      ],
    },
  ],
};

// Home page service highlights (subset for homepage)
export const homeServiceHighlights = servicesData.categories.map((category) => ({
  id: category.id,
  title: category.title,
  description: category.description,
  serviceCount: category.services.length,
}));
