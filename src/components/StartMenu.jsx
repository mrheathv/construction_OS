import { useEffect, useRef, useState } from 'react'

const PROGRAMS = [
  { emoji: '🚧', label: 'Heavy Equipment', appId: 'HEAVY_EQUIPMENT' },
  { emoji: '📋', label: 'OSHA Violations.txt', appId: 'OSHA' },
  { emoji: '🌐', label: 'Construction Explorer', appId: 'EXPLORER' },
  { emoji: '⛑️', label: 'Safety Meeting Scheduler', appId: 'SAFETY' },
  { emoji: '🗑️', label: 'Scrap Metal Bin', appId: 'RECYCLE' },
  { emoji: 'ℹ️', label: 'About ConstructOS 98', appId: 'ABOUT' },
]

export default function StartMenu({ onClose, onOpenApp }) {
  const ref = useRef(null)
  const [showPrograms, setShowPrograms] = useState(false)
  const [showShutdown, setShowShutdown] = useState(false)
  const [showRun, setShowRun] = useState(false)

  useEffect(() => {
    function handle(e) {
      if (ref.current && !ref.current.contains(e.target)) {
        onClose()
      }
    }
    document.addEventListener('mousedown', handle)
    return () => document.removeEventListener('mousedown', handle)
  }, [onClose])

  function handleDocs() {
    alert('No documents found.\n\nCheck Dave\'s desk.')
    onClose()
  }

  function handleHelp() {
    alert('Help is not available.\n\nAsk Dave.')
    onClose()
  }

  function handleFind() {
    alert('Find: Dave\n\nSearch complete. Dave not found.\nDave is always not found.')
    onClose()
  }

  if (showShutdown) {
    return (
      <div className="modal-overlay" style={{ zIndex: 19999 }}>
        <div className="window" style={{ width: 340 }}>
          <div className="title-bar" style={{ background: 'linear-gradient(to right, #c8a000, #8b6914)' }}>
            <div className="title-bar-text" style={{ color: '#fff' }}>Shut Down ConstructOS 98</div>
          </div>
          <div className="window-body">
            <p style={{ marginBottom: 12 }}>Are you sure you want to shut down?</p>
            <p style={{ marginBottom: 12, color: '#800000' }}>⚠️ Warning: The forklift is still running. Dave left the keys in it.</p>
            <fieldset>
              <legend>What do you want ConstructOS to do?</legend>
              <div className="field-row">
                <input type="radio" id="r1" name="sd" defaultChecked />
                <label htmlFor="r1">Shut down (not recommended)</label>
              </div>
              <div className="field-row">
                <input type="radio" id="r2" name="sd" />
                <label htmlFor="r2">Restart (still Dave's fault)</label>
              </div>
              <div className="field-row">
                <input type="radio" id="r3" name="sd" />
                <label htmlFor="r3">Stand by (Dave is on break anyway)</label>
              </div>
            </fieldset>
            <div className="field-row" style={{ justifyContent: 'flex-end', marginTop: 12, gap: 8 }}>
              <button className="default" onClick={() => { alert('ConstructOS cannot shut down.\n\nDave left a process running.\nError code: 0x00DAVE'); setShowShutdown(false); onClose() }}>OK</button>
              <button onClick={() => { setShowShutdown(false); onClose() }}>Cancel</button>
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (showRun) {
    return (
      <div className="modal-overlay" style={{ zIndex: 19999 }}>
        <div className="window" style={{ width: 320 }}>
          <div className="title-bar" style={{ background: 'linear-gradient(to right, #c8a000, #8b6914)' }}>
            <div className="title-bar-text" style={{ color: '#fff' }}>Run</div>
          </div>
          <div className="window-body">
            <p style={{ marginBottom: 8 }}>Type the name of a program, folder, or document:</p>
            <div className="field-row-stacked" style={{ marginBottom: 12 }}>
              <label>Open:</label>
              <input type="text" style={{ width: '100%' }} placeholder="C:\hardhat.exe" />
            </div>
            <div className="field-row" style={{ justifyContent: 'flex-end', gap: 8 }}>
              <button className="default" onClick={() => { alert('COMMAND.EXE has crashed.\n\nPlease put on your hard hat and try again.\nError: Not enough safety cones.'); setShowRun(false); onClose() }}>OK</button>
              <button onClick={() => { setShowRun(false); onClose() }}>Cancel</button>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div ref={ref} className="start-menu">
      <div className="start-menu-sidebar">ConstructOS 98</div>
      <div className="start-menu-items">
        <div className="start-menu-user">
          👷 Bob The Builder
        </div>

        <div
          className="start-menu-item"
          onMouseEnter={() => setShowPrograms(true)}
          onMouseLeave={() => setShowPrograms(false)}
        >
          <span>📁</span> Programs
          <span style={{ marginLeft: 'auto' }}>▶</span>
          {showPrograms && (
            <div style={{
              position: 'absolute', left: '100%', top: 0,
              background: 'silver', border: '2px solid', borderColor: '#fff #808080 #808080 #fff',
              zIndex: 10000, width: 220, boxShadow: '3px 3px 6px rgba(0,0,0,0.4)'
            }}>
              {PROGRAMS.map(p => (
                <div key={p.appId} className="start-menu-item" onClick={() => onOpenApp(p.appId)}>
                  <span>{p.emoji}</span> {p.label}
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="start-menu-item" onClick={handleDocs}>
          <span>📄</span> Documents
        </div>

        <div className="start-menu-divider" />

        <div className="start-menu-item" onClick={handleFind}>
          <span>🔍</span> Find
        </div>

        <div className="start-menu-item" onClick={handleHelp}>
          <span>❓</span> Help
        </div>

        <div className="start-menu-item" onClick={() => setShowRun(true)}>
          <span>▶️</span> Run...
        </div>

        <div className="start-menu-divider" />

        <div className="start-menu-item" onClick={() => setShowShutdown(true)}>
          <span>🔴</span> Shut Down...
        </div>
      </div>
    </div>
  )
}
