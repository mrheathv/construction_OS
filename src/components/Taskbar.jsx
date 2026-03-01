import { useState, useEffect } from 'react'
import { useWindowManager } from '../context/WindowManager'
import StartMenu from './StartMenu'
import { APP_REGISTRY } from '../apps/registry'

function Clock() {
  const [time, setTime] = useState(() => new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }))
  useEffect(() => {
    const id = setInterval(() => {
      setTime(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }))
    }, 10000)
    return () => clearInterval(id)
  }, [])
  return <div className="taskbar-tray">⛑️ {time}</div>
}

export default function Taskbar({ onOpenApp }) {
  const { windows, focusWindow, minimizeWindow, restoreWindow } = useWindowManager()
  const [showStart, setShowStart] = useState(false)

  function handleTaskbarBtn(win) {
    if (win.minimized) {
      restoreWindow(win.id)
    } else {
      minimizeWindow(win.id)
    }
  }

  return (
    <div className="taskbar">
      <button
        className="taskbar-start-btn"
        onClick={() => setShowStart(s => !s)}
        style={{ fontWeight: 'bold' }}
      >
        🏗️ Start
      </button>

      <div className="taskbar-windows">
        {windows.map(win => (
          <button
            key={win.id}
            className="taskbar-window-btn"
            onClick={() => handleTaskbarBtn(win)}
            style={{ fontWeight: win.minimized ? 'normal' : 'bold' }}
          >
            {APP_REGISTRY[win.appId]?.icon || '🪟'} {APP_REGISTRY[win.appId]?.title?.split(' ').slice(0, 3).join(' ') || win.appId}
          </button>
        ))}
      </div>

      <Clock />

      {showStart && <StartMenu onClose={() => setShowStart(false)} onOpenApp={(appId) => { onOpenApp(appId); setShowStart(false) }} />}
    </div>
  )
}
