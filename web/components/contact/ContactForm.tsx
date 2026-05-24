'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { IconSend } from '@tabler/icons-react'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { z } from 'zod'

const schema = z.object({
  firstName: z.string().min(1, 'First name is required'),
  lastName: z.string().min(1, 'Last name is required'),
  email: z.string().email('Enter a valid email'),
  phone: z.string().min(6, 'Phone is required'),
  country: z.string().min(1, 'Country is required'),
  nationality: z.string().min(1, 'Nationality is required'),
  studyLevel: z.string().min(1, 'Study level is required'),
  preferredIntake: z.string().min(1, 'Preferred intake is required'),
  howDidYouHear: z.string().optional(),
  message: z.string().min(10, 'Please add a short message'),
})

type FormValues = z.infer<typeof schema>

export default function ContactForm() {
  const [status, setStatus] = useState<{ type: 'success' | 'error'; message: string } | null>(null)
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm<FormValues>({
    resolver: zodResolver(schema),
  })

  async function onSubmit(values: FormValues) {
    setStatus(null)
    const response = await fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(values),
    })
    const data = await response.json()
    if (!response.ok) {
      setStatus({ type: 'error', message: data.error || 'Something went wrong. Please try again.' })
      return
    }
    setStatus({ type: 'success', message: "✓ Application received! We'll be in touch within 24 hours." })
    reset()
  }

  const error = (name: keyof FormValues) => errors[name] ? <span className="field-error">{errors[name]?.message}</span> : null

  return (
    <form className="contact-form" onSubmit={handleSubmit(onSubmit)}>
      <h3>Book your free consultation</h3>
      <p>Fill in the form and we&apos;ll respond within 24 hours.</p>
      {status ? <div className={`alert alert-${status.type}`}>{status.message}</div> : null}
      <div className="form-row">
        <div className="field"><label>First name</label><input {...register('firstName')} />{error('firstName')}</div>
        <div className="field"><label>Last name</label><input {...register('lastName')} />{error('lastName')}</div>
      </div>
      <div className="form-row">
        <div className="field"><label>Email</label><input type="email" {...register('email')} />{error('email')}</div>
        <div className="field"><label>Phone</label><input type="tel" {...register('phone')} />{error('phone')}</div>
      </div>
      <div className="form-row">
        <div className="field"><label>Country</label><input {...register('country')} />{error('country')}</div>
        <div className="field"><label>Nationality</label><input {...register('nationality')} />{error('nationality')}</div>
      </div>
      <div className="form-row">
        <div className="field">
          <label>Study level</label>
          <select {...register('studyLevel')} defaultValue="">
            <option value="" disabled>Select level</option>
            {['Foundation', 'Undergraduate', 'Postgraduate', 'PhD'].map((option) => <option key={option}>{option}</option>)}
          </select>
          {error('studyLevel')}
        </div>
        <div className="field">
          <label>Preferred intake</label>
          <select {...register('preferredIntake')} defaultValue="">
            <option value="" disabled>Select intake</option>
            {['Sep 2025', 'Jan 2026', 'Sep 2026'].map((option) => <option key={option}>{option}</option>)}
          </select>
          {error('preferredIntake')}
        </div>
      </div>
      <div className="field">
        <label>How did you hear about us?</label>
        <select {...register('howDidYouHear')} defaultValue="">
          <option value="">Select one</option>
          {['Google', 'Facebook', 'Instagram', 'Friend', 'WhatsApp', 'Other'].map((option) => <option key={option}>{option}</option>)}
        </select>
      </div>
      <div className="field">
        <label>Message</label>
        <textarea rows={5} placeholder="Tell us about your academic background and goals" {...register('message')} />
        {error('message')}
      </div>
      <button className="btn-green" type="submit" disabled={isSubmitting}>
        <IconSend size={18} /> {isSubmitting ? 'Sending...' : 'Send My Application'}
      </button>
    </form>
  )
}
