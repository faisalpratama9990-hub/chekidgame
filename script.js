// Cek Mobile Legends
async function cekML() {
  const id = document.getElementById('ml-id').value.trim();
  const server = document.getElementById('ml-server').value.trim();
  const btn = document.querySelector('#ml-form .btn-check');

  if (!id || !server) {
    showResult(false, 'ID dan Server wajib diisi');
    return;
  }

  btn.disabled = true;
  btn.textContent = 'Mengecek...';

  try {
    const target = `https://api.isan.eu.org/nickname/ml?id=\( {id}&server= \){server}`;
    const res = await fetch(`https://corsproxy.io/?${encodeURIComponent(target)}`);
    const data = await res.json();

    if (data.success) {
      showResult(true, data.name, `ID: ${data.id} | Server: ${data.server}`);
    } else {
      showResult(false, data.message || 'ID tidak ditemukan');
    }
  } catch (err) {
    showResult(false, 'Gagal terhubung ke server. Coba lagi.');
  }

  btn.disabled = false;
  btn.textContent = 'Cek Nickname';
}

// Cek Free Fire
async function cekFF() {
  const id = document.getElementById('ff-id').value.trim();
  const btn = document.querySelector('#ff-form .btn-check');

  if (!id) {
    showResult(false, 'UID wajib diisi');
    return;
  }

  btn.disabled = true;
  btn.textContent = 'Mengecek...';

  try {
    const target = `https://api.isan.eu.org/nickname/ff?id=${id}`;
    const res = await fetch(`https://corsproxy.io/?${encodeURIComponent(target)}`);
    const data = await res.json();

    if (data.success) {
      showResult(true, data.name, `UID: ${data.id}`);
    } else {
      showResult(false, data.message || 'UID tidak ditemukan');
    }
  } catch (err) {
    showResult(false, 'Gagal terhubung ke server. Coba lagi.');
  }

  btn.disabled = false;
  btn.textContent = 'Cek Nickname';
}
