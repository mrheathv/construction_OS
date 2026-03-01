import { useWindowManager } from '../context/WindowManager'
import DesktopIcon from './DesktopIcon'
import Window from './Window'
import Taskbar from './Taskbar'
import { APP_REGISTRY } from '../apps/registry'

const DESKTOP_ICONS = [
  { emoji: '🚧', label: 'Heavy Equipment', appId: 'HEAVY_EQUIPMENT' },
  { emoji: '📋', label: 'OSHA Violations.txt', appId: 'OSHA' },
  { emoji: '🌐', label: 'Construction Explorer', appId: 'EXPLORER' },
  { emoji: '⛑️', label: 'Safety Meeting Scheduler', appId: 'SAFETY' },
  { emoji: '🗑️', label: 'Scrap Metal Bin', appId: 'RECYCLE' },
  { emoji: 'ℹ️', label: 'About ConstructOS 98', appId: 'ABOUT' },
]

export default function Desktop() {
  const { windows, openWindow } = useWindowManager()

  return (
    <div className="desktop">
      <div className="desktop-area">
        <div className="desktop-icons">
          {DESKTOP_ICONS.map(icon => (
            <DesktopIcon
              key={icon.appId}
              emoji={icon.emoji}
              label={icon.label}
              onOpen={() => openWindow(icon.appId)}
            />
          ))}
        </div>

        {windows.map(win => {
          const app = APP_REGISTRY[win.appId]
          if (!app) return null
          const AppComponent = app.component
          return (
            <Window
              key={win.id}
              id={win.id}
              title={app.title}
              icon={app.icon}
              minimized={win.minimized}
              maximized={win.maximized}
              zIndex={win.zIndex}
              defaultPosition={app.defaultPosition}
              defaultSize={app.defaultSize}
            >
              <AppComponent />
            </Window>
          )
        })}
      </div>
      <Taskbar onOpenApp={openWindow} />
    </div>
  )
}
