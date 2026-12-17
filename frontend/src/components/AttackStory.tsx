import { useEffect, useRef, useState } from 'react'

interface AttackStage {
  title: string
  timestamp: string
  description: string
  status: string
  tone: 'danger' | 'warning' | 'teal'
}

const stages: AttackStage[] = [
  {
    title: 'It arrives',
    timestamp: '09:42:08 · INBOUND EMAIL',
    description: 'A payroll-themed message asks an employee to confirm their account before a stated deadline.',
    status: 'SUSPICIOUS MESSAGE',
    tone: 'warning',
  },
  {
    title: 'Someone clicks',
    timestamp: '09:47:31 · LINK FOLLOWED',
    description: 'The confirmation link redirects to a lookalike sign-in page hosted on an unfamiliar domain.',
    status: 'CREDENTIAL RISK',
    tone: 'danger',
  },
  {
    title: 'A stranger signs in',
    timestamp: '09:51:04 · IDENTITY SIGNAL',
    description: 'A new device and unusual sign-in location are flagged for analyst review.',
    status: 'IDENTITY ANOMALY',
    tone: 'danger',
  },
  {
    title: 'The dots connect',
    timestamp: '09:53:19 · SIGNALS CORRELATED',
    description: 'The email, URL, domain and sign-in event are brought together as one sample incident.',
    status: 'CORRELATED INCIDENT',
    tone: 'teal',
  },
  {
    title: 'You shut it down',
    timestamp: '10:02:46 · ANALYST REVIEW',
    description: 'Recommended containment steps are presented for an operator to review and approve.',
    status: 'APPROVAL REQUIRED',
    tone: 'warning',
  },
]

export default function AttackStory() {
  const [activeStage, setActiveStage] = useState(0)
  const stageElements = useRef<Array<HTMLElement | null>>([])

  useEffect(() => {
    if (!('IntersectionObserver' in window)) return

    const observer = new IntersectionObserver(
      entries => {
        const visible = entries
          .filter(entry => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
        if (visible) setActiveStage(Number(visible.target.getAttribute('data-attack-stage')))
      },
      { rootMargin: '-35% 0px -45% 0px', threshold: [0, 0.2, 0.5, 0.8] },
    )
    stageElements.current.forEach(node => {
      if (node) observer.observe(node)
    })
    return () => observer.disconnect()
  }, [])

  const stage = stages[activeStage]

  return (
    <section className="story-section story-scroll" id="how-it-works">
      <div className="section-heading">
        <div><span>01 / INVESTIGATION FLOW</span><h2>One email. Five moments.</h2></div>
        <p>Illustrative incident · sample data</p>
      </div>
      <div className="attack-journey">
        <aside className="incident-panel" aria-live="polite">
          <div className="incident-panel-top"><span>INCIDENT TIMELINE</span><span className="incident-demo">DEMO</span></div>
          <div className="incident-progress" aria-hidden="true">
            <span className="incident-progress-fill" style={{ height: `${(activeStage / (stages.length - 1)) * 100}%` }} />
            {stages.map((item, index) => (
              <span className={`progress-node ${index <= activeStage ? 'complete' : ''} ${index === activeStage ? 'current' : ''}`} key={item.title} style={{ top: `${(index / (stages.length - 1)) * 100}%` }} />
            ))}
          </div>
          <div className="incident-current">
            <span className={`incident-status ${stage.tone}`}>{stage.status}</span>
            <span className="incident-timestamp">{stage.timestamp}</span>
            <h3>{stage.title}</h3>
            <p>{stage.description}</p>
          </div>
          <div className="incident-human"><span /> No action occurs without human approval.</div>
        </aside>
        <div className="attack-stages">
          {stages.map((item, index) => (
            <article
              className={`attack-stage ${activeStage === index ? 'stage-active' : ''}`}
              data-attack-stage={index}
              ref={node => { stageElements.current[index] = node }}
              key={item.title}
              aria-current={activeStage === index ? 'step' : undefined}
            >
              <span className={`stage-number ${item.tone}`}>0{index + 1}</span>
              <div>
                <span className="stage-timestamp">{item.timestamp}</span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <span className={`stage-status ${item.tone}`}>{item.status}</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
