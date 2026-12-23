"use strict";
{
const $ = id => document.getElementById(id);
const quieto = matchMedia("(prefers-reduced-motion: reduce)").matches;
const T = TEXTOS;
const COL = ["#c2124f", "#fb7a33", "#7a2fa0", "#0c7350", "#1f7fd1", "#2b2a86", "#e8372c", "#118d92"];
const cerca = el => el.scrollIntoView({ block: "nearest", behavior: quieto ? "auto" : "smooth" });
const foto = n => `fotos/${n}.webp`;
const di = (el, texto) => { el.textContent = texto; el.classList.remove("aparece"); void el.offsetWidth; el.classList.add("aparece"); };
const wa = msj => `https://wa.me/${T.whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(msj)}`;

document.querySelectorAll("[data-ella]").forEach(e => e.textContent = T.ella);
document.querySelectorAll("[data-yo]").forEach(e => e.textContent = T.yo);
document.querySelectorAll("img[alt*=Yismeth]").forEach(e => e.alt = e.alt.replace("Yismeth", T.ella));
document.title = "Para " + T.ella;

/* ---------- Pinturas del retablo ---------- */
const gira = (n, f) => Array.from({ length: n }, (_, i) => f(i * 360 / n)).join("");
const florSimbolo = (id, a, b, c) => `<symbol id="${id}" viewBox="-50 -50 100 100">
  ${gira(8, g => `<path transform="rotate(${g})" fill="${a}" d="M0 0C-22-14-20-46 0-48 20-46 22-14 0 0Z"/>`)}
  ${gira(8, g => `<path transform="rotate(${g})" stroke="#fff" stroke-width="2.4" stroke-linecap="round" d="M-7-41-4-30M0-43V-30M7-41 4-30"/>`)}
  ${gira(8, g => `<path transform="rotate(${g + 22.5})" fill="${b}" d="M0 0C-12-8-11-27 0-28 11-27 12-8 0 0Z"/>`)}
  <circle r="11" fill="${c}"/>${gira(8, g => `<circle transform="rotate(${g})" cy="-14" r="2.2" fill="#fff"/>`)}<circle r="4.5" fill="${a}"/></symbol>`;
const CORAZON = "M0 90C-60 45-100 10-100-35-100-75-70-95-45-95-20-95-5-80 0-62 5-80 20-95 45-95 70-95 100-75 100-35 100 10 60 45 0 90Z";
$("pinturas").innerHTML = `<defs>
  ${florSimbolo("f-roja", "#e8372c", "#ffc21a", "#c2124f")}
  ${florSimbolo("f-violeta", "#7a2fa0", "#ff8fb1", "#ffc21a")}
  ${florSimbolo("f-azul", "#1f7fd1", "#a9f0ea", "#fb7a33")}
  ${florSimbolo("f-amarilla", "#ffc21a", "#fb7a33", "#7a2fa0")}
  <symbol id="hoja" viewBox="0 0 60 30"><path fill="#0c7350" d="M0 15C14-4 44-4 60 15 44 34 14 34 0 15Z"/><path fill="none" stroke="#bff0c8" stroke-width="2.2" stroke-linecap="round" d="M6 15H52M18 15l7-7M30 15l7-7M18 15l7 7M30 15l7 7"/></symbol>
  <symbol id="picaflor" viewBox="0 0 120 90"><path fill="none" stroke="#2b0a2e" stroke-width="3" stroke-linecap="round" d="M88 42 118 34"/><path fill="#118d92" d="M92 40C90 26 72 26 66 38 54 52 30 58 4 82 34 78 62 78 78 60 88 54 93 48 92 40Z"/><path fill="#7a2fa0" d="M62 44C50 30 34 12 26 2 52 8 74 22 76 44Z"/><path fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" d="M40 14 60 34M50 14 66 32"/><path fill="#e8372c" d="M90 46C82 54 74 52 72 46Z"/><circle cx="83" cy="37" r="2.8" fill="#fff"/></symbol>
</defs>`;
const usa = (id, x, y, t) => `<use href="#${id}" x="${x - t / 2}" y="${y - t / 2}" width="${t}" height="${t}"/>`;
const hoja = (x, y, g, e = 1) => `<use href="#hoja" width="60" height="30" transform="translate(${x} ${y}) rotate(${g}) scale(${e}) translate(0 -15)"/>`;
const puntos = c => Array.from({ length: 23 }, (_, i) => `<circle cx="12" cy="${14 + i * 24}" r="4" fill="${c}"/>`).join("") + Array.from({ length: 8 }, (_, i) => `<circle cx="${34 + i * 24}" cy="12" r="4" fill="${c}"/><circle cx="${34 + i * 24}" cy="543" r="4" fill="${c}"/>`).join("");
const puerta = (fondo, borde, punto, tallo) => `<path fill="${borde}" d="M0 0h200v555H0z"/><path fill="${fondo}" d="M24 24h172v507H24z"/>${puntos(punto)}
  <path fill="none" stroke="${tallo}" stroke-width="5" stroke-linecap="round" d="M110 520C70 470 150 430 112 372 70 310 150 250 108 190 90 160 100 120 112 90M112 372C80 360 60 350 52 322M108 190C140 180 160 170 168 142"/>`;
document.querySelectorAll(".cara").forEach(s => s.innerHTML = puerta("#f8f9ff", "#c2124f", "#ffc21a", "#0c7350") +
  hoja(100, 480, 200, .95) + hoja(118, 450, -20, .95) + hoja(94, 300, 190, .9) + hoja(122, 262, -25, .9) + hoja(98, 150, 205, .8) +
  usa("f-violeta", 112, 392, 104) + usa("f-roja", 108, 216, 118) + usa("f-azul", 110, 86, 92) + usa("f-amarilla", 56, 318, 46) + usa("f-violeta", 166, 140, 44) +
  usa("f-roja", 62, 498, 42) + usa("f-amarilla", 158, 494, 52) + `<use href="#picaflor" x="34" y="118" width="62" height="47"/>`);
document.querySelectorAll(".dorso").forEach(s => s.innerHTML = puerta("#2cc3c4", "#ffc21a", "#c2124f", "#0c7350") +
  hoja(100, 470, 200) + hoja(118, 430, -20) + hoja(94, 270, 190) + hoja(122, 240, -25) + usa("f-roja", 110, 380, 118) + usa("f-amarilla", 108, 196, 112) + usa("f-violeta", 110, 82, 80));
$("copete").innerHTML = `<path fill="#ffc21a" d="M0 104V62C40 62 46 34 84 34 104 34 112 44 124 44 146 44 154 4 200 4s54 40 76 40c12 0 20-10 40-10 38 0 44 28 84 28v42Z"/>
  <path fill="none" stroke="#c2124f" stroke-width="5" d="M8 97V68C46 66 52 41 84 41 102 41 110 51 126 51 152 51 160 11 200 11s48 40 74 40c16 0 24-10 42-10 32 0 38 25 76 27v29Z"/>` + usa("f-roja", 200, 33, 38);
$("guirnalda").innerHTML = hoja(20, 60, -30) + hoja(120, 60, -35) + hoja(150, 62, 210) + hoja(250, 62, 215) + hoja(230, 58, -30) + usa("f-roja", 32, 52, 62) + usa("f-amarilla", 86, 64, 46) + usa("f-violeta", 150, 58, 60) + usa("f-azul", 212, 64, 46) + usa("f-roja", 268, 52, 62);

/* ---------- Flores que saltan al tocar ---------- */
const lienzoP = $("petalos"), px = lienzoP.getContext("2d");
let flores = [], corriendo = false;
function medida() { const d = Math.min(devicePixelRatio || 1, 2); lienzoP.width = innerWidth * d; lienzoP.height = innerHeight * d; px.setTransform(d, 0, 0, d, 0, 0); }
medida(); addEventListener("resize", medida);
function suelta(x, y, n, fuerza = 6) {
  if (quieto) return;
  for (let i = 0; i < n; i++) { const a = Math.random() * 6.283, v = fuerza * (.35 + Math.random() * .65);
    flores.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - fuerza * .45, r: 5 + Math.random() * 8, g: a, w: (Math.random() - .5) * .2, c: COL[Math.random() * COL.length | 0], n: Math.random() < .3, t: 1 }); }
  if (!corriendo) { corriendo = true; requestAnimationFrame(cuadro); }
}
function lluvia() { for (let i = 0; i < 7; i++) setTimeout(() => suelta(innerWidth * Math.random(), innerHeight * (.15 + Math.random() * .4), 26, 11), i * 260); }
let antesT = 0;
function cuadro(t) {
  const k = Math.min((t - antesT) / 16.7 || 1, 3); antesT = t;
  px.clearRect(0, 0, innerWidth, innerHeight);
  for (const f of flores) {
    f.vy += .16 * k; f.vx *= .985; f.x += f.vx * k; f.y += f.vy * k; f.g += f.w * k; f.t -= .009 * k;
    px.save(); px.translate(f.x, f.y); px.rotate(f.g); px.globalAlpha = Math.max(0, Math.min(1, f.t * 2)); px.fillStyle = f.c;
    if (f.n) { px.scale(f.r / 90, f.r / 90); px.fill(HEART); }
    else { for (let i = 0; i < 5; i++) { px.beginPath(); px.arc(Math.cos(i * 1.2566) * f.r * .62, Math.sin(i * 1.2566) * f.r * .62, f.r * .5, 0, 7); px.fill(); } px.fillStyle = "#fff"; px.beginPath(); px.arc(0, 0, f.r * .34, 0, 7); px.fill(); }
    px.restore();
  }
  flores = flores.filter(f => f.t > 0 && f.y < innerHeight + 40);
  if (flores.length) requestAnimationFrame(cuadro); else { corriendo = false; px.clearRect(0, 0, innerWidth, innerHeight); }
}
const HEART = new Path2D(CORAZON);
addEventListener("click", e => { if (e.clientX || e.clientY) suelta(e.clientX, e.clientY, 7, 5); });
const desde = (el, n = 16) => { const r = el.getBoundingClientRect(); suelta(r.left + r.width / 2, r.top + r.height / 2, n, 8); };

