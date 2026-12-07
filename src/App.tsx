import {
  Archive,
  ArrowLeftRight,
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  Banknote,
  BookOpen,
  BriefcaseBusiness,
  Building2,
  Calculator,
  CalendarDays,
  ChartNoAxesCombined,
  CircleCheck,
  ClipboardCheck,
  CreditCard,
  FileBarChart,
  FileText,
  Files,
  FolderKanban,
  FolderOpen,
  FolderTree,
  GitBranch,
  GraduationCap,
  House,
  Keyboard,
  Languages,
  Layers3,
  ListChecks,
  LockKeyhole,
  Mail,
  MapPin,
  MoreHorizontal,
  Monitor,
  MonitorCog,
  Moon,
  Network,
  Phone,
  Receipt,
  ReceiptText,
  RefreshCw,
  ScanSearch,
  School,
  SearchCheck,
  Send,
  ShieldCheck,
  Table2,
  Target,
  UserRound,
  UsersRound,
  WalletCards,
} from 'lucide-react'
import emailjs from '@emailjs/browser'
import { FormEvent, useEffect, useRef, useState } from 'react'
import { profile } from './data/profile'
import { siteConfig } from './config/site'
import { ResumeButton } from './components/ResumeButton'

type FormState = {
  name: string
  email: string
  phone: string
  subject: string
  message: string
}

type FormErrors = Partial<Record<keyof FormState, string>>
type FormStatus = 'idle' | 'loading' | 'success' | 'error'

const educationTimeline = [
  {
    id: 1,
    institution: 'Jawaharlal Nehru Technological University (JNTU), Hyderabad',
    qualification: 'PhD — Environmental Science and Technology / Environmental Engineering',
    period: '2007',
    icon: GraduationCap,
    featured: true,
  },
  {
    id: 2,
    institution: 'Jawaharlal Nehru Technological University (JNTU), Hyderabad',
    qualification: 'MSc — Environmental Engineering / Environmental Science and Technology',
    period: '2003',
    icon: School,
    featured: false,
  },
  {
    id: 3,
    institution: 'Sri Venkateswara University, Tirupati',
    qualification: 'BSc',
    period: '1999',
    icon: BookOpen,
    featured: false,
  },
] as const

const capabilityCards = [
  {
    id: 'water',
    number: '01',
    title: 'Water & Environmental Engineering',
    label: 'Water & Environmental',
    icon: Network,
    description: 'Water supply, sanitary and environmental engineering across quality, treatment and systems.',
    items: [
      { label: 'Water supply systems', icon: House },
      { label: 'Sanitary engineering', icon: Building2 },
      { label: 'Environmental engineering', icon: Network },
      { label: 'Water quality', icon: SearchCheck },
      { label: 'Wastewater treatment', icon: RefreshCw },
      { label: 'Groundwater & surface-water', icon: Layers3 },
    ],
  },
  {
    id: 'research',
    number: '02',
    title: 'Research & Innovation',
    label: 'Research & Innovation',
    icon: ScanSearch,
    description: 'Field-based research, climate resilience, pollutant transport and applied modelling.',
    items: [
      { label: 'Research leadership', icon: Target },
      { label: 'Field studies', icon: MapPin },
      { label: 'Climate resilience', icon: ChartNoAxesCombined },
      { label: 'Pollutant transport', icon: GitBranch },
      { label: 'Morphometric studies', icon: FolderTree },
      { label: 'Machine-learning applications', icon: MonitorCog },
    ],
  },
  {
    id: 'teaching',
    number: '03',
    title: 'Teaching & Supervision',
    label: 'Teaching & Supervision',
    icon: GraduationCap,
    description: 'Postgraduate teaching, curriculum development and doctoral/MSc supervision.',
    items: [
      { label: 'MSc & PhD teaching', icon: BookOpen },
      { label: 'Curriculum development', icon: Files },
      { label: 'Doctoral supervision', icon: UserRound },
      { label: 'Postgraduate supervision', icon: UsersRound },
      { label: 'Academic mentoring', icon: BadgeCheck },
    ],
  },
  {
    id: 'scholarly',
    number: '04',
    title: 'Scholarly & Editorial',
    label: 'Scholarly & Editorial',
    icon: FileText,
    description: 'Journal publication, peer review, editorial service and international collaboration.',
    items: [
      { label: 'Journal publications', icon: FileBarChart },
      { label: 'Peer review', icon: ClipboardCheck },
      { label: 'Editorial boards', icon: ListChecks },
      { label: 'International collaboration', icon: Network },
      { label: 'Conference papers', icon: FileText },
      { label: 'Research projects', icon: FolderKanban },
    ],
  },
] as const

const experienceResponsibilityMatrix = [
  {
    step: '01',
    title: 'Postgraduate teaching',
    icon: BookOpen,
    description: 'Teaches and coordinates MSc and PhD courses in water supply, sanitary and environmental engineering.',
  },
  {
    step: '02',
    title: 'Research leadership',
    icon: SearchCheck,
    description: 'Leads research on water quality, groundwater and surface-water systems, climate resilience and wastewater treatment.',
  },
  {
    step: '03',
    title: 'PhD programme coordination',
    icon: GraduationCap,
    description: 'Coordinates the PhD programme, guiding doctoral candidates through research and completion.',
  },
  {
    step: '04',
    title: 'Curriculum development',
    icon: Files,
    description: 'Prepared and revised MSc curricula (2014, 2017) and developed the PhD curriculum in Water and Environmental Engineering (2018).',
  },
  {
    step: '05',
    title: 'Student supervision',
    icon: UsersRound,
    description: 'Supervised 24 MSc students (22 completed) and continues to supervise multiple PhD candidates.',
  },
  {
    step: '06',
    title: 'International collaboration',
    icon: Network,
    description: 'Collaborates with international scholars and publishes in leading environmental and water-resources journals.',
  },
] as const

