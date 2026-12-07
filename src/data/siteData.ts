export interface ProjectItem {
  id: string
  title: string
  category?: string
  description: string
  tags: string[]
  iconName: 'Shield' | 'Monitor' | 'Globe' | 'ShoppingBag' | 'Code' | 'Cpu'
  github: string
  color: string
  image?: string
  screenshots?: string[]
  videoUrl?: string
}

export interface WipBuild {
  id: string
  title: string
  description: string
  milestone: string
  tech: string[]
  github?: string
  progress: number
}

export interface SkillGroup {
  id: string
  category: string
  items: string[]
}

export interface ServiceTrack {
  id: string
  title: string
  audience: string
  timeline: string
  description: string
}

export interface TestimonialItem {
  id: string
  quote: string
  author: string
  role: string
  company: string
  outcome: string
}

export interface HeroData {
  wordmark: string
  fullName: string
  roleTitle: string
  badge: string
  headingLine1: string
  headingHighlight: string
  headingLine3: string
  subtitle: string
  currentlyBuilding: string
  projectCountLabel: string
  stackLabel: string
  techStack: string[]
  footerTagline: string
  image?: string
}

export interface AboutData {
  heading: string
  bio1: string
  bio2: string
  paragraphs: string[]
  skillGroups: SkillGroup[]
  image?: string
}

export interface ContactData {
  heading: string
  subtitle: string
  email: string
  github: string
  location: string
}

export interface SiteData {
  hero: HeroData
  projects: ProjectItem[]
  wipBuilds: WipBuild[]
  about: AboutData
  services: ServiceTrack[]
  testimonials: TestimonialItem[]
  contact: ContactData
}

const STORAGE_KEY = 'drayco_portfolio_site_data_v1'

