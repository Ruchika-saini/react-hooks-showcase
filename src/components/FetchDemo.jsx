import React, { useEffect, useState } from 'react'

// Demonstrates: effect on mount, cleanup via AbortController, loading + error state.
export default function FetchDemo() {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const ctrl = new AbortController()
    setLoading(true)
    setError(null)
    // Simulate API latency
    const id = setTimeout(() => {
      if (ctrl.signal.aborted) return
      // Example payload
      setData({ id: 1, title: 'Mock post', body: 'This data was “fetched” with a timeout.' })
      setLoading(false)
    }, 800)

    return () => { ctrl.abort(); clearTimeout(id) }
  }, [])

  return (
    <div>
      <h3>useEffect: Data fetching (mock)</h3>
      {loading && <p className="muted">Loading…</p>}
      {error && <p style={{color:'#ff9e9e'}}>Error: {String(error)}</p>}
      {data && (
        <div>
          <div className="pill">id: {data.id}</div>
          <h4>{data.title}</h4>
          <p className="muted">{data.body}</p>
        </div>
      )}
    </div>
  )
}