const focusModules = [
  {
    index: '01',
    title: 'Water Quality',
    description: 'Assessment and monitoring of water quality across groundwater and surface-water systems.',
    icon: Calculator,
    variant: 'primary',
    cluster: 'primary',
    metadata: 'PRIMARY AREA',
  },
  {
    index: '02',
    title: 'Wastewater Treatment',
    description: 'Treatment performance, techno-economic evaluation and sustainable sanitation.',
    icon: ClipboardCheck,
    variant: 'administration',
    cluster: 'secondary',
    metadata: 'TREATMENT',
  },
  {
    index: '03',
    title: 'Climate Resilience',
    description: 'Climate-resilient water access, drought mitigation and stormwater systems.',
    icon: BriefcaseBusiness,
    variant: 'administration',
    cluster: 'secondary',
    metadata: 'RESILIENCE',
  },
  {
    index: '04',
    title: 'Pollutant Transport',
    description: 'Contaminant transport, leachate and pollution assessment in water systems.',
    icon: FileText,
    variant: 'control',
    cluster: 'control',
    metadata: 'POLLUTION',
  },
  {
    index: '05',
    title: 'Environmental Monitoring',
    description: 'Field monitoring, bathymetry and morphometric studies of lakes and watersheds.',
    icon: RefreshCw,
    variant: 'control',
    cluster: 'control',
    metadata: 'MONITORING',
  },
  {
    index: '06',
    title: 'Applied Modelling',
    description: 'Machine-learning and modelling applications for water and environmental systems.',
    icon: FileBarChart,
    variant: 'control',
    cluster: 'control',
    metadata: 'MODELLING',
  },
  {
    index: '07',
    title: 'Sustainable Water Access',
    description: 'Sand dams, biosand filters and community-focused water supply solutions.',
    icon: Building2,
    variant: 'sector',
    cluster: 'sector',
    metadata: 'SECTOR CONTEXT',
  },
] as const

type AmbientNode = {
  x: number
  y: number
  radius: number
  opacity: number
  color: 'primary' | 'secondary'
  symbol: '$' | '%' | '+' | '01' | ''
  vx: number
  vy: number
}

function AmbientDataNetwork() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const context = canvas.getContext('2d')
    if (!context) return

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const visibility = new IntersectionObserver(([entry]) => {
      canvas.dataset.visible = String(entry.isIntersecting)
    })
    visibility.observe(canvas)

    let animationFrame = 0
    let width = 0
    let height = 0
    let nodes: AmbientNode[] = []

    const getNodeCount = () => {
      if (window.innerWidth <= 420) return 16
      if (window.innerWidth <= 768) return 30
      return 48
    }

    const resetNode = (node: AmbientNode) => {
      node.x = Math.random() * width
      node.y = Math.random() * height
      node.radius = 1.2 + Math.random() * 1.4
      node.opacity = 0.3 + Math.random() * 0.2
      node.color = Math.random() > 0.72 ? 'secondary' : 'primary'
      node.symbol = Math.random() > 0.78 ? (['$', '%', '+', '01'][Math.floor(Math.random() * 4)] as AmbientNode['symbol']) : ''
      const angle = Math.random() * Math.PI * 2
      const speed = 0.1 + Math.random() * 0.15
      node.vx = Math.cos(angle) * speed
      node.vy = Math.sin(angle) * speed
    }

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 1.5)
      width = window.innerWidth
      height = window.innerHeight
      canvas.width = Math.floor(width * ratio)
      canvas.height = Math.floor(height * ratio)
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      context.setTransform(ratio, 0, 0, ratio, 0, 0)
      nodes = Array.from({ length: getNodeCount() }, () => ({
        x: 0,
        y: 0,
        radius: 1,
        opacity: 0.1,
        color: 'primary' as const,
        symbol: '',
        vx: 0,
        vy: 0,
      }))
      nodes.forEach(resetNode)
    }

    const draw = () => {
      context.clearRect(0, 0, width, height)
      const isLight = document.documentElement.dataset.theme === 'light'
      const primary = isLight ? '15, 88, 82' : '79, 209, 197'
      const secondary = isLight ? '16, 68, 86' : '56, 189, 248'
      const lineColor = isLight ? '18, 63, 65' : '79, 209, 197'
      const connectionDistance = width <= 768 ? 128 : 172

      nodes.forEach((node) => {
        if (!reducedMotion.matches && canvas.dataset.visible !== 'false') {
          node.x += node.vx
          node.y += node.vy
          if (node.x < -8 || node.x > width + 8 || node.y < -8 || node.y > height + 8) resetNode(node)
        }

        context.shadowBlur = 0
        nodes.forEach((other) => {
          if (node === other) return
          const distance = Math.hypot(node.x - other.x, node.y - other.y)
          if (distance > connectionDistance || node.x > width * 0.46 && node.x < width * 0.66 && node.y < height * 0.54) return
          const opacity = (1 - distance / connectionDistance) * (isLight ? 0.34 : 0.17)
          context.beginPath()
          context.moveTo(node.x, node.y)
          context.lineTo(other.x, other.y)
          context.strokeStyle = `rgba(${lineColor}, ${opacity})`
          context.lineWidth = isLight ? 1.05 : 0.65
          context.stroke()
        })

        context.beginPath()
        context.arc(node.x, node.y, node.radius, 0, Math.PI * 2)
        context.shadowColor = `rgba(${node.color === 'primary' ? primary : secondary}, ${isLight ? 0.42 : 0.2})`
        context.shadowBlur = isLight ? 7 : 3
        context.fillStyle = `rgba(${node.color === 'primary' ? primary : secondary}, ${node.opacity * (isLight ? 1.5 : 1.1)})`
        context.fill()
        context.shadowBlur = 0

        if (node.symbol) {
          context.font = '600 8px monospace'
          context.fillStyle = `rgba(${node.color === 'primary' ? primary : secondary}, ${isLight ? 0.58 : 0.2})`
          context.fillText(node.symbol, node.x + 4, node.y - 4)
        }
      })

      animationFrame = window.requestAnimationFrame(draw)
    }

    resize()
    draw()
    window.addEventListener('resize', resize, { passive: true })

    return () => {
      window.cancelAnimationFrame(animationFrame)
      window.removeEventListener('resize', resize)
      visibility.disconnect()
    }
  }, [])

  return <canvas ref={canvasRef} className="ambient-network" aria-hidden="true" />
}

