// SATRIA Trigger Point Atlas V8
// Cloudflare Worker: serves the SATRIA single-page HTML app.
const PAGE = `<!doctype html>
<html lang="id">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="theme-color" content="#a71920">
<title>SATRIA Trigger Point Atlas</title>
<style>
:root{--red:#b51f2a;--red2:#8f1420;--ink:#202124;--muted:#687078;--line:#e5e7eb;--soft:#f7f7f8;--pale:#fff0f1}
*{box-sizing:border-box}body{margin:0;background:#f4f5f6;color:var(--ink);font-family:Inter,Arial,sans-serif}
header{background:linear-gradient(120deg,#8f1420,#c32934);color:#fff;padding:18px 18px 20px;position:relative;top:auto;z-index:2;box-shadow:0 3px 14px #0002}
.brand{font-weight:900;letter-spacing:.08em;font-size:13px;opacity:.9}.headrow{display:flex;align-items:center;justify-content:space-between;gap:12px}.headrow h1{font-size:21px;margin:7px 0 0}.tag{font-size:11px;border:1px solid #ffffff70;padding:6px 9px;border-radius:20px;white-space:nowrap}
main{max-width:1100px;margin:auto;padding:16px}.intro{margin:6px 0 16px}.intro h2{font-size:23px;margin:0 0 6px}.intro p{color:var(--muted);line-height:1.5;margin:0}
.tabs{display:flex;gap:8px;margin:14px 0}.tab{border:1px solid var(--line);background:#fff;border-radius:12px;padding:10px 15px;font-weight:700;color:#42464b}.tab.active{background:var(--red);border-color:var(--red);color:#fff}
.layout{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(280px,.95fr);gap:14px;align-items:start}
.panel{background:#fff;border:1px solid var(--line);border-radius:18px;overflow:hidden;box-shadow:0 3px 14px #15151508}
.panelhead{padding:14px 16px;border-bottom:1px solid var(--line);display:flex;justify-content:space-between;align-items:center;gap:10px}.panelhead h3{font-size:16px;margin:0}.hint{font-size:12px;color:var(--muted)}
.bodywrap{padding:10px;background:#f0f2f4}.bodylabels{display:flex;justify-content:center;gap:8px;margin-bottom:8px}.bodylabels span{font-size:11px;color:#60666d}
.body-svg{width:100%;height:auto;max-height:570px;display:block;margin:auto}
.zone{fill:#aeb8c2;stroke:#fff;stroke-width:2;cursor:pointer;transition:.15s;opacity:.8}.zone:hover,.zone.selected{fill:#d83b45;opacity:1;stroke:#8f1420;stroke-width:3}
.skeleton{fill:#d8dce0;stroke:#9ba4ad;stroke-width:1.2}.muscle{fill:#a91f2a;stroke:#76141d;stroke-width:1.3}.muscle.light{fill:#d65a63}.bodytext{font-size:11px;fill:#333;font-weight:700;pointer-events:none}
.legend{display:flex;justify-content:center;gap:14px;padding:10px;font-size:11px;color:var(--muted)}.dot{display:inline-block;width:9px;height:9px;border-radius:50%;margin-right:5px;background:#aeb8c2}.dot.red{background:#d83b45}
.results{padding:14px}.search{width:100%;padding:12px 13px;border:1px solid var(--line);border-radius:11px;font-size:14px;outline:none}.search:focus{border-color:var(--red)}
.regiontitle{font-size:19px;color:var(--red);font-weight:850;margin:16px 0 4px}.sub{font-size:13px;color:var(--muted);line-height:1.45;margin:0 0 12px}
.musclelist{display:grid;gap:8px}.musclebtn{width:100%;text-align:left;border:1px solid var(--line);background:#fff;border-radius:12px;padding:12px;display:flex;gap:11px;align-items:center;cursor:pointer}.musclebtn:hover,.musclebtn.active{border-color:var(--red);background:var(--pale);box-shadow:0 0 0 1px #b51f2a18}.thumb{width:48px;height:48px;flex:0 0 48px;border-radius:10px;background:#fff0f1;display:grid;place-items:center;color:#a71920;font-size:20px}.musclebtn b{display:block;font-size:14px}.musclebtn small{display:block;color:var(--muted);margin-top:4px;line-height:1.35}
.detail{display:none;margin-top:12px;border:1px solid #f0c7ca;background:#fffafa;border-radius:14px;padding:13px}.detail.show{display:block}.detail h4{margin:0 0 8px;font-size:18px;color:var(--red2)}.detail p{font-size:13px;line-height:1.5;margin:7px 0;color:#45494e}
.diagram{background:#f7f1f2;border:1px solid #eedadd;border-radius:12px;padding:10px;margin:10px 0}.diagram svg{width:100%;height:190px;display:block}.trigger{fill:#d92735;stroke:#fff;stroke-width:2}.referred{fill:#f7a6ab;opacity:.65;stroke:#bd303a;stroke-dasharray:4 3}
.pill{display:inline-block;background:#fce5e7;color:#92202a;border-radius:20px;padding:5px 9px;font-size:11px;font-weight:700;margin:3px 4px 3px 0}
.empty{padding:22px;text-align:center;color:var(--muted);font-size:13px}
footer{text-align:center;padding:22px;color:#7b8188;font-size:11px;line-height:1.5}
.notice{background:#fff8e8;border:1px solid #f2dfb4;color:#74551c;border-radius:12px;padding:11px 12px;font-size:12px;line-height:1.45;margin-top:12px}
@media(max-width:760px){main{padding:12px}.layout{grid-template-columns:1fr}.headrow h1{font-size:18px}.body-svg{max-height:470px}.results{padding:12px}.panelhead{padding:12px 14px}}
@media(min-width:761px){.bodypanel{position:sticky;top:116px}}
</style>
</head>
<body>
<style>
#satria3d{margin:16px auto;max-width:1200px;background:#fff;border:1px solid #ead5d7;border-radius:16px;overflow:hidden;box-shadow:0 8px 28px rgba(75,20,25,.08)}
#satria3d .s3head{padding:16px;background:linear-gradient(120deg,#8f1420,#c52a36);color:white}
#satria3d .s3head h2{margin:0 0 6px;font-size:20px}
#satria3d .s3head p{margin:0;font-size:13px;opacity:.94}
#satria3d .s3actions{display:flex;gap:8px;flex-wrap:wrap;padding:12px 14px;background:#fff7f7}
#satria3d .s3btn{display:inline-flex;align-items:center;justify-content:center;padding:10px 14px;border-radius:9px;background:#a91f2a;color:#fff;text-decoration:none;font-weight:700;font-size:13px}
#satria3d .s3btn.alt{background:#fff;color:#921923;border:1px solid #d9aeb2}
#satria3d iframe{display:block;width:100%;height:clamp(440px,72vh,720px);min-height:440px;border:0;background:#f7f4f4} 
#satria3d .s3btn{border:0;cursor:pointer;font-family:inherit}
#satria3d .s3btn.alt{border:1px solid #d9aeb2}
#satria3d .s3note{padding:10px 14px;color:#69464a;font-size:12px;line-height:1.5;background:#fff}
@media(max-width:600px){
#satria3d{margin:10px;border-radius:12px}
#satria3d iframe{height:65vh;min-height:440px;max-height:620px}
#satria3d .s3head h2{font-size:18px}
#satria3d .s3actions{gap:7px}
#satria3d .s3btn{width:100%;min-height:44px}
header{position:relative!important}
}
</style>

<section id="satria3d" aria-label="Anatomi 3D interaktif SATRIA">
  <div class="s3head">
    <h2>ANATOMI 3D INTERAKTIF</h2>
    <p>Putar model tubuh, zoom, cari struktur anatomi, dan pilih otot secara langsung.</p>
  </div>
  <div class="s3actions">
    <a class="s3btn" href="https://human-atlas-sage.vercel.app/" target="_blank" rel="noopener">Buka Anatomi 3D Layar Penuh ↗</a>
    <button class="s3btn alt" type="button" id="s3reload">Muat Ulang Viewer 3D ↻</button>
    <a class="s3btn alt" href="#atlas">Kembali ke Pencarian Trigger Point ↓</a>
  </div>
  <iframe title="Human Atlas 3D Anatomy Explorer" src="https://human-atlas-sage.vercel.app/" loading="lazy" allow="fullscreen; xr-spatial-tracking" referrerpolicy="strict-origin-when-cross-origin"></iframe>
  <div id="s3bridge" class="s3note"><b>Koneksi otot:</b> Menunggu pilihan struktur dari viewer 3D. Jika nama otot tidak terkirim oleh viewer, gunakan pencarian atlas di bawah ini.</div><div class="s3note"><b>Catatan:</b> Viewer 3D memerlukan koneksi internet dan dukungan WebGL. Pada HP, jika model berubah menjadi bidang hitam atau tidak muncul: tekan “Muat Ulang Viewer 3D”; jika masih bermasalah, tekan “Buka Anatomi 3D Layar Penuh” agar viewer berjalan langsung di tab tersendiri. Tutup tab lain yang berat dan gunakan Chrome versi terbaru. Model referensi BodyParts3D menggambarkan anatomi referensi laki-laki dewasa; bukan representasi semua variasi tubuh.</div>
</section>

<header><div class="headrow"><div><div class="brand">SATRIA RECOVERY INDONESIA</div><h1>Trigger Point Atlas</h1></div><span class="tag">EDUKASI ANATOMI</span></div></header>
<a id="atlas"></a><main>
  <section class="intro"><h2>Pencari Lokasi Nyeri</h2><p>Pilih area tubuh yang terasa nyeri. Lihat daftar otot terkait, lalu pilih otot untuk membuka gambaran titik pemicu dan area nyeri alih.</p></section>
  <div class="tabs"><button class="tab active" id="frontTab" onclick="setView('front')">Depan</button><button class="tab" id="backTab" onclick="setView('back')">Belakang</button></div>
  <section class="layout">
    <div class="panel bodypanel">
      <div class="panelhead"><h3>Peta tubuh interaktif</h3><span class="hint">Ketuk area tubuh</span></div>
      <div class="bodywrap">
        <div class="bodylabels"><span id="viewLabel">Tampak depan</span></div>
        <svg class="body-svg" viewBox="0 0 360 590" role="img" aria-label="Ilustrasi tubuh manusia dengan area yang dapat dipilih">
          <!-- head and torso -->
          <ellipse class="skeleton" cx="180" cy="43" rx="29" ry="36"/>
          <path class="muscle light" d="M151 82 Q180 70 209 82 L230 112 Q217 143 218 194 L213 286 Q180 306 147 286 L142 194 Q143 143 130 112Z"/>
          <path class="muscle" d="M132 103 Q108 91 96 115 L78 205 Q74 225 88 231 Q101 235 108 215 L137 145Z"/>
          <path class="muscle" d="M228 103 Q252 91 264 115 L282 205 Q286 225 272 231 Q259 235 252 215 L223 145Z"/>
          <path class="muscle light" d="M145 286 Q180 302 215 286 L226 370 Q220 390 204 391 L181 386 L156 391 Q140 390 134 370Z"/>
          <path class="muscle" d="M145 385 Q164 382 177 392 L170 494 Q164 514 151 512 Q139 510 140 491Z"/>
          <path class="muscle" d="M183 392 Q196 382 215 385 L220 491 Q221 510 209 512 Q196 514 190 494Z"/>
          <path class="muscle light" d="M140 507 Q155 513 169 504 L166 555 L145 555Z"/>
          <path class="muscle light" d="M191 504 Q205 513 220 507 L215 555 L194 555Z"/>
          <path class="skeleton" d="M145 552 L169 552 L174 570 L145 574Z M191 552 L215 552 L215 574 L186 570Z"/>
          <path class="muscle" d="M87 228 Q99 233 108 218 L116 299 Q112 315 102 315 Q91 314 91 299Z M273 228 Q261 233 252 218 L244 299 Q248 315 258 315 Q269 314 269 299Z"/>
          <g id="frontZones">
            <ellipse class="zone" data-region="Kepala" cx="180" cy="43" rx="31" ry="38"/>
            <path class="zone" data-region="Leher" d="M157 75 L203 75 L211 106 L149 106Z"/>
            <path class="zone" data-region="Bahu" d="M129 100 Q105 88 91 112 L110 157 L145 130Z M231 100 Q255 88 269 112 L250 157 L215 130Z"/>
            <path class="zone" data-region="Dada" d="M132 117 L228 117 L222 194 L138 194Z"/>
            <path class="zone" data-region="Perut" d="M140 197 L220 197 L216 286 L144 286Z"/>
            <path class="zone" data-region="Lengan atas" d="M91 151 L111 157 L105 220 L86 229 L77 203Z M269 151 L249 157 L255 220 L274 229 L283 203Z"/>
            <path class="zone" data-region="Lengan bawah" d="M88 231 L108 226 L116 299 L93 309Z M272 231 L252 226 L244 299 L267 309Z"/>
            <path class="zone" data-region="Pinggul" d="M136 286 L224 286 L229 365 L131 365Z"/>
            <path class="zone" data-region="Paha" d="M137 365 L177 373 L170 493 L140 495Z M183 373 L223 365 L220 495 L190 493Z"/>
            <path class="zone" data-region="Lutut" d="M140 490 L171 490 L169 520 L140 520Z M189 490 L220 490 L220 520 L191 520Z"/>
            <path class="zone" data-region="Betis" d="M140 518 L169 518 L166 555 L145 555Z M191 518 L220 518 L215 555 L194 555Z"/>
            <path class="zone" data-region="Kaki" d="M142 552 L174 552 L174 575 L142 578Z M186 552 L216 552 L216 578 L186 575Z"/>
          </g>
          <g id="backZones" style="display:none">
            <path class="zone" data-region="Kepala" d="M150 13 Q180 -2 210 13 L209 70 Q180 88 151 70Z"/>
            <path class="zone" data-region="Leher" d="M157 75 L203 75 L211 106 L149 106Z"/>
            <path class="zone" data-region="Bahu" d="M129 100 Q105 88 91 112 L110 157 L145 130Z M231 100 Q255 88 269 112 L250 157 L215 130Z"/>
            <path class="zone" data-region="Punggung atas" d="M132 117 L228 117 L222 194 L138 194Z"/>
            <path class="zone" data-region="Punggung tengah" d="M138 194 L222 194 L220 250 L140 250Z"/>
            <path class="zone" data-region="Pinggang" d="M140 250 L220 250 L216 286 L144 286Z"/>
            <path class="zone" data-region="Pinggul" d="M136 286 L224 286 L229 365 L131 365Z"/>
            <path class="zone" data-region="Lengan atas" d="M91 151 L111 157 L105 220 L86 229 L77 203Z M269 151 L249 157 L255 220 L274 229 L283 203Z"/>
            <path class="zone" data-region="Lengan bawah" d="M88 231 L108 226 L116 299 L93 309Z M272 231 L252 226 L244 299 L267 309Z"/>
            <path class="zone" data-region="Paha" d="M137 365 L177 373 L170 493 L140 495Z M183 373 L223 365 L220 495 L190 493Z"/>
            <path class="zone" data-region="Lutut" d="M140 490 L171 490 L169 520 L140 520Z M189 490 L220 490 L220 520 L191 520Z"/>
            <path class="zone" data-region="Betis" d="M140 518 L169 518 L166 555 L145 555Z M191 518 L220 518 L215 555 L194 555Z"/>
            <path class="zone" data-region="Kaki" d="M142 552 L174 552 L174 575 L142 578Z M186 552 L216 552 L216 578 L186 575Z"/>
          </g>
        </svg>
        <div class="legend"><span><i class="dot"></i>Area tubuh</span><span><i class="dot red"></i>Area terpilih</span></div>
      </div>
    </div>
    <div class="panel">
      <div class="panelhead"><h3>Hasil pencarian</h3><span class="hint">Pilih otot</span></div>
      <div class="results">
        <input class="search" id="search" placeholder="Cari nama otot atau area..." oninput="renderMuscles()">
        <div class="regiontitle" id="regionTitle">Pilih area tubuh</div>
        <p class="sub" id="regionDesc">Ketuk salah satu bagian tubuh pada ilustrasi untuk melihat otot yang berkaitan.</p>
        <div class="musclelist" id="muscleList"><div class="empty">Belum ada area yang dipilih.</div></div>
        <div class="detail" id="detail"></div>
        <div class="notice"><b>Catatan akurasi:</b> Ilustrasi titik pada prototipe ini masih bersifat skematis dan belum menunjukkan koordinat trigger point anatomis yang tervalidasi. Jangan gunakan sebagai dasar diagnosis atau penentuan terapi tanpa pemeriksaan langsung.</div><div class="notice">Materi ini merupakan alat bantu pembelajaran dan pemetaan keluhan, bukan alat diagnosis. Pola nyeri dapat berbeda pada setiap orang. Hindari tekanan langsung pada area yang mengalami cedera akut atau tanda bahaya.</div>
      </div>
    </div>
  </section>
</main>
<footer>SATRIA TRIGGER POINT ATLAS · Media pembelajaran anatomi dan titik pemicu<br>Data dan ilustrasi awal merupakan prototipe. Peta titik pemicu presisi dan model anatomi 3D interaktif belum diintegrasikan.</footer>
<script>
const data = {
 "Bahu":[
  {n:"Trapezius (otot trapesium)",p:"Nyeri dapat terasa di leher, puncak bahu, dan sekitar tulang belikat.",t:"Titik pemicu pada serabut atas, tengah, atau bawah sesuai area keluhan.",r:"Area leher samping dan bahu atas",side:"back"},
  {n:"Deltoid (otot bahu)",p:"Keluhan dapat terasa di sisi bahu dan lengan atas.",t:"Area pemicu berada pada bagian depan, tengah, atau belakang otot bahu.",r:"Sisi bahu dan lengan atas",side:"front"},
  {n:"Supraspinatus",p:"Dapat berkaitan dengan nyeri pada sisi luar bahu dan kesulitan mengangkat lengan.",t:"Area pemicu berada di bagian atas tulang belikat.",r:"Sisi luar bahu dan lengan atas",side:"back"}
 ],
 "Leher":[
  {n:"Sternocleidomastoid",p:"Dapat menimbulkan keluhan di sekitar kepala, wajah, atau bagian depan leher.",t:"Titik pemicu berada di sepanjang otot sisi depan leher.",r:"Kepala, sekitar mata, dan wajah",side:"front"},
  {n:"Levator scapulae",p:"Sering dikaitkan dengan rasa kaku di sisi belakang leher dan sudut atas tulang belikat.",t:"Area pemicu berada di sisi belakang leher menuju sudut tulang belikat.",r:"Leher belakang dan sudut belikat",side:"back"},
  {n:"Splenius capitis",p:"Dapat berkaitan dengan keluhan di belakang kepala dan leher bagian atas.",t:"Area pemicu berada pada otot belakang leher.",r:"Belakang kepala dan leher",side:"back"}
 ],
 "Punggung atas":[
  {n:"Rhomboid major/minor",p:"Keluhan dapat terasa di antara tulang belakang dan tulang belikat.",t:"Titik pemicu berada di antara tulang belakang dan tepi dalam belikat.",r:"Area di antara tulang belikat",side:"back"},
  {n:"Trapezius tengah",p:"Dapat berkaitan dengan rasa pegal di punggung atas.",t:"Area pemicu berada pada serabut tengah di antara leher dan belikat.",r:"Punggung atas",side:"back"}
 ],
 "Punggung tengah":[
  {n:"Latissimus dorsi",p:"Keluhan dapat terasa di sisi punggung, sekitar tulang belikat, atau lengan atas.",t:"Area pemicu berada pada sisi punggung bagian lebar.",r:"Sisi punggung dan area belikat",side:"back"},
  {n:"Erector spinae",p:"Keluhan dapat terasa di sepanjang sisi tulang belakang.",t:"Area pemicu berada di jalur otot penegak tulang belakang.",r:"Punggung sepanjang tulang belakang",side:"back"}
 ],
 "Pinggang":[
  {n:"Quadratus lumborum",p:"Dapat berkaitan dengan keluhan pinggang satu sisi dan area sekitar panggul.",t:"Area pemicu berada di antara tulang rusuk bawah dan puncak panggul.",r:"Pinggang, panggul, dan sekitar bokong",side:"back"},
  {n:"Multifidus",p:"Otot dalam di sekitar ruas tulang belakang yang membantu kestabilan.",t:"Area otot berada dekat ruas tulang belakang.",r:"Area pinggang setempat",side:"back"}
 ],
 "Lengan atas":[
  {n:"Biceps brachii",p:"Keluhan dapat terasa di bagian depan lengan atas dan sekitar siku.",t:"Area pemicu berada pada bagian depan lengan atas.",r:"Depan lengan atas dan siku",side:"front"},
  {n:"Triceps brachii",p:"Keluhan dapat terasa di belakang lengan atas dan sekitar siku.",t:"Area pemicu berada pada bagian belakang lengan atas.",r:"Belakang lengan atas dan siku",side:"back"}
 ],
 "Lengan bawah":[
  {n:"Brachioradialis",p:"Dapat berkaitan dengan nyeri sekitar sisi luar siku dan sisi ibu jari pergelangan tangan.",t:"Area pemicu berada pada sisi luar lengan bawah.",r:"Sisi luar siku hingga pergelangan tangan",side:"front"},
  {n:"Extensor carpi radialis longus",p:"Dapat berkaitan dengan keluhan sisi luar siku dan punggung pergelangan tangan.",t:"Area pemicu berada di bagian luar-belakang lengan bawah.",r:"Siku luar dan punggung pergelangan tangan",side:"back"},
  {n:"Flexor carpi radialis",p:"Otot yang membantu gerak menekuk pergelangan tangan.",t:"Area pemicu berada pada sisi depan lengan bawah.",r:"Telapak pergelangan tangan",side:"front"}
 ],
 "Dada":[
  {n:"Pectoralis major",p:"Dapat berkaitan dengan rasa tidak nyaman di dada depan, bahu depan, atau lengan atas.",t:"Area pemicu berada pada otot dada bagian depan.",r:"Dada depan, bahu depan, dan lengan atas",side:"front"},
  {n:"Pectoralis minor",p:"Dapat berkaitan dengan keluhan di bagian depan bahu dan dada atas.",t:"Area pemicu berada lebih dalam di bawah otot dada besar.",r:"Depan bahu dan dada atas",side:"front"}
 ],
 "Perut":[
  {n:"Rectus abdominis",p:"Otot memanjang di bagian depan perut.",t:"Area pemicu dapat berada di sepanjang sisi otot perut depan.",r:"Area perut setempat",side:"front"},
  {n:"Obliquus externus abdominis",p:"Otot sisi perut yang membantu gerak memutar dan menekuk badan.",t:"Area pemicu berada di sisi luar perut.",r:"Sisi perut dan pinggang",side:"front"}
 ],
 "Pinggul":[
  {n:"Gluteus medius",p:"Dapat berkaitan dengan keluhan sisi luar pinggul dan paha.",t:"Area pemicu berada di sisi luar panggul.",r:"Sisi pinggul dan paha luar",side:"back"},
  {n:"Gluteus minimus",p:"Dapat berkaitan dengan nyeri yang menjalar ke sisi luar paha.",t:"Area pemicu berada lebih dalam pada sisi luar panggul.",r:"Pinggul dan sisi luar paha",side:"back"},
  {n:"Piriformis",p:"Dapat berkaitan dengan keluhan di area bokong; gejala menjalar perlu dinilai lebih lanjut.",t:"Area pemicu berada di bagian dalam area bokong.",r:"Bokong dan paha belakang",side:"back"}
 ],
 "Paha":[
  {n:"Rectus femoris",p:"Otot bagian depan paha yang membantu meluruskan lutut.",t:"Area pemicu berada pada bagian tengah depan paha.",r:"Paha depan dan sekitar lutut",side:"front"},
  {n:"Vastus lateralis",p:"Otot besar di sisi luar paha.",t:"Area pemicu berada di sisi luar paha.",r:"Paha luar dan sekitar lutut",side:"front"},
  {n:"Hamstring",p:"Kelompok otot di bagian belakang paha.",t:"Area pemicu berada di bagian belakang paha.",r:"Paha belakang",side:"back"}
 ],
 "Lutut":[
  {n:"Vastus medialis",p:"Bagian otot paha depan dekat sisi dalam lutut.",t:"Area pemicu berada di bagian dalam atas tempurung lutut.",r:"Sekitar sisi dalam lutut",side:"front"},
  {n:"Popliteus",p:"Otot kecil di bagian belakang lutut.",t:"Area otot berada di belakang sendi lutut.",r:"Belakang lutut",side:"back"}
 ],
 "Betis":[
  {n:"Gastrocnemius",p:"Otot betis utama yang membantu gerak berjinjit.",t:"Area pemicu dapat berada pada bagian dalam atau luar betis.",r:"Betis dan sekitar tumit",side:"back"},
  {n:"Soleus",p:"Otot betis yang berada lebih dalam di bawah gastrocnemius.",t:"Area pemicu berada pada bagian bawah-belakang betis.",r:"Betis bawah dan sekitar tumit",side:"back"}
 ],
 "Kaki":[
  {n:"Tibialis anterior",p:"Otot depan tulang kering yang membantu mengangkat telapak kaki.",t:"Area pemicu berada di sisi depan-luar tulang kering.",r:"Depan pergelangan dan punggung kaki",side:"front"},
  {n:"Peroneus longus",p:"Otot sisi luar tungkai yang membantu kestabilan kaki.",t:"Area pemicu berada pada sisi luar tungkai bawah.",r:"Sisi luar pergelangan dan kaki",side:"front"}
 ],
 "Kepala":[
  {n:"Temporalis",p:"Otot di sisi kepala yang membantu proses mengunyah.",t:"Area pemicu berada di pelipis.",r:"Pelipis dan sekitar kepala",side:"front"},
  {n:"Masseter",p:"Otot pengunyah pada sisi rahang.",t:"Area pemicu berada pada sisi rahang.",r:"Rahang, gigi, dan area sekitar wajah",side:"front"}
 ]
};
let selectedRegion="", selectedMuscle=null, view="front";
function setView(v){view=v;document.getElementById('frontTab').classList.toggle('active',v==='front');document.getElementById('backTab').classList.toggle('active',v==='back');document.getElementById('viewLabel').textContent=v==='front'?'Tampak depan':'Tampak belakang';document.getElementById('frontZones').style.display=v==='front'?'':'none';document.getElementById('backZones').style.display=v==='back'?'':'none';document.querySelectorAll('.zone').forEach(z=>z.classList.toggle('selected',z.dataset.region===selectedRegion));}
document.querySelectorAll('.zone').forEach(z=>z.addEventListener('click',()=>selectRegion(z.dataset.region)));
function selectRegion(r){selectedRegion=r;selectedMuscle=null;document.querySelectorAll('.zone').forEach(z=>z.classList.toggle('selected',z.dataset.region===r));document.getElementById('regionTitle').textContent=r;document.getElementById('regionDesc').textContent=(data[r]||[]).length+' contoh otot terkait area ini. Pilih nama otot untuk melihat ilustrasi titik pemicu.';document.getElementById('detail').classList.remove('show');renderMuscles();if(innerWidth<760)document.querySelector('.results').scrollIntoView({behavior:'smooth',block:'start'});}
function renderMuscles(){const q=document.getElementById('search').value.toLowerCase();const list=document.getElementById('muscleList');let items=selectedRegion?(data[selectedRegion]||[]):Object.entries(data).flatMap(([r,arr])=>arr.map(m=>({...m,region:r})));items=items.filter(m=>(m.n+' '+(m.region||selectedRegion)).toLowerCase().includes(q));list.innerHTML='';if(!items.length){list.innerHTML='<div class="empty">Tidak ditemukan. Coba kata kunci lain.</div>';return;}items.forEach((m,i)=>{const b=document.createElement('button');b.className='musclebtn'+(selectedMuscle&&selectedMuscle.n===m.n?' active':'');b.innerHTML='<span class="thumb">✦</span><span><b>'+m.n+'</b><small>'+(m.region||selectedRegion)+' · '+m.r+'</small></span>';b.onclick=()=>showDetail(m);list.appendChild(b);});}
function showDetail(m){selectedMuscle=m;document.querySelectorAll('.musclebtn').forEach(b=>b.classList.toggle('active',b.textContent.includes(m.n)));const d=document.getElementById('detail');d.classList.add('show');d.innerHTML=\`<h4>\${m.n}</h4><span class="pill">Otot terkait: \${m.region||selectedRegion}</span><span class="pill">Titik pemicu</span><p><b>Gambaran keluhan:</b> \${m.p}</p><div class="diagram"><svg viewBox="0 0 320 190" aria-label="Ilustrasi skematis titik pemicu dan area nyeri alih"><path d="M115 18 Q160 0 205 18 L224 55 L215 165 Q160 184 105 165 L96 55Z" fill="#f1dfe0" stroke="#a7b0b9" stroke-width="2"/><path d="M145 30 Q160 18 175 30 L190 145 Q160 160 130 145Z" fill="#b51f2a" opacity=".85"/><ellipse class="referred" cx="205" cy="77" rx="34" ry="23"/><circle class="trigger" cx="157" cy="76" r="10"/><circle class="trigger" cx="167" cy="108" r="6"/><path d="M167 76 L238 52" stroke="#b51f2a" stroke-width="2"/><text x="241" y="49" font-size="10" fill="#8f1420" font-weight="bold">Titik pemicu</text><path d="M205 90 L246 126" stroke="#bd303a" stroke-dasharray="3 3" stroke-width="1.5"/><text x="245" y="139" font-size="10" fill="#8f1420">Area nyeri alih</text></svg><div class="hint">Ilustrasi skematis untuk menunjukkan konsep, bukan peta anatomi presisi.</div></div><p><b>Area titik pemicu:</b> \${m.t}</p><p><b>Gambaran nyeri alih:</b> \${m.r}.</p><p><b>Catatan pembelajaran:</b> Kecocokan lokasi nyeri tidak membuktikan bahwa otot ini penyebab keluhan. Lakukan penilaian menyeluruh.</p>\`;d.scrollIntoView({behavior:'smooth',block:'nearest'});}
</script>

<script>
(function(){
 const frame=document.querySelector('#satria3d iframe');
 const status=document.getElementById('s3bridge');
 const norm=s=>String(s||'').toLowerCase().normalize('NFD').replace(/[\\u0300-\\u036f]/g,'').replace(/[^a-z0-9]+/g,' ').trim();
 function collect(v,out,depth){
   if(depth>5||v==null)return;
   if(typeof v==='string'){out.push(v);return;}
   if(typeof v==='number'||typeof v==='boolean')return;
   if(Array.isArray(v)){v.slice(0,40).forEach(x=>collect(x,out,depth+1));return;}
   if(typeof v==='object'){
     Object.entries(v).slice(0,60).forEach(([k,x])=>{ if(/name|label|title|concept|structure|muscle|anatom/i.test(k))collect(x,out,depth+1); });
   }
 }
 function locateMuscle(names){
   if(typeof data==='undefined')return null;
   const all=Object.entries(data).flatMap(([region,arr])=>arr.map(m=>({...m,region})));
   for(const raw of names){
     const n=norm(raw);
     if(!n||n.length<4)continue;
     let hit=all.find(m=>norm(m.n)===n);
     if(!hit)hit=all.find(m=>n.includes(norm(m.n))||norm(m.n).includes(n));
     if(hit)return hit;
   }
   return null;
 }
 window.addEventListener('message',function(ev){
   if(!frame||ev.source!==frame.contentWindow)return;
   const values=[];collect(ev.data,values,0);
   const hit=locateMuscle(values);
   if(hit){
     if(hit.region!==selectedRegion)selectRegion(hit.region);
     showDetail(hit);
     status.innerHTML='<b>Otot terpilih:</b> '+hit.n+' — detail SATRIA dibuka dari pesan viewer.';
   } else if(values.length){
     status.innerHTML='<b>Viewer mengirim pilihan:</b> '+String(values[0]).slice(0,120)+'. Nama ini belum cocok dengan katalog SATRIA; cari nama otot di kolom pencarian.';
   }
 });
 // Make search field available as a fallback when a viewer selection has a different naming convention.
 const search=document.getElementById('search');
 if(search){
   search.addEventListener('input',()=>{
     if(search.value.trim()) document.getElementById('atlas').scrollIntoView({behavior:'smooth',block:'start'});
   });
 }
const reload=document.getElementById('s3reload');
 if(reload&&frame){
   reload.addEventListener('click',()=>{
     status.innerHTML='<b>Status viewer:</b> Memuat ulang anatomi 3D…';
     const current=frame.src;
     frame.src='about:blank';
     setTimeout(()=>{frame.src=current;},180);
   });
 }
})();
</script>
</body>
</html>`;

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    if (url.pathname === "/favicon.ico") return new Response(null, { status: 204 });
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
