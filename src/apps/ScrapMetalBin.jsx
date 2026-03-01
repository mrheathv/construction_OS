import { useState } from 'react'

const ITEMS = [
  { name: 'Old Safety Manual (1987).doc', location: 'C:\\Important\\', date: '14 years ago', size: '847 KB' },
  { name: 'Budget_realistic.xls', location: 'C:\\Finances\\', date: 'Never existed', size: '0 KB' },
  { name: 'Safety_Procedures_READ_THIS.pdf', location: 'C:\\Critical\\', date: 'Day 1', size: '2.1 MB' },
  { name: "Dave's Resignation Letter.doc", location: 'C:\\Desktop\\', date: 'Today (12th time)', size: '1 KB' },
  { name: 'Building_Permit_Application.doc', location: 'C:\\Legal\\', date: '3 years ago', size: '45 KB' },
  { name: 'Common Sense.exe', location: 'C:\\Program Files\\', date: 'Missing since forever', size: 'N/A' },
  { name: 'Photo_of_Dave_incident.jpg', location: 'C:\\Evidence\\', date: 'Last Tuesday', size: '3.7 MB' },
  { name: 'Forklift_speed_test_results.xlsx', location: 'C:\\Reports\\', date: '2 weeks ago', size: '12 KB' },
]

export default function ScrapMetalBin() {
  const [selected, setSelected] = useState(null)

  function handleEmpty() {
    if (confirm('Empty the Scrap Metal Bin?\n\nAll items will be permanently deleted.\n\nDave said these might be important.')) {
      alert("Cannot delete Dave's Resignation Letters.\n\nDave keeps coming back.\n\nError: DAVE.EXE is persistent (0xDAVEDAVE)")
    }
  }

  function handleRestore() {
    alert("Items cannot be restored.\n\nWhat's done is done.\n\nAlso Dave shredded the originals.")
  }

  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      <div style={{ padding: '4px 8px', borderBottom: '1px solid #808080', display: 'flex', gap: 4 }}>
        <button onClick={handleEmpty}>🗑️ Empty Scrap Metal Bin</button>
        <button onClick={handleRestore}>↩️ Restore All Items</button>
        <button disabled>View</button>
      </div>

      <div style={{ flex: 1, overflow: 'auto' }}>
        <table className="bin-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Original Location</th>
              <th>Date Deleted</th>
              <th>Size</th>
            </tr>
          </thead>
          <tbody>
            {ITEMS.map((item, i) => (
              <tr
                key={i}
                onClick={() => setSelected(i)}
                style={{ background: selected === i ? '#000080' : undefined, color: selected === i ? '#fff' : undefined }}
                onDoubleClick={() => alert(`Restore "${item.name}"?\n\nCannot restore: File has been recycled into rebar.\nThis is irreversible.`)}
              >
                <td>📄 {item.name}</td>
                <td>{item.location}</td>
                <td>{item.date}</td>
                <td>{item.size}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="status-bar">
        <p className="status-bar-field">{ITEMS.length} object(s)</p>
        <p className="status-bar-field">Total: Too much Dave</p>
      </div>
    </div>
  )
}
