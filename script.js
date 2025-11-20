// --- Data Wisata Lamongan (26 Destinasi setelah pemisahan Kolam) ---
const dataWisata = {
    // URL MAPS TERBARU TELAH DIINTEGRASIKAN
    
    // PREMIUM
    'WBL': {
        nama: 'Wisata Bahari Lamongan (WBL)', 
        deskripsi: 'Theme park keluarga (17 Ha) dengan 52+ wahana seru, memadukan pantai dan wahana. Termasuk akses ke Pantai Tanjung Kodok. Harga Tiket: Hari Kerja (Senin–Kamis): Rp 85.000/orang. Akhir Pekan (Jumat–Minggu, Libur Nasional): Rp 110.000/orang.', 
        foto: ['WBL.jpg'],
        maps: 'https://maps.app.goo.gl/kFxyj7weDvbi4sph7',
        id: 'WBL'
    },
    'PantaiTanjungKodok': {
        nama: 'Pantai Tanjung Kodok', 
        deskripsi: 'Obyek pantai dengan batu karang berbentuk katak. Berada di dalam Kawasan WBL. Harga Tiket: Sama seperti WBL (Rp 85.000 - Rp 110.000).', 
        foto: ['PantaiTanjungKodok.jpg'], 
        maps: 'https://maps.app.goo.gl/kFxyj7weDvbi4sph7',
        id: 'PantaiTanjungKodok'
    },
    'TerusanWBLMZG': {
        nama: 'Tiket Terusan WBL + Maharani Zoo & Goa', 
        deskripsi: 'Paket untuk kunjungan lengkap (WBL + Wahana MZG, Satwa, dan Goa). Harga Tiket Terusan: Hari Kerja: Rp 115.000. Akhir Pekan & Libur: Rp 145.000.', 
        foto: ['TerusanWBL.jpg'], 
        maps: 'https://maps.app.goo.gl/kFxyj7weDvbi4sph7', // Menggunakan WBL/MZG terdekat
        id: 'TerusanWBLMZG'
    },
    'TamanInspirasiProgram': {
        nama: 'Taman Inspirasi Lamongan Program Studi Wisata', 
        deskripsi: 'Program edukasi interaktif tematik (Pertanian, Kereta Api, Pesawat Terbang, dll). Harga Tiket Program Khusus: Bervariasi, mulai Rp 40.000 hingga Rp 315.000/anak.', 
        foto: ['TamanInspirasi.jpg'],
        maps: 'https://maps.app.goo.gl/8hStBXNraN5Ahjx6A',
        id: 'TamanInspirasiProgram'
    },
    
    // SEDANG
    'MZGSatuan': {
        nama: 'Goa Maharani and Zoo (MZG) Satuan', 
        deskripsi: 'Kebun Binatang eksotis + eksplorasi Goa Maharani yang memukau. Harga Tiket Satuan: Weekday: Rp 40.000. Weekend & Hari Libur: Rp 50.000.', 
        foto: ['GoaMaharani.jpg'], 
        maps: 'https://maps.app.goo.gl/N2Scrm3XZUgRyGRW8',
        id: 'MZGSatuan'
    },
    'Wego': {
        nama: 'Wego Wisata Edukasi Gondang Outbond', 
        deskripsi: 'Wisata edukasi & rekreasi (36 Ha) dilengkapi mini zoo, waterpark, dan flying fox. Harga Tiket: Senin - Kamis: Rp 15.000. Akhir Pekan & Tanggal Merah: Rp 20.000.', 
        foto: ['Wego.jpg'], 
        maps: 'https://maps.app.goo.gl/2jo9sueFuLnVzyNa9',
        id: 'Wego'
    },
    'KolamLSC': {
        nama: 'Kolam Renang Lamongan Sport Center LSC', 
        deskripsi: 'Fasilitas kolam renang lengkap di pusat kota. Harga Tiket: Hari Biasa (Selasa-Kamis): Rp 15.000. Akhir Pekan (Jumat-Minggu): Rp 20.000.', 
        foto: ['LSC.jpg'], 
        maps: 'https://maps.app.goo.gl/hEwy4oom51A1eqnR8',
        id: 'KolamLSC'
    },
    'KolamKeraton': {
        nama: 'Kolam Renang Keraton Waterpark Babat', 
        deskripsi: 'Waterpark keluarga di Babat dengan kolam dewasa, anak, dan seluncuran. Harga Tiket: Dewasa: Rp 15.000. Anak: Rp 10.000. (Malam hari Rp 5.000).', 
        foto: ['KeratonWaterpark.jpg'], 
        maps: 'https://maps.app.goo.gl/7ULYcJ98P1v9Mdyg7',
        id: 'KolamKeraton'
    },
    'TamanInspirasiTerusan': {
        nama: 'Taman Inspirasi Paket Terusan Ringan', 
        deskripsi: 'Paket terusan wahana interaktif (panen hidroponik, mancing, pasir/kompor, pakan hewan). Harga Tiket Paket Terusan: Rp 30.000.', 
        foto: ['TamanInspirasi.jpg'], 
        maps: 'https://maps.app.goo.gl/8hStBXNraN5Ahjx6A',
        id: 'TamanInspirasiTerusan'
    },
    
    // MURAH (Religi, Pantai, Alam, Kota/Kolam Murah)
    'MakamSunanDrajat': {
        nama: 'Makam Sunan Drajat', 
        deskripsi: 'Destinasi ziarah Wali Songo yang ramai. Harga Tiket: Gratis (Donasi Sukarela). Parkir motor sekitar Rp 3.000 - Rp 5.000.', 
        foto: ['MakamSunanDrajat.jpg'], 
        maps: 'https://maps.app.goo.gl/h3apnHoJ22QwfdaH6',
        id: 'MakamSunanDrajat'
    },
    'MuseumSunanDrajat': {
        nama: 'Museum Sunan Drajat', 
        deskripsi: 'Museum yang menyimpan peninggalan Sunan Drajat (Gamelan Singo Mengko, Batik Drajat, dll). Harga Tiket: Gratis. Parkir motor Rp 3.000, Mobil Rp 5.000.', 
        foto: ['MuseumSunanDrajat.jpg'], 
        maps: 'https://maps.app.goo.gl/h67ceWxKfchBDZam6',
        id: 'MuseumSunanDrajat'
    },
    'MasjidNamira': {
        nama: 'Masjid Namira Lamongan', 
        deskripsi: 'Masjid ikonik dengan arsitektur Timur Tengah dan kiswah asli Ka’bah. Harga Tiket: Gratis.', 
        foto: ['MasjidNamira.jpg'], 
        maps: 'https://maps.app.goo.gl/Sa5jcLznYFrHaMrD6',
        id: 'MasjidNamira'
    },
    'MasjidAgung': {
        nama: 'Masjid Agung Lamongan', 
        deskripsi: 'Masjid bersejarah sejak 1908 dengan arsitektur khas Jawa. Harga Tiket: Gratis. Parkir Motor Rp 2.000, Mobil Rp 5.000.', 
        foto: ['MasjidAgung.jpg'], 
        maps: 'https://maps.app.goo.gl/Hbsvq8uFA4T1Pf2AA',
        id: 'MasjidAgung'
    },
    'AlunAlun': {
        nama: 'Alun-alun Lamongan', 
        deskripsi: 'Area publik dengan monumen pesawat TNI AU. Harga Tiket: Gratis. Parkir Motor Rp 2.000, Mobil Rp 5.000.', 
        foto: ['AlunAlunLamongan.jpg'], 
        maps: 'https://maps.app.goo.gl/KPpywQCfWG1iS2jK7',
        id: 'AlunAlun'
    },
    'TelagaBandung': {
        nama: 'Telaga Bandung', 
        deskripsi: 'Area hijau dengan dua telaga, cocok untuk santai sore. Harga Tiket: Gratis. Parkir Motor Rp 2.000, Mobil Rp 5.000.', 
        foto: ['TelagaBandung.jpg'], 
        maps: 'https://maps.app.goo.gl/9QzNFqVygQ8Lvvxc8',
        id: 'TelagaBandung'
    },
    'PantaiKutang': {
        nama: 'Pantai Kutang', 
        deskripsi: 'Pantai dengan pasir putih dan spot foto jembatan kayu. Harga Tiket Masuk: Rp 5.000/orang. Parkir Motor Rp 3.000, Mobil Rp 6.000.', 
        foto: ['PantaiKutang.jpg'], 
        maps: 'https://maps.app.goo.gl/nT3WZgVBJH7Sj49U6',
        id: 'PantaiKutang'
    },
    'PantaiKlayar': {
        nama: 'Pantai Putri Klayar', 
        deskripsi: 'Hidden gem yang masih alami, rimbunan bakau, dan pasir putih lembut. Harga Tiket Masuk: Gratis. Biaya Parkir sekitar Rp 5.000.', 
        foto: ['PantaiKlayar.jpg'], 
        maps: 'https://maps.app.goo.gl/QYrgJxHjvP6WrcnA7',
        id: 'PantaiKlayar'
    },
    'PantaiLorena': {
        nama: 'Pantai Lorena', 
        deskripsi: 'Pantai populer dekat Paciran, cocok untuk sunset dan kuliner. Harga Tiket Masuk: Gratis. Biaya Parkir sekitar Rp 5.000.', 
        foto: ['PantaiLorena.jpg'], 
        maps: 'https://maps.app.goo.gl/LeaVaRZ29LXjWB2f8',
        id: 'PantaiLorena'
    },
    'PantaiKemantren': {
        nama: 'Pantai Kemantren', 
        deskripsi: 'Ciri khas saung-saung bambu dan gubuk apung. Harga Tiket Masuk: Gratis. Biaya Spot Foto Rp 3.000/orang. Parkir Rp 5.000.', 
        foto: ['PantaiKemantren.jpg'], 
        maps: 'https://maps.app.goo.gl/qAKfpXDQD83nDvZL8',
        id: 'PantaiKemantren'
    },
    'GunungMas27': {
        nama: 'Istana Gunung Mas 27', 
        deskripsi: 'Bekas tambang kapur yang disulap menjadi spot foto unik. Harga Tiket Masuk: Dewasa: Rp 10.000. Anak: Rp 5.000. (Wahana lain berbayar terpisah).', 
        foto: ['GunungMas.jpg'], 
        maps: 'https://maps.app.goo.gl/GiDBRJJaiMnSHGEv8',
        id: 'GunungMas27'
    },
    'AirPanasBrumbung': {
        nama: 'Pemandian Air Panas Brumbung', 
        deskripsi: 'Sendang air panas bersejarah sejak zaman Walisongo. Harga Tiket Masuk: Rp 5.000/orang.', 
        foto: ['AirPanasBrumbung.jpg'], 
        maps: 'https://maps.app.goo.gl/kzR6H6sJ5NLm4Czf8',
        id: 'AirPanasBrumbung'
    },
    'WadukGondang': {
        nama: 'Waduk Gondang', 
        deskripsi: 'Wisata air populer, fasilitas lengkap (sepeda air, mini zoo). Harga Tiket Masuk: Rp 5.000/orang.', 
        foto: ['WadukGondang.jpg'], 
        maps: 'https://maps.app.goo.gl/oYy7hguowBX1gKyp6',
        id: 'WadukGondang'
    },
    
    // DIPISAHKAN DARI MULTI-FOTO (KOLAM RENANG MURAH)
    'KolamSili': {
        nama: 'Kolam Renang Sili (Murah)',
        deskripsi: 'Kolam renang komunal murah di area kota. Harga Tiket Masuk: Rp 10.000 (Hari Biasa) - Rp 12.000 (Akhir Pekan).',
        foto: ['Sili.jpg'],
        maps: 'https://maps.app.goo.gl/5LnCvZx93JsQrpbb9',
        id: 'KolamSili'
    },
    'KolamOroOroOmbo': {
        nama: 'Kolam Renang Oro-Oro Ombo (Murah)',
        deskripsi: 'Kolam renang komunal murah di Lamongan Selatan. Harga Tiket Masuk: Rp 13.000.',
        foto: ['OroOroOmbo.jpg'],
        maps: 'https://maps.app.goo.gl/zGGFgEkJFJvKjtuN9',
        id: 'KolamOroOroOmbo'
    },
    'KolamHiling': {
        nama: 'Hiling Waterpark (Murah)',
        deskripsi: 'Waterpark kecil dan murah untuk keluarga. Harga Tiket Masuk: Rp 10.000 (Hari Biasa) - Rp 12.000 (Akhir Pekan).',
        foto: ['HilingWaterpark.jpg'],
        maps: 'https://maps.app.goo.gl/eNT5f9dTaAE1rgYGA',
        id: 'KolamHiling'
    },
    'KolamAcasha': {
        nama: 'Achasa Kolam Renang Lamongan', 
        deskripsi: 'Kolam renang konsep edukasi alam, terapi ikan, dan playground. Harga Tiket Masuk: Dasar: Rp 5.000. Wahana Tambahan: Rp 5.000 - Rp 10.000.', 
        foto: ['Acasha.jpg'], 
        maps: 'https://maps.app.goo.gl/dhdN6X5yHwVSfHoz7',
        id: 'KolamAcasha'
    },
};


