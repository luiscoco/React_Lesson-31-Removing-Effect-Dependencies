import React, { useEffect, useState } from 'react'

export default function UserProfile({ userId }) {
  const [profile, setProfile] = useState(null)
  const [error, setError] = useState(null)

  useEffect(() => {
    let ignore = false
    setError(null)
    setProfile(null)

    fetch(`https://jsonplaceholder.typicode.com/users/${userId}`)
      .then(r => {
        if (!r.ok) throw new Error('Network error')
        return r.json()
      })
      .then(data => { if (!ignore) setProfile(data) })
      .catch(err => { if (!ignore) setError(err.message) })

    return () => { ignore = true }
  }, [userId])

  return (
    <div>
      <h2>Fetch by Dependency</h2>
      <p className="muted">Effect depends on <code>userId</code> only.</p>
      <div className="row">
        <span className="kpi">userId = {userId}</span>
      </div>
      {error && <p style={{color:'#fca5a5'}}>Error: {error}</p>}
      <p>{profile ? profile.name : 'Loading...'}</p>
    </div>
  )
}
