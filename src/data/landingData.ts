export interface NavMegaColumn {
  title: string;
  links: { label: string; href: string }[];
}

export interface NavItem {
  label: string;
  href: string;
  children?: { label: string; href: string }[];
  megaColumns?: NavMegaColumn[];
}

export interface BannerSlide {
  shapeImage: string;
  titleLine1: string;
  titleLine2: string;
  description: string;
  ctaLabel: string;
  ctaHref: string;
  illustration: string;
}

export interface FeatureItem {
  icon: string;
  title: string;
  description: string;
}

export interface ServiceCard {
  image: string;
  icon: string;
  title: string;
  description: string;
  href: string;
  active?: boolean;
}

export interface TestimonialItem {
  title: string;
  quote: string;
  author: string;
  country: string;
  logo: string;
}

export interface GalleryProject {
  image: string;
  shape: string;
  category: string;
  title: string;
  href: string;
  active?: boolean;
}

export interface FunFactItem {
  value: number;
  operator: string;
  label: string;
}

export interface BlogPost {
  image: string;
  tag: string;
  author: string;
  date: string;
  title: string;
  excerpt?: string;
  href: string;
}

export const tenkiConfig = {
  brandName: 'Tekni',
  logo: 'assets/img/logo.png',
  logoLight: 'assets/img/logo-light-solid.png',
  questionLabel: 'Have any Questions?',
  questionEmail: 'info@bestup.com',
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
    megaColumns: [
      {
        title: 'Get Started',
        links: [
          { label: 'Features', href: '#features' },
          { label: 'Our Services', href: '#services' },
          { label: 'About Us', href: '#about' },
          { label: 'Why Choose Us', href: '#choose' },
        ],
      },
      {
        title: 'Explore',
        links: [
          { label: 'Testimonials', href: '#testimonials' },
          { label: 'Recent Projects', href: '#projects' },
          { label: 'Latest Blog', href: '#blog' },
          { label: 'Contact Us', href: '#contact' },
        ],
      },
    ],
  },
  { label: 'Services', href: '#services' },
  { label: 'Blog', href: '#blog' },
  { label: 'Contact', href: '#contact' },
];

export const bannerData = {
  bgImage: 'assets/img/shape/banner-2.jpg',
  slides: [
    {
      shapeImage: 'assets/img/shape/2.png',
      titleLine1: 'Best IT Solution',
      titleLine2: 'Service Company',
      description:
        'Values-driven company that provides affordable, marketing tools for ambitious people and teams.',
      ctaLabel: 'Get Consultant',
      ctaHref: '#contact',
      illustration: 'assets/img/illustration/2.png',
    },
    {
      shapeImage: 'assets/img/shape/2.png',
      titleLine1: 'Strategies for',
      titleLine2: 'Enduring Success',
      description:
        'Values-driven company that provides affordable, marketing tools for ambitious people and teams.',
      ctaLabel: 'Get Consultant',
      ctaHref: '#contact',
      illustration: 'assets/img/illustration/3.png',
    },
  ] as BannerSlide[],
};

export const featuresData = {
  arrowShape: 'assets/img/shape/21.png',
  title: 'Discover Innovative Technical Solution',
  description:
    'Our agency’s aim is always to take the product to market as quickly as possible and use iterative software development approach until we achieve all business goals and fulfil market & user needs',
  metricValue: '$3 Million',
  metricLabel: 'In value due to increased team productivity',
  items: [
    {
      icon: 'assets/img/icon/5.png',
      title: 'It control solutions',
      description:
        'Excellence projecting devonshire dispatched remarkably process. Surrounded sir motionless she end literature. Gay direction neglected but supported yet her.',
    },
    {
      icon: 'assets/img/icon/6.png',
      title: 'Teamwork Advanced',
      description:
        'Anotoinng projecting devonshire dispatched remarkably process. Surrounded sir motionless she end literature. Gay direction neglected but supported yet her.',
    },
  ] as FeatureItem[],
};

