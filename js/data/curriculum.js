/**
 * CURRICULUM DATA
 * Kurikulum lengkap front-end development dari level 1 hingga 7
 * Setiap module berisi materi, contoh kode, dan latihan
 */

const curriculum = [
    // ============================================
    // LEVEL 1 - HTML FUNDAMENTAL
    // ============================================
    {
        id: "level-1",
        title: "LEVEL 1 - HTML FUNDAMENTAL",
        levelNumber: 1,
        description: "Pelajari fondasi dasar HTML untuk membangun struktur website",
        modules: [
            {
                id: "html-01-intro",
                title: "1. Pengenalan Website dan Cara Kerja Browser",
                duration: "15 menit",
                content: `
                    <div class="module-content">
                        <h2>Apa itu Website?</h2>
                        <p>Website adalah kumpulan halaman digital yang terhubung satu sama lain dan dapat diakses melalui internet menggunakan aplikasi browser seperti Google Chrome, Firefox, atau Safari. Setiap website dibangun dengan kombinasi tiga teknologi utama yang bekerja sama untuk memberikan pengalaman kepada pengguna.</p>
                        
                        <h3>Analogi Mudah untuk Memahami Frontend Development</h3>
                        <div class="analogy-box">
                            <strong>Bayangkan HTML, CSS, dan JavaScript seperti membangun rumah:</strong><br><br>
                            • <strong>HTML</strong> = Kerangka dan struktur rumah (dinding, pintu, jendela, tangga)<br>
                            Tanpa HTML, tidak ada struktur sama sekali. Ini adalah fondasi segala sesuatu.
                            <br><br>
                            • <strong>CSS</strong> = Dekorasi dan cat rumah (warna, desain, tata letak, furniture)<br>
                            HTML membuat rumah berdiri, tetapi CSS membuat rumah terlihat indah dan nyaman.
                            <br><br>
                            • <strong>JavaScript</strong> = Listrik dan sistem pintar (lampu menyala, pintu terbuka otomatis, AC menyesuaikan suhu)<br>
                            JavaScript membuat rumah "hidup" dan responsif terhadap tindakan pengunjung.
                        </div>

                        <h3>Perjalanan Code dari Komputer Anda ke Layar</h3>
                        <p>Ketika Anda membuka website (misalnya: www.google.com), berikut proses yang terjadi di balik layar:</p>
                        <ol>
                            <li><strong>Request (Permintaan):</strong> Browser Anda mengirim permintaan ke server web untuk memberikan file halaman</li>
                            <li><strong>Download:</strong> Server mengirimkan file HTML, CSS, dan JavaScript ke komputer Anda</li>
                            <li><strong>Parse (Membaca):</strong> Browser membaca dan memahami setiap baris kode</li>
                            <li><strong>Render (Menampilkan):</strong> Browser mengubah kode menjadi visual yang indah di layar</li>
                            <li><strong>Eksekusi JavaScript:</strong> Browser menjalankan instruksi JavaScript untuk membuat halaman interaktif</li>
                        </ol>

                        <h3>Tiga Pilar Front-End Development</h3>
                        <p><strong>HTML (HyperText Markup Language):</strong> Bahasa untuk membuat struktur dan konten halaman web. HTML memberitahu browser "ini adalah judul", "ini adalah paragraf", "ini adalah gambar", dst.</p>
                        
                        <p><strong>CSS (Cascading Style Sheets):</strong> Bahasa untuk mengatur tampilan dan layout halaman web. CSS memberitahu browser "judul harus berwarna biru", "gunakan font besar", "posisikan elemen di tengah halaman", dst.</p>
                        
                        <p><strong>JavaScript:</strong> Bahasa pemrograman untuk membuat halaman web interaktif dan dinamis. JavaScript memberitahu browser "jika user mengklik tombol, tampilkan pesan", "ambil data dari server", "ubah konten tanpa reload halaman", dst.</p>

                        <h3>Mengapa Memulai dengan HTML?</h3>
                        <p>Anda harus menguasai HTML terlebih dahulu karena HTML adalah fondasi dari semua website. Anda tidak bisa mendekorasi (CSS) atau memberikan fungsionalitas (JavaScript) pada sesuatu yang tidak memiliki struktur. Seperti tidak mungkin mengecat rumah jika belum ada dinding!</p>
                    </div>
                `,
                example: `<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <title>Halaman Pertama Saya</title>
</head>
<body>
    <h1>Selamat Datang di Website Saya!</h1>
    <p>Ini adalah halaman web pertama saya.</p>
</body>
</html>`,
                codeExplanation: `
                    <div class="code-explanation">
                        <strong>&lt;!DOCTYPE html&gt;</strong> - Deklarasi HTML5. WAJIB ada di awal file, memberitahu browser versi HTML yang digunakan<br><br>
                        <strong>&lt;html lang="id"&gt;</strong> - Tag root yang membungkus seluruh halaman. Atribut lang="id" untuk bahasa Indonesia<br><br>
                        <strong>&lt;head&gt;</strong> - Kepala halaman berisi metadata. Konten di sini TIDAK ditampilkan ke pengunjung<br><br>
                        <strong>&lt;meta charset="UTF-8"&gt;</strong> - Encoding UTF-8 untuk mendukung semua karakter (Indonesia, emoji, dll)<br><br>
                        <strong>&lt;title&gt;</strong> - Judul halaman di tab browser. Penting untuk SEO dan user experience<br><br>
                        <strong>&lt;body&gt;</strong> - Tubuh halaman berisi semua konten yang pengunjung lihat<br><br>
                        <strong>&lt;h1&gt;</strong> - Judul utama halaman (level 1). Gunakan hanya satu per halaman<br><br>
                        <strong>&lt;p&gt;</strong> - Paragraph. Browser otomatis memberi margin (jarak) sebelum dan sesudah
                    </div>
                `,
                commonMistakes: `
                    • Lupa tag penutup (contoh: &lt;p&gt; tanpa &lt;/p&gt;) - Browser mungkin masih menampilkan tapi kode tidak valid<br>
                    • Menulis kode penting di luar tag &lt;body&gt; (harus di antara &lt;body&gt; dan &lt;/body&gt;)<br>
                    • Tidak konsisten dengan indentasi - membuat kode sulit dibaca dan di-maintain<br>
                    • Lupa UTF-8 charset - karakter khusus dan bahasa Indonesia bisa rusak<br>
                    • Menggunakan h1 berkali-kali - hanya boleh satu h1 per halaman untuk SEO yang baik
                `,
                bestPractices: `
                    • Selalu gunakan indentasi yang konsisten (2 atau 4 spasi)<br>
                    • Tutup semua tag dengan benar<br>
                    • Gunakan semantic HTML (nama tag yang bermakna)<br>
                    • Selalu sertakan &lt;!DOCTYPE html&gt; di awal file
                `,
                exercises: [
                    {
                        id: "ex1-01",
                        difficulty: "mudah",
                        question: "Buat halaman HTML sederhana dengan judul 'Belajar HTML' di heading dan satu paragraf dengan teks 'Ini adalah paragraf pertama saya'",
                        expectedPattern: /<!DOCTYPE html>[\s\S]*<title>[\s\S]*<\/title>[\s\S]*<h1>Belajar HTML<\/h1>[\s\S]*<p>Ini adalah paragraf pertama saya<\/p>/i,
                        hint: "Jangan lupa membuka dengan <!DOCTYPE html> dan tutup semua tag dengan benar"
                    },
                    {
                        id: "ex1-02",
                        difficulty: "mudah",
                        question: "Buat halaman dengan meta charset UTF-8 dan title yang sesuai",
                        expectedPattern: /<meta charset="UTF-8">[\s\S]*<title>/i,
                        hint: "Meta charset harus ada di dalam tag <head>"
                    }
                ]
            },
            {
                id: "html-02-structure",
                title: "2. Struktur Dasar HTML",
                duration: "20 menit",
                content: `
                    <div class="module-content">
                        <h2>Memahami Struktur HTML yang Baik</h2>
                        <p>Setiap file HTML memiliki struktur dasar yang harus diikuti. Struktur ini seperti blueprint rumah yang harus ada sebelum membangun. Dengan memahami struktur yang tepat, Anda akan membuat website yang mudah dimaintain dan SEO-friendly.</p>

                        <h3>Apa itu &lt;head&gt; dan &lt;body&gt;?</h3>
                        <p><strong>&lt;head&gt;</strong> adalah bagian "kepala" dari halaman HTML. Isinya tidak ditampilkan langsung ke pengunjung website, melainkan berisi informasi tentang halaman (metadata). Browser menggunakan informasi di &lt;head&gt; untuk mengatur halaman dengan benar.</p>
                        
                        <p><strong>&lt;body&gt;</strong> adalah bagian "tubuh" dari halaman HTML. Isinya adalah semua yang pengunjung lihat dan gunakan di browser. Semua teks, gambar, tombol, dan elemen interaktif berada di sini.</p>

                        <h3>Elemen Penting di &lt;head&gt; (Metadata)</h3>
                        <ul>
                            <li><strong>&lt;meta charset="UTF-8"&gt;</strong> - Mengatur encoding karakter. UTF-8 mendukung semua karakter dunia termasuk huruf Indonesia dengan aksen. WAJIB ada di setiap halaman!</li>
                            <li><strong>&lt;title&gt;&lt;/title&gt;</strong> - Judul halaman yang tampil di tab browser. Ini juga penting untuk SEO dan memberitahu pengunjung tentang konten halaman sebelum membuka</li>
                            <li><strong>&lt;meta name="viewport"&gt;</strong> - Sangat penting! Ini membuat website responsif dan terlihat baik di device mobile. Tanpa ini, website akan terlihat jelek di smartphone</li>
                            <li><strong>&lt;meta name="description"&gt;</strong> - Deskripsi singkat halaman yang tampil di hasil pencarian Google</li>
                            <li><strong>&lt;link rel="stylesheet"&gt;</strong> - Menghubungkan file CSS eksternal ke halaman HTML</li>
                        </ul>

                        <h3>Elemen Penting di &lt;body&gt; (Semantic HTML)</h3>
                        <p>Menggunakan tag yang bermakna (semantic) penting untuk:</p>
                        <ul>
                            <li>Membuat kode lebih mudah dibaca oleh developer lain</li>
                            <li>Membantu search engine (Google) memahami konten</li>
                            <li>Membuat website lebih accessible untuk pengguna dengan screen reader</li>
                            <li><strong>&lt;h1&gt; sampai &lt;h6&gt;</strong> - Heading (judul). Gunakan h1 hanya sekali per halaman</li>
                            <li><strong>&lt;p&gt;</strong> - Paragraph (paragraf teks). Browser otomatis memberi jarak sebelum dan sesudah</li>
                            <li><strong>&lt;div&gt;</strong> - Container generik untuk mengelompokkan elemen (saat tidak ada tag semantic yang cocok)</li>
                            <li><strong>&lt;section&gt;</strong> - Bagian tematik konten yang terpisah secara logika</li>
                            <li><strong>&lt;header&gt;</strong> - Bagian atas halaman atau bagian dari konten (tidak sama dengan &lt;head&gt;!)</li>
                            <li><strong>&lt;footer&gt;</strong> - Bagian bawah halaman atau akhir dari bagian konten</li>
                            <li><strong>&lt;nav&gt;</strong> - Area navigasi dengan link-link penting</li>
                            <li><strong>&lt;main&gt;</strong> - Konten utama halaman (hanya satu per halaman)</li>
                        </ul>

                        <h3>Mengapa Semantic HTML Penting?</h3>
                        <p>Di awal, Anda mungkin berpikir: "Mengapa tidak gunakan &lt;div&gt; untuk segalanya? Hasilnya sama kan?" Jawabannya adalah semantic HTML membuat website Anda:</p>
                        <ul>
                            <li><strong>SEO-Friendly:</strong> Google bisa memahami struktur konten lebih baik</li>
                            <li><strong>Accessible:</strong> Screen reader untuk pengguna tunanetra bisa "membaca" struktur halaman</li>
                            <li><strong>Maintainable:</strong> Kode lebih mudah dipahami oleh developer lain (atau diri sendiri 6 bulan kemudian!)</li>
                            <li><strong>Future-proof:</strong> Browser dan teknologi masa depan dapat mengerti struktur halaman Anda</li>
                        </ul>
                    </div>
                `,
                example: `<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Toko Online Saya</title>
</head>
<body>
    <header>
        <h1>Selamat datang di toko kami</h1>
    </header>
    
    <section>
        <h2>Produk Terbaru</h2>
        <p>Lihat koleksi produk terbaru kami...</p>
    </section>
    
    <footer>
        <p>&copy; 2024 Toko Saya. Hak Cipta Dilindungi.</p>
    </footer>
</body>
</html>`,
                codeExplanation: `
                    <div class="code-explanation">
                        <strong>&lt;header&gt;</strong> - Pembungkus untuk konten header<br>
                        <strong>&lt;section&gt;</strong> - Pembungkus untuk bagian konten tertentu<br>
                        <strong>&lt;footer&gt;</strong> - Pembungkus untuk kaki halaman<br>
                        <strong>&lt;meta name="viewport"&gt;</strong> - Penting untuk mobile responsiveness
                    </div>
                `,
                exercises: [
                    {
                        id: "ex2-01",
                        difficulty: "mudah",
                        question: "Buat struktur HTML lengkap dengan header, section, dan footer",
                        expectedPattern: /<header>[\s\S]*<\/header>[\s\S]*<section>[\s\S]*<\/section>[\s\S]*<footer>[\s\S]*<\/footer>/i,
                        hint: "Gunakan tag semantik: <header>, <section>, dan <footer>"
                    }
                ]
            },
            {
                id: "html-03-headings",
                title: "3. Heading dan Paragraph",
                duration: "15 menit",
                content: `
                    <div class="module-content">
                        <h2>Bekerja dengan Heading dan Paragraph</h2>
                        <p>Heading dan paragraph adalah elemen paling dasar untuk menampilkan teks di website. Memahami cara menggunakan mereka dengan benar sangat penting untuk struktur dan aksesibilitas halaman.</p>

                        <h3>Heading (h1 - h6): Hierarki Konten</h3>
                        <p>Ada 6 level heading, dari yang terbesar (h1) hingga terkecil (h6). Heading membuat konten terstruktur secara hierarki, seperti daftar isi di buku:</p>
                        <ul>
                            <li><strong>&lt;h1&gt;</strong> - Level 1 (paling penting, ukuran terbesar). Biasanya judul utama halaman. Hanya gunakan SATU h1 per halaman!</li>
                            <li><strong>&lt;h2&gt;</strong> - Level 2 (sub judul). Gunakan untuk bagian-bagian utama</li>
                            <li><strong>&lt;h3&gt;</strong> - Level 3 (sub sub judul). Gunakan untuk sub-bagian</li>
                            <li><strong>&lt;h4&gt;, &lt;h5&gt;, &lt;h6&gt;</strong> - Level lebih dalam. Jarang digunakan di website biasa</li>
                        </ul>

                        <h3>Aturan Penting Menggunakan Heading</h3>
                        <ul>
                            <li><strong>Gunakan hanya satu &lt;h1&gt; per halaman:</strong> h1 adalah judul utama halaman. Jangan gunakan lebih dari satu!</li>
                            <li><strong>Jangan skip level heading:</strong> Jangan langsung dari h1 ke h3. Lompati h2 akan membuat struktur tidak jelas</li>
                            <li><strong>Gunakan heading untuk struktur, bukan untuk styling:</strong> Jangan gunakan h1 hanya karena ingin teks besar. Gunakan CSS untuk itu</li>
                            <li><strong>Heading membantu SEO:</strong> Search engine (Google) menggunakan heading untuk memahami konten halaman</li>
                            <li><strong>Heading membantu aksesibilitas:</strong> Screen reader untuk pengguna tunanetra menggunakan heading untuk navigasi</li>
                        </ul>

                        <h3>Paragraph (&lt;p&gt;): Blok Teks</h3>
                        <p>Tag &lt;p&gt; digunakan untuk membungkus blok teks. Browser otomatis menambah jarak (margin) sebelum dan sesudah paragraph, membuat teks lebih mudah dibaca.</p>
                        
                        <p><strong>Penting:</strong> Jangan gunakan &lt;br&gt; (line break) berkali-kali untuk membuat jarak. Gunakan multiple &lt;p&gt; untuk paragraf terpisah atau gunakan CSS untuk margin yang lebih kontrol.</p>

                        <h3>Contoh Struktur Hierarki yang Benar</h3>
                        <ul>
                            <li>&lt;h1&gt;Judul Artikel Utama&lt;/h1&gt;</li>
                            <li>&lt;p&gt;Paragraf pembuka...&lt;/p&gt;</li>
                            <li>&lt;h2&gt;Subtopik 1&lt;/h2&gt;</li>
                            <li>&lt;p&gt;Penjelasan subtopik 1...&lt;/p&gt;</li>
                            <li>&lt;h3&gt;Detail dari subtopik 1&lt;/h3&gt;</li>
                            <li>&lt;p&gt;Penjelasan lebih detail...&lt;/p&gt;</li>
                            <li>&lt;h2&gt;Subtopik 2&lt;/h2&gt;</li>
                            <li>&lt;p&gt;Penjelasan subtopik 2...&lt;/p&gt;</li>
                        </ul>
                    </div>
                `,
                example: `<!DOCTYPE html>
<html>
<head>
    <title>Artikel Saya</title>
</head>
<body>
    <h1>Judul Artikel Utama</h1>
    <p>Ini adalah paragraf pertama yang menjelaskan topik utama.</p>
    
    <h2>Subtopik 1</h2>
    <p>Paragraf yang menjelaskan subtopik pertama.</p>
    
    <h2>Subtopik 2</h2>
    <p>Paragraf yang menjelaskan subtopik kedua.</p>
    
    <h3>Detail lebih lanjut</h3>
    <p>Penjelasan detail tentang subtopik kedua.</p>
</body>
</html>`,
                exercises: [
                    {
                        id: "ex3-01",
                        difficulty: "mudah",
                        question: "Buat struktur heading yang benar dengan h1 sebagai judul utama, 2 buah h2 sebagai subtopik",
                        expectedPattern: /<h1>[\s\S]*<\/h1>[\s\S]*<h2>[\s\S]*<\/h2>[\s\S]*<h2>[\s\S]*<\/h2>/i,
                        hint: "Pastikan h1 hanya satu dan diikuti dengan h2"
                    }
                ]
            },
            {
                id: "html-04-links",
                title: "4. Link dan Navigasi",
                duration: "20 menit",
                content: `
                    <div class="module-content">
                        <h2>Membuat Link dan Navigasi</h2>
                        <p>Link adalah cara untuk menghubungkan halaman-halaman dalam website atau menuju website lain. Link adalah "jantung" dari web - tanpa link, internet tidak akan menjadi "world wide web"!</p>

                        <h3>Tag &lt;a&gt; (Anchor): Elemen Link</h3>
                        <p>Tag &lt;a&gt; digunakan untuk membuat link. Atribut <strong>href</strong> (Hypertext REFerence) menentukan tujuan link:</p>
                        <ul>
                            <li><strong>href</strong> - URL tujuan (WAJIB ada!)</li>
                            <li><strong>target</strong> - Bagaimana membuka link (default: buka di tab yang sama)</li>
                            <li><strong>title</strong> - Tooltip yang muncul saat hover</li>
                            <li><strong>rel</strong> - Relasi dengan halaman tujuan (penting untuk SEO dan keamanan)</li>
                        </ul>

                        <h3>Jenis-Jenis Link dan Cara Menggunakannya</h3>
                        <ul>
                            <li><strong>Link Eksternal:</strong> Menuju website lain<br>
                                Contoh: &lt;a href="https://www.google.com"&gt;Kunjungi Google&lt;/a&gt;<br>
                                Catatan: Selalu gunakan https:// dan tambahkan target="_blank" agar membuka di tab baru
                            </li>
                            <li><strong>Link Internal:</strong> Menuju halaman lain dalam website yang sama<br>
                                Contoh: &lt;a href="tentang.html"&gt;Tentang Kami&lt;/a&gt;<br>
                                Catatan: Gunakan path relatif, bukan URL lengkap
                            </li>
                            <li><strong>Link Anchor:</strong> Menuju bagian tertentu dalam halaman (internal jump)<br>
                                Contoh: &lt;a href="#section-bawah"&gt;Lompat ke bawah&lt;/a&gt;<br>
                                Catatan: Gunakan # diikuti dengan id elemen tujuan
                            </li>
                            <li><strong>Link Email:</strong> Buka aplikasi email pengguna<br>
                                Contoh: &lt;a href="mailto:info@example.com"&gt;Email Kami&lt;/a&gt;<br>
                                Catatan: Bisa menambahkan subject: &lt;a href="mailto:info@example.com?subject=Pertanyaan"&gt;
                            </li>
                            <li><strong>Link Download:</strong> Mengunduh file<br>
                                Contoh: &lt;a href="/files/dokumen.pdf"&gt;Download PDF&lt;/a&gt;
                            </li>
                        </ul>

                        <h3>Atribut target untuk Link</h3>
                        <ul>
                            <li><strong>target="_blank"</strong> - Buka di tab/window baru (biasanya untuk link eksternal)</li>
                            <li><strong>target="_self"</strong> - Buka di tab/window yang sama (default)</li>
                            <li><strong>target="_parent"</strong> - Buka di parent frame (jarang digunakan)</li>
                            <li><strong>target="_top"</strong> - Buka tanpa frame (jarang digunakan)</li>
                        </ul>

                        <h3>Tips Membuat Link yang Baik</h3>
                        <ul>
                            <li><strong>Teks link harus descriptive:</strong> Gunakan "Baca selengkapnya", bukan "Klik di sini"</li>
                            <li><strong>Jangan style link seperti plain text:</strong> Link harus terlihat berbeda (warna biru, underline) untuk jelas</li>
                            <li><strong>Gunakan title attribute:</strong> &lt;a href="..." title="Deskripsi halaman"&gt; membantu aksesibilitas</li>
                            <li><strong>Link eksternal: buka di tab baru:</strong> Gunakan target="_blank" agar pengguna tidak keluar dari website Anda</li>
                        </ul>
                    </div>
                `,
                example: `<!DOCTYPE html>
<html>
<head>
    <title>Navigasi Website</title>
</head>
<body>
    <h1>Website Saya</h1>
    
    <nav>
        <a href="index.html">Beranda</a>
        <a href="tentang.html">Tentang</a>
        <a href="kontak.html">Kontak</a>
    </nav>
    
    <h2>Link Eksternal</h2>
    <p><a href="https://www.google.com" target="_blank">Kunjungi Google</a></p>
    
    <h2>Link Email</h2>
    <p><a href="mailto:info@example.com">Hubungi kami</a></p>
    
    <h2>Link Anchor</h2>
    <p><a href="#section-bawah">Lompat ke bawah</a></p>
    
    <div id="section-bawah">
        <h3>Ini adalah section bawah</h3>
    </div>
</body>
</html>`,
                exercises: [
                    {
                        id: "ex4-01",
                        difficulty: "mudah",
                        question: "Buat navigasi dengan 3 link (beranda, tentang, kontak)",
                        expectedPattern: /<a href="beranda">[\s\S]*Beranda[\s\S]*<\/a>[\s\S]*<a href="tentang">[\s\S]*Tentang[\s\S]*<\/a>[\s\S]*<a href="kontak">[\s\S]*Kontak[\s\S]*<\/a>/i,
                        hint: "Gunakan tag <a> dengan atribut href"
                    }
                ]
            },
            {
                id: "html-05-media",
                title: "5. Gambar, Audio, dan Video",
                duration: "20 menit",
                content: `
                    <div class="module-content">
                        <h2>Menambahkan Media ke Website</h2>
                        <p>Website yang menarik membutuhkan gambar, audio, dan video untuk meningkatkan engagement.</p>

                        <h3>Tag &lt;img&gt; untuk Gambar</h3>
                        <p>Atribut penting:</p>
                        <ul>
                            <li><strong>src</strong> - Path ke file gambar</li>
                            <li><strong>alt</strong> - Teks alternatif jika gambar tidak bisa ditampilkan</li>
                            <li><strong>width</strong> - Lebar gambar</li>
                            <li><strong>height</strong> - Tinggi gambar</li>
                        </ul>

                        <h3>Tag &lt;audio&gt; dan &lt;video&gt;</h3>
                        <p>Untuk memutar audio dan video langsung di browser:</p>
                        <ul>
                            <li><strong>controls</strong> - Menampilkan kontrol play/pause</li>
                            <li><strong>autoplay</strong> - Video/audio otomatis diputar</li>
                            <li><strong>loop</strong> - Memutar berulang kali</li>
                        </ul>
                    </div>
                `,
                example: `<!DOCTYPE html>
<html>
<head>
    <title>Media Website</title>
</head>
<body>
    <h1>Galeri Media Saya</h1>
    
    <h2>Gambar</h2>
    <img src="foto.jpg" alt="Foto saya" width="300">
    
    <h2>Audio</h2>
    <audio controls>
        <source src="musik.mp3" type="audio/mpeg">
        Browser Anda tidak mendukung audio.
    </audio>
    
    <h2>Video</h2>
    <video width="400" controls>
        <source src="video.mp4" type="video/mp4">
        Browser Anda tidak mendukung video.
    </video>
</body>
</html>`,
                exercises: [
                    {
                        id: "ex5-01",
                        difficulty: "mudah",
                        question: "Tambahkan tag img dengan alt text dan lebar 300px",
                        expectedPattern: /<img[\s\S]*alt[\s\S]*width="?300"?/i,
                        hint: "Jangan lupa atribut alt untuk aksesibilitas"
                    }
                ]
            },
            {
                id: "html-06-lists",
                title: "6. List (Daftar)",
                duration: "15 menit",
                content: `
                    <div class="module-content">
                        <h2>Membuat Daftar dengan List</h2>
                        <p>Ada dua jenis list utama: unordered list (bullet) dan ordered list (nomor).</p>

                        <h3>Unordered List (&lt;ul&gt;)</h3>
                        <p>Digunakan untuk daftar tanpa urutan tertentu. Menggunakan bullet points.</p>

                        <h3>Ordered List (&lt;ol&gt;)</h3>
                        <p>Digunakan untuk daftar dengan urutan tertentu. Menggunakan nomor atau huruf.</p>

                        <h3>List Item (&lt;li&gt;)</h3>
                        <p>Setiap item dalam list dibungkus dengan tag &lt;li&gt;.</p>
                    </div>
                `,
                example: `<!DOCTYPE html>
<html>
<head>
    <title>Contoh List</title>
</head>
<body>
    <h1>Daftar Kebutuhan</h1>
    
    <h2>Belanja Groceries (Unordered)</h2>
    <ul>
        <li>Susu</li>
        <li>Roti</li>
        <li>Telur</li>
        <li>Sayuran</li>
    </ul>
    
    <h2>Langkah-Langkah (Ordered)</h2>
    <ol>
        <li>Siapkan bahan-bahan</li>
        <li>Campur dalam mangkuk</li>
        <li>Masak di atas api</li>
        <li>Sajikan selagi panas</li>
    </ol>
</body>
</html>`,
                exercises: [
                    {
                        id: "ex6-01",
                        difficulty: "mudah",
                        question: "Buat daftar belanja dengan 5 item menggunakan unordered list",
                        expectedPattern: /<ul>[\s\S]*<li>[\s\S]*<li>[\s\S]*<li>[\s\S]*<li>[\s\S]*<li>[\s\S]*<\/ul>/i,
                        hint: "Gunakan <ul> untuk unordered list dan <li> untuk setiap item"
                    }
                ]
            },
            {
                id: "html-07-table",
                title: "7. Table (Tabel)",
                duration: "20 menit",
                content: `
                    <div class="module-content">
                        <h2>Membuat Tabel dengan HTML</h2>
                        <p>Tabel digunakan untuk menampilkan data dalam format baris dan kolom.</p>

                        <h3>Tag Penting untuk Tabel</h3>
                        <ul>
                            <li><strong>&lt;table&gt;</strong> - Container tabel</li>
                            <li><strong>&lt;tr&gt;</strong> - Table row (baris)</li>
                            <li><strong>&lt;td&gt;</strong> - Table data (sel data)</li>
                            <li><strong>&lt;th&gt;</strong> - Table header (kepala kolom)</li>
                            <li><strong>&lt;thead&gt;</strong> - Bagian kepala tabel</li>
                            <li><strong>&lt;tbody&gt;</strong> - Bagian body tabel</li>
                        </ul>

                        <div class="analogy-box">
                            Struktur tabel seperti spreadsheet: <strong>&lt;tr&gt;</strong> adalah baris, <strong>&lt;td&gt;</strong> adalah sel, dan <strong>&lt;th&gt;</strong> adalah judul kolom.
                        </div>
                    </div>
                `,
                example: `<!DOCTYPE html>
<html>
<head>
    <title>Contoh Tabel</title>
</head>
<body>
    <h1>Data Siswa</h1>
    
    <table border="1">
        <thead>
            <tr>
                <th>Nama</th>
                <th>Kelas</th>
                <th>Nilai</th>
            </tr>
        </thead>
        <tbody>
            <tr>
                <td>Andi</td>
                <td>10A</td>
                <td>85</td>
            </tr>
            <tr>
                <td>Budi</td>
                <td>10B</td>
                <td>90</td>
            </tr>
            <tr>
                <td>Citra</td>
                <td>10A</td>
                <td>88</td>
            </tr>
        </tbody>
    </table>
</body>
</html>`,
                exercises: [
                    {
                        id: "ex7-01",
                        difficulty: "mudah",
                        question: "Buat tabel dengan 3 kolom (Nama, Usia, Kota) dan minimal 3 baris data",
                        expectedPattern: /<table[\s\S]*<th>[\s\S]*Nama[\s\S]*<\/th>[\s\S]*<tr>[\s\S]*<td>/i,
                        hint: "Gunakan <thead> untuk header dan <tbody> untuk data"
                    }
                ]
            },
            {
                id: "html-08-forms",
                title: "8. Form Dasar",
                duration: "25 menit",
                content: `
                    <div class="module-content">
                        <h2>Membuat Form untuk Input Data</h2>
                        <p>Form digunakan untuk mengumpulkan data dari pengguna seperti nama, email, pesan, dll.</p>

                        <h3>Tag &lt;form&gt;</h3>
                        <p>Container untuk semua elemen form. Atribut penting:</p>
                        <ul>
                            <li><strong>action</strong> - URL tempat form akan dikirim</li>
                            <li><strong>method</strong> - GET atau POST</li>
                        </ul>

                        <h3>Input Types</h3>
                        <ul>
                            <li><strong>text</strong> - Teks biasa</li>
                            <li><strong>password</strong> - Password (karakter tersembunyi)</li>
                            <li><strong>email</strong> - Email (validasi otomatis)</li>
                            <li><strong>number</strong> - Angka</li>
                            <li><strong>date</strong> - Tanggal</li>
                            <li><strong>checkbox</strong> - Pilihan ganda (bisa memilih lebih dari satu)</li>
                            <li><strong>radio</strong> - Pilihan tunggal (hanya bisa pilih satu)</li>
                            <li><strong>submit</strong> - Tombol submit</li>
                        </ul>

                        <h3>Tag &lt;label&gt;</h3>
                        <p>Memberikan label (deskripsi) untuk setiap input. Penting untuk aksesibilitas.</p>
                    </div>
                `,
                example: `<!DOCTYPE html>
<html>
<head>
    <title>Formulir Kontak</title>
</head>
<body>
    <h1>Formulir Kontak</h1>
    
    <form>
        <label for="nama">Nama:</label>
        <input type="text" id="nama" name="nama" required>
        <br><br>
        
        <label for="email">Email:</label>
        <input type="email" id="email" name="email" required>
        <br><br>
        
        <label for="pesan">Pesan:</label>
        <textarea id="pesan" name="pesan" rows="5" cols="30"></textarea>
        <br><br>
        
        <input type="checkbox" id="setuju" name="setuju">
        <label for="setuju">Saya setuju dengan syarat dan ketentuan</label>
        <br><br>
        
        <input type="submit" value="Kirim">
    </form>
</body>
</html>`,
                exercises: [
                    {
                        id: "ex8-01",
                        difficulty: "mudah",
                        question: "Buat form dengan input nama, email, dan tombol submit",
                        expectedPattern: /<form[\s\S]*<input[\s\S]*type="text"[\s\S]*<input[\s\S]*type="email"[\s\S]*<input[\s\S]*type="submit"/i,
                        hint: "Gunakan <label> untuk setiap input field"
                    }
                ]
            }
        ]
    },

    // ============================================
    // LEVEL 2 - CSS FUNDAMENTAL
    // ============================================
    {
        id: "level-2",
        title: "LEVEL 2 - CSS FUNDAMENTAL",
        levelNumber: 2,
        description: "Pelajari cara mendesain dan mengatur tampilan website dengan CSS",
        modules: [
            {
                id: "css-01-intro",
                title: "1. Pengenalan CSS",
                duration: "15 menit",
                content: `
                    <div class="module-content">
                        <h2>Apa itu CSS?</h2>
                        <p>CSS (Cascading Style Sheets) adalah bahasa untuk mengatur tampilan dan layout halaman HTML. Jika HTML adalah kerangka, CSS adalah cat dan dekorasi.</p>

                        <h3>Tiga Cara Menggunakan CSS</h3>
                        <ul>
                            <li><strong>Inline CSS:</strong> CSS langsung di dalam tag HTML (atribut style)</li>
                            <li><strong>Internal CSS:</strong> CSS di dalam tag &lt;style&gt; di file HTML</li>
                            <li><strong>External CSS:</strong> CSS di file terpisah yang di-link ke HTML (CARA TERBAIK)</li>
                        </ul>

                        <h3>Struktur CSS</h3>
                        <p>CSS terdiri dari <strong>selector</strong>, <strong>property</strong>, dan <strong>value</strong>:</p>
                    </div>
                `,
                example: `/* External CSS (style.css) */
h1 {
    color: blue;
    font-size: 32px;
}

p {
    color: gray;
    font-family: Arial;
}

/* Penggunaan di HTML */
<!DOCTYPE html>
<html>
<head>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <h1>Judul Saya</h1>
    <p>Paragraf dengan gaya dari CSS</p>
</body>
</html>`,
                exercises: [
                    {
                        id: "ex1-01",
                        difficulty: "mudah",
                        question: "Buat CSS untuk mengubah warna h1 menjadi red dan ukuran font 40px",
                        expectedPattern: /h1\s*{[\s\S]*color:\s*red[\s\S]*font-size:\s*40px[\s\S]*}/i,
                        hint: "Gunakan properti color untuk warna dan font-size untuk ukuran"
                    }
                ]
            },
            {
                id: "css-02-selectors",
                title: "2. CSS Selectors",
                duration: "20 menit",
                content: `
                    <div class="module-content">
                        <h2>Memilih Elemen dengan CSS Selectors</h2>
                        <p>Selector adalah cara untuk memilih elemen HTML mana yang akan diberi style.</p>

                        <h3>Jenis-Jenis Selector</h3>
                        <ul>
                            <li><strong>Element Selector:</strong> Memilih semua elemen tertentu (h1, p, div)</li>
                            <li><strong>Class Selector:</strong> Memilih elemen dengan class tertentu (.nama-class)</li>
                            <li><strong>ID Selector:</strong> Memilih elemen dengan ID tertentu (#nama-id)</li>
                            <li><strong>Attribute Selector:</strong> Memilih elemen berdasarkan atribut</li>
                            <li><strong>Pseudo-class:</strong> Memilih berdasarkan kondisi tertentu (:hover, :focus)</li>
                        </ul>

                        <div class="analogy-box">
                            • <strong>Element selector</strong> = "Semua rumah di jalan ini"<br>
                            • <strong>Class selector</strong> = "Semua rumah berwarna merah"<br>
                            • <strong>ID selector</strong> = "Rumah nomor 42 di jalan ini"
                        </div>
                    </div>
                `,
                example: `/* Element Selector */
p {
    color: blue;
}

/* Class Selector */
.highlight {
    background-color: yellow;
}

/* ID Selector */
#header {
    background-color: navy;
    color: white;
}

/* Pseudo-class */
a:hover {
    color: red;
}

<!-- HTML -->
<p>Paragraf biasa</p>
<p class="highlight">Paragraf highlight</p>
<div id="header">Header area</div>`,
                exercises: [
                    {
                        id: "ex2-01",
                        difficulty: "mudah",
                        question: "Buat CSS dengan class selector '.title' yang membuat warna blue",
                        expectedPattern: /\.title\s*{[\s\S]*color:\s*blue[\s\S]*}/i,
                        hint: "Gunakan titik (.) sebelum nama class"
                    }
                ]
            },
            {
                id: "css-03-colors",
                title: "3. Warna dalam CSS",
                duration: "15 menit",
                content: `
                    <div class="module-content">
                        <h2>Bekerja dengan Warna</h2>
                        <p>Ada beberapa cara untuk menentukan warna dalam CSS.</p>

                        <h3>Format Warna</h3>
                        <ul>
                            <li><strong>Named Color:</strong> Nama warna dalam bahasa Inggris (red, blue, green)</li>
                            <li><strong>Hex Color:</strong> Format heksadesimal (#FF0000 untuk merah)</li>
                            <li><strong>RGB Color:</strong> RGB(255, 0, 0) untuk merah</li>
                            <li><strong>RGBA Color:</strong> RGB dengan transparansi</li>
                        </ul>

                        <h3>Properti Warna</h3>
                        <ul>
                            <li><strong>color:</strong> Warna teks</li>
                            <li><strong>background-color:</strong> Warna latar belakang</li>
                            <li><strong>border-color:</strong> Warna border</li>
                        </ul>
                    </div>
                `,
                example: `h1 {
    color: #FF5733;  /* Hex color */
}

p {
    color: rgb(100, 150, 200);  /* RGB */
    background-color: rgba(255, 255, 0, 0.5);  /* RGBA dengan transparansi */
}

button {
    background-color: green;  /* Named color */
}`,
                exercises: [
                    {
                        id: "ex3-01",
                        difficulty: "mudah",
                        question: "Buat CSS dengan warna teks red dan background yellow",
                        expectedPattern: /color:\s*(red|#FF0000|#ff0000)[\s\S]*background-color:\s*(yellow|#FFFF00|#ffff00)/i,
                        hint: "Gunakan properti color dan background-color"
                    }
                ]
            },
            {
                id: "css-04-typography",
                title: "4. Typography (Tipografi)",
                duration: "20 menit",
                content: `
                    <div class="module-content">
                        <h2>Mengatur Font dan Teks</h2>
                        <p>Typography adalah seni mengatur tampilan teks untuk membuat halaman lebih mudah dibaca dan menarik.</p>

                        <h3>Properti Font</h3>
                        <ul>
                            <li><strong>font-family:</strong> Jenis font (Arial, Times New Roman, dll)</li>
                            <li><strong>font-size:</strong> Ukuran font (px, em, rem)</li>
                            <li><strong>font-weight:</strong> Ketebalan font (normal, bold, 700)</li>
                            <li><strong>font-style:</strong> Gaya font (normal, italic)</li>
                            <li><strong>line-height:</strong> Tinggi baris teks</li>
                            <li><strong>text-align:</strong> Perataan teks (left, center, right, justify)</li>
                        </ul>
                    </div>
                `,
                example: `body {
    font-family: Arial, sans-serif;
    font-size: 16px;
    line-height: 1.6;
}

h1 {
    font-size: 32px;
    font-weight: bold;
    text-align: center;
}

p {
    font-size: 14px;
    text-align: justify;
}

em {
    font-style: italic;
}`,
                exercises: [
                    {
                        id: "ex4-01",
                        difficulty: "mudah",
                        question: "Buat CSS untuk h1 dengan font-size 36px, font-weight bold, dan text-align center",
                        expectedPattern: /h1\s*{[\s\S]*font-size:\s*36px[\s\S]*font-weight:\s*bold[\s\S]*text-align:\s*center[\s\S]*}/i,
                        hint: "Gunakan properti font-size, font-weight, dan text-align"
                    }
                ]
            },
            {
                id: "css-05-box-model",
                title: "5. Box Model",
                duration: "25 menit",
                content: `
                    <div class="module-content">
                        <h2>Memahami Box Model</h2>
                        <p>Setiap elemen HTML adalah "box". Box Model terdiri dari: Content → Padding → Border → Margin</p>

                        <h3>Komponen Box Model</h3>
                        <ul>
                            <li><strong>Content:</strong> Isi dari elemen (teks, gambar, dll)</li>
                            <li><strong>Padding:</strong> Ruang di dalam elemen antara content dan border</li>
                            <li><strong>Border:</strong> Garis tepi elemen</li>
                            <li><strong>Margin:</strong> Ruang di luar elemen, memisahkan dari elemen lain</li>
                        </ul>

                        <div class="analogy-box">
                            Box Model seperti <strong>kotak hadiah</strong>:<br>
                            • Content = hadiah di dalamnya<br>
                            • Padding = busa/tissue di dalam kotak<br>
                            • Border = kardus kotak<br>
                            • Margin = jarak antara kotak dengan kotak lain
                        </div>
                    </div>
                `,
                example: `div {
    width: 300px;
    /* Content: 300px */
    
    padding: 20px;  /* Ruang di dalam: 20px dari semua sisi */
    
    border: 2px solid black;  /* Garis tepi: 2px hitam */
    
    margin: 10px;  /* Ruang di luar: 10px dari semua sisi */
}

/* Shorthand notation */
padding: 10px 20px;  /* top/bottom: 10px, left/right: 20px */
margin: 5px 10px 15px 20px;  /* top right bottom left */`,
                exercises: [
                    {
                        id: "ex5-01",
                        difficulty: "mudah",
                        question: "Buat CSS untuk div dengan padding 15px, border 1px solid black, dan margin 10px",
                        expectedPattern: /div\s*{[\s\S]*(padding:\s*15px|padding-top:|padding:\s*15px[\s\S]*padding|padding:\s*15px)[\s\S]*(border:\s*1px\s*solid\s*black)[\s\S]*(margin:\s*10px|margin-top:)/i,
                        hint: "Gunakan properti padding, border, dan margin"
                    }
                ]
            },
            {
                id: "css-06-dimensions",
                title: "6. Width dan Height",
                duration: "15 menit",
                content: `
                    <div class="module-content">
                        <h2>Mengatur Ukuran Elemen</h2>
                        <p>Properti width dan height mengatur lebar dan tinggi elemen.</p>

                        <h3>Unit Satuan</h3>
                        <ul>
                            <li><strong>px (pixel):</strong> Ukuran tetap yang tidak berubah</li>
                            <li><strong>% (persen):</strong> Ukuran relatif terhadap parent element</li>
                            <li><strong>em:</strong> Relatif terhadap font-size elemen</li>
                            <li><strong>rem:</strong> Relatif terhadap font-size root (html)</li>
                            <li><strong>vw/vh:</strong> Relatif terhadap viewport (layar)</li>
                        </ul>

                        <h3>max-width dan min-width</h3>
                        <p>Untuk membuat elemen yang responsif dan fleksibel.</p>
                    </div>
                `,
                example: `/* Ukuran tetap */
.box {
    width: 300px;
    height: 200px;
}

/* Ukuran responsif */
.container {
    width: 100%;  /* Mengambil seluruh lebar parent */
    max-width: 1200px;  /* Tapi maksimal 1200px */
}

/* Ukuran relatif ke font */
p {
    font-size: 16px;
    padding: 1em;  /* 16px (1 x 16px) */
}`,
                exercises: [
                    {
                        id: "ex6-01",
                        difficulty: "mudah",
                        question: "Buat CSS untuk img dengan width 200px dan height 150px",
                        expectedPattern: /img\s*{[\s\S]*width:\s*200px[\s\S]*height:\s*150px[\s\S]*}/i,
                        hint: "Gunakan properti width dan height dengan satuan px"
                    }
                ]
            },
            {
                id: "css-07-spacing",
                title: "7. Margin dan Padding Detail",
                duration: "20 menit",
                content: `
                    <div class="module-content">
                        <h2>Margin dan Padding dalam Detail</h2>
                        <p>Pelajari cara menggunakan margin dan padding untuk mengatur jarak elemen dengan presisi.</p>

                        <h3>Shorthand Properties</h3>
                        <ul>
                            <li><strong>1 value:</strong> padding: 20px (semua sisi)</li>
                            <li><strong>2 values:</strong> padding: 10px 20px (vertical horizontal)</li>
                            <li><strong>3 values:</strong> padding: 10px 20px 15px (top horizontal bottom)</li>
                            <li><strong>4 values:</strong> padding: 10px 20px 15px 5px (top right bottom left)</li>
                        </ul>

                        <h3>Individual Properties</h3>
                        <p>Atau gunakan: padding-top, padding-right, padding-bottom, padding-left</p>
                    </div>
                `,
                example: `/* Semua sisi sama */
.box1 { margin: 20px; }

/* Atas-bawah & kiri-kanan berbeda */
.box2 { margin: 10px 20px; }

/* Individual */
.box3 {
    margin-top: 5px;
    margin-right: 10px;
    margin-bottom: 15px;
    margin-left: 20px;
}

/* Margin auto untuk centering */
.centered {
    width: 300px;
    margin: 0 auto;  /* Centering horizontal */
}`,
                exercises: [
                    {
                        id: "ex7-01",
                        difficulty: "mudah",
                        question: "Buat CSS untuk .card dengan padding 20px dan margin 10px",
                        expectedPattern: /\.card\s*{[\s\S]*(padding:\s*20px|padding-\w+:\s*\d+px)[\s\S]*(margin:\s*10px|margin-\w+:\s*\d+px)/i,
                        hint: "Gunakan shorthand: padding: 20px; margin: 10px;"
                    }
                ]
            },
            {
                id: "css-08-border",
                title: "8. Border",
                duration: "15 menit",
                content: `
                    <div class="module-content">
                        <h2>Memberi Border pada Elemen</h2>
                        <p>Border adalah garis yang mengelilingi elemen. Ada banyak cara untuk mengustomisasi border.</p>

                        <h3>Properti Border</h3>
                        <ul>
                            <li><strong>border-width:</strong> Ketebalan border (px)</li>
                            <li><strong>border-style:</strong> Gaya border (solid, dashed, dotted, double)</li>
                            <li><strong>border-color:</strong> Warna border</li>
                            <li><strong>border-radius:</strong> Sudut melengkung</li>
                        </ul>

                        <h3>Shorthand</h3>
                        <p>border: width style color</p>
                    </div>
                `,
                example: `/* Garis tepi solid */
.box1 {
    border: 2px solid black;
}

/* Garis putus-putus */
.box2 {
    border: 1px dashed red;
}

/* Sudut melengkung */
.box3 {
    border: 3px solid blue;
    border-radius: 10px;  /* Lingkaran di sudut */
}

/* Lingkaran sempurna */
.circle {
    width: 100px;
    height: 100px;
    border: 2px solid green;
    border-radius: 50%;  /* 50% = lingkaran */
}`,
                exercises: [
                    {
                        id: "ex8-01",
                        difficulty: "mudah",
                        question: "Buat CSS untuk .card dengan border 2px solid gray dan border-radius 5px",
                        expectedPattern: /\.card\s*{[\s\S]*(border:\s*2px\s*solid\s*gray|border-width)[\s\S]*(border-radius:\s*5px|border-radius)/i,
                        hint: "Gunakan border: 2px solid gray; dan border-radius: 5px;"
                    }
                ]
            },
            {
                id: "css-09-background",
                title: "9. Background",
                duration: "15 menit",
                content: `
                    <div class="module-content">
                        <h2>Background Properties</h2>
                        <p>Mengatur warna latar belakang dan gambar latar belakang elemen.</p>

                        <h3>Background Properties</h3>
                        <ul>
                            <li><strong>background-color:</strong> Warna latar belakang</li>
                            <li><strong>background-image:</strong> Gambar latar belakang</li>
                            <li><strong>background-size:</strong> Ukuran gambar (cover, contain, pixel)</li>
                            <li><strong>background-repeat:</strong> Pengulangan gambar (repeat, no-repeat)</li>
                            <li><strong>background-position:</strong> Posisi gambar</li>
                        </ul>
                    </div>
                `,
                example: `/* Warna background */
body {
    background-color: #f0f0f0;
}

/* Gambar background */
.hero {
    background-image: url('bg.jpg');
    background-size: cover;  /* Menutupi seluruh elemen */
    background-position: center;
    background-repeat: no-repeat;
}

/* Gradien background */
.gradient {
    background: linear-gradient(to right, red, blue);
}`,
                exercises: [
                    {
                        id: "ex9-01",
                        difficulty: "mudah",
                        question: "Buat CSS untuk body dengan background-color lightblue",
                        expectedPattern: /body\s*{[\s\S]*(background-color:\s*lightblue|background:\s*lightblue)/i,
                        hint: "Gunakan properti background-color"
                    }
                ]
            }
        ]
    },

    // ============================================
    // LEVEL 3 - HTML ADVANCED (Simplified)
    // ============================================
    {
        id: "level-3",
        title: "LEVEL 3 - HTML ADVANCED",
        levelNumber: 3,
        description: "Pelajari HTML tingkat lanjut dengan semantic HTML dan formulir canggih",
        modules: [
            {
                id: "html-adv-01-semantic",
                title: "1. Semantic HTML",
                duration: "20 menit",
                content: `
                    <div class="module-content">
                        <h2>Semantic HTML5 Elements</h2>
                        <p>Semantic HTML adalah penggunaan elemen HTML yang menjelaskan arti konten, bukan hanya tampilan.</p>

                        <h3>Elemen Semantic Penting</h3>
                        <ul>
                            <li><strong>&lt;header&gt;</strong> - Bagian atas halaman</li>
                            <li><strong>&lt;nav&gt;</strong> - Navigasi</li>
                            <li><strong>&lt;main&gt;</strong> - Konten utama halaman</li>
                            <li><strong>&lt;article&gt;</strong> - Artikel atau posting</li>
                            <li><strong>&lt;section&gt;</strong> - Bagian tematik konten</li>
                            <li><strong>&lt;aside&gt;</strong> - Sidebar atau konten sampingan</li>
                            <li><strong>&lt;footer&gt;</strong> - Bagian bawah halaman</li>
                        </ul>

                        <div class="analogy-box">
                            Semantic HTML seperti <strong>menulis dengan tanda baca yang jelas</strong>. Browser dan search engine lebih memahami struktur halaman Anda.
                        </div>
                    </div>
                `,
                example: `<!DOCTYPE html>
<html>
<head>
    <title>Blog Saya</title>
</head>
<body>
    <header>
        <h1>Blog Teknologi</h1>
        <nav>
            <a href="#home">Home</a>
            <a href="#posts">Posts</a>
            <a href="#about">About</a>
        </nav>
    </header>

    <main>
        <article>
            <h2>Judul Artikel</h2>
            <p>Isi artikel...</p>
        </article>
    </main>

    <aside>
        <h3>Kategori</h3>
        <ul>
            <li>Web</li>
            <li>Mobile</li>
        </ul>
    </aside>

    <footer>
        <p>&copy; 2024 Blog Saya</p>
    </footer>
</body>
</html>`,
                exercises: [
                    {
                        id: "ex1-01",
                        difficulty: "mudah",
                        question: "Buat struktur halaman dengan header, nav, main, article, dan footer",
                        expectedPattern: /<header>[\s\S]*<nav>[\s\S]*<main>[\s\S]*<article>[\s\S]*<footer>/i,
                        hint: "Gunakan elemen semantic untuk struktur yang lebih bermakna"
                    }
                ]
            },
            {
                id: "html-adv-02-form-advanced",
                title: "2. Form Lanjutan",
                duration: "25 menit",
                content: `
                    <div class="module-content">
                        <h2>Form Input Types Lanjutan</h2>
                        <p>HTML5 menyediakan banyak input type untuk berbagai kebutuhan dengan validasi bawaan.</p>

                        <h3>Input Types HTML5</h3>
                        <ul>
                            <li><strong>color</strong> - Color picker</li>
                            <li><strong>date</strong> - Pemilih tanggal</li>
                            <li><strong>datetime-local</strong> - Tanggal dan waktu</li>
                            <li><strong>email</strong> - Email dengan validasi</li>
                            <li><strong>file</strong> - Upload file</li>
                            <li><strong>number</strong> - Angka dengan spinner</li>
                            <li><strong>range</strong> - Slider</li>
                            <li><strong>search</strong> - Search box</li>
                            <li><strong>tel</strong> - Nomor telepon</li>
                            <li><strong>url</strong> - URL dengan validasi</li>
                        </ul>
                    </div>
                `,
                example: `<form>
    <label for="color">Pilih Warna:</label>
    <input type="color" id="color">
    <br><br>

    <label for="tanggal">Tanggal Lahir:</label>
    <input type="date" id="tanggal">
    <br><br>

    <label for="umur">Umur:</label>
    <input type="number" id="umur" min="0" max="120">
    <br><br>

    <label for="volume">Volume:</label>
    <input type="range" id="volume" min="0" max="100">
    <br><br>

    <input type="submit" value="Submit">
</form>`,
                exercises: [
                    {
                        id: "ex2-01",
                        difficulty: "mudah",
                        question: "Buat form dengan input type date, email, dan number",
                        expectedPattern: /type="date"[\s\S]*type="email"[\s\S]*type="number"/i,
                        hint: "Gunakan atribut type dengan nilai date, email, dan number"
                    }
                ]
            },
            {
                id: "html-adv-03-validation",
                title: "3. Form Validation",
                duration: "20 menit",
                content: `
                    <div class="module-content">
                        <h2>Validasi Form dengan HTML5</h2>
                        <p>HTML5 menyediakan atribut untuk validasi form secara otomatis tanpa JavaScript.</p>

                        <h3>Atribut Validasi</h3>
                        <ul>
                            <li><strong>required</strong> - Field harus diisi</li>
                            <li><strong>min/max</strong> - Nilai minimum/maksimum</li>
                            <li><strong>minlength/maxlength</strong> - Panjang teks minimum/maksimum</li>
                            <li><strong>pattern</strong> - Regular expression untuk validasi</li>
                            <li><strong>step</strong> - Langkah peningkatan untuk number input</li>
                        </ul>
                    </div>
                `,
                example: `<form>
    <input type="text" required>
    <!-- Harus diisi sebelum submit -->
    
    <input type="email" required>
    <!-- Harus format email valid -->
    
    <input type="number" min="0" max="100">
    <!-- Angka antara 0-100 -->
    
    <textarea minlength="10" maxlength="500"></textarea>
    <!-- Minimum 10, maksimum 500 karakter -->
    
    <input type="submit">
</form>`,
                exercises: [
                    {
                        id: "ex3-01",
                        difficulty: "mudah",
                        question: "Buat form dengan input required dan minlength 5",
                        expectedPattern: /required[\s\S]*minlength\s*=\s*["']?5/i,
                        hint: "Gunakan atribut required dan minlength"
                    }
                ]
            },
            {
                id: "html-adv-04-accessibility",
                title: "4. Accessibility Dasar",
                duration: "15 menit",
                content: `
                    <div class="module-content">
                        <h2>Membuat Website yang Accessible</h2>
                        <p>Accessibility (a11y) adalah membuat website yang dapat digunakan oleh semua orang, termasuk yang memiliki keterbatasan.</p>

                        <h3>Best Practices</h3>
                        <ul>
                            <li>Selalu gunakan <strong>&lt;label&gt;</strong> untuk setiap form input</li>
                            <li>Gunakan <strong>alt text</strong> untuk gambar</li>
                            <li>Gunakan heading dengan urutan yang benar (h1 → h2 → h3)</li>
                            <li>Gunakan semantic HTML</li>
                            <li>Pastikan kontras warna cukup untuk dibaca</li>
                            <li>Gunakan ARIA attributes jika perlu</li>
                        </ul>
                    </div>
                `,
                example: `<!-- BAD -->
<img src="photo.jpg">  <!-- Tidak ada alt text -->
<input type="text">  <!-- Tidak ada label -->

<!-- GOOD -->
<img src="photo.jpg" alt="Foto profil saya">
<label for="name">Nama:</label>
<input type="text" id="name">

<!-- ARIA -->
<button aria-label="Close menu">×</button>`,
                exercises: [
                    {
                        id: "ex4-01",
                        difficulty: "mudah",
                        question: "Tambahkan alt text pada img dan label pada input",
                        expectedPattern: /<img[\s\S]*alt[\s\S]*<label[\s\S]*<input/i,
                        hint: "Gunakan atribut alt pada img dan tag label untuk input"
                    }
                ]
            },
            {
                id: "html-adv-05-seo",
                title: "5. SEO Dasar",
                duration: "15 menit",
                content: `
                    <div class="module-content">
                        <h2>SEO Dasar untuk Website</h2>
                        <p>SEO (Search Engine Optimization) adalah praktik membuat website mudah ditemukan di search engine.</p>

                        <h3>SEO Best Practices</h3>
                        <ul>
                            <li><strong>&lt;title&gt;</strong> - Judul halaman yang deskriptif (50-60 karakter)</li>
                            <li><strong>&lt;meta description&gt;</strong> - Deskripsi halaman (150-160 karakter)</li>
                            <li><strong>Heading Structure</strong> - Gunakan h1, h2, h3 dengan benar</li>
                            <li><strong>URL Friendly</strong> - Gunakan URL yang deskriptif</li>
                            <li><strong>Internal Links</strong> - Link antar halaman dalam website</li>
                            <li><strong>Image Alt Text</strong> - Setiap gambar harus punya alt text</li>
                        </ul>
                    </div>
                `,
                example: `<!DOCTYPE html>
<html>
<head>
    <title>Belajar HTML - Tutorial Gratis untuk Pemula</title>
    <meta name="description" 
          content="Pelajari HTML dari nol hingga mahir dengan tutorial interaktif gratis.">
    <meta name="keywords" content="HTML, tutorial, belajar, pemula">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
</head>
<body>
    <h1>Belajar HTML</h1>
    <p>Panduan lengkap untuk pemula...</p>
</body>
</html>`,
                exercises: [
                    {
                        id: "ex5-01",
                        difficulty: "mudah",
                        question: "Tambahkan title dan meta description yang deskriptif",
                        expectedPattern: /<title>[\s\S]*<\/title>[\s\S]*<meta[\s\S]*description/i,
                        hint: "Gunakan tag title yang spesifik dan meta description"
                    }
                ]
            }
        ]
    },

    // ============================================
    // LEVEL 4 - CSS ADVANCED (Simplified)
    // ============================================
    {
        id: "level-4",
        title: "LEVEL 4 - CSS ADVANCED",
        levelNumber: 4,
        description: "Master layout dan animasi dengan Flexbox, Grid, dan CSS lanjutan",
        modules: [
            {
                id: "css-adv-01-flexbox",
                title: "1. Flexbox Layout",
                duration: "25 menit",
                content: `
                    <div class="module-content">
                        <h2>Flexbox - Flexible Box Layout</h2>
                        <p>Flexbox adalah cara modern untuk membuat layout yang fleksibel dan responsif tanpa float.</p>

                        <h3>Container Properties</h3>
                        <ul>
                            <li><strong>display: flex</strong> - Aktifkan flexbox</li>
                            <li><strong>flex-direction</strong> - Row (baris) atau column (kolom)</li>
                            <li><strong>justify-content</strong> - Align horizontal (flex-start, center, flex-end, space-between)</li>
                            <li><strong>align-items</strong> - Align vertical (flex-start, center, flex-end, stretch)</li>
                            <li><strong>flex-wrap</strong> - Wrap items ke baris berikutnya</li>
                            <li><strong>gap</strong> - Jarak antar items</li>
                        </ul>

                        <div class="analogy-box">
                            Flexbox seperti <strong>menyusun orang dalam baris</strong>:<br>
                            • flex-direction = arah baris (horizontal/vertikal)<br>
                            • justify-content = spacing horizontal<br>
                            • align-items = alignment vertikal
                        </div>
                    </div>
                `,
                example: `/* Container */
.container {
    display: flex;
    flex-direction: row;  /* atau column */
    justify-content: space-between;  /* spacing */
    align-items: center;  /* vertical align */
    gap: 20px;  /* jarak antar item */
}

/* Item */
.item {
    flex: 1;  /* Grow equally */
}

.item:nth-child(2) {
    flex: 2;  /* Double size */
}

/* Centering dengan flexbox */
.center {
    display: flex;
    justify-content: center;
    align-items: center;
    height: 300px;
}`,
                exercises: [
                    {
                        id: "ex1-01",
                        difficulty: "mudah",
                        question: "Buat CSS untuk .container dengan display flex, justify-content center",
                        expectedPattern: /\.container\s*{[\s\S]*display:\s*flex[\s\S]*justify-content:\s*center[\s\S]*}/i,
                        hint: "Gunakan display: flex dan justify-content: center"
                    }
                ]
            },
            {
                id: "css-adv-02-grid",
                title: "2. CSS Grid",
                duration: "25 menit",
                content: `
                    <div class="module-content">
                        <h2>CSS Grid Layout</h2>
                        <p>CSS Grid adalah cara powerful untuk membuat layout 2D dengan baris dan kolom.</p>

                        <h3>Grid Properties</h3>
                        <ul>
                            <li><strong>display: grid</strong> - Aktifkan grid</li>
                            <li><strong>grid-template-columns</strong> - Jumlah dan ukuran kolom</li>
                            <li><strong>grid-template-rows</strong> - Jumlah dan ukuran baris</li>
                            <li><strong>gap</strong> - Jarak antar grid items</li>
                            <li><strong>grid-column</strong> - Spanning kolom</li>
                            <li><strong>grid-row</strong> - Spanning baris</li>
                        </ul>
                    </div>
                `,
                example: `/* Grid 3 kolom */
.grid-container {
    display: grid;
    grid-template-columns: 1fr 1fr 1fr;  /* 3 kolom equal */
    gap: 20px;
}

/* Grid responsif */
.grid-responsive {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
    gap: 15px;
}

/* Item spanning 2 kolom */
.grid-item:first-child {
    grid-column: 1 / 3;  /* Dari kolom 1 ke 3 */
}

/* Grid template areas */
.grid-layout {
    display: grid;
    grid-template-areas: 
        "header header header"
        "sidebar main main"
        "footer footer footer";
    gap: 10px;
}

.header { grid-area: header; }
.sidebar { grid-area: sidebar; }
.main { grid-area: main; }
.footer { grid-area: footer; }`,
                exercises: [
                    {
                        id: "ex2-01",
                        difficulty: "mudah",
                        question: "Buat CSS untuk .grid dengan grid-template-columns 3 kolom equal",
                        expectedPattern: /\.grid\s*{[\s\S]*display:\s*grid[\s\S]*grid-template-columns:[\s\S]*(1fr[\s]*1fr[\s]*1fr|repeat\(3|3 columns)/i,
                        hint: "Gunakan grid-template-columns: 1fr 1fr 1fr"
                    }
                ]
            },
            {
                id: "css-adv-03-positioning",
                title: "3. CSS Positioning",
                duration: "20 menit",
                content: `
                    <div class="module-content">
                        <h2>CSS Position Property</h2>
                        <p>Position mengontrol bagaimana elemen ditempatkan di dalam flow dokumen.</p>

                        <h3>Position Values</h3>
                        <ul>
                            <li><strong>static</strong> - Default (mengikuti flow dokumen)</li>
                            <li><strong>relative</strong> - Relatif terhadap posisi normalnya</li>
                            <li><strong>absolute</strong> - Relatif terhadap parent yang di-position</li>
                            <li><strong>fixed</strong> - Relatif terhadap viewport (tetap saat scroll)</li>
                            <li><strong>sticky</strong> - Mix antara relative dan fixed</li>
                        </ul>

                        <h3>Position Properties</h3>
                        <p>Gunakan top, right, bottom, left untuk mengatur posisi</p>
                    </div>
                `,
                example: `/* Relative - offset dari posisi normal */
.rel {
    position: relative;
    top: 20px;  /* 20px dari atas posisi normalnya */
    left: 30px;  /* 30px dari kiri */
}

/* Absolute - offset dari parent yang positioned */
.parent {
    position: relative;  /* Buat context */
}

.child {
    position: absolute;
    top: 10px;
    right: 10px;  /* 10px dari kanan */
}

/* Fixed - tetap saat scroll */
.navbar {
    position: fixed;
    top: 0;
    width: 100%;
    z-index: 100;  /* Tetap di atas elemen lain */
}

/* Sticky - fixed saat scroll */
.header {
    position: sticky;
    top: 0;  /* Tetap di atas setelah scroll */
}`,
                exercises: [
                    {
                        id: "ex3-01",
                        difficulty: "mudah",
                        question: "Buat CSS untuk .fixed dengan position fixed dan top 0",
                        expectedPattern: /\.fixed\s*{[\s\S]*position:\s*fixed[\s\S]*top:\s*0[\s\S]*}/i,
                        hint: "Gunakan position: fixed; top: 0;"
                    }
                ]
            },
            {
                id: "css-adv-04-transform",
                title: "4. CSS Transform",
                duration: "20 menit",
                content: `
                    <div class="module-content">
                        <h2>CSS Transform Property</h2>
                        <p>Transform mengubah bentuk, ukuran, dan orientasi elemen tanpa mempengaruhi flow dokumen.</p>

                        <h3>Transform Functions</h3>
                        <ul>
                            <li><strong>translate()</strong> - Menggeser elemen</li>
                            <li><strong>rotate()</strong> - Memutar elemen</li>
                            <li><strong>scale()</strong> - Mengubah ukuran</li>
                            <li><strong>skew()</strong> - Memiringkan elemen</li>
                            <li><strong>matrix()</strong> - Kombinasi transformasi</li>
                        </ul>

                        <h3>transform-origin</h3>
                        <p>Menentukan titik pusat transformasi (default: center)</p>
                    </div>
                `,
                example: `/* Translate - menggeser */
.move {
    transform: translate(50px, 100px);  /* X, Y */
}

/* Rotate - memutar */
.rotate {
    transform: rotate(45deg);  /* 45 derajat */
}

/* Scale - mengubah ukuran */
.zoom {
    transform: scale(1.5);  /* 1.5x besar */
}

/* Combine */
.complex {
    transform: translate(50px, 0) rotate(45deg) scale(1.2);
}

/* Transform origin */
.spin {
    transform-origin: top left;
    transform: rotate(360deg);
}`,
                exercises: [
                    {
                        id: "ex4-01",
                        difficulty: "mudah",
                        question: "Buat CSS untuk .rotate dengan transform rotate 45deg",
                        expectedPattern: /\.rotate\s*{[\s\S]*transform:\s*rotate\s*\(\s*45deg\s*\)/i,
                        hint: "Gunakan transform: rotate(45deg);"
                    }
                ]
            },
            {
                id: "css-adv-05-animations",
                title: "5. CSS Transitions & Animations",
                duration: "25 menit",
                content: `
                    <div class="module-content">
                        <h2>Transitions dan Animations</h2>
                        <p>Tambahkan gerakan smooth pada website dengan transitions dan keyframe animations.</p>

                        <h3>Transitions</h3>
                        <p>Smooth change dari satu state ke state lain.</p>
                        <ul>
                            <li><strong>transition-property</strong> - Property apa yang berubah</li>
                            <li><strong>transition-duration</strong> - Berapa lama</li>
                            <li><strong>transition-timing-function</strong> - Kurva animasi</li>
                            <li><strong>transition-delay</strong> - Delay sebelum mulai</li>
                        </ul>

                        <h3>Animations</h3>
                        <p>Animasi lebih kompleks dengan @keyframes.</p>
                    </div>
                `,
                example: `/* Transition - smooth change */
button {
    background: blue;
    transition: background 0.3s ease;
}

button:hover {
    background: red;  /* Smooth change dari blue ke red */
}

/* Animation dengan keyframes */
@keyframes slide {
    0% {
        left: 0;
    }
    50% {
        left: 50px;
    }
    100% {
        left: 100px;
    }
}

.animated {
    position: relative;
    animation: slide 2s infinite;  /* 2 detik, loop infinite */
}

/* Pulse animation */
@keyframes pulse {
    0%, 100% { opacity: 1; }
    50% { opacity: 0.5; }
}

.pulse {
    animation: pulse 1s infinite;
}`,
                exercises: [
                    {
                        id: "ex5-01",
                        difficulty: "mudah",
                        question: "Buat CSS dengan transition background 0.3s ease",
                        expectedPattern: /transition:[\s\S]*(background|all)[\s\S]*0\.3s[\s\S]*ease/i,
                        hint: "Gunakan transition: background 0.3s ease;"
                    }
                ]
            },
            {
                id: "css-adv-06-responsive",
                title: "6. Responsive Design & Media Queries",
                duration: "25 menit",
                content: `
                    <div class="module-content">
                        <h2>Responsive Design</h2>
                        <p>Membuat website yang tampil baik di semua ukuran layar (desktop, tablet, mobile).</p>

                        <h3>Mobile-First Approach</h3>
                        <p>Desain untuk mobile terlebih dahulu, kemudian tambah complexity untuk desktop.</p>

                        <h3>Media Queries</h3>
                        <p>Mengubah CSS berdasarkan ukuran layar atau kondisi lainnya.</p>
                    </div>
                `,
                example: `/* Mobile-first */
body {
    font-size: 14px;
    width: 100%;
}

.container {
    grid-template-columns: 1fr;  /* 1 kolom di mobile */
}

/* Tablet (768px ke atas) */
@media (min-width: 768px) {
    body {
        font-size: 16px;
    }
    
    .container {
        grid-template-columns: 1fr 1fr;  /* 2 kolom */
    }
}

/* Desktop (1024px ke atas) */
@media (min-width: 1024px) {
    .container {
        grid-template-columns: repeat(3, 1fr);  /* 3 kolom */
    }
}

/* Landscape mode */
@media (orientation: landscape) {
    .vertical-stack {
        flex-direction: row;
    }
}`,
                exercises: [
                    {
                        id: "ex6-01",
                        difficulty: "mudah",
                        question: "Buat media query untuk tablet (min-width 768px)",
                        expectedPattern: /@media\s*\(\s*min-width\s*:\s*768px\s*\)/i,
                        hint: "Gunakan @media (min-width: 768px)"
                    }
                ]
            }
        ]
    },

    // ============================================
    // LEVEL 5 - JAVASCRIPT FUNDAMENTAL
    // ============================================
    {
        id: "level-5",
        title: "LEVEL 5 - JAVASCRIPT FUNDAMENTAL",
        levelNumber: 5,
        description: "Pelajari dasar-dasar JavaScript untuk membuat website interaktif",
        modules: [
            {
                id: "js-01-variables",
                title: "1. Variabel",
                duration: "20 menit",
                content: `
                    <div class="module-content">
                        <h2>Variabel dalam JavaScript</h2>
                        <p>Variabel adalah tempat menyimpan data yang dapat digunakan kembali.</p>

                        <h3>Deklarasi Variabel</h3>
                        <ul>
                            <li><strong>var</strong> - Old way (jangan gunakan di code baru)</li>
                            <li><strong>let</strong> - Block-scoped, recommended</li>
                            <li><strong>const</strong> - Constant, tidak bisa diubah</li>
                        </ul>

                        <div class="analogy-box">
                            Variabel seperti <strong>kotak untuk menyimpan barang</strong>:<br>
                            • Beri label pada kotak (nama variabel)<br>
                            • Masukkan barang ke kotak (assign value)<br>
                            • Ambil kembali barang kapan saja (akses variabel)
                        </div>
                    </div>
                `,
                example: `// Deklarasi dengan let
let nama = "Andi";
let umur = 25;
let tinggi = 170.5;

// Deklarasi dengan const
const PI = 3.14159;
const NAMA_NEGARA = "Indonesia";

// Mengakses variabel
console.log(nama);  // Output: Andi
console.log(umur);  // Output: 25

// Mengubah nilai
umur = 26;
console.log(umur);  // Output: 26

// const tidak bisa diubah
PI = 3.14;  // ERROR!`,
                exercises: [
                    {
                        id: "ex1-01",
                        difficulty: "mudah",
                        question: "Buat variabel let dengan nama 'nama' dan nilai 'Saya Belajar JavaScript'",
                        expectedPattern: /let\s+nama\s*=\s*['"]Saya Belajar JavaScript['"];?/i,
                        hint: "Gunakan let nama = 'Saya Belajar JavaScript';"
                    }
                ]
            },
            {
                id: "js-02-datatypes",
                title: "2. Tipe Data",
                duration: "20 menit",
                content: `
                    <div class="module-content">
                        <h2>Tipe Data dalam JavaScript</h2>
                        <p>JavaScript memiliki beberapa tipe data dasar.</p>

                        <h3>Tipe Data Primitif</h3>
                        <ul>
                            <li><strong>String</strong> - Teks ("hello" atau 'world')</li>
                            <li><strong>Number</strong> - Angka (25, 3.14, -5)</li>
                            <li><strong>Boolean</strong> - true atau false</li>
                            <li><strong>undefined</strong> - Variabel belum diberi nilai</li>
                            <li><strong>null</strong> - Nilai kosong yang dimaksudkan</li>
                        </ul>

                        <h3>Tipe Data Non-Primitif</h3>
                        <ul>
                            <li><strong>Object</strong> - Kumpulan key-value pairs</li>
                            <li><strong>Array</strong> - Daftar elemen terurut</li>
                        </ul>
                    </div>
                `,
                example: `// String
let greeting = "Hello World";
let message = 'Halo Dunia';

// Number
let age = 25;
let height = 170.5;
let temperature = -10;

// Boolean
let isStudent = true;
let isRaining = false;

// Array
let fruits = ["apple", "banana", "orange"];
let numbers = [1, 2, 3, 4, 5];

// Object
let person = {
    name: "Andi",
    age: 25,
    city: "Jakarta"
};

// Cek tipe data
console.log(typeof greeting);  // "string"
console.log(typeof age);       // "number"
console.log(typeof isStudent); // "boolean"
console.log(typeof fruits);    // "object"`,
                exercises: [
                    {
                        id: "ex2-01",
                        difficulty: "mudah",
                        question: "Buat variabel dengan tipe string, number, dan boolean",
                        expectedPattern: /let[\s\S]*(["']|[0-9]|true|false)[\s\S]*let[\s\S]*(["']|[0-9]|true|false)[\s\S]*let[\s\S]*(["']|[0-9]|true|false)/i,
                        hint: "Buat 3 variabel dengan let untuk 3 tipe data berbeda"
                    }
                ]
            },
            {
                id: "js-03-operators",
                title: "3. Operator",
                duration: "20 menit",
                content: `
                    <div class="module-content">
                        <h2>Operator dalam JavaScript</h2>
                        <p>Operator digunakan untuk melakukan operasi pada variabel dan nilai.</p>

                        <h3>Jenis Operator</h3>
                        <ul>
                            <li><strong>Arithmetic</strong>: + - * / % **</li>
                            <li><strong>Comparison</strong>: == === != !== < > <= >=</li>
                            <li><strong>Logical</strong>: && (AND) || (OR) ! (NOT)</li>
                            <li><strong>Assignment</strong>: = += -= *= /=</li>
                        </ul>
                    </div>
                `,
                example: `// Arithmetic Operators
let a = 10;
let b = 3;

console.log(a + b);  // 13
console.log(a - b);  // 7
console.log(a * b);  // 30
console.log(a / b);  // 3.33...
console.log(a % b);  // 1 (sisa bagi)

// Comparison Operators
console.log(a > b);   // true
console.log(a === 10); // true
console.log(a !== b); // true

// Logical Operators
let isSunny = true;
let isHot = true;

console.log(isSunny && isHot);  // true (kedua true)
console.log(isSunny || false);  // true (minimal satu true)

// Assignment Operators
let x = 5;
x += 3;  // x = x + 3 = 8
console.log(x);`,
                exercises: [
                    {
                        id: "ex3-01",
                        difficulty: "mudah",
                        question: "Buat operasi penjumlahan, perkalian, dan comparison",
                        expectedPattern: /([\+\-\*\/])|([><]=?|===)/i,
                        hint: "Gunakan operator +, *, dan >"
                    }
                ]
            },
            {
                id: "js-04-conditional",
                title: "4. Conditional (If-Else)",
                duration: "20 menit",
                content: `
                    <div class="module-content">
                        <h2>Conditional Statements</h2>
                        <p>Conditional digunakan untuk membuat keputusan dalam kode.</p>

                        <h3>Jenis Conditional</h3>
                        <ul>
                            <li><strong>if</strong> - Jika kondisi benar</li>
                            <li><strong>else</strong> - Jika kondisi salah</li>
                            <li><strong>else if</strong> - Kondisi alternatif</li>
                            <li><strong>switch</strong> - Pilihan dari banyak kasus</li>
                            <li><strong>Ternary</strong> - Conditional pendek</li>
                        </ul>
                    </div>
                `,
                example: `// if-else
let age = 25;

if (age >= 18) {
    console.log("Anda sudah dewasa");
} else {
    console.log("Anda masih anak-anak");
}

// if-else if-else
let score = 85;

if (score >= 90) {
    console.log("A");
} else if (score >= 80) {
    console.log("B");
} else if (score >= 70) {
    console.log("C");
} else {
    console.log("D");
}

// switch
let day = 3;

switch(day) {
    case 1:
        console.log("Senin");
        break;
    case 2:
        console.log("Selasa");
        break;
    case 3:
        console.log("Rabu");
        break;
    default:
        console.log("Hari lain");
}

// Ternary operator
let status = age >= 18 ? "Dewasa" : "Anak-anak";
console.log(status);`,
                exercises: [
                    {
                        id: "ex4-01",
                        difficulty: "mudah",
                        question: "Buat if-else statement yang mengecek apakah umur >= 18",
                        expectedPattern: /if\s*\(\s*[\w\s]*>=\s*18[\s\S]*\)\s*{[\s\S]*}/i,
                        hint: "Gunakan if (age >= 18) { ... }"
                    }
                ]
            },
            {
                id: "js-05-loops",
                title: "5. Loop (Perulangan)",
                duration: "25 menit",
                content: `
                    <div class="module-content">
                        <h2>Loop dalam JavaScript</h2>
                        <p>Loop digunakan untuk menjalankan kode berkali-kali.</p>

                        <h3>Jenis Loop</h3>
                        <ul>
                            <li><strong>for</strong> - Loop dengan kondisi</li>
                            <li><strong>while</strong> - Loop selama kondisi true</li>
                            <li><strong>do-while</strong> - Loop minimal 1 kali</li>
                            <li><strong>for-of</strong> - Loop array/iterable</li>
                            <li><strong>forEach</strong> - Loop dengan callback</li>
                        </ul>

                        <div class="analogy-box">
                            Loop seperti <strong>mengulang tugas yang sama berkali-kali</strong>:<br>
                            • for = tugas dengan jumlah iterasi tertentu<br>
                            • while = tugas selama kondisi belum terpenuhi
                        </div>
                    </div>
                `,
                example: `// for loop
for (let i = 0; i < 5; i++) {
    console.log(i);  // 0, 1, 2, 3, 4
}

// while loop
let counter = 0;
while (counter < 3) {
    console.log(counter);
    counter++;
}

// for-of loop (untuk array)
let fruits = ["apple", "banana", "orange"];
for (let fruit of fruits) {
    console.log(fruit);  // apple, banana, orange
}

// forEach
fruits.forEach(function(fruit) {
    console.log(fruit);
});

// break dan continue
for (let i = 0; i < 10; i++) {
    if (i === 5) break;  // Berhenti saat i = 5
    if (i === 2) continue;  // Skip i = 2
    console.log(i);
}`,
                exercises: [
                    {
                        id: "ex5-01",
                        difficulty: "mudah",
                        question: "Buat for loop yang menampilkan angka 1 sampai 10",
                        expectedPattern: /for\s*\(\s*let\s+\w+\s*=\s*[01]\s*;\s*\w+\s*[<<=]+\s*10[\s\S]*\)\s*{[\s\S]*}/i,
                        hint: "Gunakan for (let i = 1; i <= 10; i++)"
                    }
                ]
            },
            {
                id: "js-06-functions",
                title: "6. Function (Fungsi)",
                duration: "20 menit",
                content: `
                    <div class="module-content">
                        <h2>Functions dalam JavaScript</h2>
                        <p>Function adalah blok kode yang dapat digunakan kembali.</p>

                        <h3>Cara Membuat Function</h3>
                        <ul>
                            <li><strong>Function Declaration</strong> - function myFunc() {}</li>
                            <li><strong>Function Expression</strong> - const myFunc = function() {}</li>
                            <li><strong>Arrow Function</strong> - const myFunc = () => {}</li>
                        </ul>

                        <h3>Parameter dan Return</h3>
                        <p>Parameter adalah input, return adalah output function.</p>
                    </div>
                `,
                example: `// Function Declaration
function greet(name) {
    console.log("Hello, " + name);
    return "Greeting sent";
}

greet("Andi");  // Panggil function

// Function dengan return
function add(a, b) {
    return a + b;
}

let result = add(5, 3);
console.log(result);  // 8

// Arrow Function
const multiply = (x, y) => {
    return x * y;
};

console.log(multiply(4, 5));  // 20

// Arrow Function singkat (implicit return)
const square = x => x * x;
console.log(square(5));  // 25

// Function tanpa parameter
function sayHello() {
    console.log("Hello!");
}

sayHello();`,
                exercises: [
                    {
                        id: "ex6-01",
                        difficulty: "mudah",
                        question: "Buat function yang menerima 2 parameter dan mengembalikan penjumlahan mereka",
                        expectedPattern: /function[\s\S]*\(\s*\w+\s*,\s*\w+\s*\)\s*{[\s\S]*return[\s\S]*[\+\-\*\/][\s\S]*}/i,
                        hint: "Buat function add(a, b) { return a + b; }"
                    }
                ]
            },
            {
                id: "js-07-arrays",
                title: "7. Array",
                duration: "20 menit",
                content: `
                    <div class="module-content">
                        <h2>Array dalam JavaScript</h2>
                        <p>Array adalah kumpulan elemen yang terurut dalam satu variabel.</p>

                        <h3>Membuat Array</h3>
                        <ul>
                            <li><strong>Array Literal</strong> - let arr = [1, 2, 3]</li>
                            <li><strong>Array Constructor</strong> - let arr = new Array()</li>
                        </ul>

                        <h3>Array Methods Penting</h3>
                        <ul>
                            <li><strong>push()</strong> - Tambah elemen di akhir</li>
                            <li><strong>pop()</strong> - Hapus elemen di akhir</li>
                            <li><strong>length</strong> - Jumlah elemen</li>
                            <li><strong>map()</strong> - Transform setiap elemen</li>
                            <li><strong>filter()</strong> - Filter elemen</li>
                            <li><strong>find()</strong> - Cari elemen</li>
                        </ul>
                    </div>
                `,
                example: `// Membuat array
let numbers = [1, 2, 3, 4, 5];
let fruits = ["apple", "banana", "orange"];

// Akses elemen (index dimulai dari 0)
console.log(fruits[0]);  // "apple"
console.log(fruits[2]);  // "orange"

// Panjang array
console.log(fruits.length);  // 3

// Tambah elemen
fruits.push("mango");  // [apple, banana, orange, mango]

// Hapus elemen terakhir
fruits.pop();  // [apple, banana, orange]

// Map - transform array
let doubled = numbers.map(n => n * 2);
console.log(doubled);  // [2, 4, 6, 8, 10]

// Filter - cari elemen tertentu
let evens = numbers.filter(n => n % 2 === 0);
console.log(evens);  // [2, 4]

// Loop array
for (let i = 0; i < fruits.length; i++) {
    console.log(fruits[i]);
}`,
                exercises: [
                    {
                        id: "ex7-01",
                        difficulty: "mudah",
                        question: "Buat array dengan 5 elemen dan akses elemen pertama",
                        expectedPattern: /let[\s\S]*=[\s\S]*\[\s*[\w\"\']+[\s\S]*\][\s\S]*\[0\]?/i,
                        hint: "Buat let arr = [1, 2, 3, 4, 5]; lalu akses arr[0]"
                    }
                ]
            },
            {
                id: "js-08-objects",
                title: "8. Object",
                duration: "20 menit",
                content: `
                    <div class="module-content">
                        <h2>Object dalam JavaScript</h2>
                        <p>Object adalah kumpulan key-value pairs (properti-nilai).</p>

                        <h3>Membuat Object</h3>
                        <p>Gunakan kurung kurawal {} dan deklarasikan properti dengan key: value</p>

                        <h3>Mengakses Properti</h3>
                        <ul>
                            <li><strong>Dot notation</strong> - object.property</li>
                            <li><strong>Bracket notation</strong> - object["property"]</li>
                        </ul>
                    </div>
                `,
                example: `// Membuat object
let person = {
    name: "Andi",
    age: 25,
    city: "Jakarta",
    isStudent: true,
    hobbies: ["coding", "gaming", "reading"]
};

// Akses properti dengan dot notation
console.log(person.name);  // "Andi"
console.log(person.age);   // 25

// Akses properti dengan bracket notation
console.log(person["city"]);  // "Jakarta"

// Tambah properti baru
person.email = "andi@example.com";
person["phone"] = "08123456789";

// Ubah properti
person.age = 26;
person["city"] = "Bandung";

// Method (fungsi dalam object)
let calculator = {
    add: function(a, b) {
        return a + b;
    },
    subtract: function(a, b) {
        return a - b;
    }
};

console.log(calculator.add(10, 5));  // 15
console.log(calculator.subtract(10, 3));  // 7`,
                exercises: [
                    {
                        id: "ex8-01",
                        difficulty: "mudah",
                        question: "Buat object person dengan properti name dan age, lalu akses keduanya",
                        expectedPattern: /let[\s\S]*=[\s\S]*{[\s\S]*name[\s\S]*age[\s\S]*}[\s\S]*\.\w+/i,
                        hint: "Buat object dengan key-value pairs dan akses dengan dot notation"
                    }
                ]
            }
        ]
    }
];
