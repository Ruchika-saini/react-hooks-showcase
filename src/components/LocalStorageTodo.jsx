import React, { useEffect, useState } from 'react'
import useLocalStorage from '../hooks/useLocalStorage.js'

export default function LocalStorageTodo() {
  const [items, setItems] = useLocalStorage('todo-items', [])
  const [text, setText] = useState('')

  function addItem() {
    if (!text.trim()) return
    setItems(prev => [...prev, { id: Date.now(), text }])
    setText('')
  }

  return (
    <div>
      <h3>useState + useEffect: LocalStorage sync</h3>
      <p className="muted">State persisted to localStorage via custom hook.</p>
      <div className="row">
        <input placeholder="Add a task…" value={text} onChange={e => setText(e.target.value)} />
        <button onClick={addItem}>Add</button>
      </div>
      <ul>
        {items.map(item => (
          <li key={item.id} className="row" style={{justifyContent:'space-between'}}>
            <span>{item.text}</span>
            <button onClick={() => setItems(items.filter(i => i.id !== item.id))}>Delete</button>
          </li>
        ))}
      </ul>
      {items.length === 0 && <p className="muted">No items yet.</p>}
    </div>
  )
}
