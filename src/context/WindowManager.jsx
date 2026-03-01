import { createContext, useContext, useState, useCallback } from 'react'

const WindowManagerContext = createContext(null)

let nextId = 1

export function WindowManagerProvider({ children }) {
  const [windows, setWindows] = useState([])
  const [highestZ, setHighestZ] = useState(10)

  const openWindow = useCallback((appId) => {
    const id = `win-${nextId++}`
    setHighestZ(z => z + 1)
    setWindows(prev => [
      ...prev,
      { id, appId, minimized: false, maximized: false, zIndex: highestZ + 1 }
    ])
  }, [highestZ])

  const closeWindow = useCallback((id) => {
    setWindows(prev => prev.filter(w => w.id !== id))
  }, [])

  const focusWindow = useCallback((id) => {
    setHighestZ(z => {
      const newZ = z + 1
      setWindows(prev => prev.map(w => w.id === id ? { ...w, zIndex: newZ } : w))
      return newZ
    })
  }, [])

  const minimizeWindow = useCallback((id) => {
    setWindows(prev => prev.map(w => w.id === id ? { ...w, minimized: true } : w))
  }, [])

  const restoreWindow = useCallback((id) => {
    setHighestZ(z => {
      const newZ = z + 1
      setWindows(prev => prev.map(w => w.id === id ? { ...w, minimized: false, zIndex: newZ } : w))
      return newZ
    })
  }, [])

  const toggleMaximize = useCallback((id) => {
    setWindows(prev => prev.map(w => w.id === id ? { ...w, maximized: !w.maximized } : w))
  }, [])

  return (
    <WindowManagerContext.Provider value={{
      windows, openWindow, closeWindow, focusWindow,
      minimizeWindow, restoreWindow, toggleMaximize
    }}>
      {children}
    </WindowManagerContext.Provider>
  )
}

export function useWindowManager() {
  return useContext(WindowManagerContext)
}
