import { useEffect, useRef, useState } from 'react'
import type { ChangeEvent, KeyboardEvent } from 'react'
import { BackButton, Button, FieldError, Modal, PasswordField, TextField } from '../components/ui'
import PhotoCropper from './PhotoCropper'

export type Profile = { firstName: string; lastName: string; username: string; photo: string | null; email?: string }

type Step =
  | 'start'
  | 'phone'
  | 'password-existing'
  | 'password-new'
  | 'recovery'
  | 'recovery-sent'
  | 'otp'
  | 'profile'

// Mock "backend": accounts that already exist, and usernames that are taken.
const EXISTING_EMAILS = ['nisarga@example.com']
const MOCK_PASSWORD = 'Nisarga@1234'
const MOCK_OTP = '123456'
const TAKEN_USERNAMES = ['nisarga', 'admin', 'creator']

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

function Header() {
  return (
    <div className="mb-6 flex flex-col items-center text-center">
      <div className="mb-5 h-14 w-14 rounded-full bg-[repeating-conic-gradient(#e4e4e7_0_25%,#f4f4f5_0_50%)] bg-[length:10px_10px]" />
      <h2 className="text-[18px] font-semibold text-ink">Welcome to Creators.app</h2>
      <p className="mt-1 text-[13px] text-ink-soft">Please sign in or sign up below.</p>
    </div>
  )
}

function SocialButtons() {
  return (
    <div className="mt-5 flex flex-col gap-3 border-t border-line pt-5">
      <Button variant="outline" type="button" className="flex items-center justify-center gap-2 text-[14px]">
        <svg width="16" height="16" viewBox="0 0 48 48" aria-hidden>
          <path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9.1 3.6l6.8-6.8C35.9 2.4 30.4 0 24 0 14.6 0 6.5 5.4 2.6 13.2l7.9 6.1C12.4 13.6 17.7 9.5 24 9.5z"/>
          <path fill="#4285F4" d="M46.5 24.5c0-1.6-.1-3.1-.4-4.5H24v9h12.7c-.6 3-2.3 5.5-4.8 7.2l7.6 5.9c4.4-4.1 7-10.1 7-17.6z"/>
          <path fill="#FBBC05" d="M10.5 28.7a14.5 14.5 0 0 1 0-9.4l-7.9-6.1a24 24 0 0 0 0 21.6l7.9-6.1z"/>
          <path fill="#34A853" d="M24 48c6.5 0 11.9-2.1 15.9-5.8l-7.6-5.9c-2.1 1.4-4.9 2.3-8.3 2.3-6.3 0-11.6-4.1-13.5-9.8l-7.9 6.1C6.5 42.6 14.6 48 24 48z"/>
        </svg>
        Sign in with Google
      </Button>
      <Button variant="outline" type="button" className="flex items-center justify-center gap-2 text-[14px]">
        <svg width="16" height="16" viewBox="0 0 384 512" aria-hidden>
          <path d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7C63.3 141.2 4 184.8 4 273.5q0 39.3 14.4 81.2c12.8 36.7 59 126.7 107.2 125.2 25.2-.6 43-17.9 75.8-17.9 31.8 0 48.3 17.9 76.4 17.9 48.6-.7 90.4-82.5 102.6-119.3-65.2-30.7-61.7-90-61.7-91.9zm-56.6-164.2c27.3-32.4 24.8-61.9 24-72.5-24.1 1.4-52 16.4-67.9 34.9-17.5 19.8-27.8 44.3-25.6 71.9 26.1 2 49.9-11.4 69.5-34.3z"/>
        </svg>
        Sign in with Apple
      </Button>
    </div>
  )
}

function EmailChip({ email, onEdit }: { email: string; onEdit: () => void }) {
  return (
    <div className="flex h-11 items-center justify-between rounded-[10px] bg-[#f1efea] px-4 text-[14px]">
      <span>{email}</span>
      <button onClick={onEdit} className="font-semibold text-ink">
        Edit
      </button>
    </div>
  )
}

