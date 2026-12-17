import { AudioLines, FileText, Image, Link as LinkIcon, Mail, Search, Upload, Video } from 'lucide-react'
import { useState, type ChangeEvent, type FormEvent } from 'react'
import Sidebar from '../components/Sidebar'

const categories = [
  { id: 'email', label: 'Email', icon: Mail, accepts: '.eml,.txt,message/rfc822,text/plain' },
  { id: 'url', label: 'URL', icon: LinkIcon, accepts: '' },
  { id: 'image', label: 'Image', icon: Image, accepts: 'image/*' },
  { id: 'video', label: 'Video', icon: Video, accepts: 'video/*' },
  { id: 'audio', label: 'Audio', icon: AudioLines, accepts: 'audio/*' },
  { id: 'document', label: 'Document', icon: FileText, accepts: '.pdf,.doc,.docx,.txt' },
  { id: 'claim', label: 'Factual claim', icon: Search, accepts: '' },
] as const

export default function AnalyzeAnything() {
  const [collapsed, setCollapsed] = useState(false)
  const [category, setCategory] = useState<(typeof categories)[number]['id']>('email')
  const [input, setInput] = useState('')
  const [fileName, setFileName] = useState('')
  const [error, setError] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const selected = categories.find(item => item.id === category)!

  const onFile = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    setError('')
    setSubmitted(false)
    if (!file) return
    if (file.size > 25 * 1024 * 1024) {
      setError('Demo validation: files must be 25 MB or smaller.')
      event.target.value = ''
      setFileName('')
      return
    }
    setFileName(file.name)
  }

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault()
    setSubmitted(false)
    setError('')
    if (category === 'url' && input && !/^https?:\/\//i.test(input)) {
      setError('Enter a complete URL beginning with http:// or https://.')
      return
    }
    if (category === 'claim' && input.trim().length < 10) {
      setError('Enter at least 10 characters for the factual claim.')
      return
    }
    if (!input.trim() && !fileName) {
      setError('Add text or select a file before continuing.')
      return
    }
    setSubmitted(true)
  }

  return (
    <div className="dashboard-shell">
      <Sidebar collapsed={collapsed} onToggle={() => setCollapsed(v => !v)} />
      <main className="dashboard-main analyze-main">
        <header className="dashboard-header"><div><span>ANALYSIS / INPUT</span><h1>Analyze Anything</h1></div><span className="demo-chip">NOT YET CONNECTED</span></header>
        <section className="category-strip" aria-label="Analysis category">
          {categories.map(({ id, label, icon: Icon }) => (
            <button type="button" key={id} className={category === id ? 'category active' : 'category'} onClick={() => { setCategory(id); setInput(''); setFileName(''); setError(''); setSubmitted(false) }} aria-pressed={category === id}>
              <Icon size={18} /><span>{label}</span>
            </button>
          ))}
        </section>
        <form className="analyze-form" onSubmit={handleSubmit}>
          <div className="analyze-panel">
            <div className="panel-heading"><div><span>INPUT SOURCE</span><h2>{selected.label} evidence</h2></div></div>
            {category === 'url' || category === 'claim' || category === 'email' ? (
              <label className="text-input-label">
                {category === 'url' ? 'URL or destination' : category === 'claim' ? 'Factual claim' : 'Email text or raw content'}
                <textarea value={input} onChange={e => { setInput(e.target.value); setSubmitted(false); setError('') }} rows={10} placeholder={category === 'url' ? 'https://example.com/' : category === 'claim' ? 'Enter the claim to verify…' : 'Paste email headers or message content…'} />
              </label>
            ) : (
              <label className="upload-zone">
                <input type="file" accept={selected.accepts} onChange={onFile} />
                <Upload size={28} />
                <b>{fileName || `Choose ${selected.label.toLowerCase()} file`}</b>
                <span>Maximum file size: 25 MB · Files are not uploaded or executed</span>
              </label>
            )}
            {category === 'email' && (
              <label className="optional-upload"><Upload size={16} /> Or attach an email file<input type="file" accept=".eml,.txt,message/rfc822,text/plain" onChange={onFile} /></label>
            )}
            {error && <div className="form-error" role="alert">{error}</div>}
            {submitted && <div className="demo-result" role="status"><Search size={20} /><div><b>Validation complete — demo state</b><p>No AI detection was performed. Analysis operations are not connected to a backend endpoint in this version.</p></div></div>}
            <button className="button auth-submit" type="submit">Validate input</button>
          </div>
        </form>
      </main>
    </div>
  )
}
