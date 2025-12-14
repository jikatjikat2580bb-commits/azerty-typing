import React, { useEffect, useRef } from 'react'
import './keyboardDisplay.css'

// layout constants (AZERTY simplified)
const LAYOUT = [
  ["²","&","é","\"","'","(","-","è","_","ç","à",")"],
  ["A","Z","E","R","T","Y","U","I","O","P"],
  ["Q","S","D","F","G","H","J","K","L","M"],
  ["W","X","C","V","B","N",",",";",":","!"]
]

export default function KeyboardDisplay({ highlight = '', showHand = true, handEmoji = '👉' }) {
  const ref = useRef(null)

  // find position of highlighted key and add a CSS class to it (class assignment via DOM)
  useEffect(() => {
    const root = ref.current
    if(!root) return
    // remove old highlights
    root.querySelectorAll('.kd-key').forEach(k => k.classList.remove('kd-highlight'))
    if(!highlight) return
    const node = root.querySelector(`.kd-key[data-key="${highlight}"], .kd-key[data-key="${highlight && highlight.toUpperCase()}"]`)
    if(node) {
      node.classList.add('kd-highlight')
      // scroll into view in small screens
      node.scrollIntoView({behavior:'smooth', block:'nearest', inline:'nearest'})
    }
  }, [highlight])

  return (
    <div className="kd-wrap" ref={ref}>
      <div className="kd-keys">
        {LAYOUT.map((row, ri) => (
          <div className="kd-row" key={ri}>
            {row.map(k => (
              <div key={k} className="kd-key" data-key={k}>
                <div className="kd-key-label">{k}</div>
                <div className="kd-hand" aria-hidden>{ (showHand && (k === highlight || k === (highlight && highlight.toUpperCase()))) ? handEmoji : '' }</div>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}