const fetch = require('node-fetch');

let cache = { ts: 0, data: null, region: null };

module.exports = async (req, res) => {
  const regionCode = (req.query.regionCode || 'VN').toUpperCase();
  const apiKey = process.env.YT_API_KEY;
  if (!apiKey) {
    res.status(400).json({ error: 'Missing YT_API_KEY env variable' });
    return;
  }

  const now = Date.now();
  // cache 15 minutes
  if (cache.data && (now - cache.ts) < 15 * 60 * 1000 && cache.region === regionCode) {
    res.setHeader('cache-status', 'HIT');
    res.status(200).json(cache.data);
    return;
  }

  try {
    // fetch mostPopular (YouTube chart) for region
    const url = `https://www.googleapis.com/youtube/v3/videos?part=snippet,statistics,contentDetails&chart=mostPopular&regionCode=${regionCode}&maxResults=50&key=${apiKey}`;
    const r = await fetch(url);
    const j = await r.json();
    const items = (j.items || []).filter(it => it && it.id).map(it => ({
      id: it.id,
      title: it.snippet.title,
      channelTitle: it.snippet.channelTitle,
      publishedAt: it.snippet.publishedAt,
      thumbnails: it.snippet.thumbnails,
      viewCount: it.statistics && it.statistics.viewCount ? Number(it.statistics.viewCount) : 0,
      duration: it.contentDetails && it.contentDetails.duration ? it.contentDetails.duration : ''
    }));
    // basic de-dup / filter re-uploads by removing extremely short titles or channels with 'reupload' keyword
    const cleaned = items.filter(it => {
      if (!it.title || it.title.length < 3) return false;
      const t = it.channelTitle.toLowerCase();
      if (t.includes('reupload') || t.includes('re-upload') || t.includes('clip')) return false;
      return true;
    });
    cache = { ts: now, data: cleaned, region: regionCode };
    res.setHeader('cache-status', 'MISS');
    res.status(200).json(cleaned);
  } catch (err) {
    res.status(500).json({ error: String(err) });
  }
};