function FacebookGlyph({ size = 16 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M13.5 22v-8h2.7l.4-3.2h-3.1V7.1c0-.9.3-1.6 1.7-1.6H16V2.5c-.6-.1-1.7-.2-2.8-.2-2.8 0-4.7 1.7-4.7 4.8v2.7H6v3.2h2.5v8h5Z" />
    </svg>
  )
}

type BriefPhase = 'visible' | 'leaving' | 'done'

function ProfessionalBrief({ phase, mode }: { phase: BriefPhase; mode: 'full' | 'short' }) {
  if (phase === 'done') return null

  return (
    <div className={`professional-brief professional-brief-${phase} professional-brief-${mode}`} role="status" aria-live="polite">
      <div className="brief-frame">
        <div className="brief-identity">
          <span className="brief-overline">DR. DANIEL REDDY THOTA</span>
          <strong>WATER &amp; ENVIRONMENTAL ENGINEERING</strong>
        </div>

        <div className="brief-data-line" aria-hidden="true">
          <span className="brief-data-fragment fragment-one">01</span>
          <span className="brief-data-fragment fragment-two">WAT</span>
          <span className="brief-data-fragment fragment-three">2026</span>
          <span className="brief-data-fragment fragment-four">RES</span>
        </div>

        <div className="brief-progress-block">
          <div className="brief-progress-label">
            <span>INITIALIZING EXPERIENCE</span>
            <span>00 — 100</span>
          </div>
          <div className="brief-progress-track" aria-hidden="true"><span /></div>
        </div>

        <div className="brief-metadata" aria-hidden="true">
          <span>RIGOUR</span>
          <span>INTEGRITY</span>
          <span>SCIENTIFIC INSIGHT</span>
        </div>
      </div>
    </div>
  )
}

