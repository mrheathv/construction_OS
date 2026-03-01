import { useState } from 'react'

export default function DesktopIcon({ emoji, label, onOpen }) {
  const [selected, setSelected] = useState(false)
  const [lastClick, setLastClick] = useState(0)

  function handleClick() {
    const now = Date.now()
    if (now - lastClick < 400) {
      onOpen()
      setSelected(false)
    } else {
      setSelected(true)
    }
    setLastClick(now)
  }

  return (
    <div
      className={`desktop-icon ${selected ? 'selected' : ''}`}
      onClick={handleClick}
      onBlur={() => setSelected(false)}
      tabIndex={0}
    >
      <span className="icon-emoji">{emoji}</span>
      <span className="icon-label">{label}</span>
    </div>
  )
}