export const servicesData = {
  bgImage: 'assets/img/shape/27.png',
  subTitle: 'What we do',
  title: 'Techincal solutions that helps Tech business.',
  items: [
    {
      image: 'assets/img/service/1.jpg',
      icon: 'assets/img/icon/7.png',
      title: 'Analytic Solutions',
      description:
        'Continue indulged speaking the was out horrible for domestic position. Seeing rather her you not esteem men settle genius excuse.',
      href: '#projects',
      active: true,
    },
    {
      image: 'assets/img/service/3.jpg',
      icon: 'assets/img/icon/9.png',
      title: 'Firewall Advance',
      description:
        'Librarian indulged speaking the was out horrible for domestic position. Seeing rather her you not esteem men settle genius excuse.',
      href: '#projects',
    },
    {
      image: 'assets/img/service/2.jpg',
      icon: 'assets/img/icon/8.png',
      title: 'Risk Management',
      description:
        'Technic indulged speaking the was out horrible for domestic position. Seeing rather her you not esteem men settle genius excuse.',
      href: '#projects',
    },
  ] as ServiceCard[],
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

export const aboutTwoData = {
  shapeImage: 'assets/img/shape/10.png',
  image1: 'assets/img/about/5.jpg',
  image2: 'assets/img/about/6.jpg',
  certIcon: 'assets/img/icon/10.png',
  certText: 'Certified Company',
  subTitle: 'About our compnay',
  title: 'Discover Innovative Solutions & Technology',
  steps: [
    {
      number: '01',
      title: 'Planning & strategy',
      description:
        'Facilisis leo vel fringilla est ullamcorper. Posuere urna nec tincidunt praesent semper feugiat nibh pulvinar neque laoreet',
    },
    {
      number: '02',
      title: 'Testing & quality assurance',
      description:
        'Techincal leo vel fringilla est ullamcorper. Posuere urna nec tincidunt praesent semper feugiat nibh pulvinar neque laoreet',
    },
  ],
};

export const chooseTwoData = {
  title: 'Preparing for your success trusted source',
  description:
    'We believe in four pillars of influence that drive our growth. This is ingrained in everything we do We use technology to create a better and smarter environment.',
  bullets: ['IT Consultancy', 'Technical Support', 'Atlantic silverside parrotfish barbeled'],
  expertiseBg: 'assets/img/banner/7.jpg',
  years: '28',
  yearsLabel: 'Years of experience',
  videoUrl: 'https://www.youtube.com/embed/owhuBrGIOsE?autoplay=1',
  watchLabel: 'WATCH PROCESS',
  illustration: 'assets/img/illustration/6.png',
  shape: 'assets/img/shape/8.png',
  clientsCount: 846,
  clientsOperator: 'K',
  clientsLabel: 'Worldwide Clients',
};

export const testimonialsTwoData = {
  bgImage: 'assets/img/shape/34.png',
  quoteImage: 'assets/img/shape/quote.png',
  subTitle: 'Testimonials',
  title: 'Clients Feedback',
  items: [
    {
      title: 'Geat Service',
      quote:
        'Contrasted dissimilar get joy you instrument out reasonably. Again keeps at no meant stuff. To perpetual do existence northward as difficult preserved daughters. Continued at up to zealously necessary breakfast. Surrounded sir motionless she end literature. Gay direction neglected but supported yet her.',
      author: 'Aleesha Brown',
      country: 'United States',
      logo: 'assets/img/logo/01.png',
    },
    {
      title: 'Best Always',
      quote:
        'Contrasted dissimilar get joy you instrument out reasonably. Again keeps at no meant stuff. To perpetual do existence northward as difficult preserved daughters. Continued at up to zealously necessary breakfast. Surrounded sir motionless she end literature. Gay direction neglected but supported yet her.',
      author: 'Kevin Martin',
      country: 'Australia',
      logo: 'assets/img/logo/04.png',
    },
    {
      title: 'Highly Recommended',
      quote:
        'Contrasted dissimilar get joy you instrument out reasonably. Again keeps at no meant stuff. To perpetual do existence northward as difficult preserved daughters. Continued at up to zealously necessary breakfast. Surrounded sir motionless she end literature. Gay direction neglected but supported yet her.',
      author: 'Sarah Albert',
      country: 'Germany',
      logo: 'assets/img/logo/05.png',
    },
  ] as TestimonialItem[],
};

export const projectGalleryData = {
  subTitle: 'Recent Gallery',
  titleLine1: 'Latest & most recent',
  titleLine2: 'completed projects',
  loadMorePrompt: 'Are you interested to show more portfolios?',
  loadMoreLabel: 'Load More',
  items: [
    {
      image: 'assets/img/gallery/1.jpg',
      shape: 'assets/img/shape/35.png',
      category: 'Consulting, Recruitment',
      title: 'Coping Under the Current Climate',
      href: '#projects',
      active: true,
    },
    {
      image: 'assets/img/gallery/3.jpg',
      shape: 'assets/img/shape/35.png',
      category: 'Consulting, Recruitment',
      title: 'Purpose-Driven Employers Succeed',
      href: '#projects',
    },
    {
      image: 'assets/img/gallery/2.jpg',
      shape: 'assets/img/shape/35.png',
      category: 'Consulting, Recruitment',
      title: 'Nifty Teams Respond After Crisis',
      href: '#projects',
    },
    {
      image: 'assets/img/gallery/4.jpg',
      shape: 'assets/img/shape/35.png',
      category: 'Consulting, Recruitment',
      title: 'Share Statistics With Team Leader',
      href: '#projects',
    },
  ] as GalleryProject[],
};

export const contactData = {
  shapeBg: 'assets/img/shape/37.png',
  arrowShape: 'assets/img/shape/36.png',
  title: 'Contact Information',
  description:
    'Plan upon yet way get cold spot its week. Almost do am or limits hearts. Resolve parties but why she shewing.',
  hotline: '+4733378901',
  location: '55 Main Street, The Grand Avenue 2nd Block, New York City',
  email: 'info@agrul.com',
  formSubTitle: 'Have Questions?',
  formTitle: 'Send us a Massage',
};

export const funFactorData = {
  bgImage: 'assets/img/shape/41.png',
  shapeImage: 'assets/img/shape/39.png',
  items: [
    { value: 56, operator: 'K', label: 'Happy Clients' },
    { value: 98, operator: '%', label: 'Successfull Projects' },
    { value: 25, operator: '+', label: 'Ongoing Projects' },
  ] as FunFactItem[],
};

export const blogTwoData = {
  subTitle: 'Latest Blog',
  title: 'News & Update',
  featured: {
    image: 'assets/img/blog/1.jpg',
    tag: 'Finance',
    author: 'Md Sohag',
    date: '24 August, 2025',
    title: 'Considered imprudence of he friendship many variations boisterous.',
    excerpt:
      'Easy mind life fact with see has bore ten. Parish any chatty can elinor direct for former. Up as meant widow equal.',
    href: '#blog',
  } as BlogPost,
  secondary: [
    {
      image: 'assets/img/blog/2.jpg',
      tag: 'Success',
      author: 'Md Sohag',
      date: '16 August, 2025',
      title: 'Perceived determine departure explained no forfeited he something an.',
      href: '#blog',
    },
    {
      image: 'assets/img/blog/3.jpg',
      tag: 'Analysis',
      author: 'Md Sohag',
      date: '18 August, 2025',
      title: 'Discovery incommode earnestly commanded if.',
      href: '#blog',
    },
  ] as BlogPost[],
};

export const footerTwoData = {
  bgImage: 'assets/img/shape/banner-8.jpg',
  aboutText:
    'Nirman has been operating the construction market since 2016. Providing services in the line construction area, our main objective is to provide quality.',
  companyLinks: [
    { label: 'Compnay Profile', href: '#about' },
    { label: 'Help Center', href: '#choose' },
    { label: 'Career', href: '#about' },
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
  address: '1791 Yorkshire Circle Kitty Hawk, NC 27949, Old New York City',
  phones: ['+012-345-6789', '+012-345-6789'],
  emails: ['jony@gmail.com', 'info@example.com'],
};