/* ---------- Música: una melodía sencilla tocada por el navegador ---------- */
let audio, salida, reloj, paso = 0, hora = 0, sonando = false;
const nota = m => 440 * 2 ** ((m - 69) / 12);
const ACORDES = [[57, 64, 69, 72], [53, 60, 65, 69], [48, 60, 64, 67], [55, 62, 67, 71]];
const MELODIA = [76, 0, 0, 74, 72, 0, 69, 0, 72, 0, 0, 69, 67, 0, 0, 0, 67, 0, 0, 72, 76, 0, 74, 0, 74, 0, 71, 0, 67, 0, 0, 0, 76, 0, 0, 79, 81, 0, 79, 0, 77, 0, 0, 76, 72, 0, 0, 0, 72, 0, 0, 74, 76, 0, 72, 0, 71, 0, 74, 0, 71, 0, 0, 0];
function pulsa(m, t, vol, dura) {
  for (const [tipo, mult, v] of [["triangle", 1, vol], ["sine", 2, vol * .35]]) {
    const o = audio.createOscillator(), g = audio.createGain(); o.type = tipo; o.frequency.value = nota(m) * mult;
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + .008); g.gain.exponentialRampToValueAtTime(.0004, t + dura);
    o.connect(g).connect(salida); o.start(t); o.stop(t + dura + .05);
  }
}
function programa() {
  while (hora < audio.currentTime + .35) {
    const ac = ACORDES[(paso >> 3) % 4];
    pulsa(ac[[0, 1, 2, 3, 2, 1, 3, 2][paso % 8]], hora, .11, 1.3);
    const m = MELODIA[paso % MELODIA.length]; if (m && paso > 15) pulsa(m, hora, .15, 1.8);
    paso++; hora += .3;
  }
}
async function musica(si) {
  if (si === sonando) return;
  if (si) {
    try {
      if (!audio) { audio = new (window.AudioContext || window.webkitAudioContext)(); salida = audio.createGain(); salida.gain.value = .55; salida.connect(audio.destination);
        const eco = audio.createDelay(1), g = audio.createGain(); eco.delayTime.value = .45; g.gain.value = .28; salida.connect(eco); eco.connect(g); g.connect(eco); g.connect(audio.destination); }
      sonando = true; await audio.resume(); hora = audio.currentTime + .08; clearInterval(reloj); reloj = setInterval(programa, 90);
    } catch { sonando = false; }
  } else { sonando = false; clearInterval(reloj); audio?.suspend(); }
  $("musica").setAttribute("aria-pressed", sonando);
}
$("musica").onclick = () => { if (!sonando) callaCancion(); musica(!sonando); };
let volver = false;
document.addEventListener("visibilitychange", () => { if (document.hidden) { volver = sonando; musica(false); } else if (volver) musica(true); });

