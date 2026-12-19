import { useState } from 'react'
import Landing from './auth/Landing'
import AuthFlow from './auth/AuthFlow'
import type { Profile } from './auth/AuthFlow'
import Website from './auth/Website'
import Dashboard from './dashboard/Dashboard'

type Stage = 'landing' | 'website' | 'dashboard'

const SESSION_KEY = 'creators.session'

function loadSession(): Profile | null {
  try {
    const raw = localStorage.getItem(SESSION_KEY)
    return raw ? (JSON.parse(raw) as Profile) : null
  } catch {
    return null
  }
}

function saveSession(p: Profile | null) {
  try {
    if (p) localStorage.setItem(SESSION_KEY, JSON.stringify(p))
    else localStorage.removeItem(SESSION_KEY)
  } catch {
    /* storage unavailable: stay signed in for this tab only */
  }
}

export default function App() {
  const [profile, setProfile] = useState<Profile | null>(loadSession)
  const [stage, setStage] = useState<Stage>(() =>
    profile || new URLSearchParams(window.location.search).get('stage') === 'dashboard' ? 'dashboard' : 'landing',
  )
  const [showAuth, setShowAuth] = useState(false)

  if (stage === 'website' && profile) {
    return <Website profile={profile} onDone={() => setStage('dashboard')} />
  }

  if (stage === 'dashboard') {
    return (
      <Dashboard
        firstName={profile?.firstName ?? 'Nisarga'}
        username={profile?.username ?? 'nisarga'}
        fullName={profile ? `${profile.firstName} ${profile.lastName}`.trim() : 'Nisarga M'}
        email={profile?.email ?? 'nisarga@example.com'}
        photo={profile?.photo ?? null}
        onSignOut={() => {
          saveSession(null)
          setProfile(null)
          setStage('landing')
          window.history.replaceState(null, '', window.location.pathname)
        }}
      />
    )
  }

  return (
    <>
      <Landing onSignIn={() => setShowAuth(true)} chat={!showAuth} />
      {showAuth && (
        <AuthFlow
          onDone={(p, returning) => {
            saveSession(p)
            setProfile(p)
            setShowAuth(false)
            setStage(returning ? 'dashboard' : 'website')
          }}
          onClose={() => setShowAuth(false)}
        />
      )}
    </>
  )
}
