import React, { useEffect, useState } from 'react'

export default function CounterUpdater() {
  const [count, setCount] = useState(0)

  useEffect(() => {
    const id = setInterval(() => {
      // Updater form: avoids 'count' in deps
      setCount(c => c + 1)
    }, 1000)
    return () => clearInterval(id)
  }, [])

  return (
    <div>
      <h2>Updater Function</h2>
      <p className="muted">Uses updater to avoid depending on previous state.</p>
      <p>Count: <strong>{count}</strong></p>
    </div>
  )
}
