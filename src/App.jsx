import React from 'react'
import UserProfile from './components/UserProfile.jsx'
import TitleUpdater from './components/TitleUpdater.jsx'
import StableApiCall from './components/StableApiCall.jsx'
import CounterUpdater from './components/CounterUpdater.jsx'
import AudioPlayer from './components/AudioPlayer.jsx'
import SplitEffects from './components/SplitEffects.jsx'

export default function App() {
  return (
    <div className="container">
      <h1>React Effect Dependencies Playground</h1>
      <p className="muted">Explore how to make effects depend only on what they truly need — with interactive examples.</p>
      <div className="grid">
        <div className="card"><UserProfile userId={1} /></div>
        <div className="card"><TitleUpdater /></div>
        <div className="card"><StableApiCall userId={1} /></div>
        <div className="card"><CounterUpdater /></div>
        <div className="card"><AudioPlayer /></div>
        <div className="card"><SplitEffects /></div>
      </div>
    </div>
  )
}
