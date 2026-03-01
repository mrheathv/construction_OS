const VIOLATIONS = `OSHA VIOLATION LOG — Bob's Construction Co.
Site: Downtown Tower Project (and also the other site)
Last Updated: Never
Reviewed By: Nobody
Filed With OSHA: Absolutely Not
=================================================================

VIOLATION #001: Employee wore hard hat backwards for 3 consecutive hours.
               Claims it "looks cooler."
               Status: OPEN

VIOLATION #002: Safety cones arranged into smiley face instead of
               actual hazard barrier around open trench.
               Status: CLOSED (it was a really good smiley face)

VIOLATION #003: Forklift used to settle debate about "how fast can
               this thing actually go."
               Status: OPEN — Speed record: Impressive
               Injury Report: Minor pride damage

VIOLATION #004: Dave attempted to measure structural load using a
               bathroom scale and "vibes."
               Building still standing. Somehow.
               Status: OPEN — Under Investigation

VIOLATION #005: Entire crew stopped work for 47 minutes to watch a
               pigeon on the scaffolding.
               Note: Pigeon was very interesting.
               Status: OPEN (pigeon still there)

VIOLATION #006: "Caution: Wet Floor" sign placed on dry floor for fun.
               Worker slipped on dry floor anyway.
               Status: OPEN — Investigating irony

VIOLATION #007: Safety meeting held at a bar.
               Attendance: 100% (best ever)
               Safety knowledge gained: Debatable
               Status: CLOSED — Will repeat quarterly

VIOLATION #008: Employee used air horn as alarm clock.
               Three workers thought it was an emergency.
               One worker still hasn't calmed down.
               Status: OPEN

VIOLATION #009: Common Sense.exe not found on any company device.
               IT department unable to locate installer.
               Status: ONGOING since 1998

VIOLATION #010: Dave.
               (see attached: Dave's Full File, 847 pages)
               Status: PERMANENT

[File continues for 847 more pages]
[Last page: "Dave - Supplemental Vol. 12"]`

export default function OshaViolations() {
  function handlePrint() {
    alert('Printer not found.\n\nHave you tried asking Dave?\n\nError: PRINTER.DLL — Dave unplugged it.')
  }

  function handleSave() {
    alert('Cannot save file.\n\nDisk quota exceeded.\n(Dave\'s music collection is taking up 98% of disk space)')
  }

  return (
    <div className="notepad-body">
      <div className="notepad-menu">
        <button onClick={handleSave}>File</button>
        <button disabled>Edit</button>
        <button disabled>Format</button>
        <button disabled>View</button>
        <button onClick={() => alert('Help is not available.\nAsk Dave.\n\nError: HELP.EXE not found.')}>Help</button>
        <div style={{ flex: 1 }} />
        <button onClick={handlePrint} style={{ marginLeft: 'auto' }}>🖨️ Print</button>
      </div>
      <div className="notepad-content">
        {VIOLATIONS}
      </div>
    </div>
  )
}