export const DEFAULT_SITE_DATA: SiteData = {
  hero: {
    wordmark: 'Drayco.',
    fullName: 'Damilare Olugbemi',
    roleTitle: 'Full-Stack Web Developer',
    badge: 'Available for work & freelance',
    headingLine1: 'Building practical',
    headingHighlight: 'web apps',
    headingLine3: '& digital systems',
    subtitle:
      'Full-Stack Developer & CS Student. I create useful tools, automation systems, and secure applications that solve real problems.',
    currentlyBuilding: 'Practical tools & systems',
    projectCountLabel: '4+',
    stackLabel: 'Full',
    techStack: ['React', 'Next.js', 'Python', 'FastAPI', 'TypeScript', 'Flask', 'Chrome Ext'],
    footerTagline: 'Built with React + Tailwind',
    image: '',
  },
  projects: [
    {
      id: 'scamcheck',
      title: 'ScamCheck (Scamlex)',
      category: 'Web Apps',
      description:
        'An AI-powered scam and phishing detection ecosystem combining a Python (FastAPI/Flask) ML backend, Gmail webhook scanning, and a real-time Chrome extension that highlights suspicious DOM text.',
      tags: ['Python', 'FastAPI', 'Flask', 'ML', 'Chrome Extension'],
      iconName: 'Shield',
      github: 'https://github.com/dami_drayco/scamcheck',
      color: 'bg-red-50',
      image: '',
      screenshots: [],
    },
    {
      id: 'legit-monitor',
      title: 'Legit Monitor',
      category: 'Security',
      description:
        'A dual-component rental laptop security and telemetry system pairing a Windows lock-screen/webcam agent (Python, Tkinter, OpenCV) with a centralized Flask and SQLAlchemy admin dashboard.',
      tags: ['Python', 'Tkinter', 'OpenCV', 'Flask', 'SQLAlchemy'],
      iconName: 'Monitor',
      github: 'https://github.com/dami_drayco/legit-monitor',
      color: 'bg-blue-50',
      image: '',
      screenshots: [],
    },
    {
      id: 'legit-os',
      title: 'Legit-OS',
      category: 'Web Apps',
      description:
        'The web platform for L.E.G.I.T Innovation Hub, featuring facility galleries, an interactive lightbox viewer, and a 12-zone global time sync widget.',
      tags: ['React', 'JavaScript', 'UI/UX'],
      iconName: 'Globe',
      github: 'https://github.com/dami_drayco/legit-os',
      color: 'bg-emerald-50',
      image: '',
      screenshots: [],
    },
    {
      id: 'mos-fabrics',
      title: "Mo's Fabrics & Clothing",
      category: 'Client Sites',
      description:
        'A full-stack Next.js and TypeScript e-commerce storefront and administrative management system designed for a fashion retail brand.',
      tags: ['Next.js', 'TypeScript', 'E-commerce', 'Full-Stack'],
      iconName: 'ShoppingBag',
      github: 'https://github.com/dami_drayco/mos-fabrics',
      color: 'bg-purple-50',
      image: '',
      screenshots: [],
    },
  ],
  wipBuilds: [
    {
      id: 'wip-1',
      title: 'Portfolio CMS & Media Manager',
      description: 'Building a zero-backend admin panel with local persistence and media previews.',
      milestone: 'Admin UI & image uploads',
      tech: ['React', 'TypeScript', 'Tailwind'],
      progress: 80,
    },
  ],
  about: {
    heading: 'About Me',
    bio1: 'I am a Full-Stack Developer and Computer Science student focused on building practical web applications, automation tools, and digital systems.',
    bio2: 'I enjoy turning complex problems into clean, reliable software—from browser extensions and Python backends to modern React interfaces.',
    paragraphs: [
      'I am a Full-Stack Developer and Computer Science student focused on building practical web applications, automation tools, and digital systems.',
      'I enjoy turning complex problems into clean, reliable software—from browser extensions and Python backends to modern React interfaces.',
    ],
    skillGroups: [
      { id: 'sg-1', category: 'Frontend', items: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'JavaScript'] },
      { id: 'sg-2', category: 'Backend', items: ['Python', 'FastAPI', 'Flask', 'Node.js', 'SQLAlchemy'] },
      { id: 'sg-3', category: 'Tools & Others', items: ['Chrome Extensions', 'OpenCV', 'Git', 'Docker', 'ML Basics'] },
    ],
    image: '',
  },
  services: [
    {
      id: 'svc-1',
      title: 'Full-Stack Web Applications',
      audience: 'Hiring Teams & SaaS Founders',
      timeline: '4-10 Week Sprints',
      description: 'End-to-end web apps with React, TypeScript, and Python/Node backends.',
    },
    {
      id: 'svc-2',
      title: 'Client & Brand Websites',
      audience: 'Startups, Studios & Solo Founders',
      timeline: '2-4 Week Turnaround',
      description: 'Fast, responsive storefronts and portfolio sites tailored to your brand.',
    },
  ],
  testimonials: [],
  contact: {
    heading: "Let's work together",
    subtitle: 'Have a project in mind or want to collaborate? Feel free to reach out.',
    email: 'hello@drayco.dev',
    github: 'https://github.com/dami_drayco',
    location: 'Remote / Worldwide',
  },
}

export function loadSiteData(): SiteData {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return DEFAULT_SITE_DATA
    const parsed = JSON.parse(raw) as Partial<SiteData>
    return {
      hero: { ...DEFAULT_SITE_DATA.hero, ...parsed.hero },
      projects: Array.isArray(parsed.projects) ? parsed.projects : DEFAULT_SITE_DATA.projects,
      wipBuilds: Array.isArray(parsed.wipBuilds) ? parsed.wipBuilds : DEFAULT_SITE_DATA.wipBuilds,
      about: { ...DEFAULT_SITE_DATA.about, ...parsed.about },
      services: Array.isArray(parsed.services) ? parsed.services : DEFAULT_SITE_DATA.services,
      testimonials: Array.isArray(parsed.testimonials) ? parsed.testimonials : DEFAULT_SITE_DATA.testimonials,
      contact: { ...DEFAULT_SITE_DATA.contact, ...parsed.contact },
    }
  } catch {
    return DEFAULT_SITE_DATA
  }
}

export function saveSiteData(data: SiteData): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
}

export function resetSiteData(): SiteData {
  localStorage.removeItem(STORAGE_KEY)
  return DEFAULT_SITE_DATA
}
