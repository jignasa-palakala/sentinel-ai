import {
  Activity, AudioLines, Building2, ChevronLeft, ChevronRight, FileText,
  Fingerprint, LayoutDashboard, Network, Settings, ShieldAlert, Search,
  Share2, User, LogOut
} from 'lucide-react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

const items = [
  { label: 'Overview', icon: LayoutDashboard, to: '/dashboard' },
  { label: 'Analyze Anything', icon: Search, to: '/analyze' },
  { label: 'Email & Phishing', icon: ShieldAlert, to: '/analyze' },
  { label: 'Deepfake & Media', icon: AudioLines, to: '/analyze' },
  { label: 'News & Claims', icon: FileText, to: '/analyze' },
  { label: 'Identity Protection', icon: Fingerprint, to: '/dashboard' },
  { label: 'Network & Cloud', icon: Network, to: '/dashboard' },
  { label: 'AI Investigation', icon: Activity, to: '/dashboard' },
  { label: 'Threat Center', icon: ShieldAlert, to: '/dashboard' },
  { label: 'Threat Graph', icon: Share2, to: '/dashboard' },
  { label: 'Incidents & Reports', icon: FileText, to: '/dashboard' },
  { label: 'Organizations', icon: Building2, to: '/dashboard' },
  { label: 'Settings', icon: Settings, to: '/dashboard' },
]

export default function Sidebar({ collapsed, onToggle }: { collapsed: boolean; onToggle: () => void }) {
  const { pathname } = useLocation()
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  return (
    <aside className={collapsed ? 'sidebar collapsed' : 'sidebar'}>
      <div className="sidebar-brand">
        <Link className="brand" to="/"><span className="brand-mark">S</span>{!collapsed && <span>SENTINEL <b>AI</b></span>}</Link>
        <button type="button" onClick={onToggle} aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}>
          {collapsed ? <ChevronRight /> : <ChevronLeft />}
        </button>
      </div>
      <nav className="sidebar-nav" aria-label="Dashboard">
        {items.map(({ label, icon: Icon, to }) => (
          <Link key={label} className={pathname === to ? 'sidebar-link active' : 'sidebar-link'} to={to} title={collapsed ? label : undefined}>
            <Icon size={18} /><span>{label}</span>
          </Link>
        ))}
      </nav>
      <div className="sidebar-profile">
        <div className="profile-avatar"><User size={18} /></div>
        {!collapsed && <div className="profile-copy"><b>{user?.full_name}</b><span>{user?.email}</span></div>}
        <button type="button" onClick={handleLogout} title="Logout" aria-label="Logout"><LogOut size={17} /></button>
      </div>
    </aside>
  )
}
