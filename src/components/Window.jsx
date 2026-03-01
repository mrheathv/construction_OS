import { useRef } from 'react'
import Draggable from 'react-draggable'
import { useWindowManager } from '../context/WindowManager'

export default function Window({ id, title, icon, minimized, maximized, zIndex, children, defaultPosition = { x: 100, y: 60 }, defaultSize = { width: 480, height: 360 } }) {
  const nodeRef = useRef(null)
  const { focusWindow, closeWindow, minimizeWindow, toggleMaximize } = useWindowManager()

  if (minimized) return null

  const windowStyle = maximized
    ? { position: 'fixed', top: 0, left: 0, width: '100vw', height: 'calc(100vh - 36px)', zIndex }
    : { position: 'absolute', zIndex, width: defaultSize.width, height: defaultSize.height }

  return (
    <Draggable
      nodeRef={nodeRef}
      handle=".title-bar"
      disabled={maximized}
      defaultPosition={defaultPosition}
      bounds="parent"
    >
      <div
        ref={nodeRef}
        className="window window-wrapper"
        style={windowStyle}
        onPointerDown={() => focusWindow(id)}
      >
        <div className="title-bar">
          <div className="title-bar-text">
            {icon && <span style={{ marginRight: 4 }}>{icon}</span>}
            {title}
          </div>
          <div className="title-bar-controls">
            <button aria-label="Minimize" onClick={(e) => { e.stopPropagation(); minimizeWindow(id) }} />
            <button aria-label={maximized ? 'Restore' : 'Maximize'} onClick={(e) => { e.stopPropagation(); toggleMaximize(id) }} />
            <button aria-label="Close" onClick={(e) => { e.stopPropagation(); closeWindow(id) }} />
          </div>
        </div>
        <div className="window-body" style={{ height: 'calc(100% - 28px)', overflow: 'auto', boxSizing: 'border-box' }}>
          {children}
        </div>
      </div>
    </Draggable>
  )
}
