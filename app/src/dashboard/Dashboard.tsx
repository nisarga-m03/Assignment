import { useCallback, useRef, useState } from 'react'
import Shell from './Shell'
import type { Route } from './Shell'
import { StoreProvider } from './store'
import Home from './pages/Home'
import BookingsIntro from './pages/BookingsIntro'
import Calls from './pages/Calls'
import Availability, { UnsavedModal } from './pages/Availability'
import type { AvailabilityHandle } from './pages/Availability'
import { Analytics, Brands, DmAutomation, Learn, Messages, SchedulingPosts, Wallet } from './pages/More'

export default function Dashboard({
  firstName,
  username,
  fullName,
  email,
  photo,
  onSignOut,
}: {
  firstName: string
  username: string
  fullName: string
  email: string
  photo: string | null
  onSignOut: () => void
}) {
  const [route, setRoute] = useState<Route>('home')
  const [setupDone, setSetupDone] = useState(false)
  const [pending, setPending] = useState<Route | null>(null)
  const avail = useRef<AvailabilityHandle>({ dirty: false, save: () => {}, discard: () => {} })
  const onHandle = useCallback((h: AvailabilityHandle) => {
    avail.current = h
  }, [])

  const go = (r: Route) => {
    if (route === 'availability' && r !== 'availability' && avail.current.dirty) {
      setPending(r)
      return
    }
    setRoute(r)
  }

  return (
    <StoreProvider>
      <Shell route={route} onNavigate={go} username={username} user={{ name: fullName, email, photo }} onSignOut={onSignOut}>
        <div key={route} className="page-enter">
        {route === 'home' && <Home name={firstName} username={username} onOpenBookings={() => go('bookings')} />}
        {route === 'bookings' &&
          (setupDone ? (
            <Calls onManage={() => setRoute('availability')} />
          ) : (
            <BookingsIntro onSetup={() => setRoute('availability')} />
          ))}
        {route === 'messages' && <Messages />}
        {route === 'analytics' && <Analytics />}
        {route === 'brands' && <Brands />}
        {route === 'dm' && <DmAutomation />}
        {route === 'posts' && <SchedulingPosts />}
        {route === 'wallet' && <Wallet />}
        {route === 'learn' && <Learn />}
        {route === 'availability' && (
          <Availability username={username} onBack={() => setRoute('bookings')} onHandle={onHandle} onFirstSave={() => setSetupDone(true)} />
        )}
        </div>
      </Shell>
      {pending && (
        <UnsavedModal
          variant="leave"
          onStay={() => setPending(null)}
          onDiscard={() => {
            avail.current.discard()
            setRoute(pending)
            setPending(null)
          }}
          onSave={() => {
            avail.current.save()
            const next = pending
            setPending(null)
            setTimeout(() => setRoute(next), 950)
          }}
        />
      )}
    </StoreProvider>
  )
}
