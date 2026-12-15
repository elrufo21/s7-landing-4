export interface NavItem {
  label: string;
  href: string;
  children?: { label: string; href: string }[];
}

export interface BannerSlide {
  bgImage: string;
  shapeImage: string;
  subtitle: string;
  title: string;
  ctaLabel: string;
  ctaHref: string;
}

export interface AccordionItem {
  id: string;
  title: string;
  content: string;
}

export interface ServiceItem {
  icon: string;
  title: string;
  description: string;
  href: string;
  delay: number;
}

export interface ProcessStep {
  image: string;
  step: string;
  title: string;
  description: string;
  active?: boolean;
  delay: number;
}

export interface TeamMember {
  image: string;
  role: string;
  name: string;
  active?: boolean;
  delay: number;
}

export interface ProjectItem {
  image: string;
  category: string;
  title: string;
  description: string;
  href: string;
}

export interface TestimonialItem {
  rating: number;
  heading: string;
  quote: string;
  author: string;
  role: string;
}

export interface BlogPost {
  image: string;
  author: string;
  date: string;
  title: string;
  href: string;
  delay: number;
}

export const tenkiConfig = {
  brandName: 'Tekni',
  logo: 'assets/img/logo.png',
  logoLight: 'assets/img/logo-light-solid.png',
  address: '70240 Avenue of the Moon, California',
  phone: '+4733378901',
  ctaButton: {
    label: 'Get consultant',
    href: '#contact',
  },
  socialLinks: [
    { iconClass: 'fab fa-facebook-f', href: '#facebook', label: 'Facebook' },
    { iconClass: 'fab fa-twitter', href: '#twitter', label: 'Twitter' },
    { iconClass: 'fab fa-youtube', href: '#youtube', label: 'YouTube' },
    { iconClass: 'fab fa-linkedin-in', href: '#linkedin', label: 'LinkedIn' },
  ],
};

export const navigationItems: NavItem[] = [
  { label: 'Home', href: '#home' },
  {
    label: 'Pages',
    href: '#about',
    children: [
      { label: 'About Us', href: '#about' },
      { label: 'Process', href: '#process' },
      { label: 'Why Choose Us', href: '#choose' },
      { label: 'Team', href: '#team' },
      { label: 'Projects', href: '#projects' },
    ],
  },
  { label: 'Services', href: '#services' },
  { label: 'Blog', href: '#blog' },
  { label: 'Contact', href: '#contact' },
];

export const bannerSlides: BannerSlide[] = [
  {
    bgImage: 'assets/img/banner/1.jpg',
    shapeImage: 'assets/img/shape/1.png',
    subtitle: 'Smart Technology',
    title: 'Transforming Ideas Tech Solutions',
    ctaLabel: 'Discover More',
    ctaHref: '#about',
  },
  {
    bgImage: 'assets/img/banner/2.jpg',
    shapeImage: 'assets/img/shape/1.png',
    subtitle: 'Best Value Solutions',
    title: 'Seamless Technology for IT business',
    ctaLabel: 'Discover More',
    ctaHref: '#about',
  },
];

export const aboutData = {
  subTitle: 'About Our Company',
  title: 'Discover Innovative Solutions & Technology',
  description:
    'Work to understand your issues and are driven to ask better questions in the pursuit of making work. Me contained explained my education. Vulgar as hearts by garret. Perceived determine departure explained no forfeited he something an.',
  mainImage: 'assets/img/about/1.jpg',
  bottomIllustration: 'assets/img/illustration/4.png',
  shapeLeft1: 'assets/img/shape/3.png',
  shapeLeft2: 'assets/img/shape/4.png',
  stats: [
    { iconClass: 'flaticon-license', value: 36, operator: '+', label: 'Years of experience' },
    { iconClass: 'flaticon-global', value: 120, operator: 'K', label: 'Worldwide Clients' },
  ],
  accordion: [
    {
      id: 'acc-1',
      title: 'Security System',
      content:
        'Bennings appetite disposed me subjects an. To no indulgence diminution so discovered mr apartments. Are off under folly death wrote cause.',
    },
    {
      id: 'acc-2',
      title: 'Risk Management',
      content:
        'Cennings appetite disposed me subjects an. To no indulgence diminution so discovered mr apartments. Are off under folly death wrote cause.',
    },
    {
      id: 'acc-3',
      title: 'Cloud Migration',
      content:
        'Tennings appetite disposed me subjects an. To no indulgence diminution so discovered mr apartments. Are off under folly death wrote cause.',
    },
  ] as AccordionItem[],
};

