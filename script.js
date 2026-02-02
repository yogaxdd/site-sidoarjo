// Dropdown & render artikel tambahan (DOM manipulation)
const navToggle = document.querySelector('.nav-toggle');
const menu = document.querySelector('#menu');
navToggle?.addEventListener('click', () => {
  const open = menu.classList.toggle('open');
  navToggle.setAttribute('aria-expanded', String(open));
});

// Dropdown accessibility
const dropdown = document.querySelector('.dropdown');
const dropbtn = document.querySelector('.dropbtn');
function toggleDropdown(e) {
  e.stopPropagation();
  const expanded = dropdown.getAttribute('aria-expanded') === 'true';
  dropdown.setAttribute('aria-expanded', String(!expanded));
  dropbtn.setAttribute('aria-expanded', String(!expanded));
}
dropbtn?.addEventListener('click', toggleDropdown);
document.addEventListener('click', (e) => {
  if (!dropdown.contains(e.target)) {
    dropdown.setAttribute('aria-expanded', 'false');
    dropbtn.setAttribute('aria-expanded', 'false');
  }
});

// Tambahan artikel bertema Sidoarjo via looping
const moreArticles = [
  { title: 'Sejarah Singkat Sidoarjo', date: '27 Sep 2025', id: 'lainnya', text: 'Sejarah Sidoarjo bermula dari pusat Kerajaan Jenggala, kemudian menjadi Sidokare pada masa kolonial Belanda sebelum resmi menjadi Kabupaten Sidoarjo pada 31 Januari 1859. Nama Sidokare diubah karena konotasinya yang negatif, dan pada 28 Mei 1859 namanya diganti menjadi Sidoarjo, yang berarti "jadi ramai" atau "berkumpul" dari bahasa Jawa. Sidoarjo kini merupakan kota satelit penting bagi Surabaya dan pusat ekonomi di Jawa Timur. ' },
];

const container = document.getElementById('articles');
for (const item of moreArticles) {
  const art = document.createElement('article');
  art.className = 'card';
  art.id = item.id;
  art.innerHTML = `
    <header><h3>${item.title}</h3></header>
    <p>${item.text}</p>
    <footer><small>Dipublikasikan: ${item.date}</small></footer>
  `;
  container.appendChild(art);
}