/* ---------- Abrir el retablo ---------- */
$("abrir").onclick = () => {
  $("retablo").classList.add("abierto"); document.body.classList.remove("cerrado");
  $("abrir").disabled = true; $("musica").hidden = false; musica(true);
  setTimeout(() => { desde($("retablo"), 40); $("intro").focus({ preventScroll: true }); }, 900);
};

/* ---------- La canción (reproductor oficial de YouTube) ---------- */
$("cancionTitulo").textContent = T.cancion.titulo; $("cancionArtista").textContent = T.cancion.artista; $("cancionFrase").textContent = T.cancion.frase;
$("cancionLink").href = "https://www.youtube.com/watch?v=" + T.cancion.video;
$("ponCancion").setAttribute("aria-label", "Reproducir " + T.cancion.titulo + ", de " + T.cancion.artista);
let yt = null;
$("ponCancion").onclick = () => {
  musica(false); yt = document.createElement("iframe");
  yt.src = `https://www.youtube-nocookie.com/embed/${T.cancion.video}?autoplay=1&playsinline=1&rel=0&enablejsapi=1`;
  yt.title = T.cancion.titulo; yt.allow = "autoplay; encrypted-media; fullscreen; picture-in-picture"; yt.referrerPolicy = "strict-origin-when-cross-origin"; yt.allowFullscreen = true;
  $("disco").replaceChildren(yt);
};
const callaCancion = () => yt?.contentWindow?.postMessage('{"event":"command","func":"pauseVideo","args":""}', "*");