// --- Data Pertanyaan Kuis (Dipertahankan) ---
const questions = {
    'Q1': {
        text: 'Pengen dolan nganggo budget sing kepiye?',
        options: [
            { label: 'Premium Sultan, Duwit metu akeh ora dadi masalah', next: 'Q2_Premium', icon: 'fa-gem' },
            { label: 'Mendang-mending, Maksimal Rp 50.000 saben wong', next: 'Q2_Sedang', icon: 'fa-money-bill-wave' },
            { label: 'Murah Meriah, Maksimal Rp 25.000 saben wong', next: 'Q2_Murah', icon: 'fa-piggy-bank' }
        ]
    },
    'Q2_Premium': {
        text: 'Oke, Premium Sultan. Wisatae arep fokus ning endi?',
        options: [
            { label: 'Wahana lan Pantai Komplit, Terusan sak dino', result: 'TerusanWBLMZG', icon: 'fa-tree' },
            { label: 'Wisata Banyu lan Wahana, Fokus ning pantai lan wahana', result: 'WBL', icon: 'fa-ship' },
            { label: 'Edukasi lan Program Khusus, Kanggo bocah-bocah lan kaluwarga', result: 'TamanInspirasiProgram', icon: 'fa-lightbulb' }
        ]
    },
    'Q2_Sedang': {
        text: 'Oke, Mendang-mending. Pilih kegiatan sing paling disenengi?',
        options: [
            { label: 'Eksplorasi Alam lan Satwa', result: 'MZGSatuan', icon: 'fa-paw' },
            { label: 'Rekreasi Banyu lan Outdoor, Outbond, Waterpark, lan Mini Zoo', result: 'Wego', icon: 'fa-water' },
            { label: 'Waterpark Babat, Kolam Renang Keluarga', result: 'KolamKeraton', icon: 'fa-swimming-pool' }, 
            { label: 'Murni Pantai lan Sunset, Santai ning Pantai', result: 'PantaiTanjungKodok', icon: 'fa-sun' },
            { label: 'Waterpark lan Kolam nak pusat', result: 'KolamLSC', icon: 'fa-swimmer' }
        ]
    },
    'Q2_Murah': {
        text: 'Oke, Murah Meriah. Apa fokus utamane dolanmu saiki?',
        options: [
            { label: 'Religi & Sejarah, Ziarah lan Masjid sing Bersejarah', next: 'Q3_Murah_Religi', icon: 'fa-pray' },
            { label: 'Pantai & Pesisir, Seneng-seneng ning Segoro Jawa', next: 'Q3_Murah_Pantai', icon: 'fa-umbrella-beach' },
            { label: 'Outdoor Alam & Banyu, Telaga/Waduk, Air Panas, lan Gunung', next: 'Q3_Murah_Alam', icon: 'fa-mountain' }, 
            { label: 'Kolam Murah & Kota, Taman, Alun-alun, utawa Waterpark Ringan', next: 'Q3_Murah_Kota', icon: 'fa-city' } 
        ]
    },
    // --- CABANG RELIGI ---
    'Q3_Murah_Religi': {
        text: 'Pilih Panggonan Religi & Sejarah?',
        options: [
            { label: 'Ziarah Wali Songo, Pasareyan Sunan Drajat', result: 'MakamSunanDrajat', icon: 'fa-mosque' },
            { label: 'Museum Wali Songo, Peninggalan Sunan Drajat', result: 'MuseumSunanDrajat', icon: 'fa-book-open' }, 
            { label: 'Arsitektur Modern lan Kiswah Kabah', result: 'MasjidNamira', icon: 'fa-star-of-david' },
            { label: 'Masjid Pusat Kutha', result: 'MasjidAgung', icon: 'fa-archway' } 
        ]
    },
    // --- CABANG PANTAI ---
    'Q3_Murah_Pantai': {
        text: 'Pilih Pantai sing endi?',
        options: [
            { label: 'Pantai Populer karo Jembatan', result: 'PantaiKutang', icon: 'fa-camera' },
            { label: 'Pantai sing Isih Asri/Hidden Gem', result: 'PantaiKlayar', icon: 'fa-tree' },
            { label: 'Pantai Populer karo Sunset', result: 'PantaiLorena', icon: 'fa-sun' },
            { label: 'Pantai karo Saung Apung', result: 'PantaiKemantren', icon: 'fa-house-water' } 
        ]
    },
    // --- CABANG ALAM ---
    'Q3_Murah_Alam': {
        text: 'Pilih Wisata Outdoor lan Alam?',
        options: [
            { label: 'Tilas Tambang Kapur kanggo Foto', result: 'GunungMas27', icon: 'fa-hill-avalanche' },
            { label: 'Pemandian Banyu Panas', result: 'AirPanasBrumbung', icon: 'fa-hot-tub-person' },
            { label: 'Wisata Banyu lan Mini Zoo', result: 'WadukGondang', icon: 'fa-ship' },
            { label: 'Ruang Ijo karo Telaga', result: 'TelagaBandung', icon: 'fa-mountain-sun' } 
        ]
    },
    // --- CABANG KOTA & KOLAM MURAH (Diperluas) ---
    'Q3_Murah_Kota': {
        text: 'Pilih Wisata Kota, Taman, utawa Kolam Paling Murah?',
        options: [
            { label: 'Kolam Paling Murah (Hiling Waterpark), Waterpark keluarga cilik', result: 'KolamHiling', icon: 'fa-droplet' },
            { label: 'Kolam renang murah nang kota', result: 'KolamSili', icon: 'fa-person-swimming' },
            { label: 'Kolam renang murah Lamongan Selatan', result: 'KolamOroOroOmbo', icon: 'fa-bath' },
            { label: 'Kolam Renang Konsep Alam/Edukasi', result: 'KolamAcasha', icon: 'fa-seedling' },
            { label: 'Pusat Taman Bermain lan Santai', result: 'AlunAlun', icon: 'fa-tree-city' },
            { label: 'Wahana Ringan Murah (Hidroponik, Pakan Kewan)', result: 'TamanInspirasiTerusan', icon: 'fa-carrot' } 
        ]
    },
};

