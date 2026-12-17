import { ShieldCheck } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-brand">
        <Link className="brand" to="/"><span className="brand-mark">S</span><span>SENTINEL <b>AI</b></span></Link>
        <p>Unified digital threat intelligence and autonomous cyber defense.</p>
      </div>
      <div className="footer-links">
        <div><b>Platform</b><a href="/#platform">Capabilities</a><Link to="/analyze">Analyze</Link></div>
        <div><b>Company</b><a href="/#about">About</a><a href="/#privacy">Security</a></div>
      </div>
      <div className="footer-bottom"><span>© 2026 SENTINEL AI</span><span><ShieldCheck size={15} /> Demo platform</span></div>
    </footer>
  )
}
