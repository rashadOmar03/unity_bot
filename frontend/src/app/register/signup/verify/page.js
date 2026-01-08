 'use client'

import Link from 'next/link'
import '../../register.css'
import unitylogo from '@/app/assets/unitylogo.png'
import ieeelogo from '@/app/assets/ieee.png'
import image from '@/app/assets/aast.webp'
import Image from 'next/image'
import { useState } from 'react'
import { redirect } from 'next/dist/server/api-utils'
import { useRouter } from 'next/navigation'

export default function Verify() {
  const [form, setForm] = useState({ email: '', code: '' })
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const router = useRouter()

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setError('')
    setSuccess('')

    if (!form.email || !form.code) {
      setError('Please fill in both email and verification code.')
      return
    }

    const apiBase = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000'

    fetch(`${apiBase}/auth/verify`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: form.email, code: form.code }),
    })
      .then(async (res) => {
        const data = await res.json()
        if (!res.ok) throw new Error(data.error || data.message || 'Verification failed')
        setSuccess(data.message || 'Verified successfully')
        router.push('/register/login')
      })
      .catch((err) => setError(err.message))
  }

  return (
    <main className="splitContainer">
      <div className="left">
        <Image src={image} alt="Welcome" className="leftImage" />
      </div>

      <div className="right">
        <div className="inner">
          <div className="organization-logos">
            <Image src={unitylogo} alt="Unity x IEEE" className="collab-organization-logo-unity" />
            <Image src={ieeelogo} alt="Unity x IEEE" className="collab-organization-logo-ieee" />
          </div>

          <h1 className="welcome-title">Verify your account</h1>
          <p className="description">Enter the verification code sent to your email to activate your account.</p>

          <form className="form" onSubmit={handleSubmit} noValidate>
            <div className="form-group">
              <label htmlFor="email">Email address</label>
              <input id="email" name="email" type="email" value={form.email} onChange={handleChange} required />
            </div>

            <div className="form-group">
              <label htmlFor="code">Verification code</label>
              <input id="code" name="code" value={form.code} onChange={handleChange} required />
            </div>

            {error && <div className="error" role="alert">{error}</div>}
            {success && <div className="success" role="status">{success}</div>}

            <div className="form-actions">
              <button type="submit" className="submitBtn">Verify</button>
              <Link href="/register/login" className="cancelBtn">Back to login</Link>
            </div>
          </form>
        </div>
      </div>
    </main>
  )
}