// --- DOM References ---
const homePage = document.getElementById('home-page');
const quizArea = document.getElementById('quiz-area');
const resultDiv = document.getElementById('result');
const rekomendasiListDiv = document.getElementById('rekomendasi-list');
const mainBackground = document.querySelector('.main-background');
const music = document.getElementById('background-music');
const video = document.getElementById('cityVideo');

// Variabel kuis
let currentQuestionId = 'Q1'; 


// --- FUNGSI UTAMA FITUR ULASAN (BARU) ---

/**
 * Memuat ulasan dari LocalStorage untuk tempat wisata tertentu.
 * @param {string} placeId - ID unik tempat wisata (misal: 'goa-maharani').
 * @returns {Array} - Daftar ulasan untuk tempat tersebut.
 */
function loadReviews(placeId) {
    const reviews = localStorage.getItem(`reviews_${placeId}`);
    return reviews ? JSON.parse(reviews) : [];
}

/**
 * Menyimpan ulasan baru ke LocalStorage.
 * @param {string} placeId - ID unik tempat wisata.
 * @param {object} review - Objek ulasan baru ({name, rating, comment, date}).
 */
function saveReview(placeId, review) {
    const reviews = loadReviews(placeId);
    reviews.push(review);
    localStorage.setItem(`reviews_${placeId}`, JSON.stringify(reviews));
}

