import { useState, useEffect } from 'react'

const BOOT_LINES = [
  { text: 'ConstructOS 98 BIOS v1.0  Copyright (C) 1998 Bob\'s Construction Co.', type: 'ok', delay: 200 },
  { text: '', type: 'ok', delay: 100 },
  { text: 'CPU: Intel Hardhat 200MHz ............................OK', type: 'ok', delay: 400 },
  { text: 'Memory Test: 64MB OK (Dave borrowed 32MB)', type: 'warn', delay: 600 },
  { text: 'Detecting IDE Devices:', type: 'ok', delay: 300 },
  { text: '  Primary Master: Dump Truck (C:)', type: 'ok', delay: 200 },
  { text: '  Primary Slave: Crane (D:) ...DEVICE NOT FOUND', type: 'fail', delay: 400 },
  { text: '  Secondary Master: Excavator (E:) ..........OK', type: 'ok', delay: 300 },
  { text: '', type: 'ok', delay: 100 },
  { text: 'Loading safety protocols... SKIPPED (Dave said it\'s fine)', type: 'warn', delay: 500 },
  { text: 'Checking for hardhat............................................OK', type: 'ok', delay: 400 },
  { text: 'Checking for steel-toed boots...................................OK', type: 'ok', delay: 300 },
  { text: 'Locating Dave...................................................FAILED', type: 'fail', delay: 600 },
  { text: 'Locating Dave (attempt 2/3).....................................FAILED', type: 'fail', delay: 500 },
  { text: 'Locating Dave (attempt 3/3).....................................FAILED', type: 'fail', delay: 400 },
  { text: 'Dave is probably on break. Continuing without Dave.', type: 'warn', delay: 300 },
  { text: '', type: 'ok', delay: 100 },
  { text: 'Starting ConstructOS 98...', type: 'ok', delay: 200 },
]

export default function BootScreen({ onComplete }) {
  const [visibleLines, setVisibleLines] = useState([])
  const [progress, setProgress] = useState(0)
  const [done, setDone] = useState(false)

  useEffect(() => {
    let totalDelay = 0
    BOOT_LINES.forEach((line, i) => {
      totalDelay += line.delay
      setTimeout(() => {
        setVisibleLines(prev => [...prev, line])
        setProgress(Math.round(((i + 1) / BOOT_LINES.length) * 100))
        if (i === BOOT_LINES.length - 1) {
          setDone(true)
          setTimeout(onComplete, 800)
        }
      }, totalDelay)
    })
  }, [onComplete])

  return (
    <div className="boot-screen">
      <div className="boot-logo">🏗️ ConstructOS 98</div>
      {visibleLines.map((line, i) => (
        <div key={i} className={`boot-line ${line.type}`}>{line.text}</div>
      ))}
      {done && (
        <div className="boot-bar-wrap">
          <div className="boot-bar-label">Loading desktop...</div>
          <progress value={progress} max={100} />
        </div>
      )}
    </div>
  )
}
