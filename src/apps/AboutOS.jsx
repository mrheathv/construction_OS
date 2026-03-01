export default function AboutOS() {
  return (
    <div className="about-content">
      <div className="about-logo">🏗️</div>
      <div className="about-title">ConstructOS 98</div>
      <div style={{ fontSize: 12, color: '#555', marginBottom: 4 }}>
        Second Edition — Service Pack "Dave"
      </div>
      <div style={{ fontSize: 11, color: '#808080', fontStyle: 'italic', marginBottom: 8 }}>
        "Building Your Tomorrow, Somehow, Eventually"
      </div>

      <div className="about-info">
        OS Version:      ConstructOS 98 SE (Build 1998.04){'\n'}
        Licensed To:     Bob's Construction Co.{'\n'}
        Licensed For:    1 user (Dave counts as 0){'\n'}
        {'\n'}
        Processor:       Intel Hardhat™ 200MHz{'\n'}
        RAM:             64 MB (Dave borrowed 32 MB){'\n'}
        Available RAM:   Negotiable{'\n'}
        {'\n'}
        Disk Space (C:): 0 MB free of 0 MB{'\n'}
        Disk Space (D:): Out of service{'\n'}
        Disk Space (E:): Dave has the keys{'\n'}
        {'\n'}
        Safety Rating:   ⭐ (1/5){'\n'}
        OSHA Compliance: Pending (since 1998){'\n'}
        Dave Status:     Unknown / On Break{'\n'}
        {'\n'}
        Serial Number:   1A2B-3C4D-DAVE-DAVE{'\n'}
        Product Key:     Ask Dave (he lost it)
      </div>

      <div style={{ fontSize: 10, color: '#808080', marginTop: 4, textAlign: 'center' }}>
        © 1998 Bob's Construction Co. All rights reserved (if we could find them).<br />
        ConstructOS 98 contains no recyclable materials.<br />
        If you experience errors, blame Dave.
      </div>

      <div style={{ marginTop: 8 }}>
        <button className="default" onClick={() => alert('Technical support is not available.\n\nDave is the IT department.\nDave quit.\nDave is back.\nDave quit again.\n\nPlease hold.')}>
          Technical Support
        </button>
      </div>
    </div>
  )
}