/**
 * Menampilkan formulir dan daftar ulasan di bawah hasil rekomendasi.
 * @param {object} item - Objek data rekomendasi saat ini.
 */
function renderReviewSection(item) {
    const reviewSection = document.getElementById(`reviews-section-${item.id}`);
    
    if (!reviewSection) return; 
    
    reviewSection.innerHTML = `
        <div class="review-box">
            <h4>⭐ Beri Ulasan Anda untuk ${item.nama}:</h4>
            <form class="review-form" data-place-id="${item.id}">
                <input type="text" placeholder="Nama Anda" required id="review-name-${item.id}">
                <select required id="review-rating-${item.id}">
                    <option value="">Pilih Rating Bintang</option>
                    <option value="5">⭐⭐⭐⭐⭐ Sangat Bagus</option>
                    <option value="4">⭐⭐⭐⭐ Bagus</option>
                    <option value="3">⭐⭐⭐ Cukup</option>
                    <option value="2">⭐⭐ Kurang</option>
                    <option value="1">⭐ Buruk</option>
                </select>
                <textarea placeholder="Bagikan pengalaman Anda..." required id="review-comment-${item.id}"></textarea>
                <button type="submit" class="primary-button submit-review-button">Kirim Ulasan</button>
            </form>
            
            <h4 style="margin-top: 30px; border-bottom: 2px solid var(--color-accent); padding-bottom: 5px;">
                💬 Ulasan Pengunjung (<span id="review-count-${item.id}">0</span>)
            </h4>
            <div class="review-list" id="review-list-${item.id}">
                </div>
        </div>
    `;

    // 1. Tambahkan Event Listener untuk submit form
    const form = reviewSection.querySelector('.review-form');
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        handleSubmitReview(item.id);
    });

    // 2. Tampilkan ulasan yang sudah ada
    displayReviews(item.id);
}


