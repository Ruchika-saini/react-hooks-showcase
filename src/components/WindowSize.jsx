import React, { useEffect, useState } from 'react'

export default function WindowSize() {
  const [size, setSize] = useState({ w: window.innerWidth, h: window.innerHeight })
  useEffect(() => {
    const onResize = () => setSize({ w: window.innerWidth, h: window.innerHeight })
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize) // cleanup listener
  }, [])

  return (
    <div>
      <h3>useEffect: Window resize listener</h3>
      <p className="muted">Cleans up on unmount to avoid leaks.</p>
      <div className="pill">width: {size.w}px</div>
      <div className="pill">height: {size.h}px</div>
    </div>
  )
}