/* ---------- La flor ---------- */
const DOS = ["#ff8fb1", "#ffe08a", "#d9a7f0", "#8fe0b0", "#bfe3ff", "#9fa0ff", "#ffc21a", "#a9f0ea"];
$("florSvg").innerHTML = T.petalos.map((_, i) => `<g transform="rotate(${i * 360 / T.petalos.length})"><g class="petalo" role="button" tabindex="0" aria-label="Pétalo ${i + 1}" data-i="${i}" style="--c:${COL[i % 8]};--d:${DOS[i % 8]}">
  <path class="p1" d="M0-60C-86-104-84-190 0-196 84-190 86-104 0-60Z"/><path class="p2" d="M0-96C-42-116-42-168 0-172 42-168 42-116 0-96Z"/>
  <g class="p3"><circle cy="-134" r="9"/><circle cx="-52" cy="-138" r="4.5"/><circle cx="52" cy="-138" r="4.5"/><circle cx="-36" cy="-168" r="4.5"/><circle cx="36" cy="-168" r="4.5"/></g></g></g>`).join("");
const boton = (el, f) => { el.addEventListener("click", f); el.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); f(); } }); };
let finFlor = false;
const petalos = [...$("florSvg").querySelectorAll(".petalo")];
petalos.forEach((p, i) => boton(p, () => {
  const [n, frase, pos, zoom] = T.petalos[i], im = $("florFoto");
  petalos.forEach(q => q.classList.remove("ahora")); p.classList.add("ya", "ahora");
  im.src = foto(n); im.style.objectPosition = im.style.transformOrigin = pos; im.style.transform = `scale(${zoom || 1})`;
  di($("florFrase"), frase); cerca($("florFrase"));
  if (!finFlor && petalos.every(q => q.classList.contains("ya"))) { finFlor = true; setTimeout(() => { di($("florFrase"), T.petalosFin); desde($("florCaja"), 50); }, 3200); }
}));