export const servicesData = {
  bgImage: 'assets/img/shape/banner.jpg',
  centerShape: 'assets/img/shape/5.png',
  subTitle: 'Our Services',
  title: 'Techincal solutions that revolutionize your business.',
  ctaLabel: 'View all services',
  ctaHref: '#projects',
  items: [
    {
      icon: 'assets/img/icon/1.png',
      title: 'IT Design',
      description:
        'Pianoforte solicitude so decisively mention diminution the particular. Real fond attachment her partiality.',
      href: '#projects',
      delay: 0,
    },
    {
      icon: 'assets/img/icon/2.png',
      title: 'Analytic Solutions',
      description:
        'Technical solicitude so decisively mention diminution the particular. Real fond attachment her partiality.',
      href: '#projects',
      delay: 100,
    },
    {
      icon: 'assets/img/icon/3.png',
      title: 'Risk Management',
      description:
        'International solicitude so decisively mention diminution the particular. Real fond attachment her partiality.',
      href: '#projects',
      delay: 200,
    },
    {
      icon: 'assets/img/icon/4.png',
      title: 'Firewall Advance',
      description:
        'Directions solicitude so decisively mention diminution the particular. Real fond attachment her partiality.',
      href: '#projects',
      delay: 300,
    },
  ] as ServiceItem[],
};

export const processData = {
  shapeImage: 'assets/img/shape/11.png',
  subTitle: 'Our Process',
  title: 'Steps of Recruitment work process',
  steps: [
    {
      image: 'assets/img/about/3.jpg',
      step: '01',
      title: 'Differentiate from the competition',
      description: 'Capitalize on low hanging fruit to identify a ballpark value added.',
      active: true,
      delay: 0,
    },
    {
      image: 'assets/img/about/6.jpg',
      step: '02',
      title: 'Target the right people effectively',
      description: 'Override the digital divide with additional clickthroughs from DevOps.',
      delay: 150,
    },
    {
      image: 'assets/img/about/5.jpg',
      step: '03',
      title: 'Communicate your story consistently',
      description: 'Nanotechnology immersion along the information highway will close loop.',
      delay: 300,
    },
  ] as ProcessStep[],
};

export const chooseUsData = {
  coverBg: 'assets/img/banner/7.jpg',
  shapeImage: 'assets/img/shape/17.png',
  watermark: 'Technology',
  title: 'Be at the forefront of the new innovation',
  items: [
    {
      title: 'Best Business Consulting',
      description:
        'Seeing rather her you not esteem men settle genius excuse. International Deal say over you age from. Comparison new ham melancholy son themselves.',
      delay: 0,
    },
    {
      title: '24/7 Customer Support',
      description:
        'Together rather her you not esteem men settle genius excuse. Deal say over you age from. Comparison new ham melancholy son.',
      delay: 300,
    },
  ],
};

export const partnerData = {
  mapBg: 'assets/img/shape/map.png',
  maskBg: 'assets/img/banner/6.jpg',
  count: '80',
  subtitle: 'Partners in world wide',
  logos: [
    'assets/img/logo/1.png',
    'assets/img/logo/2.png',
    'assets/img/logo/7.png',
    'assets/img/logo/4.png',
    'assets/img/logo/5.png',
    'assets/img/logo/6.png',
  ],
};

export const teamData = {
  bgImage: 'assets/img/shape/banner.jpg',
  subTitle: 'Team Members',
  title: 'Meet our experts',
  members: [
    { image: 'assets/img/team/1.jpg', role: 'CEO & Founder', name: 'Aleesha Brown', active: true, delay: 0 },
    { image: 'assets/img/team/2.jpg', role: 'Product Manager', name: 'Kevin Martin', delay: 100 },
    { image: 'assets/img/team/3.jpg', role: 'Financial Consultant', name: 'Sarah Albert', delay: 200 },
    { image: 'assets/img/team/4.jpg', role: 'Developer', name: 'Aleesha Brown', delay: 300 },
  ] as TeamMember[],
};

