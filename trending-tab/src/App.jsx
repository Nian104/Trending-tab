import React, { useState, useEffect } from 'react'
import TrendingList from './TrendingList'

export default function App() {
  const [region, setRegion] = useState('VN');

  useEffect(() => {
    const loc = navigator.language || navigator.userLanguage;
    if (loc && loc.toUpperCase().startsWith('VI')) setRegion('VN');
  }, []);

  return (
    <div className="app-root">
      <header className="topbar">
        <h1>Thịnh Hành — Thay thế</h1>
        <div className="controls">
          <label>
            Khu vực:
            <select value={region} onChange={e => setRegion(e.target.value)}>
              <option value="VN">Việt Nam</option>
              <option value="US">United States</option>
              <option value="JP">Japan</option>
              <option value="KR">Korea</option>
            </select>
          </label>
        </div>
      </header>

      <main>
        <section className="video-section">
          <h2>📺 Video thịnh hành</h2>
          <TrendingList region={region} kind="all" />
        </section>

        <section className="music-section">
          <h2>🎵 Nhạc thịnh hành</h2>
          <TrendingList region={region} kind="music" />
        </section>
      </main>

      <footer className="footer">Giao diện nền tối — Cập nhật 15 phút | Mở video: nút "Mở trên YouTube"</footer>
    </div>
  )
}
