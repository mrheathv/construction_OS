import { useState } from 'react'

export default function SafetyMeeting() {
  const [rescheduled, setRescheduled] = useState(false)

  function handleReschedule() {
    setRescheduled(true)
    setTimeout(() => {
      alert('Meeting rescheduled to next Tuesday!\n\n...\n\nMeeting cancelled.\nDave called in sick.\n\nAgain.')
      setRescheduled(false)
    }, 500)
  }

  const today = new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })

  return (
    <div style={{ padding: 12 }}>
      <fieldset>
        <legend>📅 Safety Meeting Details</legend>
        <table style={{ width: '100%', fontSize: 12, borderCollapse: 'collapse' }}>
          <tbody>
            {[
              ['Meeting:', 'Monthly Safety Review'],
              ['Date:', today],
              ['Time:', '9:00 AM'],
              ['Location:', 'Conference Room B (the good one)'],
              ['Attendees:', 'Everyone (theoretically)'],
              ['Organizer:', 'Dave (unavailable)'],
            ].map(([label, val]) => (
              <tr key={label}>
                <td style={{ fontWeight: 'bold', padding: '3px 8px 3px 0', width: 90 }}>{label}</td>
                <td style={{ padding: '3px 0' }}>{val}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </fieldset>

      <fieldset style={{ marginTop: 10, borderColor: '#cc0000' }}>
        <legend style={{ color: '#cc0000', fontWeight: 'bold' }}>⚠️ STATUS</legend>
        <div style={{ textAlign: 'center', padding: '8px 0' }}>
          <div style={{ fontSize: 22, fontWeight: 'bold', color: '#cc0000', letterSpacing: 2 }}>
            CANCELLED
          </div>
          <div style={{ fontSize: 12, marginTop: 6, color: '#555' }}>
            Reason: Dave called in sick (3rd time this week)
          </div>
          <div style={{ fontSize: 11, color: '#808080', marginTop: 3 }}>
            Alternative reason: Equipment malfunction<br />
            Alternative reason: "Schedule conflict"<br />
            Alternative reason: The coffee machine broke<br />
            Alternative reason: We'll just do it next month
          </div>
        </div>
      </fieldset>

      <fieldset style={{ marginTop: 10 }}>
        <legend>📝 Meeting Notes</legend>
        <div style={{ fontSize: 11, color: '#555', padding: '4px 0', lineHeight: 1.7 }}>
          • Safety is everyone's responsibility (but mostly Dave's)<br />
          • Hard hats are required (Dave is exempt, he's "fine")<br />
          • Next meeting: Also cancelled.<br />
          • Please review Safety Manual pg. 1-847 (nobody has)<br />
          • Coffee: Bring your own (Dave drank the last pot)
        </div>
      </fieldset>

      <div style={{ display: 'flex', gap: 8, marginTop: 12, justifyContent: 'center' }}>
        <button className="default" onClick={handleReschedule}>
          {rescheduled ? '⏳ Scheduling...' : '📅 Schedule New Meeting'}
        </button>
        <button onClick={() => alert('Email sent to Dave.\n\nDave has read the email.\nDave does not care.')}>
          📧 Notify Dave
        </button>
      </div>
    </div>
  )
}
