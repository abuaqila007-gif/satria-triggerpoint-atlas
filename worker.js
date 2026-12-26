// SATRIA Trigger Point Atlas V8
// Cloudflare Worker: serves the SATRIA single-page HTML app.

const PAGE = `<!DOCTYPE html>
<html lang="id">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="theme-color" content="#a7192e">
<title>SATRIA Trigger Point Atlas</title>
<style>
*{box-sizing:border-box}
html{scroll-behavior:smooth}
body{margin:0;background:#f4f5f7;color:#25272b;font-family:Arial,Helvetica,sans-serif;line-height:1.6}
header{background:linear-gradient(120deg,#99152b,#c3243b);color:#fff;padding:24px 20px}
header h1{font-size:25px;margin:0 0 8px}
header p{margin:0;font-size:16px}
main{max-width:1000px;margin:auto;padding:18px}
.card{background:#fff;border:1px solid #e6d5d9;border-radius:18px;overflow:hidden;margin-bottom:18px}
.viewer-head{background:linear-gradient(120deg,#99152b,#c3243b);color:#fff;padding:20px}
.viewer-head h2{margin:0 0 8px;font-size:22px}
.viewer-head p{margin:0}
.controls{padding:16px;background:#fff5f6;display:grid;gap:12px}
.btn{display:block;width:100%;padding:15px 12px;border:1px solid #d8b9c0;border-radius:14px;text-align:center;text-decoration:none;font-size:16px;font-weight:700;color:#8f172b;background:#fff;cursor:pointer}
.btn.primary{background:#a7192e;color:#fff;border-color:#a7192e}
#satria3d iframe{display:block;width:100%;height:clamp(620px,82vh,900px);min-height:620px;border:0;background:#f7f4f4}
.note{padding:18px;color:#65545a;font-size:15px}
.section{padding:22px}
.section h2{font-size:24px;margin:0 0 8px}
.section p{color:#666}
.tabs{display:flex;gap:10px;margin:18px 0}
.tabs button{padding:12px 22px;border:1px solid #ddd;border-radius:14px;background:#fff;font-weight:700}
.tabs button.active{background:#a7192e;color:#fff;border-color:#a7192e}
#bodymap{background:#f0f1f3;border-radius:16px;padding:20px;text-align:center;min-height:260px}
#bodymap svg{width:min(100%,360px);height:auto}
.search{width:100%;padding:14px;border:1px solid #ccc;border-radius:12px;font-size:16px;margin:12px 0}
footer{background:#a7192e;color:#fff;padding:25px;text-align:center;font-weight:700}
@media(max-width:600px){
 main{padding:12px}
 header h1{font-size:22px}
 .viewer-head h2{font-size:20px}
 #satria3d iframe{height:78vh;min-height:620px;max-height:820px}
 .section{padding:16px}
}
</style>
</head>
<body>
<header>
<h1>SATRIA RECOVERY INDONESIA</h1>
<p>Trigger Point Atlas · Edukasi Anatomi</p>
</header>

<main>
<section class="card" id="satria3d">
<div class="viewer-head">
<h2>ANATOMI 3D INTERAKTIF</h2>
<p>Model anatomi 3D dengan ruang tampilan lebih tinggi untuk layar HP. Putar, zoom, dan cari struktur anatomi.</p>
</div>
<div class="controls">
<a class="btn primary" href="https://human-atlas-sage.vercel.app/" target="_blank" rel="noopener">Buka Anatomi 3D Layar Penuh ↗</a>
<button class="btn" onclick="reloadViewer()">Muat Ulang Viewer 3D ↻</button>
<a class="btn" href="#pencarian">Kembali ke Pencarian Trigger Point ↓</a>
</div>
<iframe id="atlasFrame" src="https://human-atlas-sage.vercel.app/" title="Human Atlas 3D" allow="fullscreen; accelerometer; autoplay; gyroscope" loading="eager"></iframe>
<div class="note">
<b>Koneksi otot:</b> Viewer 3D berjalan sebagai aplikasi terpisah di dalam bingkai. Pemilihan struktur belum tentu dapat dikirim otomatis ke katalog SATRIA. Jika nama otot tidak muncul di katalog, gunakan kolom pencarian di bawah.
<br><br>
<b>Catatan:</b> Viewer memerlukan koneksi internet dan dukungan WebGL. Jika model tidak muncul, tekan Muat Ulang atau buka layar penuh. Model referensi BodyParts3D menggambarkan anatomi referensi laki-laki dewasa.
</div>
</section>

<section class="card section" id="pencarian">
<h2>Pencari Lokasi Nyeri</h2>
<p>Pilih area tubuh yang terasa nyeri. Cari nama otot untuk melihat informasi yang tersedia.</p>
<div class="tabs">
<button class="active" onclick="setSide('depan',this)">Depan</button>
<button onclick="setSide('belakang',this)">Belakang</button>
</div>
<div id="bodymap">
<p id="sideLabel">Tampak depan</p>
<svg viewBox="0 0 300 400" role="img" aria-label="Ilustrasi tubuh sederhana">
<circle cx="150" cy="42" r="29" fill="#b9c1c9" stroke="#fff" stroke-width="3"/>
<path d="M112 78 L188 78 L207 145 L193 225 L107 225 L93 145 Z" fill="#bd263d" stroke="#fff" stroke-width="3"/>
<path d="M93 95 L62 110 L37 210 L58 220 L95 145 Z" fill="#bd263d" stroke="#fff" stroke-width="3"/>
<path d="M207 95 L238 110 L263 210 L242 220 L205 145 Z" fill="#bd263d" stroke="#fff" stroke-width="3"/>
<path d="M110 225 L145 225 L140 370 L105 370 Z" fill="#bd263d" stroke="#fff" stroke-width="3"/>
<path d="M155 225 L190 225 L195 370 L160 370 Z" fill="#bd263d" stroke="#fff" stroke-width="3"/>
<g fill="#fff" font-size="10" text-anchor="middle">
<text x="150" y="120">Dada</text><text x="150" y="185">Perut</text>
<text x="48" y="165">Lengan</text><text x="252" y="165">Lengan</text>
<text x="122" y="290">Paha</text><text x="178" y="290">Paha</text>
</g>
</svg>
<p>Gunakan pencarian otot di bawah untuk membuka informasi.</p>
</div>
<input class="search" id="muscleSearch" placeholder="Cari nama otot, misalnya trapezius..." oninput="searchMuscle()">
<div id="results"></div>
<div class="note">
<b>Catatan akurasi:</b> Ilustrasi tubuh ini merupakan penunjuk area umum. Titik pemicu dan pola nyeri alih harus ditampilkan berdasarkan sumber anatomi yang dapat diverifikasi. Materi ini bukan alat diagnosis.
</div>
</section>
</main>

<footer>SATRIA RECOVERY INDONESIA<br>Trigger Point Atlas</footer>

<script>
function reloadViewer(){
 const frame=document.getElementById('atlasFrame');
 frame.src='https://human-atlas-sage.vercel.app/';
}
function setSide(side,button){
 document.querySelectorAll('.tabs button').forEach(b=>b.classList.remove('active'));
 button.classList.add('active');
 document.getElementById('sideLabel').textContent=side==='depan'?'Tampak depan':'Tampak belakang';
}
const muscles=[
'Trapezius','Sternocleidomastoid','Masseter','Temporalis','Levator scapulae',
'Rhomboid major','Rhomboid minor','Supraspinatus','Infraspinatus','Teres minor',
'Teres major','Deltoid','Pectoralis major','Pectoralis minor','Latissimus dorsi',
'Serratus anterior','Biceps brachii','Triceps brachii','Brachioradialis',
'Rectus abdominis','External oblique','Internal oblique','Erector spinae',
'Quadratus lumborum','Gluteus maximus','Gluteus medius','Piriformis',
'Iliopsoas','Rectus femoris','Vastus lateralis','Vastus medialis',
'Hamstring','Gastrocnemius','Soleus','Tibialis anterior'
];
function searchMuscle(){
 const q=document.getElementById('muscleSearch').value.toLowerCase().trim();
 const results=document.getElementById('results');
 if(!q){results.innerHTML='';return;}
 const found=muscles.filter(m=>m.toLowerCase().includes(q));
 results.innerHTML=found.length
 ?found.map(m=>'<div style="padding:13px;margin:8px 0;border:1px solid #ead5d9;border-radius:12px;background:#fff;font-weight:700">'+m+'</div>').join('')
 :'<p>Tidak ditemukan. Coba kata kunci lain.</p>';
}
</script>
</body>
</html>`;

export default {
 async fetch(request, env, ctx) {
  const url = new URL(request.url);
  if (url.pathname === "/favicon.ico") {
   return new Response(null, { status: 204 });
  }
  return new Response(PAGE, {
   status: 200,
   headers: {
    "content-type": "text/html; charset=utf-8",
    "cache-control": "no-store",
    "x-content-type-options": "nosniff",
    "referrer-policy": "strict-origin-when-cross-origin"
   }
  });
 }
};
