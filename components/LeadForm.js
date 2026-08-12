'use client'

import { useState } from 'react'
import { useToast } from '@/components/Toast'

const inquiryTypes = ['Retail Stockist', 'Distributor', 'Catering / Bulk Order', 'Other']

const initialForm = {
  name: '',
  phone: '',
  email: '',
  city: '',
  inquiryType: inquiryTypes[0],
  message: '',
}

export default function LeadForm() {
  const showToast = useToast()
  const [form, setForm] = useState(initialForm)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // idle | submitting | success | error

  function update(field, value) {
    setForm((f) => ({ ...f, [field]: value }))
  }

  function validate() {
    const e = {}
    if (!form.name.trim()) e.name = 'Please tell us your name.'
    if (!/^[0-9+\-\s]{7,15}$/.test(form.phone.trim())) e.phone = 'Enter a valid phone number.'
    if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      e.email = 'Enter a valid email, or leave it blank.'
    }
    if (!form.city.trim()) e.city = 'Please tell us your city.'
    return e
  }

  async function handleSubmit(ev) {
    ev.preventDefault()
    const validationErrors = validate()
    setErrors(validationErrors)
    if (Object.keys(validationErrors).length > 0) {
      showToast('Please fix the highlighted fields', 'error')
      return
    }

    setStatus('submitting')
    try {
      const res = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      if (!res.ok) throw new Error('Request failed')
      setStatus('success')
      setForm(initialForm)
      showToast("Thanks! We've got your details.")
    } catch (err) {
      setStatus('error')
      showToast('Something went wrong. Please try again.', 'error')
    }
  }

  if (status === 'success') {
    return (
      <div className="bg-milk-50 border border-pasture-200 rounded-3xl shadow-xl p-10 text-center">
        <div className="mx-auto w-14 h-14 rounded-full bg-pasture-800 text-milk-100 flex items-center justify-center text-2xl">
          ✓
        </div>
        <h2 className="font-display text-2xl font-semibold text-pasture-900 mt-4">
          Thanks — we've got your details.
        </h2>
        <p className="mt-2 text-pasture-800/80">
          Someone from the Hatsun Curd team will call you back within one business day.
        </p>
        <button
          onClick={() => setStatus('idle')}
          className="mt-6 text-sm font-semibold text-clay-600 hover:text-clay-700"
        >
          Submit another enquiry
        </button>
      </div>
    )
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="bg-milk-50 border border-pasture-200 rounded-3xl shadow-xl p-6 md:p-10 space-y-5"
    >
      <div className="grid md:grid-cols-2 gap-5">
        <Field label="Full name" error={errors.name}>
          <input
            type="text"
            value={form.name}
            onChange={(e) => update('name', e.target.value)}
            placeholder="e.g. Priya Ramesh"
            className={inputClass(errors.name)}
          />
        </Field>

        <Field label="Phone number" error={errors.phone}>
          <input
            type="tel"
            value={form.phone}
            onChange={(e) => update('phone', e.target.value)}
            placeholder="e.g. 98765 43210"
            className={inputClass(errors.phone)}
          />
        </Field>

        <Field label="Email (optional)" error={errors.email}>
          <input
            type="email"
            value={form.email}
            onChange={(e) => update('email', e.target.value)}
            placeholder="you@example.com"
            className={inputClass(errors.email)}
          />
        </Field>

        <Field label="City" error={errors.city}>
          <input
            type="text"
            value={form.city}
            onChange={(e) => update('city', e.target.value)}
            placeholder="e.g. Erode"
            className={inputClass(errors.city)}
          />
        </Field>
      </div>

      <Field label="I'm reaching out as a">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {inquiryTypes.map((type) => (
            <button
              type="button"
              key={type}
              onClick={() => update('inquiryType', type)}
              className={`text-sm font-medium rounded-xl px-3 py-2.5 border transition-colors ${
                form.inquiryType === type
                  ? 'bg-pasture-800 border-pasture-800 text-milk-100'
                  : 'border-pasture-200 text-pasture-800 hover:border-pasture-400'
              }`}
            >
              {type}
            </button>
          ))}
        </div>
      </Field>

      <Field label="Anything else we should know? (optional)">
        <textarea
          value={form.message}
          onChange={(e) => update('message', e.target.value)}
          rows={4}
          placeholder="Tell us about your store, event, or order size..."
          className={inputClass()}
        />
      </Field>

      {status === 'error' && (
        <p className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-xl px-4 py-3">
          Something went wrong sending your details. Please try again.
        </p>
      )}

      <button
        type="submit"
        disabled={status === 'submitting'}
        className="w-full rounded-full bg-clay-600 text-milk-100 py-3.5 font-semibold hover:bg-clay-700 active:scale-95 transition-all disabled:opacity-60"
      >
        {status === 'submitting' ? 'Sending…' : 'Send My Details'}
      </button>
      <p className="text-xs text-pasture-800/60 text-center">
        We'll only use these details to get in touch about Hatsun Curd. No spam.
      </p>
    </form>
  )
}

function Field({ label, error, children }) {
  return (
    <label className="block">
      <span className="text-sm font-semibold text-pasture-900">{label}</span>
      <div className="mt-1.5">{children}</div>
      {error && <span className="mt-1 block text-xs text-red-600">{error}</span>}
    </label>
  )
}

function inputClass(error) {
  return `w-full rounded-xl border px-4 py-2.5 text-pasture-900 placeholder:text-pasture-400 focus:outline-none focus:ring-2 focus:ring-pasture-500 ${
    error ? 'border-red-400' : 'border-pasture-200'
  }`
}
