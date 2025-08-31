import React, { useState } from 'react'
import Counter from './components/Counter.jsx'
import IntervalCounter from './components/IntervalCounter.jsx'
import FetchDemo from './components/FetchDemo.jsx'
import DebouncedSearch from './components/DebouncedSearch.jsx'
import LocalStorageTodo from './components/LocalStorageTodo.jsx'
import WindowSize from './components/WindowSize.jsx'
import EffectCleanup from './components/EffectCleanup.jsx'
import ParentChild from './components/ParentChild.jsx'

export default function App() {
  const [showCleanupDemo, setShowCleanupDemo] = useState(true)

  return (
    <div className="container">
      <h1>React Hooks Showcase</h1>
      <p className="muted">
        Practical examples of <code>useState</code> and <code>useEffect</code>, including cleanup, dependencies, debouncing, intervals, localStorage sync, and data fetching (mocked).
      </p>
      <div className="spacer"></div>
      <div className="grid">
        <div className="card"><Counter /></div>
        <div className="card"><IntervalCounter /></div>
        <div className="card"><DebouncedSearch /></div>
        <div className="card"><FetchDemo /></div>
        <div className="card"><LocalStorageTodo /></div>
        <div className="card"><WindowSize /></div>
        <div className="card">
          <div className="row" style={{justifyContent:'space-between'}}>
            <h3>Effect Cleanup (mount/unmount)</h3>
            <button onClick={() => setShowCleanupDemo(s => !s)}>{showCleanupDemo ? 'Unmount' : 'Mount'}</button>
          </div>
          {showCleanupDemo ? <EffectCleanup /> : <p className="muted">Component unmounted. Re-mount to restart its effect.</p>}
        </div>
        <div className="card"><ParentChild /></div>
      </div>
    </div>
  )
}
