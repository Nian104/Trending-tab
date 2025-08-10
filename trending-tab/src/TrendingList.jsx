import React, { useEffect, useState } from 'react'

export default function TrendingList({ region = 'VN', kind = 'all' }) {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setLoading(true);
    fetch(`/api/trending?regionCode=${region}`)
      .then(r => r.json())
      .then(data => {
        let filtered = data || [];
        if (kind === 'music') {
          filtered = filtered.filter(it => /music|song|bài|nhạc|mv|official/i.test(it.title));
        }
        setItems(filtered);
      })
      .catch(err => console.error(err))
      .finally(() => setLoading(false));
  }, [region, kind]);

  return (
    <div className="list-grid">
      {loading && <div className="loading">Đang tải...</div>}
      {items.map(it => (
        <div key={it.id} className="card">
          <a href={`https://www.youtube.com/watch?v=${it.id}`} target="_blank" rel="noreferrer">
            <img className="thumb" src={it.thumbnails?.medium?.url || it.thumbnails?.default?.url} alt={it.title} />
          </a>
          <div className="meta">
            <div className="title">{it.title}</div>
            <div className="channel">{it.channelTitle}</div>
            <div className="row">
              <a className="open-btn" href={`https://www.youtube.com/watch?v=${it.id}`} target="_blank" rel="noreferrer">Mở trên YouTube</a>
              <div className="views">{it.viewCount.toLocaleString()} views</div>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}