/**
 * Mengambil dan menampilkan semua ulasan yang tersimpan.
 * @param {string} placeId - ID tempat wisata.
 */
function displayReviews(placeId) {
    const reviews = loadReviews(placeId);
    const reviewListContainer = document.getElementById(`review-list-${placeId}`);
    const reviewCountSpan = document.getElementById(`review-count-${placeId}`);
    
    if (!reviewListContainer || !reviewCountSpan) return; 

    reviewListContainer.innerHTML = ''; 

    if (reviews.length === 0) {
        reviewListContainer.innerHTML = '<p class="no-reviews">Belum ada ulasan. Jadilah yang pertama!</p>';
        reviewCountSpan.textContent = '0';
        return;
    }
    
    // Sortir ulasan agar yang terbaru di atas
    reviews.sort((a, b) => new Date(b.date) - new Date(a.date));

    reviews.forEach(review => {
        const ratingStars = '⭐'.repeat(parseInt(review.rating));
        const reviewElement = document.createElement('div');
        reviewElement.className = 'single-review';
        reviewElement.innerHTML = `
            <p class="review-meta">
                <strong>${review.name}</strong> • 
                <span class="review-rating">${ratingStars}</span> 
                <span class="review-date">(${review.date})</span>
            </p>
            <p class="review-comment">${review.comment}</p>
        `;
        reviewListContainer.appendChild(reviewElement);
    });
    
    reviewCountSpan.textContent = reviews.length;
}


