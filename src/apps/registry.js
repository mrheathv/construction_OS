import HeavyEquipment from './HeavyEquipment'
import OshaViolations from './OshaViolations'
import ConstrExplorer from './ConstrExplorer'
import SafetyMeeting from './SafetyMeeting'
import ScrapMetalBin from './ScrapMetalBin'
import AboutOS from './AboutOS'

export const APP_REGISTRY = {
  HEAVY_EQUIPMENT: {
    component: HeavyEquipment,
    title: 'Construction Equipment Inventory',
    icon: '🚧',
    defaultPosition: { x: 80, y: 50 },
    defaultSize: { width: 520, height: 320 },
  },
  OSHA: {
    component: OshaViolations,
    title: 'OSHA Violations.txt — Notepad',
    icon: '📋',
    defaultPosition: { x: 140, y: 80 },
    defaultSize: { width: 500, height: 400 },
  },
  EXPLORER: {
    component: ConstrExplorer,
    title: 'Construction Explorer',
    icon: '🌐',
    defaultPosition: { x: 160, y: 60 },
    defaultSize: { width: 580, height: 480 },
  },
  SAFETY: {
    component: SafetyMeeting,
    title: 'Safety Meeting Scheduler',
    icon: '⛑️',
    defaultPosition: { x: 200, y: 100 },
    defaultSize: { width: 420, height: 420 },
  },
  RECYCLE: {
    component: ScrapMetalBin,
    title: 'Scrap Metal Bin',
    icon: '🗑️',
    defaultPosition: { x: 120, y: 90 },
    defaultSize: { width: 560, height: 340 },
  },
  ABOUT: {
    component: AboutOS,
    title: 'About ConstructOS 98',
    icon: 'ℹ️',
    defaultPosition: { x: 220, y: 120 },
    defaultSize: { width: 360, height: 440 },
  },
}
