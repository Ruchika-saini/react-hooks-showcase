import React, { useEffect, useState } from 'react'
import useDebounce from '../hooks/useDebounce.js'

export default function DebouncedSearch() {
  const [query, setQuery] = useState('')
  const debounced = useDebounce(query, 500)
  const [results, setResults] = useState([])

  useEffect(() => {
    if (!debounced) { setResults([]); return }
    // Mock "fetch" with timeout; cancel previous work on change.
    const ctrl = new AbortController()
    const id = setTimeout(() => {
      if (ctrl.signal.aborted) return
      // pretend we searched and matched items containing the query
      const data = ['apple','banana','grape','orange','pear','peach'].filter(x => x.includes(debounced.toLowerCase()))
      setResults(data)
    }, 400)
    return () => { ctrl.abort(); clearTimeout(id) } // cleanup each change
  }, [debounced])

  return (
    <div>
      <h3>useEffect: Debounced search</h3>
      <p className="muted">Delays network work until typing stops.</p>
      <input placeholder="Type to search fruits..." value={query} onChange={e => setQuery(e.target.value)} />
      <div className="spacer"></div>
      {results.length ? <ul>{results.map(r => <li key={r}>{r}</li>)}</ul> : <p className="muted">No results</p>}
    </div>
  )
}
