import React, { useEffect, useRef, useState } from 'react'

export default function AudioPlayer() {
  const [volume, setVolume] = useState(0.5)
  const [status, setStatus] = useState('idle')
  const audioRef = useRef(null)
  const latestVolume = useRef(volume)

  // Keep the latest value without making the player effect depend on it
  useEffect(() => { latestVolume.current = volume }, [volume])

  // Setup audio element once
  useEffect(() => {
    const audio = new Audio('https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3')
    audioRef.current = audio
    audio.volume = latestVolume.current
    return () => {
      audio.pause()
      audioRef.current = null
    }
  }, [])

  const play = async () => {
    if (!audioRef.current) return
    audioRef.current.volume = latestVolume.current
    try {
      await audioRef.current.play()
      setStatus('playing')
    } catch (e) {
      setStatus('blocked (needs gesture)')
    }
  }
  const pause = () => {
    if (!audioRef.current) return
    audioRef.current.pause()
    setStatus('paused')
  }

  return (
    <div>
      <h2>Latest Value via Ref</h2>
      <p className="muted">Read latest volume without re-running the effect.</p>
      <div className="row" style={{marginBottom:8}}>
        <button onClick={play}>Play</button>
        <button onClick={pause}>Pause</button>
        <span className="kpi">status: {status}</span>
      </div>
      <label>Volume</label>
      <input type="range" min="0" max="1" step="0.05" value={volume}
             onChange={(e) => setVolume(parseFloat(e.target.value))} />
    </div>
  )
}
