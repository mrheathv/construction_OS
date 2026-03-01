import { useState, useEffect, useCallback } from 'react'
import BootScreen from './components/BootScreen'
import Desktop from './components/Desktop'
import { WindowManagerProvider } from './context/WindowManager'

const RANDOM_ERRORS = [
  { title: 'ConstructOS 98', msg: 'HARDHAT.DLL is missing or corrupt.\nPersonal protective equipment could not be loaded.\n\nError Code: 0x00HARD' },
  { title: 'ConstructOS 98', msg: 'BLUEPRINT.EXE has stopped working.\nThe drawing was upside down.\n\nPlease rotate the building and try again.' },
  { title: 'ConstructOS 98', msg: 'Worker.exe stopped responding.\nThe worker is taking a break.\n\nThis may be break #4 today.\nError Code: 0x00BREA4K' },
  { title: 'ConstructOS 98', msg: 'Safety cone overflow.\nToo many hazards detected.\nSystem cannot display all safety cones.\n\nPlease remove some hazards.' },
  { title: 'DAVE.EXE', msg: 'Dave has left the building.\n\nFatal Exception in: Dave\nAddress: Unknown (Dave did not leave a forwarding address)\n\nError Code: 0x00DAVE' },
  { title: 'ConstructOS 98', msg: 'Insufficient permits to open this application.\n\nPermit application submitted.\nEstimated approval: 7-12 business weeks.\n\nError Code: 0xNOPERMIT' },
  { title: 'FORKLIFT.EXE', msg: 'Stack overflow: Too many pallets detected.\n\nForklift.exe has exceeded maximum load.\n(Dave dared someone to stack more)\n\nError Code: 0x0STACKS' },
  { title: 'ConstructOS 98', msg: 'Error 404: Common Sense not found.\n\nThe system searched all drives.\nCommon Sense was not located on any drive.\n\nHave you tried asking Dave? (Dave also not found)' },
]

function ErrorDialog({ error, onClose }) {
  return (
    <div className="modal-overlay" style={{ background: 'transparent', zIndex: 89999 }}>
      <div className="window floating-error" style={{ width: 360, top: '30%', left: '30%' }}>
        <div className="title-bar" style={{ background: 'linear-gradient(to right, #c8a000, #8b6914)' }}>
          <div className="title-bar-text" style={{ color: '#fff' }}>⚠️ {error.title}</div>
          <div className="title-bar-controls">
            <button aria-label="Close" onClick={onClose} />
          </div>
        </div>
        <div className="window-body">
          <div style={{ display: 'flex', gap: 12, marginBottom: 12 }}>
            <span style={{ fontSize: 32 }}>⚠️</span>
            <pre style={{ fontSize: 12, fontFamily: 'inherit', whiteSpace: 'pre-wrap', flex: 1, margin: 0 }}>
              {error.msg}
            </pre>
          </div>
          <div style={{ display: 'flex', gap: 8, justifyContent: 'flex-end' }}>
            <button className="default" onClick={onClose}>OK</button>
            <button onClick={onClose}>Cancel</button>
            <button onClick={() => { alert("Dave has been notified.\n\nDave does not care.\n\nDave went back to sleep."); onClose() }}>
              Blame Dave
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function App() {
  const [booted, setBooted] = useState(false)
  const [errors, setErrors] = useState([])
  const [errorKey, setErrorKey] = useState(0)

  const handleBootComplete = useCallback(() => {
    setBooted(true)
  }, [])

  useEffect(() => {
    if (!booted) return
    // Random error dialogs every 40-90 seconds
    function scheduleError() {
      const delay = 40000 + Math.random() * 50000
      return setTimeout(() => {
        const err = RANDOM_ERRORS[Math.floor(Math.random() * RANDOM_ERRORS.length)]
        setErrors(prev => [...prev, { ...err, key: Date.now() }])
        scheduleError()
      }, delay)
    }
    const id = scheduleError()
    return () => clearTimeout(id)
  }, [booted])

  function dismissError(key) {
    setErrors(prev => prev.filter(e => e.key !== key))
  }

  return (
    <WindowManagerProvider>
      {!booted && <BootScreen onComplete={handleBootComplete} />}
      {booted && <Desktop />}
      {errors.map(err => (
        <ErrorDialog key={err.key} error={err} onClose={() => dismissError(err.key)} />
      ))}
    </WindowManagerProvider>
  )
}
