document.addEventListener('DOMContentLoaded', () => {

// ============================
// DATA GAME (FULL ASLI KAMU)
// ============================
const games = {
  ml: {
    title: 'Mobile Legends',
    unit: 'Diamonds',
    nominals: [
      { amt: 17,  price: 3600,   label: 'Starter', hot: false },
      { amt: 50,  price: 10000,  label: '' },
      { amt: 86,  price: 17200,  label: '' },
      { amt: 172, price: 34400,  label: 'Popular', hot: true },
      { amt: 257, price: 51600,  label: '' },
      { amt: 344, price: 68800,  label: '' },
      { amt: 514, price: 103000, label: 'Best Value', hot: true },
      { amt: 706, price: 141200, label: '' },
      { amt: 878, price: 175600, label: 'Hemat 15%', hot: true }
    ]
  },

  ff: {
    title: 'Free Fire',
    unit: 'Diamonds',
    nominals: [
      { amt: 50,   price: 7000 },
      { amt: 100,  price: 14000 },
      { amt: 210,  price: 28000, label: 'Popular', hot: true },
      { amt: 520,  price: 68000 },
      { amt: 1060, price: 136000, label: 'Best Value' },
      { amt: 2180, price: 272000, label: 'Hemat 10%', hot: true }
    ]
  },

  pubg: {
    title: 'PUBG Mobile',
    unit: 'UC',
    nominals: [
      { amt: 60,   price: 14000 },
      { amt: 180,  price: 41000 },
      { amt: 325,  price: 72000, label: 'Popular', hot: true },
      { amt: 660,  price: 144000 },
      { amt: 1800, price: 383000, label: 'Best Value' },
      { amt: 3850, price: 820000, label: 'Hemat 12%', hot: true }
    ]
  },

  genshin: {
    title: 'Genshin Impact',
    unit: 'Genesis Crystals',
    nominals: [
      { amt: 60,   price: 15000 },
      { amt: 300,  price: 75000 },
      { amt: 980,  price: 245000, label: 'Popular', hot: true },
      { amt: 1980, price: 495000 },
      { amt: 3280, price: 820000, label: 'Best Value' },
      { amt: 6480, price: 1620000, label: 'Hemat 8%', hot: true }
    ]
  },

  cod: {
    title: 'Call of Duty',
    unit: 'CP',
    nominals: [
      { amt: 80,   price: 11000 },
      { amt: 200,  price: 27000 },
      { amt: 400,  price: 52000, label: 'Popular', hot: true },
      { amt: 800,  price: 103000 },
      { amt: 2000, price: 255000, label: 'Best Value' },
      { amt: 5000, price: 620000, label: 'Hemat 9%', hot: true }
    ]
  }
};

// ============================
// STATE
// ============================
let curGame = 'ml';
let selNom = null;
let selMethod = 'Dana';

// ============================
// ELEMENT
// ============================
const tabs = document.querySelectorAll('.game-tab');
const gameTitle = document.getElementById('gameTitle');
const gameImg = document.getElementById('gameImg');
const box = document.getElementById('nominals');

// ============================
// FORMAT RUPIAH
// ============================
function fmt(n) {
  return 'Rp ' + n.toLocaleString('id-ID');
}

// ============================
// RENDER NOMINAL (FULL FIX)
// ============================
function renderNominals() {
  const g = games[curGame];
  box.innerHTML = '';

  g.nominals.forEach(n => {
    const card = document.createElement('div');
    card.className = 'nom-card';

    card.innerHTML = `
      ${n.label ? `<span class="nom-badge">${n.label}</span>` : ''}
      <div>${n.amt} ${g.unit}</div>
      <div>${fmt(n.price)}</div>
    `;

    card.onclick = () => {
      selNom = n;
      updateSummary();
    };

    box.appendChild(card);
  });
}

// ============================
// SUMMARY
// ============================
function updateSummary() {
  const btn = document.getElementById('ctaBtn');
  const uid = document.getElementById('userId').value.trim();

  if (!selNom) {
    btn.disabled = true;
    btn.textContent = 'Pilih nominal dulu';
    return;
  }

  btn.disabled = false;
  btn.textContent = 'Bayar ' + fmt(selNom.price + 1000);
}

// ============================
// GAME SWITCH (FIX GAMBAR)
// ============================
tabs.forEach(tab => {
  tab.addEventListener('click', () => {

    tabs.forEach(t => t.classList.remove('active'));
    tab.classList.add('active');

    curGame = tab.dataset.game;
    selNom = null;

    gameTitle.textContent = tab.dataset.title;

    const imgPath = tab.dataset.img;
    gameImg.src = imgPath;

    gameImg.onerror = () => {
      gameImg.src = 'img/my.jpeg';
    };

    renderNominals();
    updateSummary();
  });
});

// ============================
// METODE BAYAR
// ============================
document.querySelectorAll('.method-btn').forEach(btn => {
  btn.addEventListener('click', () => {

    document.querySelectorAll('.method-btn')
      .forEach(b => b.classList.remove('selected'));

    btn.classList.add('selected');
    selMethod = btn.dataset.method;

    updateSummary();
  });
});

// ============================
// INPUT ID (ONLY NUMBER)
// ============================
document.getElementById('userId').addEventListener('input', function () {
  this.value = this.value.replace(/[^0-9]/g, '');
  updateSummary();
});

// ============================
// CHECKOUT + VALIDASI
// ============================
document.getElementById('ctaBtn').addEventListener('click', () => {

  const uid = document.getElementById('userId').value.trim();
  const g = games[curGame];

  if (!uid) return showToast('❌ Masukkan ID terlebih dahulu');
  if (!selNom) return showToast('❌ Pilih nominal dulu');
  if (!selMethod) return showToast('❌ Pilih metode pembayaran');

  showToast(`✔ Berhasil top up ${selNom.amt} ${g.unit} ke ${uid}`);

  setTimeout(() => {
    selNom = null;
    document.getElementById('userId').value = '';
    document.getElementById('zoneId').value = '';

    renderNominals();
    updateSummary();
  }, 1500);

});

// ============================
// TOAST
// ============================
function showToast(msg) {
  const toast = document.getElementById('toast');

  if (!toast) return alert(msg);

  toast.textContent = msg;
  toast.classList.add('show');

  setTimeout(() => {
    toast.classList.remove('show');
  }, 2500);
}

// ============================
// INIT
// ============================
renderNominals();
updateSummary();

});