/**
 * Menangani submission ulasan dari form.
 * @param {string} placeId - ID tempat wisata.
 */
function handleSubmitReview(placeId) {
    const nameInput = document.getElementById(`review-name-${placeId}`);
    const ratingInput = document.getElementById(`review-rating-${placeId}`);
    const commentInput = document.getElementById(`review-comment-${placeId}`);

    if (!nameInput || !ratingInput || !commentInput || !nameInput.value || !ratingInput.value || !commentInput.value) {
        alert('Mohon lengkapi semua kolom ulasan.');
        return;
    }

    const newReview = {
        name: nameInput.value.trim(),
        rating: ratingInput.value,
        comment: commentInput.value.trim(),
        date: new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' })
    };

    saveReview(placeId, newReview);
    
    // Reset form dan refresh list
    nameInput.value = '';
    ratingInput.value = '';
    commentInput.value = '';
    
    alert('Terima kasih! Ulasan Anda telah disimpan.');
    displayReviews(placeId);
}

// --- FUNGSI MULTI-FOTO ---
function generateFotoHTML(fotos) {
    // Dipastikan semua foto di dataWisata berformat Array [string]
    if (Array.isArray(fotos) && fotos.length === 1) {
        return `<img src="${fotos[0]}" alt="Foto Wisata" class="rekomendasi-image">`;
    } 
    
    // Logika array multi-foto jika diperlukan di masa depan
    if (Array.isArray(fotos) && fotos.length > 1) {
        return `
            <div class="multiple-images-container">
                ${fotos.map((f, index) => 
                    `<img src="${f}" alt="Foto ${index + 1}" class="rekomendasi-image-small">`
                ).join('')}
            </div>
        `;
    }
    
    // Fallback
    return '<div class="rekomendasi-image" style="background-color: #eee;">Foto Tidak Tersedia</div>';
}

