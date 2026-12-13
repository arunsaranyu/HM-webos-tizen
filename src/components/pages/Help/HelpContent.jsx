import React from 'react'
import { useFocusable } from '@noriginmedia/norigin-spatial-navigation'

// Renders Help text blocks: ['h', text] heading, ['p', text] paragraph, ['li', text] bullet.
// Focusable so the remote can move into the text and scroll it (onArrowPress).
const HelpContent = ({ blocks, onArrowPress }) => {
  const { ref } = useFocusable({ onArrowPress })
  const out = []
  let bullets = []
  const flushBullets = (key) => {
    if (bullets.length) {
      out.push(<ul key={`list-${key}`} className="help-list">{bullets}</ul>)
      bullets = []
    }
  }
  blocks.forEach(([type, text], i) => {
    if (type === 'li') {
      bullets.push(<li key={i}>{text}</li>)
      return
    }
    flushBullets(i)
    out.push(type === 'h' ? <h3 key={i} className="sub-title">{text}</h3> : <p key={i}>{text}</p>)
  })
  flushBullets('end')
  return <div ref={ref} className="content help-content">{out}</div>
}

export default HelpContent
