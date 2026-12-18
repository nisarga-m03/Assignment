import { useEffect, useRef, useState } from 'react'
import type { ChangeEvent, KeyboardEvent } from 'react'
import { BackButton, Button, FieldError, Modal, PasswordField, TextField } from '../components/ui'

export type Profile = { firstName: string; lastName: string; username: string; photo: string | null }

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
const EXISTING_EMAILS = ['aanya@example.com']
const MOCK_PASSWORD = 'Aanya@1234'
const MOCK_OTP = '123456'
const TAKEN_USERNAMES = ['aanya', 'admin', 'creator']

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
        <span className="text-[16px] font-bold text-[#4285f4]">G</span> Sign in with Google
      </Button>
      <Button variant="outline" type="button" className="flex items-center justify-center gap-2 text-[14px]">
        <span aria-hidden></span> Sign in with Apple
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

export default function AuthFlow({ onDone, onClose }: { onDone: (p: Profile) => void; onClose: () => void }) {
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
      <Modal>
        <Header />
        <div className="mb-2 flex items-center justify-between text-[14px]">
          <label htmlFor="email" className="font-medium">Email</label>
          <button onClick={() => go('phone')} className="flex items-center gap-1.5 text-ink-soft hover:text-ink">
            <span aria-hidden>▯</span> Use Mobile Number
          </button>
        </div>
        <TextField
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
        <button onClick={onClose} className="sr-only">Close</button>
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
      <Modal>
        <Header />
        <div className="mb-2 flex items-center justify-between text-[14px]">
          <label htmlFor="phone" className="font-medium">Mobile number</label>
          <button onClick={() => go('start')} className="flex items-center gap-1.5 text-ink-soft hover:text-ink">
            <span aria-hidden>✉</span> Use Email
          </button>
        </div>
        <TextField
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
      if (password !== MOCK_PASSWORD) return setError('Incorrect password. Please try again.')
      go('profile')
    }
    return (
      <Modal>
        <BackButton onClick={() => go('start')} />
        <EmailChip email={email} onEdit={() => go('start')} />
        <h2 className="mt-5 text-[16px] font-semibold">Enter your password</h2>
        <p className="mt-1 text-[13px] text-ink-soft">Welcome back! Enter your password to continue.</p>
        <PasswordField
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
      if (!strong) return setError('Password is too weak. Use 8+ characters with letters, numbers & symbols.')
      go('otp')
    }
    return (
      <Modal>
        <BackButton onClick={() => go('start')} />
        <EmailChip email={email} onEdit={() => go('start')} />
        <h2 className="mt-5 text-[16px] font-semibold">Create a password</h2>
        <p className="mt-1 text-[13px] text-ink-soft">You&apos;re creating a new Creators.app account.</p>
        <PasswordField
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
        <Button className="mt-4" disabled={!password} onClick={submit}>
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
        <h2 className="text-[16px] font-semibold">Reset your password</h2>
        <p className="mt-1 text-[13px] text-ink-soft">
          We&apos;ll send a reset link to the email below.
        </p>
        <div className="mt-4">
          <EmailChip email={email} onEdit={() => go('start')} />
        </div>
        <Button className="mt-4" onClick={() => go('recovery-sent')}>
          Send Reset Link
        </Button>
      </Modal>
    )
  }

  if (step === 'recovery-sent') {
    return (
      <Modal>
        <BackButton onClick={() => go('recovery')} />
        <h2 className="text-[16px] font-semibold">Check your inbox</h2>
        <p className="mt-1 text-[13px] text-ink-soft">
          We sent a password reset link to <span className="font-medium text-ink">{email}</span>.
        </p>
        <p className="mt-5 text-center text-[12px] text-ink-soft">
          Didn&apos;t get it?{' '}
          <button onClick={() => go('recovery')} className="font-semibold text-ink">
            Resend link
          </button>
        </p>
        <Button className="mt-4" onClick={() => go('password-existing')}>
          Back to log in
        </Button>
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
  return <ProfileStep onDone={onDone} />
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
    const next = [...digits]
    next[i] = v.replace(/\D/g, '').slice(-1)
    setDigits(next)
    setError(null)
    if (next[i] && i < 5) refs.current[i + 1]?.focus()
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
    if (code !== MOCK_OTP) return setError('Incorrect code. Please try again.')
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
            inputMode="numeric"
            aria-label={`Digit ${i + 1}`}
            onChange={(e: ChangeEvent<HTMLInputElement>) => set(i, e.target.value)}
            onKeyDown={(e) => onKey(i, e)}
            className={`h-12 w-12 rounded-[10px] border bg-white text-center text-[18px] outline-none focus:border-ink ${
              error ? 'border-danger' : 'border-line'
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
  const [submitted, setSubmitted] = useState(false)
  const fileRef = useRef<HTMLInputElement>(null)

  const clean = username.trim().toLowerCase()
  const taken = TAKEN_USERNAMES.includes(clean)
  const usernameErr = !clean
    ? 'Choose a username.'
    : !/^[a-z0-9_.]{3,20}$/.test(clean)
      ? 'Use 3–20 letters, numbers, dots or underscores.'
      : taken
        ? 'This username is taken. Try another.'
        : null
  const filled = firstName.trim() && lastName.trim() && clean

  const pick = (file?: File) => {
    if (!file) return
    if (!['image/png', 'image/jpeg'].includes(file.type) || file.size > 5 * 1024 * 1024) {
      setPhoto(null)
      return setPhotoError('This file is too large. Please use a PNG or JPG under 5MB.')
    }
    setPhotoError(null)
    setPhoto(URL.createObjectURL(file))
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
          onChange={(e) => pick(e.target.files?.[0])}
        />
        {photoError && <FieldError>{photoError}</FieldError>}
      </div>

      <div className="mt-4 grid grid-cols-2 gap-3">
        <div>
          <label className="mb-1.5 block text-[12px] text-ink-soft">First Name</label>
          <TextField placeholder="First name" value={firstName} onChange={(e) => setFirstName(e.target.value)} />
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
        />
        {submitted && usernameErr && <FieldError>{usernameErr}</FieldError>}
        <p className="mt-3 text-center text-[11px] text-ink-soft">creators.app/{clean || 'username'}</p>
      </div>
      <Button className="mt-4" disabled={!filled} onClick={submit}>
        Continue
      </Button>
    </Modal>
  )
}