// --- FUNGSI AUDIO/VIDEO ---
function unmuteAndPlay() {
    if (music) {
        if (music.muted) {
            music.muted = false;
        }
        music.play().catch(e => {
            // Gagal play jika interaksi tidak cukup
        });
    }
}

// --- FUNGSI NAVIGASI & LOGIKA KUIS ---
function hideAllPages() {
    [homePage, quizArea, resultDiv].forEach(page => {
        page.classList.remove('active-page');
        page.style.display = 'none';
    });
}

function showPage(pageElement) {
    hideAllPages();
    pageElement.style.display = 'block';
    setTimeout(() => {
        pageElement.classList.add('active-page');
    }, 50);
}

function startQuiz() {
    unmuteAndPlay(); 
    showPage(quizArea);
    setTimeout(() => displayQuestion('Q1'), 300); 
}

function goToHome() {
    showPage(homePage);
}

function resetQuiz() {
    showPage(quizArea);
    setTimeout(() => displayQuestion('Q1'), 300);
}

function showQuickResult(key) {
    unmuteAndPlay(); 
    const item = dataWisata[key]; 
    if (!item) {
        alert("Data wisata tidak ditemukan!");
        return;
    }

    showPage(resultDiv);
    rekomendasiListDiv.innerHTML = `
        <h2>✨ Pilihan Cepet (Quick Pick)</h2>
        <div class="rekomendasi-item surprise-effect">
            ${generateFotoHTML(item.foto)} 
            <div class="rekomendasi-text">
                <strong>${item.nama}</strong>
                <p>${item.deskripsi}</p>
                
                <a href="${item.maps}" target="_blank" class="maps-button-result">
                    <i class="fas fa-map-marked-alt"></i> Lihat di Google Maps
                </a>
                
            </div>
            <div id="reviews-section-${item.id}" class="reviews-container">
                </div>
        </div>
        <p style="font-style: italic; margin-top: 15px; color: var(--color-primary);">Iki pilihan cepet paling cocok kanggo sampeyan!</p>
    `;
    
    // PANGGIL FUNGSI RENDER ULASAN (INTEGRASI FITUR BARU)
    renderReviewSection(item);
}