export const EXISTING_PROFILE: Profile = { firstName: 'Nisarga', lastName: 'M', username: 'nisarga', photo: null, email: 'nisarga@example.com' }

export default function AuthFlow({
  onDone,
  onClose,
}: {
  onDone: (p: Profile, returning?: boolean) => void
  onClose: () => void
}) {
  const [step, setStep] = useState<Step>('start')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState<string | null>(null)

  const go = (s: Step) => {
    setError(null)
    setStep(s)
  }

  // ---- start (email) ----
  if (step === 'start') {
    const submit = () => {
      if (!EMAIL_RE.test(email.trim())) return setError('Please enter a valid email address.')
      setPassword('')
      go(EXISTING_EMAILS.includes(email.trim().toLowerCase()) ? 'password-existing' : 'password-new')
    }
    return (
      <Modal onClose={onClose}>
        <Header />
        <div className="mb-2 flex items-center justify-between text-[14px]">
          <label htmlFor="email" className="font-medium">Email</label>
          <button onClick={() => go('phone')} className="flex items-center gap-1.5 text-ink-soft hover:text-ink">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden><rect x="7" y="2" width="10" height="20" rx="2"/><path d="M11 18h2"/></svg> Use Mobile Number
          </button>
        </div>
        <TextField
          autoFocus
          id="email"
          placeholder="you@email.com"
          value={email}
          invalid={!!error}
          onChange={(e) => {
            setEmail(e.target.value)
            setError(null)
          }}
          onKeyDown={(e) => e.key === 'Enter' && email && submit()}
        />
        {error && <FieldError>{error}</FieldError>}
        <Button className="mt-4" disabled={!email.trim()} onClick={submit}>
          Continue with Email
        </Button>
        <SocialButtons />
      </Modal>
    )
  }

  // ---- phone ----
  if (step === 'phone') {
    const digits = phone.replace(/\D/g, '')
    const submit = () => {
      if (digits.length !== 10) return setError('Please enter a valid 10-digit mobile number.')
      go('otp')
    }
    return (
      <Modal onClose={onClose}>
        <Header />
        <div className="mb-2 flex items-center justify-between text-[14px]">
          <label htmlFor="phone" className="font-medium">Mobile number</label>
          <button onClick={() => go('start')} className="flex items-center gap-1.5 text-ink-soft hover:text-ink">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg> Use Email
          </button>
        </div>
        <TextField
          autoFocus
          id="phone"
          inputMode="tel"
          placeholder="+91 00000 00000"
          value={phone}
          invalid={!!error}
          onChange={(e) => {
            setPhone(e.target.value.replace(/[^\d+\s]/g, ''))
            setError(null)
          }}
          onKeyDown={(e) => e.key === 'Enter' && digits && submit()}
        />
        {error && <FieldError>{error}</FieldError>}
        <Button className="mt-4" disabled={!digits} onClick={submit}>
          Send Code
        </Button>
      </Modal>
    )
  }

  // ---- password: existing account ----
  if (step === 'password-existing') {
    const submit = () => {
      if (password !== MOCK_PASSWORD) return setError('Incorrect password. Try again or reset it.')
      onDone(EXISTING_PROFILE, true)
    }
    return (
      <Modal>
        <BackButton onClick={() => go('start')} />
        <EmailChip email={email} onEdit={() => go('start')} />
        <h2 className="mt-5 text-[16px] font-semibold">Enter your password</h2>
        <p className="mt-1 text-[13px] text-ink-soft">Welcome back! Enter your password to continue.</p>
        <PasswordField
          autoFocus
          className="mt-4"
          placeholder="Enter your password"
          value={password}
          invalid={!!error}
          onChange={(e) => {
            setPassword(e.target.value)
            setError(null)
          }}
          onKeyDown={(e) => e.key === 'Enter' && password && submit()}
        />
        {error && <FieldError>{error}</FieldError>}
        <button
          onClick={() => go('recovery')}
          className="ml-auto mt-2 block text-[13px] font-semibold text-ink"
        >
          Forgot password?
        </button>
        <Button className="mt-4" disabled={!password} onClick={submit}>
          Log In
        </Button>
        <p className="mt-3 text-center text-[11px] text-zinc-400">Demo password: {MOCK_PASSWORD}</p>
      </Modal>
    )
  }

  // ---- password: new account ----
  if (step === 'password-new') {
    const strong = password.length >= 8 && /[a-z]/i.test(password) && /\d/.test(password) && /[^a-z0-9]/i.test(password)
    const submit = () => {
      if (!strong) return setError('Password must be 8+ characters and include a letter, a number, and a symbol')
      go('otp')
    }
    return (
      <Modal>
        <BackButton onClick={() => go('start')} />
        <EmailChip email={email} onEdit={() => go('start')} />
        <h2 className="mt-5 text-[16px] font-semibold">Create a password</h2>
        <p className="mt-1 text-[13px] text-ink-soft">You&apos;re creating a new Creators.app account.</p>
        <PasswordField
          autoFocus
          className="mt-4"
          placeholder="Create a password"
          value={password}
          invalid={!!error}
          onChange={(e) => {
            setPassword(e.target.value)
            setError(null)
          }}
          onKeyDown={(e) => e.key === 'Enter' && password && submit()}
        />
        {error ? (
          <FieldError>{error}</FieldError>
        ) : (
          <p className="mt-2 text-[12px] text-ink-soft">Use 8+ characters with a mix of letters, numbers &amp; symbols.</p>
        )}
        <Button className="mt-4" disabled={!password || !!error} onClick={submit}>
          Create Account
        </Button>
      </Modal>
    )
  }

  // ---- recovery ----
  if (step === 'recovery') {
    return (
      <Modal>
        <BackButton onClick={() => go('password-existing')} />
        <EmailChip email={email} onEdit={() => go('start')} />
        <h2 className="mt-5 text-[16px] font-semibold">Reset your password</h2>
        <p className="mt-1 text-[13px] text-ink-soft">We&apos;ll send a reset link to the email above.</p>
        <Button className="mt-5" onClick={() => go('recovery-sent')}>
          Send Reset Link
        </Button>
      </Modal>
    )
  }

  if (step === 'recovery-sent') {
    return (
      <Modal>
        <BackButton onClick={() => go('recovery')} />
        <EmailChip email={email} onEdit={() => go('start')} />
        <h2 className="mt-5 text-[16px] font-semibold">Check your inbox</h2>
        <p className="mt-1 text-[13px] text-ink-soft">We&apos;ve sent a password reset link to {email}.</p>
        <Button className="mt-5" onClick={() => go('password-existing')}>
          Back to Log In
        </Button>
        <p className="mt-4 text-[12px] text-ink-soft">
          Didn&apos;t get it?{' '}
          <button onClick={() => go('recovery')} className="font-medium text-ink">
            Resend link
          </button>
        </p>
      </Modal>
    )
  }

  // ---- otp ----
  if (step === 'otp') {
    return (
      <OtpStep
        target={phone ? `+91 ${phone.replace(/^\+?91/, '').trim()}` : email}
        onBack={() => go(phone ? 'phone' : 'password-new')}
        onVerified={() => go('profile')}
      />
    )
  }

  // ---- profile ----
  return <ProfileStep onDone={(p) => onDone({ ...p, email: email.trim() })} />
}