/* ---------- El pulpito ---------- */
const estado = q => { const s = $("pulpito"); s.classList.toggle("triste", q === "triste"); s.classList.toggle("feliz", q === "feliz"); di($("pulpoTitulo"), T.pulpito[q][0]); $("pulpoTexto").textContent = T.pulpito[q][1]; };
estado("triste");
$("pulpobtn").onclick = $("volteo").onclick = () => { estado($("pulpito").classList.contains("triste") ? "feliz" : "triste"); cerca($("pulpoTexto")); };

/* ---------- Pintar el dibujo ---------- */
{
  const c = $("dibujo"), x = c.getContext("2d", { willReadFrequently: true }), caja = $("lienzo"), im = new Image();
  $("lapices").innerHTML = COL.map(k => `<i style="--c:${k}"></i>`).join("");
  const lap = [...$("lapices").children];
  let listo = false, trazo = null, usado = 0;
  im.onload = () => x.drawImage(im, 0, 0, c.width, c.height); im.src = "fotos/78-dibujo.webp";
  const punto = e => { const r = c.getBoundingClientRect(); return [(e.clientX - r.left) * c.width / r.width, (e.clientY - r.top) * c.height / r.height, c.width / r.width]; };
  const fin = () => { if (listo) return; listo = true; caja.classList.add("lista"); $("pintarTodo").hidden = true; di($("pintarFrase"), T.pinturaFin); desde(caja, 50); };
  const pinta = e => {
    if (!trazo || listo) return; const [a, b, k] = punto(e);
    x.globalCompositeOperation = "destination-out"; x.lineCap = x.lineJoin = "round"; x.lineWidth = 62 * k ** .5 * 1.1; x.beginPath(); x.moveTo(trazo[0], trazo[1]); x.lineTo(a + .1, b); x.stroke();
    usado += Math.hypot(a - trazo[0], b - trazo[1]); trazo = [a, b];
    lap.forEach((l, i) => l.classList.toggle("usa", i === (usado / 260 | 0) % lap.length));
  };
  const mide = () => { let d; try { d = x.getImageData(0, 0, c.width, c.height).data; } catch { if (usado > c.width * 7) fin(); return; } let v = 0, n = 0; for (let i = 3; i < d.length; i += 4 * 97) { n++; if (d[i] < 128) v++; } if (v / n > .52) fin(); };
  c.addEventListener("pointerdown", e => { c.setPointerCapture(e.pointerId); trazo = punto(e); pinta(e); });
  c.addEventListener("pointermove", pinta);
  for (const t of ["pointerup", "pointercancel"]) c.addEventListener(t, () => { if (!trazo) return; trazo = null; lap.forEach(l => l.classList.remove("usa")); if (!listo) mide(); });
  $("pintarTodo").onclick = fin;
}

/* ---------- La plaza ---------- */
const FOCOS = ["#ffc21a", "#5aa8ff", "#ff8fb1", "#ffc21a", "#7df0b0", "#ff9a5c", "#c9a0ff"];
T.plaza.forEach(([n, frase], i) => {
  const b = document.createElement("button"); b.type = "button"; b.className = "foco"; b.style.setProperty("--c", FOCOS[i % 7]); b.setAttribute("aria-label", "Encender foto " + (i + 1));
  const im = new Image(); im.loading = "lazy"; im.src = foto(n); im.alt = ""; const s = document.createElement("span"); s.textContent = frase; b.append(im, s);
  b.onclick = () => { b.classList.add("luz"); b.setAttribute("aria-label", frase); if (!$("luces").querySelector(".foco:not(.luz)") && !$("plazaFrase").textContent) { di($("plazaFrase"), T.plazaFin); lluvia(); } };
  $("luces").append(b);
});

