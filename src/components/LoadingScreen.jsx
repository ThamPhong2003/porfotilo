import { useEffect, useState } from 'react'
import './LoadingScreen.css'

export default function LoadingScreen({ onDone }) {
  const [hiding, setHiding] = useState(false)

  useEffect(() => {
    const t = setTimeout(() => {
      setHiding(true)
      setTimeout(onDone, 600)
    }, 1900)
    return () => clearTimeout(t)
  }, [onDone])

  return (
    <div className={`loading-screen ${hiding ? 'hiding' : ''}`}>
      <div className="loading-content">
        <div className="loading-logo">TLP</div>
        <div className="loading-name">Tham Lap Phong</div>
        <div className="loading-bar-wrap">
          <div className="loading-bar-fill" />
        </div>
      </div>
    </div>
  )
}
