import {
  ArrowRight, AudioLines, Fingerprint, Globe2, Mail, Newspaper,
  ShieldCheck, Link as LinkIcon, Network,
  type LucideIcon,
} from 'lucide-react'
import { useRef, useState, type KeyboardEvent } from 'react'
import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import MagnifierHero from '../components/MagnifierHero'
import AttackStory from '../components/AttackStory'

interface ProductModule {
  icon: LucideIcon
  title: string
  text: string
}

interface SampleAnalysis {
  id: string
  label: string
  icon: LucideIcon
  artifact: string
  evidence: string[]
  verdict: string
  tone: 'danger' | 'warning'
  recommendation: string
}

interface GraphEntity {
  id: string
  label: string
  value: string
  detail: string
}

const modules: ProductModule[] = [
  { icon: Mail, title: 'Email & Phishing Intelligence', text: 'Inspect sender identity, message structure and destination behavior.' },
  { icon: Fingerprint, title: 'Deepfake & Media Forensics', text: 'Review synthetic-media indicators across visual and audio evidence.' },
  { icon: Newspaper, title: 'Misinformation & Claim Verification', text: 'Trace claims against provenance and supporting context.' },
  { icon: ShieldCheck, title: 'Digital Identity Protection', text: 'Correlate identity exposure signals and account risk.' },
  { icon: Network, title: 'Network & Cloud Security', text: 'Understand infrastructure relationships and suspicious activity.' },
  { icon: ArrowRight, title: 'AI Investigation Engine', text: 'Move from disconnected signals to a structured investigation.' },
  { icon: Globe2, title: 'Threat Intelligence', text: 'Place indicators in context with connected threat knowledge.' },
]

const analyses: SampleAnalysis[] = [
  {
    id: 'email',
    label: 'Email',
    icon: Mail,
    artifact: 'Payroll Team · “Action needed: your salary is on hold”',
    evidence: ['Sender domain is only 3 days old', 'SPF authentication failed', 'Urgent deadline and account-pressure language'],
    verdict: 'Suspicious message',
    tone: 'danger',
    recommendation: 'Verify the sender through a known payroll contact before following links or opening attachments.',
  },
  {
    id: 'link',
    label: 'Link',
    icon: LinkIcon,
    artifact: 'https://login.payroll-verify.example/steal',
    evidence: ['Lookalike payroll domain', 'Destination path imitates an account sign-in', 'Example domain reserved for demonstration'],
    verdict: 'High-risk destination',
    tone: 'danger',
    recommendation: 'Do not enter credentials. Navigate to the service using a trusted bookmark instead.',
  },
  {
    id: 'voice',
    label: 'Voice note',
    icon: AudioLines,
    artifact: '“Your payroll access will be suspended today. Confirm now.”',
    evidence: ['Artificially urgent request', 'Requests an account action by phone', 'No audio file has been analyzed'],
    verdict: 'Needs verification',
    tone: 'warning',
    recommendation: 'Confirm the request through an independently verified company contact.',
  },
  {
    id: 'claim',
    label: 'News claim',
    icon: Newspaper,
    artifact: '“All employees must re-verify payroll details before 5 pm.”',
    evidence: ['No source or publisher was supplied', 'Claim cannot be verified from this sample alone', 'Treat the statement as unconfirmed'],
    verdict: 'Unverified claim',
    tone: 'warning',
    recommendation: 'Check the official internal payroll channel before acting on the claim.',
  },
]

const entities: GraphEntity[] = [
  { id: 'email', label: 'EMAIL', value: 'Payroll Team', detail: 'A sample payroll-themed email with a deadline and account-verification request.' },
  { id: 'domain', label: 'FAKE DOMAIN', value: 'payroll-verify.example', detail: 'Demonstration lookalike domain. The .example suffix is reserved and is not a real threat indicator.' },
  { id: 'ip', label: 'IP ADDRESS', value: '203.0.113.42', detail: 'Documentation-only IP address from the reserved TEST-NET-3 range.' },
  { id: 'signin', label: 'SIGN-IN EVENT', value: 'New device · 09:51', detail: 'Illustrative identity signal for a new device. No actual account event was observed.' },
  { id: 'person', label: 'PERSON', value: 'Demo employee', detail: 'Placeholder identity used to explain how entities can be related in an investigation.' },
]

const modulesDisclaimer = 'Product areas shown are a frontend prototype. Integrations and live detection are not connected.'

