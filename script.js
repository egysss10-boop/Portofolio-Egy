// Ganti dengan nama kamu
const NAMA = 'Adriansyah Egy Saputro';
const $ = s => document.querySelector(s), $$ = s => document.querySelectorAll(s);
$$('[data-nama]').forEach(e => e.textContent = NAMA);
document.title = 'Portofolio | ' + NAMA;
$('#tahun').textContent = new Date().getFullYear();

// 1. Menu hamburger
const toggle = open => { $('#nav').classList.toggle('open', open); $('#menu').setAttribute('aria-expanded', open); };
$('#menu').onclick = () => toggle(!$('#nav').classList.contains('open'));
$$('#nav a').forEach(a => a.onclick = () => toggle(false));

// 2. Mode gelap
$('#tema').onclick = e => {
  const dark = document.documentElement.classList.toggle('dark');
  e.target.textContent = dark ? 'Mode terang' : 'Mode gelap';
};

// 3. Validasi formulir (simulasi)
$('#form').onsubmit = e => {
  e.preventDefault();
  let ok = true;
  e.target.querySelectorAll('input,textarea').forEach(f => {
    const v = f.value.trim();
    let msg = v ? '' : 'Kolom ini wajib diisi.';
    if (v && f.type === 'email' && !/^\S+@\S+\.\S+$/.test(v)) msg = 'adriansyah@gmail.com';
    f.parentElement.nextElementSibling.textContent = msg;
    f.setAttribute('aria-invalid', !!msg);
    if (msg) ok = false;
  });
  $('#hasil').textContent = ok ? 'Pesan berhasil dikirim (simulasi).' : '';
  if (ok) e.target.reset();
};
