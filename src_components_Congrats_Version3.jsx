import React, { useEffect } from 'react'
import './congrats.css'

export default function Congrats({ message = 'Well done!', sub = '', onClose = null }) {
  useEffect(() => {
    // run for 2.2s then call onClose if provided
    const t = setTimeout(() => {
      if(onClose) onClose()
    }, 2200)
    return () => clearTimeout(t)
  }, [onClose])

  return (
    <div className="cg-wrap" role="dialog" aria-live="polite">
      <div className="cg-card">
        <div className="cg-emoji">🎉🎊</div>
        <h2>{message}</h2>
        {sub && <div className="cg-sub">{sub}</div>}
      </div>
      <div className="cg-confetti">
        {Array.from({length:24}).map((_,i)=> <span key={i} className="cg-piece">🎈</span>)}
      </div>
    </div>
  )
}