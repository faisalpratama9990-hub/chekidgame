module.exports = async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  const { game, id, server } = req.query;

  if (!game || !id) {
    return res.status(400).json({ success: false, message: 'Parameter kurang' });
  }

  let url = '';

  if (game === 'ml') {
    if (!server) {
      return res.status(400).json({ success: false, message: 'Server wajib diisi untuk ML' });
    }
    url = `https://api.isan.eu.org/nickname/ml?id=\( {id}&server= \){server}`;
  } else if (game === 'ff') {
    url = `https://api.isan.eu.org/nickname/ff?id=${id}`;
  } else {
    return res.status(400).json({ success: false, message: 'Game tidak valid' });
  }

  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 10000); // 10 detik

    const response = await fetch(url, { signal: controller.signal });
    clearTimeout(timeout);

    const data = await response.json();
    return res.status(200).json(data);
  } catch (error) {
    return res.status(500).json({ 
      success: false, 
      message: error.name === 'AbortError' ? 'Timeout, coba lagi' : 'Gagal mengambil data' 
    });
  }
};