function OtpStep({ target, onBack, onVerified }: { target: string; onBack: () => void; onVerified: () => void }) {
  const [digits, setDigits] = useState<string[]>(Array(6).fill(''))
  const [error, setError] = useState<string | null>(null)
  const [seconds, setSeconds] = useState(30)
  const refs = useRef<(HTMLInputElement | null)[]>([])

  useEffect(() => {
    if (seconds <= 0) return
    const t = setTimeout(() => setSeconds((s) => s - 1), 1000)
    return () => clearTimeout(t)
  }, [seconds])

  const set = (i: number, v: string) => {
    const chars = v.replace(/\D/g, '')
    setError(null)
    if (chars.length > 1) {
      // autofill / fast typing: spread across the boxes starting at this one
      setDigits((prev) => prev.map((d, idx) => (idx >= i && chars[idx - i] ? chars[idx - i] : d)))
      refs.current[Math.min(i + chars.length, 5)]?.focus()
      return
    }
    setDigits((prev) => prev.map((d, idx) => (idx === i ? chars : d)))
    if (chars && i < 5) refs.current[i + 1]?.focus()
  }
  const onKey = (i: number, e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && !digits[i] && i > 0) refs.current[i - 1]?.focus()
  }
  const onPaste = (e: React.ClipboardEvent) => {
    const text = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, 6)
    if (!text) return
    e.preventDefault()
    setDigits(Array.from({ length: 6 }, (_, i) => text[i] ?? ''))
    refs.current[Math.min(text.length, 5)]?.focus()
  }
  const code = digits.join('')
  const verify = () => {
    if (code !== MOCK_OTP) return setError('That code didn\'t match. Try again.')
    onVerified()
  }

  return (
    <Modal>
      <BackButton onClick={onBack} />
      <h2 className="text-[16px] font-semibold">Enter verification code</h2>
      <p className="mt-1 text-[13px] text-ink-soft">We sent a 6-digit code to {target}.</p>
      <div className="mt-5 flex justify-between" onPaste={onPaste}>
        {digits.map((d, i) => (
          <input
            key={i}
            ref={(el) => {
              refs.current[i] = el
            }}
            value={d}
            autoFocus={i === 0}
            maxLength={6}
            inputMode="numeric"
            aria-label={`Digit ${i + 1}`}
            onChange={(e: ChangeEvent<HTMLInputElement>) => set(i, e.target.value)}
            onKeyDown={(e) => {
              onKey(i, e)
              if (e.key === 'Enter' && code.length === 6) verify()
            }}
            className={`h-12 w-12 rounded-[10px] border bg-white text-center text-[18px] outline-none focus:border-ink ${
              error ? 'border-danger text-danger' : 'border-line'
            }`}
          />
        ))}
      </div>
      {error && <FieldError>{error}</FieldError>}
      <p className="mt-4 text-center text-[11px] text-ink-soft">
        Didn&apos;t get a code?{' '}
        {seconds > 0 ? (
          <span className="text-ink">Resend in 00:{String(seconds).padStart(2, '0')}</span>
        ) : (
          <button onClick={() => setSeconds(30)} className="font-semibold text-ink">
            Resend
          </button>
        )}
      </p>
      <Button className="mt-4" disabled={code.length < 6} onClick={verify}>
        Verify
      </Button>
      <p className="mt-3 text-center text-[11px] text-zinc-400">Demo code: {MOCK_OTP}</p>
    </Modal>
  )
}

