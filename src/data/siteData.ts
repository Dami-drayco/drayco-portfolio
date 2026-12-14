export interface ProjectItem {
  id: string
  title: string
  category?: string
  description: string
  tags: string[]
  iconName: 'Shield' | 'Monitor' | 'Globe' | 'ShoppingBag' | 'Code' | 'Cpu' | 'Zap'
  github: string
  live?: string
  repo?: string
  color: string
  image?: string
  imageAlt?: string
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
    currentlyBuilding: 'LightDey — live NEPA light tracker',
    projectCountLabel: '4+',
    stackLabel: 'Full',
    techStack: ['React', 'Next.js', 'Python', 'FastAPI', 'TypeScript', 'Flask', 'Chrome Ext'],
    footerTagline: 'Built with React + Tailwind',
    image: '',
  },
  projects: [
    {
      id: 'lightdey',
      title: 'LightDey',
      category: 'Live Product',
      description:
        'A live, crowdsourced NEPA light tracker for Nigeria — report "light dey" or "light no dey" for your area, check live status anywhere across all 774 LGAs, and see an Area Light Score before you rent. Real-time sync, no login needed to report.',
      tags: ['React', 'TypeScript', 'Firebase', 'Firestore', 'PWA'],
      iconName: 'Zap',
      github: 'https://github.com/Dami-drayco/light-dey',
      live: 'https://lightdey-ng.vercel.app',
      repo: 'https://github.com/Dami-drayco/light-dey',
      color: 'bg-yellow-50',
      image: '/projects/lightdey.png',
      imageAlt: 'LightDey home screen showing live NEPA light status and report buttons for a Lagos area',
      screenshots: [],
    },
    {
      id: 'edltp',
      title: 'EDLTP',
      category: 'Web Apps',
      description:
        'Emergency Dispatch and Live Tracking Platform — a TypeScript system for dispatching emergency response and tracking units live.',
      tags: ['TypeScript', 'Live Tracking', 'Dispatch'],
      iconName: 'Globe',
      github: 'https://github.com/Dami-drayco/EDLTP',
      repo: 'https://github.com/Dami-drayco/EDLTP',
      color: 'bg-red-50',
      image: '/projects/edltp.png',
      imageAlt: 'EDLTP cover showing an emergency dispatch console with a live unit-tracking map',
      screenshots: [],
    },
    {
      id: 'legit-monitor',
      title: 'Legit Monitor',
      category: 'Security',
      description:
        'A rental-laptop security and telemetry system for L.E.G.I.T Innovation Hub: a Windows agent with portal sign-in and webcam verification, activity recording, and a React admin dashboard for managing devices and sessions.',
      tags: ['Python', 'React', 'SQLite', 'Telemetry'],
      iconName: 'Monitor',
      github: 'https://github.com/Dami-drayco/legit-monitor',
      repo: 'https://github.com/Dami-drayco/legit-monitor',
      color: 'bg-blue-50',
      image: '/projects/legit-monitor.png',
      imageAlt: 'Legit Monitor rental hub dashboard showing devices, users, sessions and activity overview',
      screenshots: [],
    },
    {
      id: 'draycobot',
      title: 'Drayco Bot',
      category: 'AI / Automation',
      description:
        'An autonomous crypto futures trading platform: upload trading literature, it indexes it with RAG, scans live market data, reasons with an LLM grounded in your strategy rules, and enforces deterministic Python risk controls before paper-trading.',
      tags: ['Python', 'FastAPI', 'React', 'RAG', 'LLM'],
      iconName: 'Cpu',
      github: 'https://github.com/Dami-drayco/draycobot',
      repo: 'https://github.com/Dami-drayco/draycobot',
      color: 'bg-purple-50',
      image: '/projects/draycobot.png',
      imageAlt: 'Drayco Bot futures dashboard showing paper balance, market pattern detection and RAG strategy signals',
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
    github: 'https://github.com/Dami-drayco/',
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
      projects: Array.isArray(parsed.projects)
        ? parsed.projects.map((proj) => {
            const def = DEFAULT_SITE_DATA.projects.find((d) => d.id === proj.id)
            if (!def) return proj
            return {
              ...def,
              ...proj,
              image: proj.image || def.image,
              imageAlt: proj.imageAlt || def.imageAlt,
              live: proj.live || def.live,
              repo: proj.repo || def.repo,
            }
          })
        : DEFAULT_SITE_DATA.projects,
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
