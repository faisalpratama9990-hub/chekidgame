// Tab switching
const tabs = document.querySelectorAll('.tab');
const mlForm = document.getElementById('ml-form');
const ffForm = document.getElementById('ff-form');
const resultBox = document.getElementById('result');

tabs.forEach(tab => {
  tab.addEventListener('click', () => {
    tabs.forEach(t => t.classList.remove('active'));
    tab.classList.add('active');

    if (tab.dataset.game === 'ml') {
      mlForm.classList.remove('hidden');
      ffForm.classList.add('hidden');
    } else {
      ffForm.classList.remove('hidden');
      mlForm.classList.add('hidden');
    }
    resultBox.classList.add('hidden');
  });
});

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
    const res = await fetch(`https://api.isan.eu.org/nickname/ml?id=\( {id}&server= \){server}`);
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
    const res = await fetch(`https://api.isan.eu.org/nickname/ff?id=${id}`);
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

// Tampilkan hasil
function showResult(success, mainText, info = '') {
  resultBox.classList.remove('hidden', 'success', 'error');
  resultBox.classList.add(success ? 'success' : 'error');

  if (success) {
    resultBox.innerHTML = `
      <div class="info">Nickname ditemukan</div>
      <div class="nickname">${mainText}</div>
      <div class="info">${info}</div>
    `;
  } else {
    resultBox.innerHTML = `
      <div class="nickname" style="color:#f87171; font-size:1.1rem;">${mainText}</div>
    `;
  }
}