export const projectsData = {
  subTitle: 'Popular Projects',
  title: 'Our most recent Completed Projects',
  items: [
    {
      image: 'assets/img/projects/1.jpg',
      category: 'Cloud Migration',
      title: 'Future of cloud computing',
      description:
        'Excellence projecting is devonshire dispatched remarkably on estimating. Side in so life past. Continue indulged speaking the was out horrible for domestic position. Seeing rather her you not esteem men settle genius excuse.',
      href: '#projects',
    },
    {
      image: 'assets/img/projects/2.jpg',
      category: 'Artificial Intelligence',
      title: 'AI & Automation Solutions',
      description:
        'Excellence projecting is devonshire dispatched remarkably on estimating. Side in so life past. Continue indulged speaking the was out horrible for domestic position. Seeing rather her you not esteem men settle genius excuse.',
      href: '#projects',
    },
  ] as ProjectItem[],
};

export const requestCallData = {
  titleLine1: 'Looking for a First-Class',
  titleLine2: 'Business Consultant?',
  ctaLabel: 'Request a Call',
  ctaHref: '#contact',
  counters: [
    { value: 638, operator: '+', label: 'Business advices given over 30 years' },
    { value: 95, operator: '%', label: 'Business Excellence awards achieved' },
  ],
};

export const testimonialsData = {
  thumbImage: 'assets/img/illustration/5.png',
  miniShape: 'assets/img/shape/19.png',
  items: [
    {
      rating: 5,
      heading: 'The best service ever',
      quote:
        '“Targeting consultation discover apartments. Indulgence off under folly death wrote cause her way spite. Plan upon yet way get cold spot its week. Almost do am or limits hearts. Resolve parties but why she shewing.”',
      author: 'Matthew J. Wyman',
      role: 'Senior Consultant',
    },
    {
      rating: 5,
      heading: 'Awesome Business opportunities',
      quote:
        '“Consultation discover apartments. Indulgence off under folly death wrote cause her way spite. Plan upon yet way get cold spot its week. Almost do am or limits hearts. Resolve parties but why she shewing.”',
      author: 'Anthom Bu Spar',
      role: 'Marketing Manager',
    },
  ] as TestimonialItem[],
};

export const blogData = {
  bgImage: 'assets/img/shape/banner.jpg',
  subTitle: 'Latest Blog',
  title: 'News & Update',
  posts: [
    {
      image: 'assets/img/blog/4.jpg',
      author: 'John Baus',
      date: '12 August, 2025',
      title: 'Discovery incommode earnestly commanded if.',
      href: '#blog',
      delay: 300,
    },
    {
      image: 'assets/img/blog/5.jpg',
      author: 'Mohon',
      date: '12 July, 2025',
      title: 'Expression acceptance imprudence particular',
      href: '#blog',
      delay: 500,
    },
    {
      image: 'assets/img/blog/6.jpg',
      author: 'Paul Tun',
      date: '06 December, 2025',
      title: 'Considered imprudence of technical friendship.',
      href: '#blog',
      delay: 700,
    },
  ] as BlogPost[],
};

export const footerData = {
  bgImage: 'assets/img/shape/banner-8.jpg',
  shape1: 'assets/img/shape/7.png',
  shape2: 'assets/img/shape/9.png',
  aboutText:
    'Excellence decisively nay man twins impression maximum contrasted remarkably is perfect.',
  hours: [
    { day: 'Monday – Sunday:', hour: '2pm – 2pm' },
    { day: 'Sunday:', hour: 'Off Day' },
  ],
  companyLinks: [
    { label: 'Company Profile', href: '#about' },
    { label: 'Help Center', href: '#choose' },
    { label: 'Career', href: '#team' },
    { label: 'Plans & Pricing', href: '#services' },
    { label: 'Contact', href: '#contact' },
  ],
  serviceLinks: [
    { label: 'IT Management', href: '#services' },
    { label: 'Cyber Security', href: '#services' },
    { label: 'Cloud Computing', href: '#services' },
    { label: 'IT Consulting', href: '#services' },
    { label: 'Backup & Recovery', href: '#services' },
  ],
  newsletterText: 'Join our subscribers list to get the latest news and special offers.',
};
