import { Activity, ArrowUpRight, Clock3, Search, ShieldCheck } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import Sidebar from '../components/Sidebar'
import { useAuth } from '../context/AuthContext'

export default function Dashboard() {
  const [collapsed, setCollapsed] = useState(false)
  const { user } = useAuth()

  return (
    <div className="dashboard-shell">
      <Sidebar collapsed={collapsed} onToggle={() => setCollapsed(v => !v)} />
      <main className="dashboard-main">
        <header className="dashboard-header">
          <div><span>WORKSPACE / OVERVIEW</span><h1>Good to see you, {user?.full_name?.split(' ')[0] || 'Analyst'}.</h1></div>
          <div className="system-status"><i /> ALL SYSTEMS OPERATIONAL <span>DEMO</span></div>
        </header>

        <section className="metrics-grid">
          <article><div><ShieldCheck /><span>THREAT MONITORING</span></div><strong>—</strong><p>Live integrations not connected</p></article>
          <article><div><Activity /><span>OPEN INVESTIGATIONS</span></div><strong>0</strong><p>Day 7 demo workspace</p></article>
          <article><div><Clock3 /><span>ANALYSES TODAY</span></div><strong>0</strong><p>No backend analysis endpoint</p></article>
        </section>

        <section className="dashboard-grid">
          <article className="dashboard-panel recent-panel">
            <div className="panel-heading"><div><span>RECENT ACTIVITY</span><h2>Workspace activity</h2></div><button type="button">View all</button></div>
            <div className="activity-empty"><Clock3 /><h3>No live activity yet</h3><p>Threat detections will appear here when backend integrations are available.</p></div>
          </article>
          <article className="dashboard-panel action-panel">
            <div className="panel-heading"><div><span>QUICK ACTION</span><h2>Start an analysis</h2></div></div>
            <div className="quick-action"><Search /><p>Submit email, URL, media or claim text for interface validation.</p><Link className="button" to="/analyze">Analyze Anything <ArrowUpRight size={16} /></Link></div>
          </article>
        </section>

        <section className="dashboard-panel">
          <div className="panel-heading"><div><span>ANALYSIS ACTIVITY</span><h2>Recent submissions</h2></div><span className="demo-chip">DEMO DATA</span></div>
          <div className="activity-table">
            <div className="activity-row table-header"><span>TYPE</span><span>INPUT</span><span>STATUS</span><span>TIME</span></div>
            <div className="activity-row"><span>Email</span><span>Sample phishing demonstration</span><span className="status-neutral">Not submitted</span><span>—</span></div>
          </div>
        </section>
      </main>
    </div>
  )
}
