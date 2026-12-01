// 0. Container Pembuka Melayang (Ukuran HP)
document.body.classList.add('no-scroll');

const params = new URLSearchParams(window.location.search);
const tamu = params.get('to');
if (tamu) {
    document.getElementById('guestName').innerText = tamu;
}

function masukUndangan() {
    const page = document.getElementById('welcomePage');
    const backdrop = document.getElementById('welcomeBackdrop');

    page.classList.add('swallow-out');
    backdrop.classList.add('hide');
    document.body.classList.remove('no-scroll');

    if (!isPlaying) {
        toggleMusic();
    }

    setTimeout(() => {
        backdrop.style.display = 'none';
    }, 760);
}

// 1. Kontrol Musik Latar
const audio = document.getElementById('bg-music');
const musicIcon = document.getElementById('music-icon');
let isPlaying = false;

function toggleMusic() {
    if (isPlaying) {
        audio.pause();
        musicIcon.className = 'fas fa-play';
    } else {
        audio.play().catch(() => {});
        musicIcon.className = 'fas fa-pause';
    }
    isPlaying = !isPlaying;
}

// 2. Hitung Mundur (Ubah tanggal di bawah ke tanggal acara Anda)
const targetDate = new Date("2026-12-19T08:00:00").getTime(); 

function updateCountdown() {
    const now = new Date().getTime();
    const difference = targetDate - now;

    if (difference > 0) {
        const days = Math.floor(difference / (1000 * 60 * 60 * 24));
        const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((difference % (1000 * 60)) / 1000);

        document.getElementById("days").innerText = days < 10 ? '0' + days : days;
        document.getElementById("hours").innerText = hours < 10 ? '0' + hours : hours;
        document.getElementById("minutes").innerText = minutes < 10 ? '0' + minutes : minutes;
        document.getElementById("seconds").innerText = seconds < 10 ? '0' + seconds : seconds;
    } else {
        document.getElementById("days").innerText = "00";
        document.getElementById("hours").innerText = "00";
        document.getElementById("minutes").innerText = "00";
        document.getElementById("seconds").innerText = "00";
    }
}

updateCountdown();
setInterval(updateCountdown, 1000);

// 3. Form RSVP
// 3. Form RSVP (tersimpan di Google Sheets)
const SCRIPT_URL = 'PASTE_URL_EXEC_DI_SINI';
const wishForm = document.getElementById('wishForm');
const container = document.getElementById('commentsContainer');

function renderComment(name, status, msg, atTop = true) {
    const item = document.createElement('div');
    item.className = 'comment-item';

    const h5 = document.createElement('h5');
    h5.textContent = name + ' ';
    const badge = document.createElement('span');
    badge.className = 'badge-hadir';
    badge.textContent = '✔ ' + status;
    h5.appendChild(badge);

    const p = document.createElement('p');
    p.textContent = msg;

    item.append(h5, p);
    atTop ? container.prepend(item) : container.appendChild(item);
}

// Muat ucapan yang sudah tersimpan
fetch(SCRIPT_URL)
    .then(r => r.json())
    .then(list => {
        list.forEach(c => renderComment(c.name, c.status, c.msg, false));
    })
    .catch(() => {});

// Kirim ucapan baru
wishForm.addEventListener('submit', function (e) {
    e.preventDefault();

    const name = document.getElementById('nameInput').value.trim();
    const status = document.getElementById('attendanceInput').value;
    const msg = document.getElementById('msgInput').value.trim();
    const btn = this.querySelector('button');

    btn.disabled = true;
    btn.textContent = 'Mengirim...';

    fetch(SCRIPT_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({ name, status, msg })
    })
    .then(() => {
        renderComment(name, status, msg);
        this.reset();
    })
    .catch(() => alert('Gagal mengirim, coba lagi.'))
    .finally(() => {
        btn.disabled = false;
        btn.textContent = 'Kirim Ucapan';
    });
});

// 4. Toggle Dropdown Menu
function toggleMenu() {
    const menu = document.getElementById('dropdownMenu');
    menu.classList.toggle('show');
}

window.addEventListener('click', function(e) {
    const btn = document.getElementById('menuDotsBtn');
    const menu = document.getElementById('dropdownMenu');
    if (btn && menu && !btn.contains(e.target) && !menu.contains(e.target)) {
        menu.classList.remove('show');
    }
});

// 5. Toggle Desktop Mode
function toggleDesktopMode() {
    document.body.classList.toggle('desktop-mode');
    const isDesktop = document.body.classList.contains('desktop-mode');
    
    const desktopText = document.getElementById('desktopText');
    const desktopIcon = document.getElementById('desktopIcon');
    
    if (isDesktop) {
        desktopText.innerText = "Mode Mobile";
        desktopIcon.className = "fas fa-mobile-alt";
    } else {
        desktopText.innerText = "Mode Desktop";
        desktopIcon.className = "fas fa-desktop";
    }
    
    toggleMenu();
}