export default function Home() {
  const [selectedAnalysis, setSelectedAnalysis] = useState(analyses[0])
  const [selectedEntity, setSelectedEntity] = useState(entities[1])
  const analysisTabRefs = useRef<Array<HTMLButtonElement | null>>([])
  const SelectedAnalysisIcon = selectedAnalysis.icon

  const handleAnalysisKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return
    event.preventDefault()
    const direction = event.key === 'ArrowRight' ? 1 : -1
    const nextIndex = (index + direction + analyses.length) % analyses.length
    setSelectedAnalysis(analyses[nextIndex])
    analysisTabRefs.current[nextIndex]?.focus()
  }

  return (
    <div className="home-page">
      <Navbar />
      <main>
        <section className="home-hero">
          <div className="hero-copy">
            <div className="eyebrow"><span /> DIGITAL DEFENSE PLATFORM</div>
            <h1>See what <em>others miss.</em></h1>
            <p>Every threat leaves evidence. SENTINEL AI helps you uncover it.</p>
            <div className="hero-actions">
              <Link className="button" to="/analyze">Analyze Anything <ArrowRight size={17} /></Link>
              <a className="text-link" href="#how-it-works">Follow an Attack <span>↓</span></a>
            </div>
          </div>
          <MagnifierHero />
        </section>

        <AttackStory />

        <section className="analyze-section interactive-analysis" id="platform">
          <div className="section-heading">
            <div><span>02 / ANALYZE ANYTHING</span><h2>One workspace. Multiple evidence types.</h2></div>
            <p>Sample results only · no live scans</p>
          </div>
          <div className="analysis-tabs" role="tablist" aria-label="Sample evidence types">
            {analyses.map((analysis, index) => {
              const { id, label, icon: Icon } = analysis
              return (
              <button
                type="button"
                role="tab"
                id={`analysis-tab-${id}`}
                aria-controls="analysis-panel"
                aria-selected={selectedAnalysis.id === id}
                className={selectedAnalysis.id === id ? 'analysis-tab selected' : 'analysis-tab'}
                tabIndex={selectedAnalysis.id === id ? 0 : -1}
                key={id}
                ref={node => { analysisTabRefs.current[index] = node }}
                onKeyDown={event => handleAnalysisKeyDown(event, index)}
                onClick={() => setSelectedAnalysis(analysis)}
              >
                <Icon size={17} />{label}
              </button>
              )
            })}
          </div>
          <div className="analysis-panel" id="analysis-panel" role="tabpanel" aria-labelledby={`analysis-tab-${selectedAnalysis.id}`}>
            <div className="analysis-artifact">
              <div className="analysis-artifact-heading"><SelectedAnalysisIcon size={18} /><span>SAMPLE INPUT</span></div>
              <p>{selectedAnalysis.artifact}</p>
              <span className="sample-watermark">DEMONSTRATION DATA</span>
            </div>
            <div className="analysis-result">
              <span className={`analysis-verdict ${selectedAnalysis.tone}`}>{selectedAnalysis.verdict}</span>
              <h3>Signals to review</h3>
              <ul>{selectedAnalysis.evidence.map(item => <li key={item}>{item}</li>)}</ul>
              <div className="recommendation"><b>RECOMMENDED NEXT STEP</b><p>{selectedAnalysis.recommendation}</p></div>
            </div>
          </div>
          <p className="analysis-disclaimer">Illustrative sample findings for interface demonstration. SENTINEL AI has not scanned or verified any live content.</p>
        </section>

        <section className="relationship-section interactive-relationship" aria-labelledby="graph-title">
          <div className="section-heading">
            <div><span>03 / THREAT RELATIONSHIP GRAPH</span><h2 id="graph-title">Context changes the conclusion.</h2></div>
            <p>Click a node to inspect the sample entity</p>
          </div>
          <div className="graph-layout">
            <div className="graph-canvas" aria-label="Connected sample investigation entities">
              <svg className="graph-edge-layer" viewBox="0 0 1000 420" preserveAspectRatio="none" aria-hidden="true">
                <path d="M160 100 L500 72 M500 72 L840 108 M500 72 L700 323 M700 323 L290 323 M290 323 L160 100" />
              </svg>
              {entities.map(entity => (
                <button
                  type="button"
                  key={entity.id}
                  className={`graph-node graph-node-${entity.id} ${selectedEntity.id === entity.id ? 'selected' : ''}`}
                  onClick={() => setSelectedEntity(entity)}
                  aria-pressed={selectedEntity.id === entity.id}
                >
                  <span>{entity.label}</span><b>{entity.value}</b>
                </button>
              ))}
            </div>
            <aside className="graph-detail" aria-live="polite">
              <span>SELECTED ENTITY</span>
              <h3>{selectedEntity.label}</h3>
              <b>{selectedEntity.value}</b>
              <p>{selectedEntity.detail}</p>
              <span className="graph-sample-label">ILLUSTRATIVE SAMPLE DATA</span>
            </aside>
          </div>
          <p className="sample-note">All domains, IPs, sign-in events and identities in this graph are examples, not live detections.</p>
        </section>

        <section className="modules-section" id="about">
          <div className="section-heading"><div><span>04 / PRODUCT MODULES</span><h2>Built for connected investigations.</h2></div></div>
          <div className="module-grid">
            {modules.map(({ icon: Icon, title, text }) => (
              <article className="module-card" key={title}><Icon size={21} /><div><h3>{title}</h3><p>{text}</p></div></article>
            ))}
          </div>
          <p className="modules-disclaimer">{modulesDisclaimer}</p>
        </section>

        <section className="privacy-section" id="privacy">
          <ShieldCheck size={28} />
          <div><span>PRIVACY &amp; SECURITY</span><h2>Evidence-first. Human-approved.</h2><p>Designed around scoped access, clear audit trails and operator approval. This prototype does not execute uploaded files, perform live detections or take destructive actions.</p></div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
