import React, { useEffect, useState } from 'react'

export default function TitleUpdater() {
  const [user, setUser] = useState({ name: 'Irene' })
  const [count, setCount] = useState(0)

  useEffect(() => {
    document.title = `${user.name} (${count})`
  }, [user.name, count])

  return (
    <div>
      <h2>Title Updater</h2>
      <p className="muted">Dependency list matches what the effect reads.</p>
      <div className="row">
        <button onClick={() => setCount(c => c + 1)}>Increment</button>
        <button onClick={() => setUser(u => ({...u, name: u.name === 'Irene' ? 'Alex' : 'Irene'}))}>
          Toggle Name
        </button>
        <span className="kpi">name: {user.name}</span>
        <span className="kpi">count: {count}</span>
      </div>
    </div>
  )
}
