import React, { useState } from 'react'

export default function Counter() {
  const [count, setCount] = useState(0)
  return (
    <div>
      <h3>useState: Counter</h3>
      <p className="muted">Simple state with updater form and batching demo.</p>
      <div className="row">
        <button onClick={() => setCount(c => c - 1)}>-1</button>
        <span className="pill">count: {count}</span>
        <button onClick={() => setCount(c => c + 1)}>+1</button>
        <button onClick={() => { setCount(c => c + 1); setCount(c => c + 1); }}>+2 (batched)</button>
      </div>
    </div>
  )
}
