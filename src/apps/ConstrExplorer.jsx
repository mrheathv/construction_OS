import { useState } from 'react'

export default function ConstrExplorer() {
  const [address] = useState('http://www.constructionOS.local/index.htm')
  const [status, setStatus] = useState('Done (maybe)')

  function showDaveError(action) {
    alert(`${action} failed.\n\nThis feature is not available.\nDave was supposed to implement this.\nDave is on break.\n\nError: DAVE_ON_BREAK (0x00BREA4K)`)
  }

  function handleGuestbook() {
    alert('Sign Our Guestbook!\n\nError: Guestbook full.\nDave signed it 847 times.')
    setStatus('Error: Guestbook full (Dave again)')
  }

  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column', background: '#fff' }}>
      <div className="explorer-toolbar">
        <button onClick={() => showDaveError('Back')}>◀ Back</button>
        <button onClick={() => showDaveError('Forward')}>Forward ▶</button>
        <button onClick={() => setStatus('Stopping... (nothing to stop)')}>⏹ Stop</button>
        <button onClick={() => setStatus('Refreshing... same page.')}>🔄 Refresh</button>
        <button onClick={() => showDaveError('Home navigation')}>🏠 Home</button>
        <span style={{ margin: '0 8px', color: '#808080' }}>|</span>
        <button onClick={() => showDaveError('Favorites')}>⭐ Favorites</button>
        <button onClick={() => showDaveError('History')}>📜 History</button>
      </div>

      <div className="explorer-address">
        <span>Address:</span>
        <input type="text" value={address} readOnly />
        <button onClick={() => showDaveError('Navigation')}>Go</button>
      </div>

      <div className="explorer-content" style={{ flex: 1 }}>
        <div className="explorer-construction-text">
          🚧 UNDER CONSTRUCTION 🚧
        </div>

        <div style={{ fontSize: 20, marginTop: 8, color: '#ff0000', fontWeight: 'bold' }}>
          *** THIS SITE IS UNDER CONSTRUCTION ***
        </div>

        <div className="explorer-subtitle">
          This page will be ready when Dave gets back from break.<br />
          Estimated completion: Eventually.<br />
          Maybe.
        </div>

        <hr style={{ width: '80%', marginTop: 16 }} />

        <div style={{ fontFamily: 'Comic Sans MS, cursive', fontSize: 13, color: '#0000cc', marginTop: 8 }}>
          <strong>Welcome to Bob's Construction Co. Official Website!</strong>
        </div>

        <div style={{ fontSize: 11, color: '#555', marginTop: 6 }}>
          Best viewed in Netscape Navigator 3.0 at 800×600 resolution<br />
          This site uses <strong>cutting-edge HTML 2.0 technology</strong>
        </div>

        <div style={{ marginTop: 12, padding: '4px 8px', background: '#ffff00', border: '1px solid #000', fontSize: 11 }}>
          ⚡ NEW: We now have a website! (mostly)
        </div>

        <div style={{ marginTop: 10, fontSize: 11, color: '#666' }}>
          👥 You are visitor #000042<br />
          📅 Last updated: Never<br />
          🏆 Site of the Year 1997 (self-nominated)
        </div>

        <div style={{ marginTop: 12, display: 'flex', gap: 8, flexWrap: 'wrap', justifyContent: 'center' }}>
          <button onClick={handleGuestbook}>📖 Sign Our Guestbook</button>
          <button onClick={() => showDaveError('Email us')}>📧 Email Us</button>
          <button onClick={() => alert('Counter reset!\n\nNew count: 000042\n\n(This is definitely not the same number)')}>🔢 Reset Counter</button>
        </div>

        <div style={{ marginTop: 12, fontSize: 10, color: '#808080', fontStyle: 'italic' }}>
          © 1998 Bob's Construction Co. All rights reserved.<br />
          No part of this website may be reproduced without a permit.<br />
          Permit application takes 7-12 business weeks.
        </div>
      </div>

      <div className="status-bar">
        <p className="status-bar-field">{status}</p>
        <p className="status-bar-field">Construction Zone</p>
        <p className="status-bar-field">Dave's Internet Explorer 1.0</p>
      </div>
    </div>
  )
}