function displayQuestion(qId) {
    currentQuestionId = qId;
    const qData = questions[qId];
    if (!qData) {
        quizArea.innerHTML = `<p style="color: red;">Error: Data pertanyaan tidak ditemukan untuk ID: ${qId}</p>`;
        return;
    }
    quizArea.style.opacity = '0';
    setTimeout(() => {
        quizArea.innerHTML = `
            <div class="question-box">
                <p>${qData.text}</p>
                <div class="options">
                    ${qData.options.map(opt => {
                        const parts = opt.label.split(', ');
                        const mainLabel = parts[0]; 
                        const desc = parts.slice(1).join(', '); 
                        return `
                            <button onclick="handleAnswer('${qId}', '${opt.label.replace(/'/g, "\\'")}')">
                                <div class="option-content">
                                    <i class="icon fas ${opt.icon || 'fa-question-circle'}"></i> 
                                    <div class="text-group">
                                        <span class="main-label">${mainLabel}</span>
                                        <span class="description">${desc || 'Pilih opsi ini.'}</span>
                                    </div>
                                </div>
                            </button>
                        `;
                    }).join('')}
                </div>
            </div>
        `;
        quizArea.style.opacity = '1'; 
    }, 300); 
}

function handleAnswer(qId, selectedLabel) {
    const qData = questions[qId];
    const selectedOption = qData.options.find(opt => opt.label === selectedLabel);
    if (!selectedOption) return;

    if (selectedOption.next) {
        quizArea.style.opacity = '0';
        setTimeout(() => displayQuestion(selectedOption.next), 300);
    } else if (selectedOption.result) {
        showResult(selectedOption.result);
    }
}

// FUNGSI UTAMA SHOW RESULT (INTEGRASI ULASAN)
function showResult(resultKey) {
    const item = dataWisata[resultKey]; 
    if (!item) {
        alert("Rekomendasi wisata tidak ditemukan! (Key: " + resultKey + ")");
        return;
    }
    
    quizArea.style.opacity = '0';
    setTimeout(() => {
        showPage(resultDiv);
        
        // Membangun elemen rekomendasi
        const rekomendasiItem = document.createElement('div');
        rekomendasiItem.className = 'rekomendasi-item surprise-effect';
        
        rekomendasiItem.innerHTML = `
            ${generateFotoHTML(item.foto)} 
            <div class="rekomendasi-text">
                <strong>${item.nama}</strong>
                <p>${item.deskripsi}</p>
                
                <a href="${item.maps}" target="_blank" class="maps-button-result">
                    <i class="fas fa-map-marked-alt"></i> Lihat di Google Maps
                </a>
            </div>
            <div id="reviews-section-${item.id}" class="reviews-container">
                </div>
        `;

        rekomendasiListDiv.innerHTML = `<h2>🎉 Rekomendasi Paling Cocok Kanggo Sampeyan!</h2>`;
        rekomendasiListDiv.appendChild(rekomendasiItem);
        rekomendasiListDiv.innerHTML += `<p style="font-style: italic; margin-top: 15px; color: var(--color-primary);">Mugi-mugi liburan sampeyan ing Lamongan nyenengake!</p>`;
        
        // PANGGIL FUNGSI RENDER ULASAN (INTEGRASI FITUR BARU)
        renderReviewSection(item);
        
    }, 300);
}

// --- FUNGSI MODAL ---
function showInfoModal() {
    unmuteAndPlay(); 
    const modal = document.getElementById('info-modal');
    
    if (mainBackground) {
        mainBackground.classList.add('hidden');
    }
    
    if (modal) {
        modal.style.display = 'flex'; 
        setTimeout(() => {
            modal.classList.add('show'); 
        }, 10);
    }
}

function closeInfoModal() {
    const modal = document.getElementById('info-modal');
    
    if (modal) {
        modal.classList.remove('show');
    }
    
    if (mainBackground) {
        mainBackground.classList.remove('hidden');
    }
    
    setTimeout(() => {
        if (modal) {
            modal.style.display = 'none';
        }
    }, 300); 
}

// --- INISIALISASI ---
document.addEventListener('DOMContentLoaded', () => {
    hideAllPages(); 
    goToHome();
    
    if (video) {
        video.play().catch(e => console.log("Gagal memutar video secara otomatis."));
    }
});

// Tutup modal ketika klik di luar modal (overlay)
window.onclick = function(event) {
    const modal = document.getElementById('info-modal');
    if (modal && event.target == modal) {
        closeInfoModal();
    }
}