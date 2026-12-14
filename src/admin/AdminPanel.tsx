import { useState, type ChangeEvent, type FormEvent } from 'react'
import {
  Lock,
  LayoutGrid,
  Wrench,
  Sparkles,
  User,
  Briefcase,
  FolderGit2,
  X,
  Plus,
  ArrowUp,
  ArrowDown,
  Copy,
  Pencil,
  Trash2,
  Save,
  Upload,
  Download,
  RotateCcw,
  LogOut,
  Check,
  Eye,
  EyeOff,
} from 'lucide-react'
import type { SiteData, ProjectItem, WipBuild, ServiceTrack, TestimonialItem } from '../data/siteData'

interface AdminPanelProps {
  data: SiteData
  onSave: (next: SiteData) => void
  onReset: () => void
  onExit: () => void
}

const ADMIN_PASS = import.meta.env.VITE_ADMIN_PASSWORD || 'drayco-admin'
const SESSION_KEY = 'drayco_admin_authed'

type Tab = 'projects' | 'wip' | 'hero' | 'about' | 'services' | 'backup'

function readImageAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => resolve(String(reader.result || ''))
    reader.onerror = () => reject(new Error('Failed to read image'))
    reader.readAsDataURL(file)
  })
}

export default function AdminPanel({ data, onSave, onReset, onExit }: AdminPanelProps) {
  const [authed, setAuthed] = useState<boolean>(() => sessionStorage.getItem(SESSION_KEY) === 'true')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [authError, setAuthError] = useState('')

  const [draft, setDraft] = useState<SiteData>(data)
  const [tab, setTab] = useState<Tab>('projects')
  const [savedNotice, setSavedNotice] = useState(false)
  const [editingProjectId, setEditingProjectId] = useState<string | null>(null)

  // WIP form state
  const [wipTitle, setWipTitle] = useState('')
  const [wipDesc, setWipDesc] = useState('')
  const [wipMilestone, setWipMilestone] = useState('')
  const [wipTech, setWipTech] = useState('React, TypeScript')
  const [wipGithub, setWipGithub] = useState('')
  const [wipProgress, setWipProgress] = useState(50)

  // Service form state
  const [svcTitle, setSvcTitle] = useState('')
  const [svcAudience, setSvcAudience] = useState('')
  const [svcTimeline, setSvcTimeline] = useState('2-4 Weeks')
  const [svcDesc, setSvcDesc] = useState('')

  // Testimonial form state
  const [tQuote, setTQuote] = useState('')
  const [tAuthor, setTAuthor] = useState('')
  const [tRole, setTRole] = useState('')
  const [tCompany, setTCompany] = useState('')
  const [tOutcome, setTOutcome] = useState('')

  const commit = (next: SiteData) => {
    setDraft(next)
    onSave(next)
    setSavedNotice(true)
    setTimeout(() => setSavedNotice(false), 1800)
  }

  const handleLogin = (e: FormEvent) => {
    e.preventDefault()
    if (password === ADMIN_PASS) {
      sessionStorage.setItem(SESSION_KEY, 'true')
      setAuthed(true)
      setAuthError('')
      setPassword('')
    } else {
      setAuthError('Incorrect password.')
    }
  }

  const handleLogout = () => {
    sessionStorage.removeItem(SESSION_KEY)
    setAuthed(false)
  }

  // Project actions
  const addProject = () => {
    const newProject: ProjectItem = {
      id: `project-${Date.now()}`,
      title: 'New Project',
      category: 'Web Apps',
      description: 'Describe what this project builds and solves.',
      tags: ['react', 'typescript'],
      iconName: 'Code',
      github: 'https://github.com/Dami-drayco/',
      color: 'bg-amber-50',
      image: '',
      screenshots: [],
    }
    const next = { ...draft, projects: [newProject, ...draft.projects] }
    commit(next)
    setEditingProjectId(newProject.id)
  }

  const moveProject = (index: number, dir: -1 | 1) => {
    const target = index + dir
    if (target < 0 || target >= draft.projects.length) return
    const copy = [...draft.projects]
    const [item] = copy.splice(index, 1)
    copy.splice(target, 0, item)
    commit({ ...draft, projects: copy })
  }

  const duplicateProject = (project: ProjectItem) => {
    const copy: ProjectItem = {
      ...project,
      id: `project-${Date.now()}`,
      title: `${project.title} (Copy)`,
    }
    commit({ ...draft, projects: [copy, ...draft.projects] })
  }

  const deleteProject = (id: string) => {
    commit({ ...draft, projects: draft.projects.filter((p) => p.id !== id) })
    if (editingProjectId === id) setEditingProjectId(null)
  }

  const updateProject = (id: string, patch: Partial<ProjectItem>) => {
    setDraft((prev) => ({
      ...prev,
      projects: prev.projects.map((p) => (p.id === id ? { ...p, ...patch } : p)),
    }))
  }

  const handleProjectImage = async (id: string, e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    const url = await readImageAsDataUrl(file)
    updateProject(id, { image: url })
  }

  // WIP actions
  const addWipBuild = () => {
    if (!wipTitle.trim()) return
    const item: WipBuild = {
      id: `wip-${Date.now()}`,
      title: wipTitle.trim(),
      description: wipDesc.trim() || 'Active build in progress.',
      milestone: wipMilestone.trim() || 'In development',
      tech: wipTech.split(',').map((s) => s.trim()).filter(Boolean),
      github: wipGithub.trim() || undefined,
      progress: wipProgress,
    }
    commit({ ...draft, wipBuilds: [item, ...draft.wipBuilds] })
    setWipTitle('')
    setWipDesc('')
    setWipMilestone('')
    setWipGithub('')
    setWipProgress(50)
  }

  // Service & Testimonial actions
  const addService = () => {
    if (!svcTitle.trim()) return
    const item: ServiceTrack = {
      id: `svc-${Date.now()}`,
      title: svcTitle.trim(),
      audience: svcAudience.trim() || 'Startups & Teams',
      timeline: svcTimeline.trim() || '2-4 Weeks',
      description: svcDesc.trim() || '',
    }
    commit({ ...draft, services: [...draft.services, item] })
    setSvcTitle('')
    setSvcAudience('')
    setSvcDesc('')
  }

  const addTestimonial = () => {
    if (!tQuote.trim() || !tAuthor.trim()) return
    const item: TestimonialItem = {
      id: `test-${Date.now()}`,
      quote: tQuote.trim(),
      author: tAuthor.trim(),
      role: tRole.trim(),
      company: tCompany.trim(),
      outcome: tOutcome.trim(),
    }
    commit({ ...draft, testimonials: [...draft.testimonials, item] })
    setTQuote('')
    setTAuthor('')
    setTRole('')
    setTCompany('')
    setTOutcome('')
  }

  // Backup actions
  const exportJson = () => {
    const blob = new Blob([JSON.stringify(draft, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'drayco-portfolio-backup.json'
    a.click()
    URL.revokeObjectURL(url)
  }

  const importJson = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    try {
      const text = await file.text()
      const parsed = JSON.parse(text) as SiteData
      commit(parsed)
    } catch {
      // ignore invalid JSON
    }
  }

  if (!authed) {
    return (
      <div className="min-h-screen bg-black/50 backdrop-blur-sm flex items-center justify-center px-4">
        <div className="w-full max-w-md bg-white rounded-3xl border border-black/10 shadow-xl p-8">
          <div className="w-12 h-12 rounded-2xl bg-[#111111] text-white flex items-center justify-center mb-5">
            <Lock size={20} />
          </div>
          <h1 className="text-2xl font-bold mb-1">Portfolio Admin Panel</h1>
          <p className="text-sm text-gray-500 mb-6">Enter your admin password to unlock.</p>
          <form onSubmit={handleLogin} className="space-y-4">
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Admin password"
                className="w-full px-4 py-3 pr-11 rounded-xl border border-black/15 bg-[#f7f5f0]/50 focus:outline-none focus:ring-2 focus:ring-[#111111]"
                autoFocus
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-gray-500 hover:text-[#111111] cursor-pointer"
                aria-label={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
            {authError && <p className="text-sm text-red-600">{authError}</p>}
            <div className="flex gap-3">
              <button
                type="submit"
                className="flex-1 py-3 bg-[#111111] text-white rounded-xl font-medium hover:bg-black/90 cursor-pointer"
              >
                Unlock
              </button>
              <button
                type="button"
                onClick={onExit}
                className="px-4 py-3 bg-black/5 rounded-xl font-medium hover:bg-black/10 cursor-pointer"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      </div>
    )
  }

  const navItems: { id: Tab; label: string; icon: typeof LayoutGrid }[] = [
    { id: 'projects', label: 'Projects & Media', icon: LayoutGrid },
    { id: 'wip', label: 'In Progress (WIP)', icon: Wrench },
    { id: 'hero', label: 'Hero & Brand', icon: Sparkles },
    { id: 'about', label: 'About & Skills', icon: User },
    { id: 'services', label: 'Services & Proof', icon: Briefcase },
    { id: 'backup', label: 'Backup & Reset', icon: FolderGit2 },
  ]

  const editingProject = draft.projects.find((p) => p.id === editingProjectId) || null

  return (
    <div className="min-h-screen bg-black/45 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6">
      <div className="w-full max-w-6xl bg-[#faf8f4] text-[#111111] rounded-3xl shadow-2xl border border-black/10 overflow-hidden flex flex-col max-h-[92vh]">
        {/* Top Header */}
        <div className="bg-white px-6 py-4 border-b border-black/10 flex items-center justify-between gap-4">
          <div>
            <h1 className="text-xl font-bold leading-tight">Portfolio Admin Panel</h1>
            <p className="text-xs text-gray-500">
              Manage projects, upload videos &amp; screenshots, edit About, Skills, Services, and Hero.
            </p>
          </div>
          <div className="flex items-center gap-2">
            {savedNotice && (
              <span className="inline-flex items-center gap-1 text-xs font-medium text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-lg">
                <Check size={14} /> Saved
              </span>
            )}
            <button
              onClick={handleLogout}
              className="p-2 rounded-xl border border-black/10 hover:bg-black/5 text-gray-600 cursor-pointer"
              title="Lock Admin"
            >
              <LogOut size={16} />
            </button>
            <button
              onClick={onExit}
              className="p-2 rounded-xl border border-black/10 hover:bg-black/5 cursor-pointer"
              title="Close Admin Panel"
            >
              <X size={18} />
            </button>
          </div>
        </div>

        {/* Body: Sidebar + Content */}
        <div className="flex flex-1 min-h-0 flex-col md:flex-row">
          <aside className="w-full md:w-60 bg-white border-b md:border-b-0 md:border-r border-black/10 p-3 space-y-1 shrink-0">
            {navItems.map((item) => {
              const Icon = item.icon
              const active = tab === item.id
              return (
                <button
                  key={item.id}
                  onClick={() => setTab(item.id)}
                  className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors cursor-pointer ${
                    active ? 'bg-[#111111] text-white' : 'text-gray-700 hover:bg-black/5'
                  }`}
                >
                  <Icon size={16} />
                  {item.label}
                </button>
              )
            })}
          </aside>

          <main className="flex-1 overflow-y-auto p-5 sm:p-7 space-y-6">
            {/* PROJECTS & MEDIA */}
            {tab === 'projects' && (
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h2 className="text-xl font-bold">Projects ({draft.projects.length})</h2>
                    <p className="text-xs text-gray-500">
                      Add new builds, reorder cards, or attach video demos and screenshots.
                    </p>
                  </div>
                  <button
                    onClick={addProject}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#111111] text-white text-sm font-medium hover:bg-black/90 cursor-pointer"
                  >
                    <Plus size={16} /> Add Project
                  </button>
                </div>

                {editingProject && (
                  <div className="bg-white rounded-2xl border border-black/15 p-5 space-y-4">
                    <div className="flex items-center justify-between">
                      <h3 className="font-bold">Editing: {editingProject.title}</h3>
                      <div className="flex gap-2">
                        <button
                          onClick={() => {
                            commit(draft)
                            setEditingProjectId(null)
                          }}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#111111] text-white text-xs font-medium cursor-pointer"
                        >
                          <Save size={14} /> Save Project
                        </button>
                        <button
                          onClick={() => setEditingProjectId(null)}
                          className="px-3 py-1.5 rounded-xl bg-black/5 text-xs font-medium cursor-pointer"
                        >
                          Done
                        </button>
                      </div>
                    </div>
                    <div className="grid sm:grid-cols-2 gap-3">
                      <input
                        value={editingProject.title}
                        onChange={(e) => updateProject(editingProject.id, { title: e.target.value })}
                        placeholder="Project title"
                        className="px-3 py-2 rounded-xl border border-black/15 bg-[#faf8f4] text-sm"
                      />
                      <input
                        value={editingProject.category || ''}
                        onChange={(e) => updateProject(editingProject.id, { category: e.target.value })}
                        placeholder="Category (e.g. Web Apps)"
                        className="px-3 py-2 rounded-xl border border-black/15 bg-[#faf8f4] text-sm"
                      />
                      <input
                        value={editingProject.github}
                        onChange={(e) => updateProject(editingProject.id, { github: e.target.value })}
                        placeholder="GitHub / Live URL"
                        className="px-3 py-2 rounded-xl border border-black/15 bg-[#faf8f4] text-sm"
                      />
                      <input
                        value={editingProject.tags.join(', ')}
                        onChange={(e) =>
                          updateProject(editingProject.id, {
                            tags: e.target.value.split(',').map((s) => s.trim()).filter(Boolean),
                          })
                        }
                        placeholder="Tags (comma separated)"
                        className="px-3 py-2 rounded-xl border border-black/15 bg-[#faf8f4] text-sm"
                      />
                    </div>
                    <textarea
                      rows={2}
                      value={editingProject.description}
                      onChange={(e) => updateProject(editingProject.id, { description: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl border border-black/15 bg-[#faf8f4] text-sm"
                    />
                    <div className="flex flex-wrap items-center gap-3">
                      <label className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-black/5 hover:bg-black/10 text-xs font-medium cursor-pointer">
                        <Upload size={14} /> Upload Screenshot
                        <input
                          type="file"
                          accept="image/*"
                          onChange={(e) => handleProjectImage(editingProject.id, e)}
                          className="hidden"
                        />
                      </label>
                      <input
                        value={editingProject.image || ''}
                        onChange={(e) => updateProject(editingProject.id, { image: e.target.value })}
                        placeholder="Or paste image URL..."
                        className="flex-1 min-w-[200px] px-3 py-2 rounded-xl border border-black/15 bg-[#faf8f4] text-xs"
                      />
                    </div>
                    {editingProject.image && (
                      <img
                        src={editingProject.image}
                        alt={editingProject.title}
                        className="h-32 rounded-xl object-cover border border-black/10"
                      />
                    )}
                  </div>
                )}

                <div className="space-y-3">
                  {draft.projects.map((project, index) => (
                    <div
                      key={project.id}
                      className="bg-white rounded-2xl border border-black/10 px-5 py-4 flex flex-wrap items-center justify-between gap-4"
                    >
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-sm">{project.title}</span>
                          {project.category && (
                            <span className="text-xs text-gray-500">· {project.category}</span>
                          )}
                        </div>
                        <p className="text-xs text-gray-500 truncate mt-1">
                          {project.image ? '1 screenshot' : '0 screenshots'} · {project.tags.join(', ')}
                        </p>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <button
                          onClick={() => moveProject(index, -1)}
                          className="p-2 rounded-lg border border-black/10 hover:bg-black/5 cursor-pointer"
                          title="Move up"
                        >
                          <ArrowUp size={14} />
                        </button>
                        <button
                          onClick={() => moveProject(index, 1)}
                          className="p-2 rounded-lg border border-black/10 hover:bg-black/5 cursor-pointer"
                          title="Move down"
                        >
                          <ArrowDown size={14} />
                        </button>
                        <button
                          onClick={() => duplicateProject(project)}
                          className="p-2 rounded-lg border border-black/10 hover:bg-black/5 cursor-pointer"
                          title="Duplicate"
                        >
                          <Copy size={14} />
                        </button>
                        <button
                          onClick={() => setEditingProjectId(project.id)}
                          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-black/10 hover:bg-black/5 text-xs font-medium cursor-pointer"
                        >
                          <Pencil size={13} /> Edit
                        </button>
                        <button
                          onClick={() => deleteProject(project.id)}
                          className="p-2 rounded-lg border border-red-200 text-red-600 hover:bg-red-50 cursor-pointer"
                          title="Delete"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* IN PROGRESS (WIP) */}
            {tab === 'wip' && (
              <div className="space-y-5">
                <h2 className="text-xl font-bold">Works in Progress ({draft.wipBuilds.length})</h2>
                <div className="bg-white rounded-2xl border border-black/10 p-5 space-y-3">
                  <h3 className="text-sm font-bold">Add New Active Build</h3>
                  <div className="flex flex-wrap items-center gap-4">
                    <input
                      value={wipTitle}
                      onChange={(e) => setWipTitle(e.target.value)}
                      placeholder="Build title..."
                      className="flex-1 min-w-[220px] px-3 py-2 rounded-xl border border-black/10 bg-[#faf8f4] text-sm"
                    />
                    <div className="flex items-center gap-2 min-w-[180px]">
                      <input
                        type="range"
                        min={0}
                        max={100}
                        value={wipProgress}
                        onChange={(e) => setWipProgress(Number(e.target.value))}
                        className="w-32 accent-blue-600"
                      />
                      <span className="text-xs font-medium w-9">{wipProgress}%</span>
                    </div>
                  </div>
                  <input
                    value={wipDesc}
                    onChange={(e) => setWipDesc(e.target.value)}
                    placeholder="What are you building?"
                    className="w-full px-3 py-2 rounded-xl border border-black/10 bg-[#faf8f4] text-sm"
                  />
                  <div className="grid sm:grid-cols-3 gap-3">
                    <input
                      value={wipMilestone}
                      onChange={(e) => setWipMilestone(e.target.value)}
                      placeholder="Current milestone..."
                      className="px-3 py-2 rounded-xl border border-black/10 bg-[#faf8f4] text-sm"
                    />
                    <input
                      value={wipTech}
                      onChange={(e) => setWipTech(e.target.value)}
                      placeholder="React, TypeScript"
                      className="px-3 py-2 rounded-xl border border-black/10 bg-[#faf8f4] text-sm"
                    />
                    <input
                      value={wipGithub}
                      onChange={(e) => setWipGithub(e.target.value)}
                      placeholder="GitHub URL (optional)"
                      className="px-3 py-2 rounded-xl border border-black/10 bg-[#faf8f4] text-sm"
                    />
                  </div>
                  <button
                    onClick={addWipBuild}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#111111] text-white text-sm font-medium cursor-pointer"
                  >
                    <Plus size={15} /> Add Build
                  </button>
                </div>

                <div className="space-y-3">
                  {draft.wipBuilds.map((item) => (
                    <div
                      key={item.id}
                      className="bg-white rounded-2xl border border-black/10 px-5 py-4 flex items-center justify-between gap-4"
                    >
                      <div className="min-w-0 flex-1">
                        <p className="font-bold text-sm">{item.title}</p>
                        <p className="text-xs text-gray-500 truncate">{item.description}</p>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="w-24 h-2 bg-black/10 rounded-full overflow-hidden">
                          <div className="h-full bg-blue-600" style={{ width: `${item.progress}%` }} />
                        </div>
                        <span className="text-xs font-medium w-8">{item.progress}%</span>
                        <button
                          onClick={() =>
                            commit({
                              ...draft,
                              wipBuilds: draft.wipBuilds.filter((b) => b.id !== item.id),
                            })
                          }
                          className="p-2 rounded-lg text-red-600 hover:bg-red-50 cursor-pointer"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* HERO & BRAND */}
            {tab === 'hero' && (
              <div className="space-y-5">
                <h2 className="text-xl font-bold">Hero, Brand &amp; CTA Section</h2>
                <div className="grid sm:grid-cols-3 gap-3">
                  <label className="block">
                    <span className="text-xs text-gray-500">Header Wordmark</span>
                    <input
                      value={draft.hero.wordmark}
                      onChange={(e) => setDraft({ ...draft, hero: { ...draft.hero, wordmark: e.target.value } })}
                      className="mt-1 w-full px-3 py-2 rounded-xl border border-black/10 bg-white text-sm"
                    />
                  </label>
                  <label className="block">
                    <span className="text-xs text-gray-500">Full Name</span>
                    <input
                      value={draft.hero.fullName}
                      onChange={(e) => setDraft({ ...draft, hero: { ...draft.hero, fullName: e.target.value } })}
                      className="mt-1 w-full px-3 py-2 rounded-xl border border-black/10 bg-white text-sm"
                    />
                  </label>
                  <label className="block">
                    <span className="text-xs text-gray-500">Role Title</span>
                    <input
                      value={draft.hero.roleTitle}
                      onChange={(e) => setDraft({ ...draft, hero: { ...draft.hero, roleTitle: e.target.value } })}
                      className="mt-1 w-full px-3 py-2 rounded-xl border border-black/10 bg-white text-sm"
                    />
                  </label>
                  <label className="block">
                    <span className="text-xs text-gray-500">Availability Kicker</span>
                    <input
                      value={draft.hero.badge}
                      onChange={(e) => setDraft({ ...draft, hero: { ...draft.hero, badge: e.target.value } })}
                      className="mt-1 w-full px-3 py-2 rounded-xl border border-black/10 bg-white text-sm"
                    />
                  </label>
                  <label className="block">
                    <span className="text-xs text-gray-500">Contact Email</span>
                    <input
                      value={draft.contact.email}
                      onChange={(e) => setDraft({ ...draft, contact: { ...draft.contact, email: e.target.value } })}
                      className="mt-1 w-full px-3 py-2 rounded-xl border border-black/10 bg-white text-sm"
                    />
                  </label>
                  <label className="block">
                    <span className="text-xs text-gray-500">GitHub URL</span>
                    <input
                      value={draft.contact.github}
                      onChange={(e) => setDraft({ ...draft, contact: { ...draft.contact, github: e.target.value } })}
                      className="mt-1 w-full px-3 py-2 rounded-xl border border-black/10 bg-white text-sm"
                    />
                  </label>
                </div>

                <label className="block">
                  <span className="text-xs text-gray-500">Hero Subheadline</span>
                  <textarea
                    rows={2}
                    value={draft.hero.subtitle}
                    onChange={(e) => setDraft({ ...draft, hero: { ...draft.hero, subtitle: e.target.value } })}
                    className="mt-1 w-full px-3 py-2 rounded-xl border border-black/10 bg-white text-sm"
                  />
                </label>

                <div className="bg-white rounded-2xl border border-black/10 p-4 space-y-3">
                  <p className="text-xs font-bold">Hero Overview Card (Right Side)</p>
                  <div className="grid sm:grid-cols-2 gap-3">
                    <input
                      value={draft.hero.currentlyBuilding}
                      onChange={(e) =>
                        setDraft({ ...draft, hero: { ...draft.hero, currentlyBuilding: e.target.value } })
                      }
                      className="px-3 py-2 rounded-xl border border-black/10 bg-[#faf8f4] text-sm"
                    />
                    <input
                      value={draft.hero.projectCountLabel}
                      onChange={(e) =>
                        setDraft({ ...draft, hero: { ...draft.hero, projectCountLabel: e.target.value } })
                      }
                      className="px-3 py-2 rounded-xl border border-black/10 bg-[#faf8f4] text-sm"
                    />
                  </div>
                  <input
                    value={draft.hero.techStack.join(', ')}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        hero: {
                          ...draft.hero,
                          techStack: e.target.value.split(',').map((s) => s.trim()).filter(Boolean),
                        },
                      })
                    }
                    placeholder="Tech I work with (comma separated)"
                    className="w-full px-3 py-2 rounded-xl border border-black/10 bg-[#faf8f4] text-sm"
                  />
                </div>

                <div className="flex justify-end">
                  <button
                    onClick={() => commit(draft)}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#111111] text-white text-sm font-medium cursor-pointer"
                  >
                    <Save size={15} /> Save Hero &amp; Brand
                  </button>
                </div>
              </div>
            )}

            {/* ABOUT & SKILLS */}
            {tab === 'about' && (
              <div className="space-y-5">
                <div className="flex items-center justify-between">
                  <h2 className="text-xl font-bold">About Me &amp; Skill Groups</h2>
                  <button
                    onClick={() => commit(draft)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#111111] text-white text-sm font-medium cursor-pointer"
                  >
                    <Save size={15} /> Save Changes
                  </button>
                </div>

                <div className="bg-white rounded-2xl border border-black/10 p-5 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-bold">About Paragraphs</span>
                    <button
                      onClick={() =>
                        setDraft({
                          ...draft,
                          about: { ...draft.about, paragraphs: [...draft.about.paragraphs, ''] },
                        })
                      }
                      className="text-xs font-medium text-blue-600 cursor-pointer"
                    >
                      + Add Paragraph
                    </button>
                  </div>
                  {draft.about.paragraphs.map((p, idx) => (
                    <div key={idx} className="flex gap-2 items-start">
                      <textarea
                        rows={2}
                        value={p}
                        onChange={(e) => {
                          const next = [...draft.about.paragraphs]
                          next[idx] = e.target.value
                          setDraft({
                            ...draft,
                            about: {
                              ...draft.about,
                              paragraphs: next,
                              bio1: next[0] || '',
                              bio2: next[1] || '',
                            },
                          })
                        }}
                        className="flex-1 px-3 py-2 rounded-xl border border-black/10 bg-[#faf8f4] text-sm"
                      />
                      <button
                        onClick={() => {
                          const next = draft.about.paragraphs.filter((_, i) => i !== idx)
                          setDraft({ ...draft, about: { ...draft.about, paragraphs: next } })
                        }}
                        className="p-2 text-red-600 hover:bg-red-50 rounded-lg cursor-pointer"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  ))}
                </div>

                <div className="bg-white rounded-2xl border border-black/10 p-5 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-bold">Skill Cards (Right Column)</span>
                    <button
                      onClick={() =>
                        setDraft({
                          ...draft,
                          about: {
                            ...draft.about,
                            skillGroups: [
                              ...draft.about.skillGroups,
                              { id: `sg-${Date.now()}`, category: 'New Category', items: [] },
                            ],
                          },
                        })
                      }
                      className="text-xs font-medium text-blue-600 cursor-pointer"
                    >
                      + Add Skill Card
                    </button>
                  </div>
                  {draft.about.skillGroups.map((sg) => (
                    <div key={sg.id} className="p-3 rounded-xl border border-black/10 bg-[#faf8f4] space-y-2">
                      <div className="flex items-center gap-2">
                        <input
                          value={sg.category}
                          onChange={(e) =>
                            setDraft({
                              ...draft,
                              about: {
                                ...draft.about,
                                skillGroups: draft.about.skillGroups.map((g) =>
                                  g.id === sg.id ? { ...g, category: e.target.value } : g
                                ),
                              },
                            })
                          }
                          className="flex-1 px-3 py-1.5 rounded-lg border border-black/10 bg-white text-sm font-medium"
                        />
                        <button
                          onClick={() =>
                            setDraft({
                              ...draft,
                              about: {
                                ...draft.about,
                                skillGroups: draft.about.skillGroups.filter((g) => g.id !== sg.id),
                              },
                            })
                          }
                          className="p-1.5 text-red-600 hover:bg-red-50 rounded-lg cursor-pointer"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                      <input
                        value={sg.items.join(', ')}
                        onChange={(e) =>
                          setDraft({
                            ...draft,
                            about: {
                              ...draft.about,
                              skillGroups: draft.about.skillGroups.map((g) =>
                                g.id === sg.id
                                  ? {
                                      ...g,
                                      items: e.target.value.split(',').map((s) => s.trim()).filter(Boolean),
                                    }
                                  : g
                              ),
                            },
                          })
                        }
                        placeholder="Comma-separated skills"
                        className="w-full px-3 py-1.5 rounded-lg border border-black/10 bg-white text-xs"
                      />
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* SERVICES & PROOF */}
            {tab === 'services' && (
              <div className="space-y-5">
                <h2 className="text-xl font-bold">Services &amp; Testimonials</h2>

                <div className="bg-white rounded-2xl border border-black/10 p-5 space-y-3">
                  <h3 className="text-sm font-bold">Add Service Track</h3>
                  <div className="grid sm:grid-cols-3 gap-2">
                    <input
                      value={svcTitle}
                      onChange={(e) => setSvcTitle(e.target.value)}
                      placeholder="Service title"
                      className="px-3 py-2 rounded-xl border border-black/10 bg-[#faf8f4] text-sm"
                    />
                    <input
                      value={svcAudience}
                      onChange={(e) => setSvcAudience(e.target.value)}
                      placeholder="Target audience"
                      className="px-3 py-2 rounded-xl border border-black/10 bg-[#faf8f4] text-sm"
                    />
                    <input
                      value={svcTimeline}
                      onChange={(e) => setSvcTimeline(e.target.value)}
                      placeholder="2-4 Weeks"
                      className="px-3 py-2 rounded-xl border border-black/10 bg-[#faf8f4] text-sm"
                    />
                  </div>
                  <div className="flex gap-2">
                    <input
                      value={svcDesc}
                      onChange={(e) => setSvcDesc(e.target.value)}
                      placeholder="Short description..."
                      className="flex-1 px-3 py-2 rounded-xl border border-black/10 bg-[#faf8f4] text-sm"
                    />
                    <button
                      onClick={addService}
                      className="px-4 py-2 rounded-xl bg-[#111111] text-white text-sm font-medium cursor-pointer"
                    >
                      Add Service
                    </button>
                  </div>
                </div>

                <div className="space-y-2">
                  {draft.services.map((svc, idx) => (
                    <div
                      key={svc.id}
                      className="bg-white rounded-2xl border border-black/10 px-4 py-3 flex items-center justify-between"
                    >
                      <div>
                        <p className="text-sm font-bold">
                          0{idx + 1}. {svc.title}
                        </p>
                        <p className="text-xs text-gray-500">
                          {svc.audience} · {svc.timeline}
                        </p>
                      </div>
                      <button
                        onClick={() =>
                          commit({ ...draft, services: draft.services.filter((s) => s.id !== svc.id) })
                        }
                        className="p-2 text-red-600 hover:bg-red-50 rounded-lg cursor-pointer"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  ))}
                </div>

                <div className="bg-white rounded-2xl border border-black/10 p-5 space-y-3">
                  <h3 className="text-sm font-bold">Add Client / Team Testimonial</h3>
                  <textarea
                    rows={2}
                    value={tQuote}
                    onChange={(e) => setTQuote(e.target.value)}
                    placeholder="Quote..."
                    className="w-full px-3 py-2 rounded-xl border border-black/10 bg-[#faf8f4] text-sm"
                  />
                  <div className="grid sm:grid-cols-4 gap-2">
                    <input
                      value={tAuthor}
                      onChange={(e) => setTAuthor(e.target.value)}
                      placeholder="Author name"
                      className="px-3 py-2 rounded-xl border border-black/10 bg-[#faf8f4] text-sm"
                    />
                    <input
                      value={tRole}
                      onChange={(e) => setTRole(e.target.value)}
                      placeholder="Role"
                      className="px-3 py-2 rounded-xl border border-black/10 bg-[#faf8f4] text-sm"
                    />
                    <input
                      value={tCompany}
                      onChange={(e) => setTCompany(e.target.value)}
                      placeholder="Company"
                      className="px-3 py-2 rounded-xl border border-black/10 bg-[#faf8f4] text-sm"
                    />
                    <input
                      value={tOutcome}
                      onChange={(e) => setTOutcome(e.target.value)}
                      placeholder="Measured outcome"
                      className="px-3 py-2 rounded-xl border border-black/10 bg-[#faf8f4] text-sm"
                    />
                  </div>
                  <button
                    onClick={addTestimonial}
                    className="px-4 py-2 rounded-xl bg-[#111111] text-white text-sm font-medium cursor-pointer"
                  >
                    Add Testimonial
                  </button>
                </div>

                {draft.testimonials.map((t) => (
                  <div
                    key={t.id}
                    className="bg-white rounded-2xl border border-black/10 px-4 py-3 flex items-center justify-between gap-4"
                  >
                    <div className="min-w-0">
                      <p className="text-sm font-bold">
                        {t.author} {t.company ? `· ${t.company}` : ''}
                      </p>
                      <p className="text-xs text-gray-500 truncate">{t.quote}</p>
                    </div>
                    <button
                      onClick={() =>
                        commit({
                          ...draft,
                          testimonials: draft.testimonials.filter((item) => item.id !== t.id),
                        })
                      }
                      className="p-2 text-red-600 hover:bg-red-50 rounded-lg cursor-pointer"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                ))}
              </div>
            )}

            {/* BACKUP & RESET */}
            {tab === 'backup' && (
              <div className="bg-white rounded-2xl border border-black/10 p-6 space-y-4">
                <h2 className="text-xl font-bold">Backup &amp; Reset</h2>
                <p className="text-sm text-gray-600">
                  Export your portfolio content as JSON, import a saved backup, or reset everything to defaults.
                </p>
                <div className="flex flex-wrap gap-3">
                  <button
                    onClick={exportJson}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#111111] text-white text-sm font-medium cursor-pointer"
                  >
                    <Download size={15} /> Export JSON
                  </button>
                  <label className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-black/15 hover:bg-black/5 text-sm font-medium cursor-pointer">
                    <Upload size={15} /> Import JSON
                    <input type="file" accept="application/json" onChange={importJson} className="hidden" />
                  </label>
                  <button
                    onClick={() => {
                      onReset()
                      onExit()
                    }}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-red-50 text-red-700 hover:bg-red-100 text-sm font-medium cursor-pointer"
                  >
                    <RotateCcw size={15} /> Reset to Defaults
                  </button>
                </div>
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  )
}
