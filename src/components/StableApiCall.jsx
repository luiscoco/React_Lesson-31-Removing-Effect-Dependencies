import React, { useEffect } from 'react'

// Constant moved outside: never re-created, not a dependency.
const API_BASE = 'https://jsonplaceholder.typicode.com'

export default function StableApiCall({ userId }) {
  useEffect(() => {
    // Only depends on userId
    fetch(`${API_BASE}/users/${userId}`)
  }, [userId])

  return (
    <div>
      <h2>Stable Config</h2>
      <p className="muted">Constant config outside the component removes unnecessary deps.</p>
      <p>Fetching user {userId} with stable API base.</p>
    </div>
  )
}