function ProfileStep({ onDone }: { onDone: (p: Profile) => void }) {
  const [firstName, setFirstName] = useState('')
  const [lastName, setLastName] = useState('')
  const [username, setUsername] = useState('')
  const [photo, setPhoto] = useState<string | null>(null)
  const [photoError, setPhotoError] = useState<string | null>(null)
  const [cropSrc, setCropSrc] = useState<string | null>(null)
  const [submitted, setSubmitted] = useState(false)
  const fileRef = useRef<HTMLInputElement>(null)

  const clean = username.trim().toLowerCase()
  const taken = TAKEN_USERNAMES.includes(clean)
  const usernameErr = !clean
    ? 'Choose a username.'
    : !/^[a-z0-9_.]{3,20}$/.test(clean)
      ? 'Use 3–20 letters, numbers, dots or underscores.'
      : taken
        ? 'This username is already taken.'
        : null
  const suggestions = [`${clean}.${lastName.trim().toLowerCase() || 'official'}`, `${clean}_${(lastName.trim()[0] ?? 'x').toLowerCase()}`, `its${clean}`]
  const filled = firstName.trim() && lastName.trim() && clean

  const pick = (file?: File) => {
    if (!file) return
    if (!['image/png', 'image/jpeg'].includes(file.type) || file.size > 5 * 1024 * 1024) {
      setPhoto(null)
      return setPhotoError('This file is too large. Please use a PNG or JPG under 5MB.')
    }
    setPhotoError(null)
    setCropSrc(URL.createObjectURL(file))
  }

  const submit = () => {
    setSubmitted(true)
    if (!photo) return setPhotoError('A profile photo is required.')
    if (usernameErr) return
    onDone({ firstName: firstName.trim(), lastName: lastName.trim(), username: clean, photo })
  }

  return (
    <Modal width={390} padding={28}>
      <h2 className="text-center text-[22px] font-bold text-ink">Complete your profile</h2>
      <p className="mt-3 text-center text-[13px] text-ink-soft">This is how fans will see you.</p>
      <div className="mt-4 flex flex-col items-center">
        <button
          type="button"
          onClick={() => fileRef.current?.click()}
          aria-label="Upload profile photo"
          className={`relative flex h-[78px] w-[78px] items-center justify-center overflow-hidden rounded-full bg-zinc-300 ${
            photoError ? 'ring-2 ring-danger' : ''
          }`}
        >
          {photo ? (
            <img src={photo} alt="" className="h-full w-full object-cover" />
          ) : (
            <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#6b6b73" strokeWidth="1.8">
              <circle cx="12" cy="8" r="4" />
              <path d="M4 21c0-4 4-6 8-6s8 2 8 6z" />
            </svg>
          )}
        </button>
        <span className="-mt-3 ml-14 flex h-5 w-5 items-center justify-center rounded-full bg-ink text-[12px] text-white">
          +
        </span>
        <input
          ref={fileRef}
          type="file"
          accept="image/png,image/jpeg"
          hidden
          onChange={(e) => {
            pick(e.target.files?.[0])
            e.target.value = ''
          }}
        />
        {photoError && <FieldError>{photoError}</FieldError>}
      </div>

      {cropSrc && (
        <PhotoCropper
          src={cropSrc}
          onCancel={() => setCropSrc(null)}
          onRetry={() => {
            setCropSrc(null)
            fileRef.current?.click()
          }}
          onSave={(url) => {
            setPhoto(url)
            setCropSrc(null)
          }}
        />
      )}

      <div className="mt-4 grid grid-cols-2 gap-3">
        <div>
          <label className="mb-1.5 block text-[12px] text-ink-soft">First Name</label>
          <TextField autoFocus placeholder="First name" value={firstName} onChange={(e) => setFirstName(e.target.value)} />
        </div>
        <div>
          <label className="mb-1.5 block text-[12px] text-ink-soft">Last Name</label>
          <TextField placeholder="Last name" value={lastName} onChange={(e) => setLastName(e.target.value)} />
        </div>
      </div>
      <div className="mt-4">
        <label className="mb-1.5 block text-[12px] text-ink-soft">Username</label>
        <TextField
          placeholder="Choose a username"
          value={username}
          invalid={submitted && !!usernameErr}
          onChange={(e) => setUsername(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && filled && submit()}
        />
        {submitted && usernameErr && <FieldError>{usernameErr}</FieldError>}
        {submitted && taken && (
          <div className="mt-2 flex flex-wrap items-center gap-2 text-[11px] text-ink-soft">
            Try:
            {suggestions.map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => {
                  setUsername(s)
                  setSubmitted(false)
                }}
                className="rounded-full bg-zinc-100 px-2.5 py-1 text-ink hover:bg-zinc-200"
              >
                {s}
              </button>
            ))}
          </div>
        )}
        <p className="mt-3 text-center text-[11px] text-ink-soft">creators.app/{clean || 'username'}</p>
      </div>
      <Button className="mt-4" disabled={!filled} onClick={submit}>
        Continue
      </Button>
    </Modal>
  )
}
