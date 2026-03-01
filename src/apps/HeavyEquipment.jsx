import { useState } from 'react'

const EQUIPMENT = [
  { emoji: '🚛', name: 'Dump Truck (C:\\)', status: '0 MB free of 0 MB', note: 'Always full of dirt' },
  { emoji: '🏗️', name: 'Crane (D:\\)', status: 'Out of service', note: 'DO NOT USE HOOK 3' },
  { emoji: '🚜', name: 'Excavator (E:\\)', status: 'Dave has the keys', note: 'Last seen: Tuesday' },
  { emoji: '🚧', name: 'Bulldozer (F:\\)', status: 'Condition: questionable', note: 'Makes a noise' },
  { emoji: '🔧', name: 'Network Drive (Z:\\)', status: 'Disconnected', note: 'Was it ever connected?' },
]

export default function HeavyEquipment() {
  const [selected, setSelected] = useState(null)

  function handleOpen(item) {
    alert(`Access Denied: ${item.name}\n\nEquipment is currently at the job site.\nOr Dave has it.\nEither way, not available.\n\nError Code: 0x00DAVE`)
  }

  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      <div style={{ padding: '4px 8px', borderBottom: '1px solid #808080', display: 'flex', gap: 4 }}>
        <button disabled>File</button>
        <button disabled>Edit</button>
        <button disabled>View</button>
        <button disabled>Tools</button>
        <button disabled>Help</button>
      </div>

      <div style={{ flex: 1, overflow: 'auto', padding: 8 }}>
        <p style={{ marginBottom: 8, fontSize: 12 }}>
          <strong>Construction Equipment Inventory</strong><br />
          <span style={{ color: '#808080' }}>Bob's Construction Co. — Site Assets</span>
        </p>

        <table className="equipment-table">
          <thead>
            <tr>
              <th>Equipment</th>
              <th>Status</th>
              <th>Notes</th>
            </tr>
          </thead>
          <tbody>
            {EQUIPMENT.map((item, i) => (
              <tr
                key={i}
                style={{ background: selected === i ? '#000080' : undefined, color: selected === i ? '#fff' : undefined }}
                onClick={() => setSelected(i)}
                onDoubleClick={() => handleOpen(item)}
              >
                <td>{item.emoji} {item.name}</td>
                <td>{item.status}</td>
                <td>{item.note}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="status-bar">
        <p className="status-bar-field">5 objects</p>
        <p className="status-bar-field">0 available</p>
        <p className="status-bar-field">Dave is responsible</p>
      </div>
    </div>
  )
}
