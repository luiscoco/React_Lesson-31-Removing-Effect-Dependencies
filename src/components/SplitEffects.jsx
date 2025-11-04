import React, { useEffect, useState } from 'react'

export default function SplitEffects() {
  const [theme, setTheme] = useState('light')
  const [route, setRoute] = useState('/home')

  // Separate, focused effects
  useEffect(() => {
    // Sync theme
    console.log('syncTheme:', theme)
    document.documentElement.dataset.theme = theme
  }, [theme])

  useEffect(() => {
    // Log page view
    console.log('logPageView:', route)
  }, [route])

  return (
    <div>
      <h2>Split Effects</h2>
      <p className="muted">Unrelated concerns in separate effects with minimal deps.</p>
      <div className="row">
        <button onClick={() => setTheme(t => t === 'light' ? 'dark' : 'light')}>Toggle Theme</button>
        <button onClick={() => setRoute('/dashboard')}>Go Dashboard</button>
        <span className="kpi">theme: {theme}</span>
        <span className="kpi">route: {route}</span>
      </div>
    </div>
  )
}