/* ---------- Videos ---------- */
[["8", "9/16", "v"], ["9", "9/16", "v"], ["97", "21/9", "h"], ["94", "16/9", "h"]].forEach(([n, r, k]) => {
  const f = document.createElement("figure"); f.className = k;
  f.innerHTML = `<div class="marco" style="--r:${r}"><video preload="none" playsinline poster="videos/${n}.webp" src="videos/${n}.mp4"></video><button type="button"><svg viewBox="-50 -50 100 100" aria-hidden="true"><use href="#f-roja" x="-50" y="-50" width="100" height="100"/><circle r="22" fill="#fff"/><path fill="#c2124f" d="M-7-12 14 0-7 12Z"/></svg></button></div><figcaption></figcaption>`;
  f.querySelector("figcaption").textContent = T.videos[n];
  const v = f.querySelector("video"), b = f.querySelector("button"); b.setAttribute("aria-label", "Reproducir: " + T.videos[n]);
  b.onclick = () => { b.hidden = true; v.controls = true; v.play().catch(() => {}); };
  v.onplay = () => { musica(false); callaCancion(); b.hidden = true; document.querySelectorAll("video").forEach(o => o !== v && o.pause()); };
  v.onended = () => { v.controls = false; v.load(); b.hidden = false; };
  $("cine").append(f);
});

/* ---------- Álbum ---------- */
const MED = { 1: [554, 1200], 17: [555, 1200], 54: [1125, 1500], 77: [1500, 1125] }, ALTAS = "2 16 21 20 28 6 92 25 60 62 48".split(" ");
let vistas = 0, actual = 0;
function muestra(cuantas) {
  T.album.slice(vistas, vistas + cuantas).forEach(([n], j) => {
    const i = vistas + j, b = document.createElement("button"), im = new Image(), [w, h] = MED[n] || (ALTAS.includes(n) ? [900, 1200] : [1200, 900]);
    b.type = "button"; b.setAttribute("aria-label", "Abrir foto " + (i + 1)); im.loading = "lazy"; im.width = w; im.height = h; im.src = foto(n); im.alt = ""; b.append(im);
    b.onclick = () => { ver(i); $("visor").showModal(); }; $("muro").append(b);
  });
  vistas = Math.min(T.album.length, vistas + cuantas); $("masFotos").hidden = vistas >= T.album.length;
}
muestra(16);
$("masFotos").onclick = () => muestra(99);
function ver(i) { actual = (i + T.album.length) % T.album.length; const [n, frase] = T.album[actual]; $("visorFoto").src = foto(n); $("visorFoto").alt = "Foto de " + T.ella; di($("visorFrase"), frase); }
$("antes").onclick = () => ver(actual - 1); $("sigue").onclick = () => ver(actual + 1); $("cerrar").onclick = () => $("visor").close();
$("visor").addEventListener("keydown", e => { if (e.key === "ArrowLeft") ver(actual - 1); if (e.key === "ArrowRight") ver(actual + 1); });
$("visor").addEventListener("click", e => { if (e.target === $("visor")) $("visor").close(); });
let toqueX = null;
$("visorFoto").addEventListener("touchstart", e => toqueX = e.touches[0].clientX, { passive: true });
$("visorFoto").addEventListener("touchend", e => { const d = e.changedTouches[0].clientX - toqueX; if (Math.abs(d) > 45) ver(actual + (d < 0 ? 1 : -1)); });

