import { useState } from 'react'
import { FiArrowUpRight } from 'react-icons/fi'

export default function ContactForm({ email }) {
  const [values, setValues] = useState({ name: '', email: '', subject: '', message: '' })
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle')

  const validate = () => {
    const next = {}
    if (!values.name.trim()) next.name = 'Please enter your name.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) next.email = 'Enter a valid email address.'
    if (!values.subject.trim()) next.subject = 'Please add a subject.'
    if (values.message.trim().length < 10) next.message = 'Please write at least 10 characters.'
    return next
  }

  // Replace this function with an API call when a backend or form service is connected.
  const submitContactForm = async (formValues) => {
    await new Promise((resolve) => window.setTimeout(resolve, 600))
    return { formValues, preview: true }
  }

  const submit = async (event) => {
    event.preventDefault()
    const next = validate()
    setErrors(next)
    if (Object.keys(next).length) return
    setStatus('submitting')
    try {
      await submitContactForm(values)
      setStatus('preview')
    } catch {
      setStatus('error')
    }
  }

  const update = ({ target }) => {
    setValues((current) => ({ ...current, [target.name]: target.value }))
    if (errors[target.name]) setErrors((current) => ({ ...current, [target.name]: undefined }))
  }

  return (
    <form className="contact-form" onSubmit={submit} noValidate>
      <p className="form-note">Frontend prototype only — this form is not connected to a backend.</p>
      <div className="form-grid">
        <label>
          <span>Name</span>
          <input name="name" value={values.name} onChange={update} aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? 'name-error' : undefined} placeholder="Your name" />
          {errors.name && <small id="name-error" className="form-error">{errors.name}</small>}
        </label>
        <label>
          <span>Email</span>
          <input name="email" type="email" value={values.email} onChange={update} aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? 'email-error' : undefined} placeholder="you@example.com" />
          {errors.email && <small id="email-error" className="form-error">{errors.email}</small>}
        </label>
      </div>
      <label>
        <span>Subject</span>
        <input name="subject" value={values.subject} onChange={update} aria-invalid={Boolean(errors.subject)} aria-describedby={errors.subject ? 'subject-error' : undefined} placeholder="What would you like to discuss?" />
        {errors.subject && <small id="subject-error" className="form-error">{errors.subject}</small>}
      </label>
      <label>
        <span>Message</span>
        <textarea name="message" rows="6" value={values.message} onChange={update} aria-invalid={Boolean(errors.message)} aria-describedby={errors.message ? 'message-error' : undefined} placeholder="Tell me about the problem, project, or opportunity..." />
        {errors.message && <small id="message-error" className="form-error">{errors.message}</small>}
      </label>
      <button className="button button-primary form-submit" type="submit" disabled={status === 'submitting'}>
        {status === 'submitting' ? 'Preparing...' : 'Send message'} <FiArrowUpRight />
      </button>
      {status === 'preview' && (
        <p className="form-status" role="status">
          This form is a frontend preview and is not connected to a backend. Please use the email link to contact me.
        </p>
      )}
      {status === 'error' && <p className="form-status error" role="alert">Something went wrong. Please try again or email <a href={`mailto:${email}`}>{email}</a>.</p>}
    </form>
  )
}
