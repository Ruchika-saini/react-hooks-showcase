import React, { useEffect, useState } from 'react'

function Child({ value }) {
  const [derived, setDerived] = useState(value * 2)
  // Derived state effect runs when prop changes
  useEffect(() => { setDerived(value * 2) }, [value])
  return (
    <div>
      <p className="muted">Child derives state from prop via effect</p>
      <div className="pill">parent: {value}</div>
      <div className="pill">derived x2: {derived}</div>
    </div>
  )
}

export default function ParentChild() {
  const [n, setN] = useState(1)
  return (
    <div>
      <h3>Parent → Child: Dependent effect</h3>
      <div className="row">
        <button onClick={() => setN(n => Math.max(0, n - 1))}>-</button>
        <span className="pill">n: {n}</span>
        <button onClick={() => setN(n => n + 1)}>+</button>
      </div>
      <Child value={n} />
    </div>
  )
}
