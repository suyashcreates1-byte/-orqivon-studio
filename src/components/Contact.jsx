import { useState } from 'react'
import styles from './Contact.module.css'

// Official ORQIVON client inquiry email
const CONTACT_EMAIL = 'hell.orqivon.studio@gmail.com'

function ContactForm() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    businessName: '',
    project: '',
    budget: '',
    timeline: '',
    message: '',
  })
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // idle | drafted | error

  const validate = () => {
    const e = {}
    if (!form.name.trim())  e.name = 'Your name is required.'
    if (!form.email.trim()) e.email = 'Your email is required.'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      e.email = 'Please enter a valid email address.'
    }
    if (!form.message.trim()) e.message = 'Tell us a bit about your project.'
    return e
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((p) => ({ ...p, [name]: value }))
    if (errors[name]) setErrors((p) => ({ ...p, [name]: '' }))
    if (status !== 'idle') setStatus('idle')
  }

  const buildMailtoHref = () => {
    const context = form.businessName.trim() ? ` (${form.businessName.trim()})` : ''
    const subject = encodeURIComponent(`Project Inquiry from ${form.name.trim()}${context}`)
    const lines = [
      'Hi ORQIVON,',
      '',
      `Name: ${form.name.trim()}`,
      `Reply-To Email: ${form.email.trim()}`,
      `Business / Project Name: ${form.businessName.trim() || 'Not specified'}`,
      `Project Type: ${form.project || 'Not specified'}`,
      `Approximate Budget: ${form.budget || 'Not specified'}`,
      `Desired Timeline: ${form.timeline || 'Not specified'}`,
      '',
      'Project Description:',
      form.message.trim(),
    ]
    return `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${encodeURIComponent(lines.join('\n'))}`
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const v = validate()
    if (Object.keys(v).length) {
      setErrors(v)
      setStatus('error')
      return
    }
    setStatus('drafted')
    window.location.href = buildMailtoHref()
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit} noValidate aria-label="Project inquiry form">
      <div className={styles.row}>
        <div className={`${styles.field} ${errors.name ? styles.fieldError : ''}`}>
          <label htmlFor="name">Name *</label>
          <input
            id="name"
            name="name"
            type="text"
            placeholder="Your name"
            value={form.name}
            onChange={handleChange}
            autoComplete="name"
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? 'name-error' : undefined}
          />
          {errors.name && <span id="name-error" className={styles.error} role="alert">{errors.name}</span>}
        </div>

        <div className={`${styles.field} ${errors.email ? styles.fieldError : ''}`}>
          <label htmlFor="email">Email *</label>
          <input
            id="email"
            name="email"
            type="email"
            placeholder="your@email.com"
            value={form.email}
            onChange={handleChange}
            autoComplete="email"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'email-error' : undefined}
          />
          {errors.email && <span id="email-error" className={styles.error} role="alert">{errors.email}</span>}
        </div>
      </div>

      <div className={styles.row}>
        <div className={styles.field}>
          <label htmlFor="businessName">Business / Project Name (Optional)</label>
          <input
            id="businessName"
            name="businessName"
            type="text"
            placeholder="Company, startup, or project name"
            value={form.businessName}
            onChange={handleChange}
          />
        </div>

        <div className={styles.field}>
          <label htmlFor="project">Project Type</label>
          <select id="project" name="project" value={form.project} onChange={handleChange}>
            <option value="">Select a service (optional)</option>
            <option>Business Website</option>
            <option>Startup Website</option>
            <option>Landing Page / Personal Portfolio</option>
            <option>Website Redesign</option>
            <option>Intelligent Systems / Automation</option>
            <option>Creative Technology / 3D</option>
            <option>Not sure yet</option>
          </select>
        </div>
      </div>

      <div className={styles.row}>
        <div className={styles.field}>
          <label htmlFor="budget">Approximate Budget</label>
          <select id="budget" name="budget" value={form.budget} onChange={handleChange}>
            <option value="">Select an indicative range (optional)</option>
            <option>₹5,000 – ₹8,000 (Essential Website)</option>
            <option>₹9,000 – ₹15,000 (Business Website)</option>
            <option>Custom quotation (₹15,000+)</option>
            <option>Flexible / To be discussed</option>
          </select>
        </div>

        <div className={styles.field}>
          <label htmlFor="timeline">Desired Timeline</label>
          <select id="timeline" name="timeline" value={form.timeline} onChange={handleChange}>
            <option value="">Select timeline (optional)</option>
            <option>2 – 3 weeks</option>
            <option>1 – 2 months</option>
            <option>2+ months</option>
            <option>Flexible</option>
          </select>
        </div>
      </div>

      <div className={`${styles.field} ${errors.message ? styles.fieldError : ''}`}>
        <label htmlFor="message">Project Description *</label>
        <textarea
          id="message"
          name="message"
          placeholder="Tell us about your business, goals, required pages, or features..."
          rows={5}
          value={form.message}
          onChange={handleChange}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? 'message-error' : undefined}
        />
        {errors.message && <span id="message-error" className={styles.error} role="alert">{errors.message}</span>}
      </div>

      <button type="submit" className={`btn-primary ${styles.submit}`}>
        Prepare Inquiry Draft
        <svg width="13" height="13" viewBox="0 0 13 13" fill="none" aria-hidden="true">
          <path d="M1 12L12 1M12 1H4M12 1V9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </button>

      {status === 'error' && (
        <p className={styles.statusError} role="alert">
          Please complete the required fields above before continuing.
        </p>
      )}

      {status === 'drafted' && (
        <div className={styles.statusInfo} role="status">
          <p>
            Your email application will open with your pre-filled inquiry. Please press{' '}
            <strong>Send</strong> in your email app to deliver it, or email us directly at{' '}
            <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
          </p>
        </div>
      )}

      <p className={styles.formNote}>
        Submitting opens your default email application with your inquiry pre-filled—press Send
        there to complete delivery. Direct email:{' '}
        <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
      </p>
    </form>
  )
}

export default function Contact() {
  return (
    <section id="contact" className={styles.section} aria-label="Contact and Project Inquiry">
      <div className={styles.rule} aria-hidden="true" />
      <div className={styles.glow} aria-hidden="true" />

      <div className="section-inner">
        <div className={styles.layout}>
          {/* Left */}
          <div className={styles.left}>
            <div className="reveal">
              <span className="section-label">Start a Project</span>
            </div>
            <h2 className={`${styles.title} reveal reveal-delay-1`}>
              Have an idea<br />
              <span className="gradient-text">worth building?</span>
            </h2>
            <p className={`${styles.sub} reveal reveal-delay-2`}>
              Let&apos;s turn your next idea into something meaningful. Share what you are
              exploring and we&apos;ll follow up directly.
            </p>

            <div className={`${styles.infoBlocks} reveal reveal-delay-3`}>
              <div className={styles.infoBlock}>
                <span className={styles.infoLabel}>Direct Email</span>
                <a href={`mailto:${CONTACT_EMAIL}`} className={styles.infoValue}>
                  {CONTACT_EMAIL}
                </a>
              </div>
              <div className={styles.infoBlock}>
                <span className={styles.infoLabel}>Studio Model</span>
                <span className={styles.infoValue}>Founder-led · Selective engagements</span>
              </div>
              <div className={styles.infoBlock}>
                <span className={styles.infoLabel}>Availability</span>
                <span className={styles.infoValue}>Working remotely worldwide</span>
              </div>
            </div>
          </div>

          {/* Right — form */}
          <div className={`${styles.right} reveal reveal-delay-2`}>
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  )
}