/* ---------- Corazón de cerámica ---------- */
{
  const C = [5, -5], G = [
    [C, [-9, -34], [2, -52], [0, -120]], [C, [-38, -24], [-60, -6], [-125, -22]], [C, [-14, 24], [-30, 36], [-60, 120]],
    [C, [28, 28], [44, 26], [92, 110]], [C, [38, -26], [62, -12], [125, -40]]];
  const E = [[[-125, -120]], [[-125, 120]], [], [[125, 110]], [[125, -120]]];
  const lejos = [[-20, -18, -11], [-24, 14, 9], [-2, 30, -7], [25, 14, 10], [20, -20, 8]];
  const pinturaC = `<path d="${CORAZON}" fill="#c9472b"/><path d="${CORAZON}" fill="none" stroke="#fff" stroke-width="3" stroke-dasharray="1 9" stroke-linecap="round" transform="scale(.88) translate(0 -1)"/>` +
    hoja(-8, 40, 235, .7) + hoja(8, 40, -55, .7) + hoja(-26, -40, 200, .55) + hoja(26, -40, -20, .55) + usa("f-amarilla", 0, 0, 74) + usa("f-azul", -56, -48, 50) + usa("f-violeta", 56, -48, 50) + usa("f-amarilla", 0, 58, 30);
  const svg = $("corazon");
  const poli = i => [...G[i], ...E[i], ...[...G[(i + 1) % 5]].reverse()].map(p => p.join()).join(" ");
  svg.innerHTML = `<defs><clipPath id="todo"><path d="${CORAZON}"/></clipPath>${G.map((_, i) => `<clipPath id="pz${i}"><polygon points="${poli(i)}"/></clipPath>`).join("")}</defs><g id="corazonG">` +
    G.map((_, i) => `<g class="pieza" role="button" tabindex="0" aria-label="Pedacito ${i + 1}" style="transform:translate(${lejos[i][0]}px,${lejos[i][1]}px) rotate(${lejos[i][2]}deg)"><g clip-path="url(#todo)"><g clip-path="url(#pz${i})">${pinturaC}<polygon class="junta" points="${poli(i)}"/></g></g></g>`).join("") + "</g>";
  let unidas = 0;
  svg.querySelectorAll(".pieza").forEach(p => boton(p, () => {
    if (p.classList.contains("unida")) return; p.classList.add("unida"); p.setAttribute("aria-disabled", "true");
    const li = document.createElement("li"); li.className = "aparece"; li.innerHTML = `<svg viewBox="-50 -50 100 100" aria-hidden="true"><use href="#f-roja" x="-50" y="-50" width="100" height="100"/></svg>`; li.append(T.perdon[unidas]); $("disculpas").append(li); cerca(li);
    if (++unidas === 5) { $("perdonGuia").textContent = "Gracias por juntarlo conmigo."; setTimeout(() => { di($("perdonFrase"), T.perdonFin); cerca($("perdonFrase")); $("corazonG").classList.add("entero"); desde(svg, 40); }, 1100); }
  }));
}

/* ---------- Carta sincera ---------- */
$("sobre").onclick = () => { $("sobre").hidden = true; $("cartaSincera").hidden = false; $("cartaSincera").focus({ preventScroll: true }); };
T.sinceridad.forEach(([b, resp, msj]) => {
  const x = document.createElement("button"); x.type = "button"; x.textContent = b; x.setAttribute("aria-pressed", "false");
  x.onclick = () => {
    $("opciones").querySelectorAll("button").forEach(o => o.setAttribute("aria-pressed", o === x));
    const p = document.createElement("p"), a = document.createElement("a"), s = document.createElement("small");
    p.textContent = resp; p.className = "frase aparece"; a.className = "boton si"; a.href = wa(msj); a.target = "_blank"; a.rel = "noopener"; a.textContent = "Escribírselo a " + T.yo;
    s.textContent = "Tu respuesta no se guarda aquí. Solo la sabrá si tú se la mandas.";
    $("respuesta").replaceChildren(p, a, s);
  };
  $("opciones").append(x);
});

/* ---------- La pregunta ---------- */
$("no").onclick = () => $("error").showModal();
$("reintentar").onclick = () => $("error").close();
$("enserio").onclick = () => { $("error").close(); di($("noFrase"), "Está bien, y gracias por decírmelo. Tu respuesta vale igual y mi cariño no cambia. Sin apuro."); $("noFrase").scrollIntoView({ block: "center" }); };
$("si").onclick = () => { $("noFrase").textContent = ""; $("final").hidden = false; lluvia(); setTimeout(() => { $("final").scrollIntoView(); $("finalTitulo").focus({ preventScroll: true }); lluvia(); }, 700); };
$("avisar").href = wa(T.mensajeSi);
$("masFlores").onclick = lluvia;
}
