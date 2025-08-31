import React, { useEffect, useState } from 'react'
import useInterval from '../hooks/useInterval.js'

export default function IntervalCounter() {
  const [count, setCount] = useState(0)
  const [running, setRunning] = useState(false)
  useInterval(() => setCount(c => c + 1), running ? 1000 : null)

  useEffect(() => {
    if (count >= 10) setRunning(false) // effect dependent on state
  }, [count])

  return (
    <div>
      <h3>useEffect: Interval + cleanup</h3>
      <p className="muted">Custom hook uses effect to start/stop interval; auto-stops at 10.</p>
      <div className="row">
        <span className="pill">tick: {count}</span>
        <button onClick={() => setRunning(r => !r)}>{running ? 'Pause' : 'Start'}</button>
        <button onClick={() => { setCount(0); setRunning(false); }}>Reset</button>
      </div>
    </div>
  )
}
