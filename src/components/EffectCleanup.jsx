import React, { useEffect, useState } from 'react'

export default function EffectCleanup() {
  const [seconds, setSeconds] = useState(0)

  useEffect(() => {
    const start = Date.now()
    const id = setInterval(() => setSeconds(Math.floor((Date.now() - start)/1000)), 250)
    return () => clearInterval(id) // proves cleanup on unmount
  }, [])

  return (
    <div>
      <p className="muted">This component starts a timer when mounted and clears it on unmount.</p>
      <div className="pill">alive: {seconds}s</div>
    </div>
  )
}