function App() {
  const [form, setForm] = useState<FormState>({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  })
  const [errors, setErrors] = useState<FormErrors>({})
  const [status, setStatus] = useState<FormStatus>('idle')
  const [formNotice, setFormNotice] = useState('')
  const [activeSection, setActiveSection] = useState('home')
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [scrollProgress, setScrollProgress] = useState(0)
  const [briefPhase, setBriefPhase] = useState<BriefPhase>('visible')
  const [briefMode, setBriefMode] = useState<'full' | 'short'>('full')
  const briefStartedRef = useRef(false)
  const menuTriggerRef = useRef<HTMLButtonElement>(null)
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    if (typeof window === 'undefined') return 'dark'

    const savedTheme = window.localStorage.getItem('theme')
    if (savedTheme === 'light' || savedTheme === 'dark') {
      return savedTheme
    }

    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
  })

  useEffect(() => {
    if (briefStartedRef.current) return
    briefStartedRef.current = true

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let returningVisitor = false

    try {
      returningVisitor = window.sessionStorage.getItem('gk-professional-brief-seen') === 'true'
      window.sessionStorage.setItem('gk-professional-brief-seen', 'true')
    } catch {
      returningVisitor = true
    }

    const mode = returningVisitor ? 'short' : 'full'
    setBriefMode(mode)
    const revealDelay = reducedMotion ? 260 : mode === 'full' ? 1650 : 850
    const leaveTimer = window.setTimeout(() => setBriefPhase('leaving'), revealDelay)
    const removeTimer = window.setTimeout(() => setBriefPhase('done'), revealDelay + (reducedMotion ? 220 : 620))

  }, [])

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    window.localStorage.setItem('theme', theme)
  }, [theme])

  useEffect(() => {
    if (!mobileMenuOpen) return

    const handlePointerDown = (event: PointerEvent) => {
      const target = event.target as HTMLElement
      if (!target.closest('.mobile-nav, .menu-toggle')) {
        setMobileMenuOpen(false)
      }
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        setMobileMenuOpen(false)
        menuTriggerRef.current?.focus()
        return
      }

      if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return

      const items = Array.from(document.querySelectorAll<HTMLElement>('.mobile-nav [role="menuitem"]'))
      if (!items.length) return

      event.preventDefault()
      const currentIndex = items.indexOf(document.activeElement as HTMLElement)
      const nextIndex = event.key === 'ArrowDown'
        ? (currentIndex + 1) % items.length
        : (currentIndex - 1 + items.length) % items.length

      items[nextIndex].focus()
    }

    document.addEventListener('pointerdown', handlePointerDown)
    document.addEventListener('keydown', handleKeyDown)

    return () => {
      document.removeEventListener('pointerdown', handlePointerDown)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [mobileMenuOpen])

  useEffect(() => {
    const handleScroll = () => {
      const total = document.documentElement.scrollHeight - window.innerHeight
      const progress = total > 0 ? (window.scrollY / total) * 100 : 0
      setScrollProgress(progress)
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleEntry = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]

        if (visibleEntry?.target.id) {
          setActiveSection(visibleEntry.target.id)
        }
      },
      { rootMargin: '0px 0px -50% 0px', threshold: [0.2, 0.5, 0.8] },
    )

    const sections = document.querySelectorAll('section[id]')
    sections.forEach((section) => observer.observe(section))

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })

    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', handleScroll)
    }
  }, [])

  const handleChange = (field: keyof FormState, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }))
    setErrors((prev) => ({ ...prev, [field]: undefined }))
  }

  const validate = () => {
    const nextErrors: FormErrors = {}

    if (!form.name.trim()) nextErrors.name = 'Please enter your name.'
    if (!form.email.trim()) {
      nextErrors.email = 'Please enter your email.'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      nextErrors.email = 'Please enter a valid email address.'
    }
    if (!form.phone.trim()) nextErrors.phone = 'Please enter your phone number.'
    if (!form.subject.trim()) nextErrors.subject = 'Please add a subject.'
    if (!form.message.trim() || form.message.trim().length < 10) {
      nextErrors.message = 'Please share a brief message with at least 10 characters.'
    }

    setErrors(nextErrors)
    return Object.keys(nextErrors).length === 0
  }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    if (status === 'loading' || !validate()) return

    setStatus('loading')
    setFormNotice('')

    const openEmailFallback = () => {
      const fallbackSubject = encodeURIComponent(form.subject)
      const fallbackBody = encodeURIComponent(
        `Name: ${form.name}\nEmail: ${form.email}\nPhone: ${form.phone}\n\n${form.message}`,
      )
      window.location.href = `mailto:${profile.email}?subject=${fallbackSubject}&body=${fallbackBody}`
      setStatus('success')
      setFormNotice('Your email app is opening. Please send the prepared message to complete your enquiry.')
    }

    try {
      const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID
      const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID
      const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY

      if (!serviceId || !templateId || !publicKey) {
        openEmailFallback()
        return
      }

      await emailjs.send(
        serviceId,
        templateId,
        {
          name: form.name,
          email: form.email,
          reply_to: form.email,
          phone: form.phone,
          subject: form.subject,
          message: form.message,
          time: new Date().toLocaleString(),
          to_email: profile.email,
        },
        publicKey,
      )

      setStatus('success')
      setFormNotice('Your message has been delivered successfully. Thank you for reaching out — I’ll get back to you shortly.')
      setForm({ name: '', email: '', phone: '', subject: '', message: '' })
      setErrors({})
    } catch (error) {
      console.error('Contact form submission failed:', error)
      openEmailFallback()
    }
  }

  const navLabelIcons = {
    Home: House,
    About: UserRound,
    Experience: BriefcaseBusiness,
    Capabilities: Layers3,
    Education: GraduationCap,
    Focus: Target,
    Contact: Send,
  }

  return (
    <div className={`page-shell ${briefPhase === 'done' ? 'opening-complete' : ''}`}>
      <AmbientDataNetwork />
      <ProfessionalBrief phase={briefPhase} mode={briefMode} />
      <div className="scroll-progress" style={{ width: `${scrollProgress}%` }} aria-hidden="true" />
      <header className="topbar" id="home">
        <div className="container nav-wrap">
          <a className="brand" href="#home" aria-label="Go to home section">
            <span className="brand-mark">DR</span>
            <span className="brand-text">Daniel Reddy Thota</span>
          </a>

          <nav className="main-nav" aria-label="Primary navigation">
            {profile.navigation.map((item) => {
              const Icon = navLabelIcons[item.label as keyof typeof navLabelIcons]

              return (
                <a
                  key={item.label}
                  href={item.href}
                  className={activeSection === item.href.slice(1) ? 'active' : ''}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {Icon ? <Icon size={15} aria-hidden="true" /> : null}
                  <span>{item.label}</span>
                </a>
              )
            })}
          </nav>

          <div className="nav-actions">
            <button
              type="button"
              className="theme-toggle"
              onClick={() => setTheme((current) => (current === 'dark' ? 'light' : 'dark'))}
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
              title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            >
              <span className="theme-icon" aria-hidden="true"><Moon size={19} strokeWidth={2.2} /></span>
            </button>
            <button
              type="button"
              className="menu-toggle"
              ref={menuTriggerRef}
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
              aria-haspopup="menu"
              aria-expanded={mobileMenuOpen}
              onClick={() => setMobileMenuOpen((open) => !open)}
            >
              <MoreHorizontal size={18} aria-hidden="true" />
            </button>
          </div>
        </div>

      </header>

      <nav className={`mobile-nav ${mobileMenuOpen ? 'open' : ''}`} aria-label="Mobile navigation" role="menu">
          {profile.navigation.map((item) => {
            const Icon = navLabelIcons[item.label as keyof typeof navLabelIcons]

            return (
              <a
                key={item.label}
                href={item.href}
                className={activeSection === item.href.slice(1) ? 'active' : ''}
                role="menuitem"
                onClick={() => {
                  setMobileMenuOpen(false)
                  menuTriggerRef.current?.focus()
                }}
              >
                {Icon ? <Icon size={15} aria-hidden="true" /> : null}
                <span>{item.label}</span>
              </a>
            )
          })}
      </nav>

      <main>
        <section className="hero section-pad" id="home">
          <div className="container hero-grid">
            <div className="hero-copy">
              <p className="eyebrow">
                <span className="eyebrow-dot" aria-hidden="true"><span /></span>
                Associate Professor · Water &amp; Environmental Engineering
              </p>

              <div className="hero-title-wrap">
                <p className="hero-kicker">Academic profile</p>
                <h1>Daniel Reddy Thota</h1>
              </div>

              <p className="supporting-line">Advancing water supply, environmental engineering and sustainable research.</p>

              <p className="location-strap">
                <MapPin size={16} aria-hidden="true" />
                Arba Minch · Ethiopia
              </p>

              <p className="hero-intro">Open to research collaboration, postgraduate supervision and academic partnerships.</p>

              <div className="hero-actions">
                <ResumeButton className="resume-button-hero" />
                <a className="button button-secondary" href="#experience">
                  <span>View Experience</span>
                  <ArrowRight size={16} aria-hidden="true" />
                </a>
                <a className="button button-ghost" href="#contact">
                  <span>Contact Me</span>
                  <ArrowUpRight size={16} aria-hidden="true" />
                </a>
              </div>

              <a className="hero-conversion-note" href="#contact" aria-label="Contact Dr. Daniel Reddy Thota about a professional enquiry">
                <Mail size={15} aria-hidden="true" />
                <span>Research collaboration, supervision and academic enquiries welcome.</span>
                <ArrowRight className="hero-conversion-arrow" size={14} aria-hidden="true" />
              </a>

              <p className="hiring-signal">
                <span aria-hidden="true" />
                Available for research collaboration and academic partnerships
              </p>

              <div className="hero-snapshot" aria-label="Academic snapshot">
                <span className="snapshot-heading">Academic snapshot</span>
                <div className="snapshot-item">
                  <span className="snapshot-label">
                    <BriefcaseBusiness size={13} aria-hidden="true" />
                    Role
                  </span>
                  <strong>Associate Professor</strong>
                </div>
                <div className="snapshot-item">
                  <span className="snapshot-label">
                    <GraduationCap size={13} aria-hidden="true" />
                    Education
                  </span>
                  <strong>PhD, Environmental Engineering</strong>
                </div>
                <div className="snapshot-item">
                  <span className="snapshot-label">
                    <Building2 size={13} aria-hidden="true" />
                    Sector
                  </span>
                  <strong>Higher Education / Research</strong>
                </div>
              </div>
            </div>

            <div className="hero-visual" aria-label="Academic profile visual">
              <div className="hero-profile-panel">
                <div className="portrait-stage">
                  <div className="orbital-system" aria-hidden="true">
                    <span className="orbital-ring orbital-ring-primary" />
                    <span className="orbital-ring orbital-ring-secondary"><span className="orbital-marker" /></span>
                    <span className="orbital-label orbital-label-top">WATER</span>
                    <span className="orbital-label orbital-label-side">RESEARCH</span>
                    <span className="orbital-label orbital-label-bottom">ENVIRONMENT</span>
                  </div>

                  <div className="portrait-image-frame">
                    <img
                      className="hero-portrait"
                      src={siteConfig.imageUrl}
                      alt="Dr. Daniel Reddy Thota — Associate Professor, Water and Environmental Engineering"
                      width="720"
                      height="900"
                      fetchPriority="high"
                      loading="eager"
                      decoding="async"
                      onError={(event) => {
                        const image = event.currentTarget
                        if (image.dataset.fallback === 'true') return
                        image.dataset.fallback = 'true'
                        image.src = '/portrait-placeholder.svg'
                      }}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="container">
            <div className="value-strip" aria-label="Academic values">
              {profile.values.map((value) => (
                <span key={value}>{value}</span>
              ))}
            </div>
          </div>
        </section>

        <section className="section-pad about-system" id="about">
          <div className="container about-architecture">
            <div className="about-intro">
              <p className="eyebrow">
                <span className="eyebrow-icon" aria-hidden="true"><UserRound size={14} /></span>
                01 / ABOUT
              </p>
              <h2>Advancing water and environmental research.</h2>

              <div className="about-copy">
                <p>
                  International academic and research professional in water supply, environmental engineering and environmental science. Experienced in university teaching, postgraduate and doctoral supervision, research leadership, curriculum development and international scholarly collaboration. Research focuses on water quality, groundwater and surface-water systems, climate resilience, wastewater treatment and pollutant transport.
                </p>
              </div>

            </div>

            <aside
              className="professional-panel"
              aria-label="Academic snapshot"
              onMouseMove={(event) => {
                const rect = event.currentTarget.getBoundingClientRect()
                const x = ((event.clientX - rect.left) / rect.width) * 100
                const y = ((event.clientY - rect.top) / rect.height) * 100
                event.currentTarget.style.setProperty('--pointer-x', `${x}%`)
                event.currentTarget.style.setProperty('--pointer-y', `${y}%`)
              }}
            >
              <div className="panel-header">ACADEMIC SNAPSHOT</div>

              <div className="profile-detail">
                <span className="detail-icon" aria-hidden="true"><GraduationCap size={15} /></span>
                <div>
                  <span className="detail-label">Education</span>
                  <strong>PhD, Environmental Engineering</strong>
                </div>
              </div>

              <div className="profile-detail">
                <span className="detail-icon" aria-hidden="true"><Calculator size={15} /></span>
                <div>
                  <span className="detail-label">Research Focus</span>
                  <strong>Water &amp; Environmental Engineering</strong>
                </div>
              </div>

              <div className="profile-detail">
                <span className="detail-icon" aria-hidden="true"><BriefcaseBusiness size={15} /></span>
                <div>
                  <span className="detail-label">Experience</span>
                  <strong>Associate Professor</strong>
                </div>
              </div>

              <div className="profile-detail">
                <span className="detail-icon" aria-hidden="true"><Building2 size={15} /></span>
                <div>
                  <span className="detail-label">Sector Exposure</span>
                  <strong>Higher Education / Research</strong>
                </div>
              </div>

              <div className="profile-detail">
                <span className="detail-icon" aria-hidden="true"><MapPin size={15} /></span>
                <div>
                  <span className="detail-label">Location</span>
                  <strong>{profile.location}</strong>
                </div>
              </div>
            </aside>
          </div>
        </section>

        <section className="section-pad experience-system" id="experience">
          <div className="container experience-shell">
            <div className="section-heading-wrap compact-head experience-heading">
              <p className="eyebrow">
                <span className="eyebrow-icon" aria-hidden="true"><BriefcaseBusiness size={14} /></span>
                02 / EXPERIENCE
              </p>
              <h2>Academic experience.</h2>
              <p className="experience-supporting">University teaching, research leadership and postgraduate supervision.</p>
            </div>

            <div className="experience-layout">
              <nav className="experience-rail" aria-label="Experience navigation">
                <div className="rail-item active">
                  <span className="rail-index">01</span>
                  <span className="rail-name">Arba Minch University</span>
                </div>
                <div className="rail-item">
                  <span className="rail-index">02</span>
                  <span className="rail-name">Ellenki Institutions</span>
                </div>
              </nav>

              <div className="experience-panel">
                <div className="experience-header">
                  <div className="experience-company-block">
                    <p className="experience-company">Arba Minch University, Ethiopia</p>
                    <h3>Associate Professor · PhD Programme Coordinator</h3>
                  </div>

                  <div className="experience-meta">
                    <span>2013 — Present</span>
                    <span>Faculty of Water Supply and Environmental Engineering</span>
                  </div>
                </div>

                <div className="experience-grid">
                  {experienceResponsibilityMatrix.map((item) => {
                    const Icon = item.icon

                    return (
                      <article key={item.step} className="responsibility-row">
                        <div className="responsibility-index">{item.step}</div>
                        <div className="responsibility-icon" aria-hidden="true">
                          <Icon size={15} />
                        </div>
                        <div className="responsibility-body">
                          <span className="responsibility-title">{item.title}</span>
                          <p>{item.description}</p>
                        </div>
                      </article>
                    )
                  })}
                </div>

              </div>
            </div>

            <div className="secondary-experience">
              <div className="secondary-card">
                <div className="secondary-label">02</div>
                <div className="secondary-body">
                  <p className="secondary-org">Ellenki Institute of Science and Technology, India</p>
                  <h3>Principal / Associate Professor</h3>
                  <div className="secondary-meta">
                    <span>2008 — 2013</span>
                    <span>Hyderabad, India</span>
                  </div>
                  <p className="secondary-description">
                    Held principal and associate professor roles in science and engineering education, leading academic administration, teaching and faculty coordination across the institution.
                  </p>
                  <div className="secondary-responsibilities">
                    <span className="secondary-subheading">Appointments</span>
                    <ul>
                      <li>Principal / Associate Professor, Ellenki Institute of Science and Technology (2009–2013).</li>
                      <li>Associate Professor, Ellenki College of Engineering and Technology (2008–2009).</li>
                      <li>Assistant Professor / Faculty Coordinator, Vignana Bharathi Institute of Technology (2007–2008).</li>
                      <li>Guest Professor, Jawaharlal Nehru Technological University (JNTU) (2004–2013).</li>
                      <li>Visiting Professor, University of Hyderabad, Osmania University and others (2009–2013).</li>
                      <li>Postdoctoral Fellow, Cloud Seeding for Drought Mitigation (Meghamadhanam–2007).</li>
                    </ul>
                  </div>
                  <div className="secondary-areas">
                    <span className="secondary-subheading">Core areas</span>
                    <div className="secondary-area-list">
                      <span>Academic Leadership</span>
                      <span>Teaching</span>
                      <span>Research</span>
                      <span>Curriculum Development</span>
                      <span>Faculty Coordination</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </section>

        <section className="section-pad capabilities-section" id="skills">
          <div className="container">
            <div className="section-heading-wrap compact-head capability-heading">
              <p className="eyebrow">
                <span className="eyebrow-icon" aria-hidden="true"><Layers3 size={14} /></span>
                03 / CAPABILITIES
              </p>
              <h2>Research &amp; academic capabilities.</h2>
              <p className="capability-supporting">Water and environmental engineering, research leadership, teaching, supervision and scholarly service.</p>
            </div>

            <div className="capability-architecture" aria-label="Academic capability groups">
              <div className="capability-dashboard">
                {capabilityCards.map((card, index) => {
                  const Icon = card.icon

                  return (
                    <article
                      key={card.id}
                      className={`capability-card ${index === 0 ? 'featured' : ''}`}
                      style={{ animationDelay: `${index * 140}ms` }}
                    >
                      <div className="capability-card-header">
                        <span className="capability-icon-wrap" aria-hidden="true">
                          <Icon size={20} />
                        </span>
                        <span className="capability-card-tag">{card.number} / {card.label}</span>
                      </div>

                      <h3>{card.title}</h3>
                      <p>{card.description}</p>

                      <div className={`capability-item-list ${card.id === 'teaching' ? 'two-column' : ''}`}>
                        {card.items.map((item) => {
                          const ItemIcon = item.icon

                          return (
                            <div key={item.label} className="capability-item">
                              <span className="capability-item-icon" aria-hidden="true">
                                <ItemIcon size={15} />
                              </span>
                              <span className="capability-item-label">{item.label}</span>
                            </div>
                          )
                        })}
                      </div>
                    </article>
                  )
                })}
              </div>
            </div>

            <p className="capability-footer">Capabilities built through university teaching, research leadership and international scholarly collaboration.</p>
          </div>
        </section>

        <section className="section-pad education-journey-section" id="education">
          <div className="container">
            <div className="section-heading-wrap compact-head education-heading">
              <p className="eyebrow">
                <span className="eyebrow-icon" aria-hidden="true"><GraduationCap size={14} /></span>
                04 / EDUCATION
              </p>
              <h2>Education</h2>
            </div>

            <div className="education-journey-wrap">
              <aside className="education-side-panel" aria-label="Academic journey overview">
                <span className="journey-kicker">Academic Journey</span>
                <div className="journey-count">
                  <strong>03</strong>
                  <span>Milestones</span>
                </div>
                <div className="journey-steps" aria-label="Education timeline steps">
                  <div className="journey-step">
                    <span>1999</span>
                    <i aria-hidden="true" />
                  </div>
                  <div className="journey-step">
                    <span>2003</span>
                    <i aria-hidden="true" />
                  </div>
                  <div className="journey-step">
                    <span>2007</span>
                    <i aria-hidden="true" />
                  </div>
                  <div className="journey-step">
                    <span>Now</span>
                    <i aria-hidden="true" />
                  </div>
                </div>
              </aside>

              <div className="education-journey" aria-label="Education timeline">
                {educationTimeline.map((item, index) => {
                  const Icon = item.icon
                  const isRightAligned = index % 2 === 1

                  return (
                    <article
                      key={item.institution}
                      className={`education-timeline-item ${isRightAligned ? 'is-right' : 'is-left'} ${item.featured ? 'is-featured' : ''}`}
                    >
                      <div className="timeline-node" aria-hidden="true">
                        <span>{String(item.id).padStart(2, '0')}</span>
                      </div>

                      <div className="education-card">
                        <div className="education-card-top">
                          <span className="education-icon" aria-hidden="true">
                            <Icon size={18} />
                          </span>
                        </div>

                        <h3>{item.institution}</h3>
                        <p className="education-qualification">{item.qualification}</p>
                        {item.period ? <span className="education-period">{item.period}</span> : null}
                      </div>
                    </article>
                  )
                })}
              </div>
            </div>

          </div>
        </section>

        <section className="section-pad focus-section" id="focus">
          <div className="container focus-summary">
            <div>
              <p className="eyebrow">
                <span className="eyebrow-icon" aria-hidden="true"><Target size={14} /></span>
                RESEARCH FOCUS
              </p>
              <h2>Research focus and contribution areas.</h2>
              <p className="focus-supporting">
                Water quality, groundwater and surface-water systems, climate resilience, wastewater treatment, pollutant transport, environmental monitoring and sustainable water access.
              </p>
            </div>
            <div className="focus-summary-list" aria-label="Research focus areas">
              {profile.focusAreas.map((area) => <span key={area}>{area}</span>)}
            </div>
          </div>
        </section>

        <section className="section-pad resume-section" id="resume" aria-labelledby="resume-heading">
          <div className="container">
            <div className="resume-card">
              <div className="resume-card-mark" aria-hidden="true">
                <FileText size={24} />
              </div>
              <div className="resume-card-copy">
                <p className="eyebrow"><span className="eyebrow-icon" aria-hidden="true"><FileText size={14} /></span> ACADEMIC PROFILE</p>
                <h2 id="resume-heading">Dr. Daniel Reddy Thota</h2>
                <p className="resume-card-title">Associate Professor · PhD Programme Coordinator</p>
                <p>Explore my academic background, research leadership, teaching and supervision, publications, editorial service and scholarly collaboration.</p>
              </div>
              <div className="resume-card-action">
                <ResumeButton showExternalLabel />
                <span className="resume-card-note">Opens ORCID profile in a new tab</span>
              </div>
            </div>
          </div>
        </section>

        <section className="section-pad future-architecture-section" aria-labelledby="future-work-heading">
          <div className="container future-work">
            <div className="future-intro">
              <p className="eyebrow">
                <span className="eyebrow-icon" aria-hidden="true"><Layers3 size={14} /></span>
                SCHOLARSHIP &amp; PUBLICATIONS
              </p>
              <h2 id="future-work-heading">Research and scholarly output.</h2>
              <p>
                33 journal articles and numerous international conference papers across water quality, wastewater treatment, climate resilience and environmental monitoring.
              </p>
            </div>

            <div className="future-category-list" aria-label="Scholarship and publication categories">
              {['Journal Articles', 'Conference Papers', 'Research Projects', 'Curriculum Development', 'Editorial Service', 'Peer Review'].map((category, index) => (
                <span key={category} className="future-category">
                  <span>{String(index + 1).padStart(2, '0')}</span>
                  {category}
                </span>
              ))}
            </div>
          </div>
        </section>

        <section className="section-pad contact-section" id="contact">
          <div className="container contact-grid">
            <div className="contact-copy">
              <p className="eyebrow">
                <span className="eyebrow-icon" aria-hidden="true"><Send size={14} /></span>
                GET IN TOUCH
              </p>
              <h2>Let&apos;s connect.</h2>
              <p>
                Have a question about research, teaching, supervision or academic collaboration? I&apos;d be glad to hear from you.
              </p>
              <p className="contact-availability">
                <span aria-hidden="true" /> Available for research and academic enquiries
              </p>

              <div className="contact-list">
                <a href={`mailto:${profile.email}`} aria-label="Email Dr. Daniel Reddy Thota">
                  <Mail size={16} aria-hidden="true" />
                  <span>Email · {profile.email}</span>
                </a>
                <a href={`tel:${profile.phone}`} aria-label="Call Dr. Daniel Reddy Thota">
                  <Phone size={16} aria-hidden="true" />
                  <span>Phone · +251 936 648 143</span>
                </a>
                <span aria-label="Location of Dr. Daniel Reddy Thota">
                  <MapPin size={16} aria-hidden="true" />
                  <span>Location · Arba Minch · Ethiopia</span>
                </span>
                <a href="https://orcid.org/0000-0001-6701-0551" target="_blank" rel="noopener noreferrer" aria-label="View Dr. Daniel Reddy Thota on ORCID">
                  <BadgeCheck size={16} aria-hidden="true" />
                  <span>ORCID · {profile.orcid}</span>
                </a>
              </div>

              <div className="contact-actions" aria-label="Direct contact actions">
                <a className="button button-secondary contact-email-button" href={`mailto:${profile.email}`}>
                  <Mail size={16} aria-hidden="true" />
                  <span>Email Directly</span>
                  <ArrowUpRight size={15} aria-hidden="true" />
                </a>
              </div>

              {profile.socialLinks.length > 0 && (
                <div className="social-links" aria-label="Social links">
                  {profile.socialLinks
                    .filter((link) => link.enabled)
                    .map((link) => (
                      <a
                        key={link.label}
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="social-link"
                        aria-label={link.ariaLabel || `Visit ${link.label}`}
                      >
                        <span className="social-icon" aria-hidden="true">
                          <ArrowUpRight size={16} />
                        </span>
                        <span>{link.label} · Professional Profile</span>
                        <ArrowUpRight size={14} aria-hidden="true" />
                      </a>
                    ))}
                </div>
              )}
            </div>

            <form className="contact-form" onSubmit={handleSubmit} noValidate aria-label="Academic enquiry form">
              <div className="contact-form-header">
                <div>
                  <span className="contact-form-kicker">MESSAGE CENTER</span>
                  <strong>Start a conversation</strong>
                  <small>Share the research, teaching or collaboration opportunity you would like to discuss.</small>
                </div>
                <span className="contact-form-status"><span aria-hidden="true" /> AVAILABLE</span>
              </div>

              <div className="field-row">
                <label htmlFor="name">Name</label>
                <input
                  id="name"
                  name="name"
                  autoComplete="name"
                  placeholder="Your full name"
                  required
                  value={form.name}
                  onChange={(event) => handleChange('name', event.target.value)}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? 'name-error' : undefined}
                />
                {errors.name && <span id="name-error" className="field-error">{errors.name}</span>}
              </div>

              <div className="field-row">
                <label htmlFor="email">Email</label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                  required
                  value={form.email}
                  onChange={(event) => handleChange('email', event.target.value)}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? 'email-error' : undefined}
                />
                {errors.email && <span id="email-error" className="field-error">{errors.email}</span>}
              </div>

              <div className="field-row">
                <label htmlFor="phone">Phone</label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  placeholder="Your phone number"
                  required
                  value={form.phone}
                  onChange={(event) => handleChange('phone', event.target.value)}
                  aria-invalid={Boolean(errors.phone)}
                  aria-describedby={errors.phone ? 'phone-error' : undefined}
                />
                {errors.phone && <span id="phone-error" className="field-error">{errors.phone}</span>}
              </div>

              <div className="field-row">
                <label htmlFor="subject">Subject</label>
                <input
                  id="subject"
                  name="subject"
                  placeholder="How can I help?"
                  required
                  value={form.subject}
                  onChange={(event) => handleChange('subject', event.target.value)}
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={errors.subject ? 'subject-error' : undefined}
                />
                {errors.subject && <span id="subject-error" className="field-error">{errors.subject}</span>}
              </div>

              <div className="field-row">
                <label htmlFor="message">Message</label>
                <textarea
                  id="message"
                  name="message"
                  placeholder="Tell me a little about the research, teaching or collaboration opportunity..."
                  required
                  value={form.message}
                  onChange={(event) => handleChange('message', event.target.value)}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'message-error' : undefined}
                />
                {errors.message && <span id="message-error" className="field-error">{errors.message}</span>}
              </div>

              <button className="button button-primary form-button" type="submit" disabled={status === 'loading'}>
                {status === 'loading' ? 'Sending...' : 'Send Message'}
                <Send size={16} aria-hidden="true" />
              </button>

              {formNotice && (
                <div className={`form-notice form-notice-${status}`} role={status === 'error' ? 'alert' : 'status'} aria-live="polite">
                  <span>{formNotice}</span>
                  {status === 'success' && <CircleCheck className="form-success-icon" size={19} strokeWidth={2.2} aria-hidden="true" />}
                </div>
              )}
            </form>
          </div>
        </section>

        <section className="section-pad language-section" aria-labelledby="languages-heading">
          <div className="container">
            <div className="section-heading-wrap compact-head language-heading">
              <p className="eyebrow">
                <span className="eyebrow-icon" aria-hidden="true"><Languages size={14} /></span>
                LANGUAGES
              </p>
              <h2 id="languages-heading">Languages</h2>
              <div className="section-divider" aria-hidden="true" />
            </div>

            <div className="language-grid" aria-label="Language communication profile">
              {profile.languages.map((item) => {
                return (
                  <article key={item.language} className="language-card">
                    <div className="language-badge" aria-label={`${item.language} abbreviation`}>{item.code}</div>
                    <h3>{item.language}</h3>
                    <p className="language-status">
                      <span className="status-dot" aria-hidden="true" />
                      {item.proficiency}
                    </p>
                  </article>
                )
              })}
            </div>

            <div className="language-summary" aria-label="Language count">
              <span>04</span>
              <span>LANGUAGES</span>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container footer-shell">
          <div className="footer-top">
            <div className="footer-brand" aria-label="Academic identity">
              <div>
                <p className="footer-name">Dr. Daniel Reddy Thota</p>
                <p className="footer-title">Associate Professor · Water &amp; Environmental Engineering</p>
              </div>
            </div>

            <div className="footer-contact" aria-label="Contact and location">
              <div className="footer-meta-item">
                <MapPin size={16} aria-hidden="true" />
                <span aria-label="Location: Arba Minch, Ethiopia">Arba Minch, Ethiopia</span>
              </div>

              {profile.socialLinks.length > 0 && (
                <a
                  href={profile.socialLinks[0].url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-social-link"
                  aria-label={profile.socialLinks[0].ariaLabel || 'Visit Dr. Daniel Reddy Thota'}
                >
                  <span className="footer-social-icon" aria-hidden="true">
                    <FacebookGlyph size={14} />
                  </span>
                  <span>Facebook</span>
                  <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              )}
            </div>
          </div>

          <div className="footer-divider" aria-hidden="true" />

          <div className="footer-bottom">
            <span>© {new Date().getFullYear()} Dr. Daniel Reddy Thota. All rights reserved.</span>
            <div className="developer-attribution" aria-label="Website developer attribution">
              <span>Designed &amp; developed by </span>
              <a
                href="https://www.kueiyiee.tech/"
                target="_blank"
                rel="noopener noreferrer"
                title="Kuei Poch Kuei — Full-Stack Developer"
                aria-label="Visit Kuei Poch Kuei's professional website"
              >
                Kuei Poch Kuei
              </a>
              <small>Computer Science Student · Full-Stack Developer</small>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App
