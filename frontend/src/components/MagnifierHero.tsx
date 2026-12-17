import { Eye, RotateCcw } from 'lucide-react'
import { useState, type CSSProperties, type KeyboardEvent, type PointerEvent } from 'react'

interface LensPosition {
  x: number
  y: number
}

interface LensStyle extends CSSProperties {
  '--lens-x': string
  '--lens-y': string
  '--lens-radius': string
}

function EmailLayer({ forensic = false, style }: { forensic?: boolean; style?: CSSProperties }) {
  return (
    <div
      className={forensic ? 'email-artwork forensic-email' : 'email-artwork normal-email'}
      style={style}
      aria-hidden={forensic ? true : undefined}
    >
      <div className="email-toolbar">
        <div className="window-dots"><i /><i /><i /></div>
        <span>INBOX / PAYROLL</span>
        <span className="email-toolbar-date">TODAY, 09:42 AM</span>
      </div>
      <div className="email-body">
        <div className="email-sender-row">
          <div className="sender-avatar">PT</div>
          <div className="sender-details">
            <b>From: Payroll Team</b>
            <span>{forensic ? 'alerts@payroll-verify.example' : 'payroll@company.example'}</span>
            <small className="evidence-note danger-note">{forensic ? 'DOMAIN REGISTERED 3 DAYS AGO · SPF FAILED' : '\u00a0'}</small>
          </div>
          <time>09:42</time>
        </div>
        <div className="email-subject-row">
          <h3>Action needed: your salary is on hold</h3>
          <small className="evidence-note warning-note">{forensic ? 'URGENCY & SOCIAL-ENGINEERING LANGUAGE' : '\u00a0'}</small>
        </div>
        <div className="email-message-row">
          {forensic ? (
            <p>Please confirm your account <mark>before 5 pm today</mark>.</p>
          ) : (
            <p>Please confirm your account before 5 pm today.</p>
          )}
          <small className="evidence-note warning-note">{forensic ? 'MANIPULATIVE DEADLINE · ACCOUNT PRESSURE' : '\u00a0'}</small>
        </div>
        <div className="email-action-row">
          <span className="email-button">Confirm my account</span>
          <small className="evidence-note danger-note">{forensic ? 'DESTINATION: login.payroll-verify.example/steal' : '\u00a0'}</small>
        </div>
        <div className="email-attachment-row">
          <span className="attachment-icon">PDF</span>
          <span className="attachment-name">invoice.pdf</span>
          <span className="attachment-size">184 KB</span>
          <small className="evidence-note warning-note">{forensic ? 'PASSWORD-PROTECTED · NOT YET ANALYZED' : '\u00a0'}</small>
        </div>
      </div>
    </div>
  )
}

export default function MagnifierHero() {
  const [position, setPosition] = useState<LensPosition>({ x: 48, y: 30 })
  const [containerSize, setContainerSize] = useState({ width: 640, height: 470 })
  const [active, setActive] = useState(false)
  const [revealed, setRevealed] = useState(false)
  const radius = Math.max(48, Math.min(78, containerSize.width * 0.115, containerSize.height * 0.19))
  const lensStyle: LensStyle = {
    '--lens-x': `${position.x}%`,
    '--lens-y': `${position.y}%`,
    '--lens-radius': `${radius}px`,
  }

  const moveLens = (event: PointerEvent<HTMLDivElement>) => {
    const bounds = event.currentTarget.getBoundingClientRect()
    if (!bounds.width || !bounds.height) return
    setContainerSize({ width: bounds.width, height: bounds.height })
    setPosition({
      x: Math.max(0, Math.min(100, ((event.clientX - bounds.left) / bounds.width) * 100)),
      y: Math.max(0, Math.min(100, ((event.clientY - bounds.top) / bounds.height) * 100)),
    })
    setActive(true)
  }

  const keyboardMove = (event: KeyboardEvent<HTMLDivElement>) => {
    const step = event.shiftKey ? 10 : 4
    const directions: Record<string, LensPosition> = {
      ArrowLeft: { x: -step, y: 0 },
      ArrowRight: { x: step, y: 0 },
      ArrowUp: { x: 0, y: -step },
      ArrowDown: { x: 0, y: step },
    }
    const direction = directions[event.key]
    if (!direction) return
    event.preventDefault()
    setPosition(current => ({
      x: Math.max(0, Math.min(100, current.x + direction.x)),
      y: Math.max(0, Math.min(100, current.y + direction.y)),
    }))
    setActive(true)
  }

  return (
    <div className="hero-visual">
      <div
        className={`email-frame ${active ? 'lens-active' : ''} ${revealed ? 'evidence-revealed' : ''}`}
        onPointerMove={moveLens}
        onPointerEnter={event => {
          if (event.pointerType === 'mouse') setActive(true)
        }}
        onPointerLeave={() => setActive(false)}
        onPointerCancel={() => setActive(false)}
        onPointerDown={event => {
          if (event.pointerType === 'touch') moveLens(event)
        }}
        onFocus={() => setActive(true)}
        onBlur={() => setActive(false)}
        onKeyDown={keyboardMove}
        tabIndex={0}
        role="group"
        aria-label="Interactive phishing-email X-ray demonstration"
        aria-describedby="lens-instructions"
        style={lensStyle}
      >
        <EmailLayer />
        <EmailLayer
          forensic
          style={{
            clipPath: revealed ? 'none' : `circle(${radius}px at ${position.x}% ${position.y}%)`,
            WebkitClipPath: revealed ? 'none' : `circle(${radius}px at ${position.x}% ${position.y}%)`,
          }}
        />
        {!revealed && (
          <div className={`lens-glass ${active ? 'lens-active' : ''}`} aria-hidden="true">
            <span className="lens-reflection" />
          </div>
        )}
      </div>
      <div className="visual-controls">
        <button
          type="button"
          className={revealed ? 'control active' : 'control'}
          onClick={() => setRevealed(value => !value)}
          aria-pressed={revealed}
        >
          {revealed ? <RotateCcw size={16} /> : <Eye size={16} />}
          {revealed ? 'Return to lens' : 'Reveal everything'}
        </button>
        <span className="demo-label">SAMPLE FINDINGS · NOT A LIVE SCAN</span>
      </div>
      <p className="sr-only" id="lens-instructions">
        Move your pointer or touch across the email to inspect aligned evidence. When focused, use the arrow keys to move the lens, or select Reveal everything.
      </p>
      <p className="sr-only" aria-live="polite">
        {revealed
          ? 'All sample findings are revealed: sender domain registered three days ago, SPF failed, urgency and social-engineering language, manipulative deadline and account pressure, destination login dot payroll-verify dot example slash steal, and password-protected attachment not yet analyzed.'
          : 'Findings are illustrative demonstration content and are not live detections.'}
      </p>
    </div>
  )
}
