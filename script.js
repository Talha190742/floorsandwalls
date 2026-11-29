(function () {
// Bij verversen (F5 / Ctrl+Shift+R) altijd terug naar de beginpagina. Een gedeelde link naar een pagina blijft wel werken.
try {
var navE = performance.getEntriesByType && performance.getEntriesByType('navigation')[0];
var isReload = navE ? navE.type === 'reload' : (performance.navigation && performance.navigation.type === 1);
if (isReload && location.hash) {
history.replaceState(null, '', location.pathname + location.search);
if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
window.scrollTo(0, 0);
}
} catch (err) {}
var vals = {};
var ROUTES = { '-1': '', '0': 'laminaat', '1': 'click-pvc-visgraat', '2': 'plak-pvc-visgraat', '3': 'pvc-marmerlook-panelen', '4': 'akoestische-panelen', '5': 'hongaarse-punt-vloeren', '6': 'tegel-laminaat', '7': 'visgraat-laminaat', '8': 'cinewalls', '10': 'over-floors-walls', '11': 'offerte-aanvragen', '12': 'contact-opnemen', '13': 'bedankt', '14': 'privacyverklaring' };
var settingHash = false;
// Instagram-feed: plak hier de feed-URL van Behold (https://feeds.behold.so/JOUW-ID). Leeg = sectie blijft verborgen.
var INSTA_FEED = '';
var instaPosts = null;
var PRELOAD = ["laminaat/foto18.webp", "laminaat/foto19.webp", "laminaat/foto20.webp", "laminaat/foto21.webp", "laminaat/foto22.webp", "laminaat/foto23.webp", "laminaat/foto24.webp", "laminaat/foto25.webp", "laminaat/foto26.webp", "laminaat/foto27.webp", "laminaat/foto53.webp", "laminaat/foto54.webp", "laminaat/foto55.webp", "laminaat/foto56.webp", "laminaat/foto57.webp", "laminaat/foto58.webp", "laminaat/foto59.webp", "laminaat/foto60.webp", "laminaat/foto61.webp", "laminaat/foto62.webp", "laminaat/foto63.webp", "laminaat/foto64.webp", "laminaat/foto65.webp", "hongaarse%20punt/foto66.webp", "hongaarse%20punt/foto67.webp", "hongaarse%20punt/foto68.webp", "hongaarse%20punt/foto69.webp", "hongaarse%20punt/foto70.webp", "hongaarse%20punt/foto71.webp", "hongaarse%20punt/foto72.webp", "tegel%20laminaat/foto73.webp", "tegel%20laminaat/foto74.webp", "tegel%20laminaat/foto75.webp", "tegel%20laminaat/foto76.webp", "tegel%20laminaat/foto77.webp", "tegel%20laminaat/foto78.webp", "tegel%20laminaat/foto80.webp", "visgraat%20klik%20PVC/foto43.webp", "visgraat%20klik%20PVC/foto44.webp", "visgraat%20klik%20PVC/foto45.webp", "visgraat%20klik%20PVC/foto46.webp", "visgraat%20klik%20PVC/foto47.webp", "visgraat%20klik%20PVC/foto48.webp", "visgraat%20plak%20PVC/foto49.webp", "visgraat%20plak%20PVC/foto50.webp", "visgraat%20plak%20PVC/foto51.webp", "visgraat%20plak%20PVC/foto52.webp", "visgraat%20plak%20PVC/foto82.webp", "visgraat%20plak%20PVC/foto83.webp", "visgraat%20plak%20PVC/foto84.webp", "visgraat%20klik%20PVC/foto85.webp", "visgraat%20klik%20PVC/foto86.webp", "visgraat%20klik%20PVC/foto87.webp", "visgraat%20klik%20PVC/foto88.webp", "visgraat%20klik%20PVC/foto89.webp", "visgraat%20klik%20PVC/foto90.webp", "visgraat%20klik%20PVC/foto91.webp", "visgraat%20klik%20PVC/foto92.webp", "PVC%20wandpanelen/foto28.webp", "PVC%20wandpanelen/foto29.webp", "PVC%20wandpanelen/foto30.webp", "PVC%20wandpanelen/foto31.webp", "PVC%20wandpanelen/foto32.webp", "PVC%20wandpanelen/foto33.webp", "PVC%20wandpanelen/foto34.webp", "PVC%20wandpanelen/foto35.webp", "PVC%20wandpanelen/foto36.webp", "PVC%20wandpanelen/foto37.webp", "PVC%20wandpanelen/foto38.webp", "PVC%20wandpanelen/foto39.webp", "PVC%20wandpanelen/foto40.webp", "PVC%20wandpanelen/foto41.webp", "PVC%20wandpanelen/foto42.webp", "akoestische%20wandpanelen/foto.webp", "akoestische%20wandpanelen/foto1.webp", "akoestische%20wandpanelen/foto2.webp", "akoestische%20wandpanelen/foto3.webp", "akoestische%20wandpanelen/foto4.webp", "akoestische%20wandpanelen/foto5.webp", "akoestische%20wandpanelen/foto6.webp", "akoestische%20wandpanelen/foto7.webp", "akoestische%20wandpanelen/foto8.webp", "akoestische%20wandpanelen/foto9.webp", "akoestische%20wandpanelen/foto10.webp", "akoestische%20wandpanelen/foto11.webp", "akoestische%20wandpanelen/foto12.webp", "akoestische%20wandpanelen/foto13.webp", "akoestische%20wandpanelen/foto14.webp", "akoestische%20wandpanelen/foto15.webp", "akoestische%20wandpanelen/foto16.webp", "akoestische%20wandpanelen/foto17.webp"];
var TITLES = {
'-1': 'Floors & Walls | Laminaat, PVC vloeren en wandpanelen in Amersfoort',
'0': 'Laminaat | Floors & Walls Amersfoort',
'1': 'Visgraat PVC klik vloeren | Floors & Walls Amersfoort',
'2': 'Visgraat PVC plak vloeren | Floors & Walls Amersfoort',
'3': 'PVC marmerlook wandpanelen | Floors & Walls Amersfoort',
'4': 'Akoestische wandpanelen | Floors & Walls Amersfoort',
'5': 'Hongaarse punt vloeren | Floors & Walls Amersfoort',
'6': 'Tegel laminaat | Floors & Walls Amersfoort',
'7': 'Visgraat laminaat | Floors & Walls Amersfoort',
'8': 'Cinewalls op maat | Floors & Walls Amersfoort',
'10': 'Over Floors & Walls | Showroom, adres en openingstijden',
'11': 'Offerte aanvragen | Floors & Walls Amersfoort',
'12': 'Contact | Floors & Walls Amersfoort',
'13': 'Bedankt | Floors & Walls Amersfoort',
'14': 'Privacyverklaring | Floors & Walls Amersfoort'
};

function initMapView(card) {
var view = card.querySelector('.mapview');
var img = card.querySelector('.mapimg');
if (!view || !img) return;
var IW = 703, IH = 679, PX = 407, PY = 316;
var s = 1, tx = 0, ty = 0, smin = 1, smax = 2, cw = 0, ch = 0, touched = false;
function clamp() {
tx = Math.min(0, Math.max(cw - IW * s, tx));
ty = Math.min(0, Math.max(ch - IH * s, ty));
}
function apply() { img.style.transform = 'translate(' + tx + 'px,' + ty + 'px) scale(' + s + ')'; }
function reset() { s = smin; tx = cw / 2 - PX * s; ty = ch / 2 - PY * s; clamp(); apply(); }
function measure() {
var r = view.getBoundingClientRect();
if (!r.width || !r.height) return;
var first = !cw;
cw = r.width; ch = r.height;
smin = Math.max(cw / IW, ch / IH, cw / (2 * (IW - PX)), ch / (2 * PY));
smax = smin * 2;
if (first || !touched) reset(); else { s = Math.min(smax, Math.max(smin, s)); clamp(); apply(); }
}
function zoomAt(f, ox, oy) {
var ns = Math.min(smax, Math.max(smin, s * f));
var k = ns / s;
tx = ox - (ox - tx) * k; ty = oy - (oy - ty) * k; s = ns;
clamp(); apply(); touched = true;
}
var drag = null;
view.addEventListener('pointerdown', function (e) {
if (e.pointerType === 'touch') return;
drag = { x: e.clientX, y: e.clientY, tx: tx, ty: ty };
try { view.setPointerCapture(e.pointerId); } catch (err) {}
view.style.cursor = 'grabbing';
});
view.addEventListener('pointermove', function (e) {
if (!drag) return;
tx = drag.tx + e.clientX - drag.x; ty = drag.ty + e.clientY - drag.y;
clamp(); apply(); touched = true;
});
var endDrag = function () { drag = null; view.style.cursor = 'grab'; };
view.addEventListener('pointerup', endDrag);
view.addEventListener('pointercancel', endDrag);
view.addEventListener('wheel', function (e) {
if (!e.ctrlKey && !e.metaKey) return;
e.preventDefault();
var r = view.getBoundingClientRect();
zoomAt(e.deltaY < 0 ? 1.15 : 1 / 1.15, e.clientX - r.left, e.clientY - r.top);
}, { passive: false });
var hint = card.querySelector('.maphint');
var hintTimer = null;
var showHint = function () {
if (!hint) return;
hint.style.opacity = '1';
clearTimeout(hintTimer);
hintTimer = setTimeout(function () { hint.style.opacity = '0'; }, 1400);
};
var two = function (e) {
var a = e.touches[0], b = e.touches[1];
return { x: (a.clientX + b.clientX) / 2, y: (a.clientY + b.clientY) / 2, d: Math.sqrt(Math.pow(a.clientX - b.clientX, 2) + Math.pow(a.clientY - b.clientY, 2)) };
};
var t0 = null;
view.addEventListener('touchstart', function (e) { t0 = e.touches.length === 2 ? two(e) : null; }, { passive: true });
view.addEventListener('touchmove', function (e) {
if (e.touches.length === 2) {
e.preventDefault();
var c = two(e);
if (!t0) { t0 = c; return; }
var r = view.getBoundingClientRect();
tx += c.x - t0.x; ty += c.y - t0.y;
if (t0.d > 0) zoomAt(c.d / t0.d, c.x - r.left, c.y - r.top); else { clamp(); apply(); }
t0 = c; touched = true;
} else {
showHint();
}
}, { passive: false });
view.addEventListener('touchend', function () { t0 = null; }, { passive: true });
each(card, '[data-zoom]', function (btn) {
btn.addEventListener('click', function () { zoomAt(btn.getAttribute('data-zoom') === 'in' ? 1.4 : 1 / 1.4, cw / 2, ch / 2); });
});
measure();
if (window.ResizeObserver) new ResizeObserver(measure).observe(view);
window.addEventListener('resize', measure);
}
function loadFavs() {
try { var v = JSON.parse(localStorage.getItem('fw-favs') || '[]'); return Array.isArray(v) ? v : []; } catch (err) { return []; }
}
function App() {
this.state = { favs: loadFavs(), quote: [], autoMsg: '', lb: -1, lbKeys: [], menuOpen: false, view: -1, searchOpen: false, query: '', sort: '', form: {}, soort: -1, tried: false, sent: false, calc: { 'calc-l': '', 'calc-b': '', extra: true } };
}
App.prototype.setState = function (u) {
var before = this.state.view;
for (var k in u) this.state[k] = u[k];
if (this.state.view !== before) {
var name = ROUTES[String(this.state.view)] || '';
try {
if (location.hash.replace('#', '') !== name) {
settingHash = true;
location.hash = name;
setTimeout(function () { settingHash = false; }, 0);
}
} catch (err) { settingHash = false; }
}
render();
};
App.prototype.renderVals = function () {
var self = this;
var st = this.state;
var view = st.view;
var WA = 'https://wa.me/31643542934';
var MAIL = 'mailto:mushgroep@gmail.com';
// Formulieren worden echt verstuurd via Web3Forms (https://web3forms.com). Plak hier de Access Key
// die naar mushgroep@gmail.com is gestuurd. Zolang dit leeg is, opent de knop het mailprogramma.
var WEB3KEY = '0b3c5a03-8732-4a65-84d4-bcb1cb7625c1';
var goThanks = function (kind) {
  try { sessionStorage.setItem('fw_thanks', kind); } catch (e) {}
  window.location.href = 'bedankt-pagina.html';
};
var sendMessage = function (subject, name, email, phone, message, ok, fail) {
  if (!WEB3KEY) {
    window.location.href = MAIL + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(message);
    setTimeout(ok, 800);
    return;
  }
  var done = false;
  var finish = function (good) { if (done) return; done = true; if (good) ok(); else fail(); };
  var timer = setTimeout(function () { finish(false); }, 15000);
  fetch('https://api.web3forms.com/submit', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
    body: JSON.stringify({
      access_key: WEB3KEY,
      subject: subject,
      from_name: 'Website Floors & Walls',
      name: name,
      email: email,
      phone: phone,
      message: message
    })
  }).then(function (r) { return r.json(); }).then(function (d) { clearTimeout(timer); finish(!!(d && d.success)); })
    .catch(function () { clearTimeout(timer); finish(false); });
};
var enc = encodeURIComponent;
var euro = function (n) { return '€ ' + n.toFixed(2).replace('.', ','); };
var label = function (p) { return p.price == null ? '[PRIJS]' : euro(p.price); };
var real = function (name, price, cat) { return { photo: '[PRODUCTFOTO]', name: name, price: price, cat: cat }; };
var ph = function (n, cat) { return { photo: '[PRODUCTFOTO ' + n + ']', name: '[PRODUCTNAAM]', price: null, cat: cat }; };
var eight = function (cat) { return [1, 2, 3, 4, 5, 6, 7, 8].map(function (n) { return ph(n, cat); }); };
var tegel = real('Tegel laminaat zwart', 12.99, 0);
var visgraat = real('Visgraat laminaat houtlook', 11.99, 0);
var kunstgras = real('Kunstgras Rotterdam', 8.99, -1);
var clickLam = real('Laminaat', 7.95, 0);
var V2 = {};
'attf629-m.webp attf629-sfeer.webp attf629.webp attf638-m.webp attf638-sfeer.webp attf638.webp attf647-m.webp attf647-sfeer.webp attf647.webp attf650-m.webp attf650-sfeer.webp attf650.webp attf652-m.webp attf652-sfeer.webp attf652.webp attf654-m.webp attf654-sfeer.webp attf654.webp atwtf649-m.webp atwtf649-sfeer.webp atwtf649.webp atwtf655-m.webp atwtf655.webp cael2135-m.webp cael2151-m.webp cael2152-m.webp cael2172-m.webp cael2172-sfeer.webp cael2173-m.webp cael2190-m.webp cael2192-m.webp cael2240-m.webp caepl015-m.webp catfel2035-m.webp catfel2065-m.webp catfel2078-m.webp catfel2855-m.webp catfel2856-m.webp ck2950-m.webp ck3050-m.webp ck3150-m.webp cl4547-m.webp cl4570-m.webp cl4572-m.webp cl6600-m.webp cl6603-m.webp cs57449-m.webp cs57452-m.webp cs57453-m.webp cs64714-m.webp cs64715-m.webp cs64818-m.webp cs64818-sfeer.webp cs67899-m.webp cs69081-m.webp css69076-m.webp css69077-m.webp css69078-m.webp css69079-m.webp css69080-m.webp czel1056-m.webp czel1062-m.webp czel1093-m.webp czel1094-m.webp czel2968-m.webp czepl139-m.webp gd62961-m.webp gd62963-m.webp gd64051-m.webp gd64052-m.webp hs023-m.webp hs389-m.webp it062-m.webp it093-m.webp it205-m.webp it212-m.webp it222-m.webp it229-m.webp it237-m.webp it251-m.webp it253-m.webp it381-m.webp it677-m.webp it967-m.webp ks157-m.webp ks9636-m.webp kself186-m.webp kself237-m.webp kself637-m.webp kself812-m.webp ksepl167-m.webp kstf9625-m.webp kstf9647-m.webp kstf9669-m.webp kstfel2203-groot.webp kstfel2203-m.webp kstfel2203.webp kstfelf661-m.webp kstfelf661-sfeer.webp kstfelf661.webp kstfelf662-m.webp kstfelf662-sfeer.webp kstfelf662.webp lga9940-m.webp lga9945-m.webp lga9950-m.webp lga9960-m.webp lga9965-m.webp lga9970-m.webp lga9975-m.webp lgael2150-m.webp lgael2151-m.webp lgael2152-m.webp lgael2153-m.webp lgael2402-m.webp lgael2403-m.webp lgatfel2014-m.webp lgatfel2026-m.webp lgatfel2027-m.webp lgatfel2028-m.webp lgatfel2029-m.webp lgatfel2043-m.webp lgatfel2202-m.webp lgatfel2209-m.webp mp017-m.webp mp079-m.webp mp086-m.webp mp185-m.webp mp192-m.webp mp208-m.webp mp415-m.webp mp456-m.webp mp501-m.webp mp942-m.webp mp959-m.webp mp959.webp mp973-m.webp mp980-m.webp mp997-m.webp mt40301-m.webp mt80631-m.webp mt80641-m.webp mt80651-m.webp mt80661-m.webp mt80671-m.webp pme80871-m.webp pme80881-m.webp pme80891-m.webp pme80901-m.webp se9540-m.webp se9540-sfeer.webp se9550-m.webp se9560-m.webp se9570-m.webp se9580-m.webp se9600-m.webp sm5001-m.webp sm5001.webp sm5002-m.webp sm5002.webp sm5003-m.webp sm5003.webp sm5004-m.webp sm5004-sfeer.webp sm5004.webp sm5005-m.webp sm5005.webp st6000-m.webp st6020-m.webp st6030-m.webp sttf820-m.webp sttf821-m.webp sttf822-m.webp sttf823-m.webp sttf823.webp sttf824-m.webp sttf825-m.webp sttf826-m.webp sttf827-m.webp tlv8070-m.webp tlv9000-m.webp tlv9000.webp tlv9023-m.webp tlv9060-m.webp tlv9060.webp tlv9075-m.webp tlv9075.webp ue1715-m.webp ue1745-m.webp us30090-m.webp us30220-m.webp us3274-m.webp us4443-m.webp us4447-m.webp us4448-m.webp us4450-m.webp ville63262-m.webp ville63264-m.webp ville63271-m.webp ville63273-m.webp ville63274-m.webp ville63274.webp ville63276-m.webp ville63276.webp ville63277-m.webp ville64111-m.webp ville64111.webp wp4003-m.webp wp4004-m.webp wp4005-m.webp wp4006-m.webp wpm112-m.webp wpm112.webp wpm120-m.webp wpm120.webp wpm129-m.webp wpm129-sfeer.webp wpm129.webp wpm130-m.webp wpm130.webp wpm132-m.webp wpm134-m.webp wpm136-m.webp wpm138-m.webp wpms330-m.webp wpms340-m.webp wpms360-m.webp wpms370-m.webp wpms380-m.webp wpms390-m.webp wpms400-m.webp wpms410-m.webp wpms420-m.webp wps7330-m.webp wps7340-m.webp wps7360-m.webp'.split(' ').forEach(function (f) { V2[f] = true; });
var vp = function (f) { return (V2[f] ? 'vloeren2/' : 'vloeren/') + f; };
var mk = function (rows, cat) {
// Producten zonder foto worden (tijdelijk) niet getoond. Zet de foto-naam in de rij, dan verschijnt het product weer.
rows = rows.filter(function (r) { return !!r[5]; });
return rows.map(function (r, i) { return { r: r, i: i }; }).sort(function (a, b) { return ((a.r[5] ? 0 : 1) - (b.r[5] ? 0 : 1)) || (a.i - b.i); }).map(function (o) { return o.r; }).map(function (r) {
return { room: r[6] ? vp(r[6]) : '', photo: 'Foto volgt binnenkort', name: r[0], coll: r[1], decor: r[2], price: r[3], pak: r[4], cat: cat, img: r[5] ? vp(r[5]) : '', full: r[0], sub: '', priceText: r[3] == null ? 'Prijs op aanvraag' : euro(r[3]) + ' per m²', pakText: '' };
});
};
var data = [
{ name: 'Laminaat', group: 'Vloeren', products: mk([["Dark nature oak","Atlantic 24 HRS","638",18.95,47.56,"attf638.webp","attf638-sfeer.webp"],["Gold nature oak","Atlantic 24 HRS","629",18.95,47.56,"attf629.webp","attf629-sfeer.webp"],["Warm donker","Casa","57453",22.95,57.79,"cs57453.webp","cs57453-sfeer.webp"],["Warm donker naturel","Casa","67899",22.95,57.79,"cs67899.webp","cs67899-sfeer.webp"],["Warm eiken","Casa","64715",22.95,57.79,"cs64715.webp","cs64715-sfeer.webp"],["Warm gebleekt","Casa","64714",22.95,57.79,"cs64714.webp","cs64714-sfeer.webp"],["Warm grijs","Casa","57449",22.95,57.79,"cs57449.webp","cs57449-sfeer.webp"],["Warm naturel","Casa","64818",22.95,57.79,"cs64818.webp","cs64818-sfeer.webp"],["Warm puur eiken","Casa","69081",22.95,57.79,"cs69081.webp","cs69081-sfeer.webp"],["Warm vergrijsd","Casa","57452",22.95,57.79,"cs57452.webp","cs57452-sfeer.webp"],["Bleached synchro oak","Casa Synchro","69078",23.95,60.31,"css69078.webp","css69078-sfeer.webp"],["Dark brown synchro oak","Casa Synchro","69076",23.95,60.31,"css69076.webp","css69076-sfeer.webp"],["Nature synchro oak","Casa Synchro","69079",23.95,60.31,"css69079.webp","css69079-sfeer.webp"],["Smoked synchro oak","Casa Synchro","69077",23.95,60.31,"css69077.webp","css69077-sfeer.webp"],["Warm synchro oak","Casa Synchro","69080",23.95,60.31,"css69080.webp","css69080-sfeer.webp"],["Rivier rood eiken","Century Lodge","4570",22.95,61.83,"cl4570.webp","cl4570-sfeer.webp"],["Brown nature oak","Atlantic 24 HRS","647",18.95,47.56,"attf647.webp","attf647-sfeer.webp"],["Dark brown nature oak","Atlantic 24 HRS","650",18.95,47.56,"attf650.webp","attf650-sfeer.webp"],["Grey nature oak","Atlantic 24 HRS","652",18.95,47.56,"attf652.webp","attf652-sfeer.webp"],["Sand nature oak","Atlantic 24 HRS","654",18.95,47.56,"attf654.webp","attf654-sfeer.webp"],["Grey XXL oak","Atlantic 24 HRS Wide","655",19.95,56.66,"atwtf655.webp","atwtf655-sfeer.webp"],["Nature XXL oak","Atlantic 24 HRS Wide","649",19.95,56.66,"atwtf649.webp","atwtf649-sfeer.webp"],["Brown oak","Century Lodge","6603",22.95,61.83,"cl6603.webp","cl6603-sfeer.webp"],["Nature oak","Century Lodge","6600",22.95,61.83,"cl6600.webp","cl6600-sfeer.webp"],["Natuur zand","Century Lodge","4547",22.95,61.83,"cl4547.webp","cl4547-sfeer.webp"],["Pool grijs eiken","Century Lodge","4572",22.95,61.83,"cl4572.webp","cl4572-sfeer.webp"],["Baltisch eiken","Classic 7 MM","EHL046",18.5,46.14,""],["Engels grijs eiken","Classic 7 MM","EL1094",18.5,46.14,"czel1094.webp","czel1094-sfeer.webp"],["Engels natuur eiken","Classic 7 MM","EL1093",18.5,46.14,"czel1093.webp","czel1093-sfeer.webp"],["Italiaans eiken","Classic 7 MM","EL1056",18.5,46.14,"czel1056.webp","czel1056-sfeer.webp"],["Mergel eiken","Classic 7 MM","EL1062",18.5,46.14,"czel1062.webp","czel1062-sfeer.webp"],["Saksisch eiken","Classic 7 MM","EL2968",18.5,46.14,"czel2968.webp","czel2968-sfeer.webp"],["Siberisch eiken","Classic 7 MM","EPL139",18.5,46.14,"czepl139.webp","czepl139-sfeer.webp"],["Dark oak","Classic Aqua","075",30.95,61.75,""],["Donker natuur eiken","Classic Aqua","EL2192",30.95,61.75,"cael2192.webp","cael2192-sfeer.webp"],["Eiken donker","Classic Aqua","EL2190",30.95,61.75,"cael2190.webp","cael2190-sfeer.webp"],["Eiken grijs","Classic Aqua","EL2135",30.95,61.75,"cael2135.webp","cael2135-sfeer.webp"],["Eiken licht","Classic Aqua","EL2240",30.95,61.75,"cael2240.webp","cael2240-sfeer.webp"],["Engels donker","Classic Aqua","047",30.95,61.75,""],["Engels wit","Classic Aqua","045",30.95,61.75,""],["Gerookt eiken","Classic Aqua","015",30.95,61.75,"caepl015.webp","caepl015-sfeer.webp"],["Grijs natuur eiken","Classic Aqua","EL2173",30.95,61.75,"cael2173.webp","cael2173-sfeer.webp"],["Honing naturel eiken","Classic Aqua","EL2172",30.95,61.75,"cael2172.webp","cael2172-sfeer.webp"],["Licht grijs","Classic Aqua","178",30.95,61.75,""],["Licht naturel eiken","Classic Aqua","EL2151",30.95,61.75,"cael2151.webp","cael2151-sfeer.webp"],["Naturel eiken","Classic Aqua","EL2152",30.95,61.75,"cael2152.webp","cael2152-sfeer.webp"],["Oud zwart","Classic Aqua","042",30.95,61.75,""],["Eiken","Classic Aqua 24 HRS","EL2035",25.95,51.77,"catfel2035.webp","catfel2035-sfeer.webp"],["Grijs donker eiken","Classic Aqua 24 HRS","EL2078",25.95,51.77,"catfel2078.webp","catfel2078-sfeer.webp"],["Grijs eiken","Classic Aqua 24 HRS","EL2065",25.95,51.77,"catfel2065.webp","catfel2065-sfeer.webp"],["Honey oak","Classic Aqua 24 HRS","EL2856",25.95,51.77,"catfel2856.webp","catfel2856-sfeer.webp"],["Zand beige eiken","Classic Aqua 24 HRS","EL2855",25.95,51.77,"catfel2855.webp","catfel2855-sfeer.webp"],["Eiken XXL","Grande XXL","62963",27.95,108.5,"gd62963.webp","gd62963-sfeer.webp"],["Grijs eiken XXL","Grande XXL","62961",27.95,108.5,"gd62961.webp","gd62961-sfeer.webp"],["Licht eiken XXL","Grande XXL","64051",27.95,108.5,"gd64051.webp","gd64051-sfeer.webp"],["Natuur eiken XXL","Grande XXL","64052",27.95,108.5,"gd64052.webp","gd64052-sfeer.webp"],["Beton grijs","Kingsize Aqua","EPL167",31.95,80.99,"ksepl167.webp","ksepl167-sfeer.webp"],["Vintage donker","Kingsize Aqua","9636",31.95,80.99,"ks9636.webp","ks9636-sfeer.webp"],["Parel eiken","Kingsize Aqua 4V 24 HRS","9669",26.95,68.32,"kstf9669.webp","kstf9669-sfeer.webp"],["Vintage licht","Kingsize Aqua 4V 24 HRS","9625",26.95,68.32,"kstf9625.webp","kstf9625-sfeer.webp"],["Warm naturel","Kingsize Aqua 4V 24 HRS","9647",26.95,68.32,"kstf9647.webp","kstf9647-sfeer.webp"],["Warm natuur eiken","Kingsize Aqua 4V 24 HRS","EL2203",26.95,68.32,"kstfel2203.webp","kstfel2203-groot.webp"],["Grijs wit eiken","7 MM Clic","2950",23.95,59.73,"ck2950.webp","ck2950-sfeer.webp"],["Grijs beige eiken","7 MM Clic","3050",23.95,59.73,"ck3050.webp","ck3050-sfeer.webp"],["Classic eiken","7 MM Clic","3150",23.95,59.73,"ck3150.webp","ck3150-sfeer.webp"],["Synchro dark oak","Premium Eight","80871",23.95,48.38,"pme80871.webp","pme80871-sfeer.webp"],["Synchro nature oak","Premium Eight","80881",23.95,48.38,"pme80881.webp","pme80881-sfeer.webp"],["Synchro nature light oak","Premium Eight","80891",23.95,48.38,"pme80891.webp","pme80891-sfeer.webp"],["Synchro light oak","Premium Eight","80901",23.95,48.38,"pme80901.webp","pme80901-sfeer.webp"],["Bleached oak","Large Aqua","9940",30.95,78.71,"lga9940.webp","lga9940-sfeer.webp"],["Brown oak","Large Aqua","EL2402",30.95,78.71,"lgael2402.webp","lgael2402-sfeer.webp"],["Castle oak","Large Aqua","9960",30.95,78.71,"lga9960.webp","lga9960-sfeer.webp"],["Grey oak","Large Aqua","EL2403",30.95,78.71,"lgael2403.webp","lgael2403-sfeer.webp"],["Italian brown oak","Large Aqua","EL2153",30.95,78.71,"lgael2153.webp","lgael2153-sfeer.webp"],["Italian natural","Large Aqua","EL2152",30.95,78.71,"lgael2152.webp","lgael2152-sfeer.webp"],["Italian white natural","Large Aqua","EL2151",30.95,78.71,"lgael2151.webp","lgael2151-sfeer.webp"],["Italian white oak","Large Aqua","EL2150",30.95,78.71,"lgael2150.webp","lgael2150-sfeer.webp"],["Light grey oak","Large Aqua","EPL183",30.95,78.71,""],["Oak brown nature","Large Aqua","9975",30.95,78.71,"lga9975.webp","lga9975-sfeer.webp"],["Oak grey nature","Large Aqua","9965",30.95,78.71,"lga9965.webp","lga9965-sfeer.webp"],["Oak light nature","Large Aqua","9970",30.95,78.71,"lga9970.webp","lga9970-sfeer.webp"],["Smoked oak","Large Aqua","9950",30.95,78.71,"lga9950.webp","lga9950-sfeer.webp"],["Soft oak","Large Aqua","9945",30.95,78.71,"lga9945.webp","lga9945-sfeer.webp"],["White oak","Large Aqua","EPL188",30.95,78.71,""],["Asher bruin eiken","Large Aqua 4V 24 HRS","EL2043",25.95,65.99,"lgatfel2043.webp","lgatfel2043-sfeer.webp"],["Asher warm eiken","Large Aqua 4V 24 HRS","EL2014",25.95,65.99,"lgatfel2014.webp","lgatfel2014-sfeer.webp"],["Invicta bruin eiken","Large Aqua 4V 24 HRS","EL2029",25.95,65.99,"lgatfel2029.webp","lgatfel2029-sfeer.webp"],["Invicta licht grijs eiken","Large Aqua 4V 24 HRS","EL2028",25.95,65.99,"lgatfel2028.webp","lgatfel2028-sfeer.webp"],["Invicta naturel eiken","Large Aqua 4V 24 HRS","EL2027",25.95,65.99,"lgatfel2027.webp","lgatfel2027-sfeer.webp"],["Invicta wit eiken","Large Aqua 4V 24 HRS","EL2026",25.95,65.99,"lgatfel2026.webp","lgatfel2026-sfeer.webp"],["Italiaans donker eiken","Large Aqua 4V 24 HRS","EL2202",25.95,65.99,"lgatfel2202.webp","lgatfel2202-sfeer.webp"],["Italiaans natuurlijk eiken","Large Aqua 4V 24 HRS","EL2209",25.95,65.99,"lgatfel2209.webp","lgatfel2209-sfeer.webp"],["XXL bruin natuur","Majestic","80671",32.95,59.34,"mt80671.webp","mt80671-sfeer.webp"],["XXL grijs natuur","Majestic","40301",32.95,59.34,"mt40301.webp","mt40301-sfeer.webp"],["XXL ivoor natuur","Majestic","80641",32.95,59.34,"mt80641.webp","mt80641-sfeer.webp"],["XXL licht natuur","Majestic","80651",32.95,59.34,"mt80651.webp","mt80651-sfeer.webp"],["XXL naturel natuur","Majestic","80631",32.95,59.34,"mt80631.webp","mt80631-sfeer.webp"],["XXL warm natuur","Majestic","80661",32.95,59.34,"mt80661.webp","mt80661-sfeer.webp"],["Frans cassette patroon","Master Pieces","980",46.95,109.39,"mp980.webp","mp980-sfeer.webp"],["Frans-bruin cassette patroon","Master Pieces","997",46.95,109.39,"mp997.webp","mp997-sfeer.webp"],["Kasteel cassette patroon","Master Pieces","017",46.95,100.14,"mp017.webp","mp017-sfeer.webp"],["Elegant Frans eiken","Smart Living","5004",18.95,53.06,"sm5004.webp","sm5004-sfeer.webp"],["Elegant donker eiken","Smart Living","5002",18.95,53.06,"sm5002.webp","sm5002-sfeer.webp"],["Elegant goud eiken","Smart Living","5001",18.95,53.06,"sm5001.webp","sm5001-sfeer.webp"],["Elegant licht eiken","Smart Living","5005",18.95,53.06,"sm5005.webp","sm5005-sfeer.webp"],["Elegant verweerd eiken","Smart Living","5003",18.95,53.06,"sm5003.webp","sm5003-sfeer.webp"],["Brons eiken","Suite Aqua 24 HRS","823",25.95,69.34,"sttf823.webp","sttf823-sfeer.webp"],["Bruin eiken","Suite Aqua 24 HRS","827",25.95,69.34,"sttf827.webp","sttf827-sfeer.webp"],["Donker bruin eiken","Suite Aqua 24 HRS","826",25.95,69.34,"sttf826.webp","sttf826-sfeer.webp"],["Goud eiken","Suite Aqua 24 HRS","822",25.95,69.34,"sttf822.webp","sttf822-sfeer.webp"],["Grijs eiken","Suite Aqua 24 HRS","825",25.95,69.34,"sttf825.webp","sttf825-sfeer.webp"],["Platina eiken","Suite Aqua 24 HRS","821",25.95,69.34,"sttf821.webp","sttf821-sfeer.webp"],["Titanium eiken","Suite Aqua 24 HRS","824",25.95,69.34,"sttf824.webp","sttf824-sfeer.webp"],["Zilver eiken","Suite Aqua 24 HRS","820",25.95,69.34,"sttf820.webp","sttf820-sfeer.webp"],["Donker zand eiken","Trendline","9075",16.95,41.87,"tlv9075.webp","tlv9075-sfeer.webp"],["Licht eiken","Trendline","9060",16.95,41.87,"tlv9060.webp","tlv9060-sfeer.webp"],["Natuur grijs eiken","Trendline","9023",16.95,41.87,"tlv9023.webp","tlv9023-sfeer.webp"],["Warm rood eiken","Trendline","9000",16.95,41.87,"tlv9000.webp","tlv9000-sfeer.webp"],["Zand eiken","Trendline","8070",16.95,41.87,"tlv8070.webp","tlv8070-sfeer.webp"],["Licht vintage","Urban Essentials","1745",20.95,41.8,"ue1745.webp","ue1745-sfeer.webp"],["Puur natuur eiken","Urban Essentials","1715",20.95,41.8,"ue1715.webp","ue1715-sfeer.webp"],["Zwart eiken","Urban Naturals","1770",22.95,48.91,""],["Natuur grijs","Wood Pro","4004",20.5,45.51,"wp4004.webp","wp4004-sfeer.webp"],["Natuur licht eiken","Wood Pro","4006",20.5,45.51,"wp4006.webp","wp4006-sfeer.webp"],["Natuur rustiek","Wood Pro","4005",20.5,45.51,"wp4005.webp","wp4005-sfeer.webp"],["Natuur traditioneel","Wood Pro","4003",20.5,45.51,"wp4003.webp","wp4003-sfeer.webp"],["Authentiek grijs","Wood Pro Max","136",20.95,52.1,"wpm136.webp","wpm136-sfeer.webp"],["Bruin grijs eiken","Wood Pro Max","138",20.95,52.1,"wpm138.webp","wpm138-sfeer.webp"],["Bruin natuur eiken","Wood Pro Max","134",20.95,52.1,"wpm134.webp","wpm134-sfeer.webp"],["Eiken","Wood Pro Max","112",20.95,52.1,"wpm112.webp","wpm112-sfeer.webp"],["Goud eiken","Wood Pro Max","132",20.95,52.1,"wpm132.webp","wpm132-sfeer.webp"],["Honing eiken","Wood Pro Max","129",20.95,52.1,"wpm129.webp","wpm129-sfeer.webp"],["Modern grijs","Wood Pro Max","116",20.95,52.1,""],["Olijf eiken","Wood Pro Max","130",20.95,52.1,"wpm130.webp","wpm130-sfeer.webp"],["Zacht eiken","Wood Pro Max","120",20.95,52.1,"wpm120.webp","wpm120-sfeer.webp"],["Donker eiken","Wood Pro Max Synchro","360",23.95,59.56,"wpms360.webp","wpms360-sfeer.webp"],["Goud beige eiken","Wood Pro Max Synchro","370",23.95,59.56,"wpms370.webp","wpms370-sfeer.webp"],["Klassiek bruin","Wood Pro Max Synchro","410",23.95,59.56,"wpms410.webp","wpms410-sfeer.webp"],["Licht beige eiken","Wood Pro Max Synchro","330",23.95,59.56,"wpms330.webp","wpms330-sfeer.webp"],["Licht gebrand eiken","Wood Pro Max Synchro","420",23.95,59.56,"wpms420.webp","wpms420-sfeer.webp"],["Naturel eiken","Wood Pro Max Synchro","340",23.95,59.56,"wpms340.webp","wpms340-sfeer.webp"],["Natuur blond eiken","Wood Pro Max Synchro","390",23.95,59.56,"wpms390.webp","wpms390-sfeer.webp"],["Scandinavisch zand eiken","Wood Pro Max Synchro","380",23.95,59.56,"wpms380.webp","wpms380-sfeer.webp"],["Urban grijs eiken","Wood Pro Max Synchro","400",23.95,59.56,"wpms400.webp","wpms400-sfeer.webp"],["Light beige oak","Wood Pro Synchro","7330",20.95,46.51,"wps7330.webp","wps7330-sfeer.webp"],["Mocca oak","Wood Pro Synchro","7360",20.95,46.51,"wps7360.webp","wps7360-sfeer.webp"],["Natural oak","Wood Pro Synchro","7340",20.95,46.51,"wps7340.webp","wps7340-sfeer.webp"]], 0) },
{ name: 'Visgraat PVC klik', group: 'Vloeren', products: [43, 44, 45, 46, 47, 48, 85].map(function (n, i) { return { name: 'Visgraat PVC klik ' + (i + 1), price: 18.95, cat: 1, img: 'visgraat%20klik%20PVC/foto' + n + '.webp' }; }) },
{ name: 'Visgraat PVC plak', group: 'Vloeren', products: [49, 50, 51, 52, 82, 83, 84].map(function (n, i) { return { name: 'Visgraat PVC plak ' + (i + 1), price: 23.95, cat: 2, img: 'visgraat%20plak%20PVC/foto' + n + '.webp' }; }) },
{ name: 'PVC marmerlook panelen', group: 'Wandpanelen', products: [
['Calacatta Prestige', 'Crèmekleurige basis met opvallende grijze en bruine marmeraders'],
['Ivory White', 'Licht ivoorkleurig marmer met subtiele grijze aders'],
['Sahara White', 'Witte basis met fijne, diagonale grijze lijnen'],
['Crema Beige', 'Rustige beige-grijze uitstraling met een natuurlijke structuur'],
['Nero Luxury', 'Zwart marmer met opvallende witte kruisende aders'],
['Silver Stone', 'Grijs-beige natuursteenlook met een levendige structuur'],
['Bianco Carrara', 'Wit marmer met elegante, dunne grijze aders'],
['Statuario', 'Lichte marmerbasis met uitgesproken grijze aders'],
['Travertine Beige', 'Warme beige tint met een natuurlijke steenstructuur'],
['Carrara White', 'Elegante witte uitstraling met fijne grijze marmeraders'],
['Calacatta Gold', 'Wit marmer met krachtige grijze en warme bruine aders'],
['Arctic White', 'Frisse witte basis met subtiele lichtgrijze lijnen'],
['Silver Carrara', 'Lichtgrijs marmer met fijne, natuurlijke aders'],
['Calacatta Beige', 'Beige-witte basis met lange grijze marmeraders'],
['Nero Marquina', 'Diepzwart marmer met opvallende witte aders']
].map(function (r, i) { return { name: r[0], sub: r[1], full: 'PVC marmerlook paneel ' + r[0], price: 35, cat: 3, img: 'PVC%20wandpanelen/foto' + (28 + i) + '.webp' }; }) },
{ name: 'Akoestische panelen', group: 'Wandpanelen', products: [
['Natural Oak', 'Licht naturel eiken met donkere achtergrond'],
['Classic Oak', 'Klassieke lichte eikenkleur met smalle latten'],
['Nordic Oak', 'Lichte Scandinavische eikenlook'],
['Polar Oak', 'Zeer lichte eikenkleur met sterk contrast'],
['Grey Oak', 'Grijze houtlook met donkere achtergrond'],
['Rustic Oak', 'Natuurlijke eikenlook met meer uitgesproken houtstructuur'],
['Smoked Oak', 'Gerookte eikenlook met warme grijsbruine tint'],
['Charcoal Oak', 'Donkergrijze houtlook met een moderne uitstraling'],
['Vintage Oak', 'Lichte houtkleur met een levendige, rustieke nerf'],
['Sand Oak', 'Zandkleurige eikenlook met natuurlijke kleurnuances'],
['Beige Oak', 'Warme beige eikenkleur'],
['Silver Oak', 'Koelgrijze eikenlook'],
['Pure Oak', 'Lichte naturel houtlook met contrasterende zwarte lijnen'],
['Ash Grey', 'Asgrijze houtlook met subtiele houtnerf'],
['Nordic Natural', 'Licht naturel hout met een warme uitstraling'],
['Ivory Oak', 'Zeer lichte crème- en ivoorkleurige houtlook'],
['Dark Walnut', 'Donkerbruine walnootlook'],
['Champagne Oak', 'Warme champagnekleurige, lichte houtlook']
].map(function (r, i) { return { name: r[0], sub: r[1], full: 'Akoestisch paneel ' + r[0], price: 35, cat: 4, img: 'akoestische%20wandpanelen/foto' + (i === 0 ? '' : i) + '.webp' }; }) },
{ name: 'Hongaarse punt', group: 'Vloeren', products: mk([["Modern licht grijs","Master Pieces","086",46.95,97.84,"mp086.webp","mp086-sfeer.webp"],["Modern licht natuur","Master Pieces","079",46.95,97.84,"mp079.webp","mp079-sfeer.webp"],["Klassiek grijs","Master Pieces","415",46.95,97.84,"mp415.webp","mp415-sfeer.webp"],["Klassiek natuur","Master Pieces","456",46.95,97.84,"mp456.webp","mp456-sfeer.webp"],["Modern grijs","Master Pieces","942",46.95,97.84,"mp942.webp","mp942-sfeer.webp"],["Modern natuur","Master Pieces","973",46.95,97.84,"mp973.webp","mp973-sfeer.webp"],["Modern warm","Master Pieces","959",46.95,97.84,"mp959.webp","mp959-sfeer.webp"],["Verouderd grijs","Master Pieces","495",46.95,97.84,""],["Verouderd naturel","Master Pieces","501",46.95,97.84,"mp501.webp","mp501-sfeer.webp"]], 5).concat([66, 67, 68, 69, 70, 71, 72].map(function (n, i) { return { name: 'Hongaarse punt ' + (i + 1), price: 16.95, cat: 5, img: 'hongaarse%20punt/foto' + n + '.webp' }; })) },
{ name: 'Tegel laminaat', group: 'Vloeren', products: mk([["Antraciet graniet 120x60","Industry Tiles","205",46.95,100.14,"it205.webp","it205-sfeer.webp"],["Beton grijs 120x60","Industry Tiles","967",46.95,100.14,"it967.webp","it967-sfeer.webp"],["Beton licht grijs 120x60","Industry Tiles","237",46.95,100.14,"it237.webp","it237-sfeer.webp"],["Beton steen 120x60","Industry Tiles","222",46.95,100.14,"it222.webp","it222-sfeer.webp"],["Beton zwart 120x60","Industry Tiles","093",46.95,100.14,"it093.webp","it093-sfeer.webp"],["Donker grijs graniet 120x60","Industry Tiles","212",46.95,100.14,"it212.webp","it212-sfeer.webp"],["Grijs graniet 120x60","Industry Tiles","229",46.95,100.14,"it229.webp","it229-sfeer.webp"],["Grijs-beige graniet 120x60","Industry Tiles","062",46.95,100.14,"it062.webp","it062-sfeer.webp"],["Steen grijs 120x60","Industry Tiles","251",46.95,100.14,"it251.webp","it251-sfeer.webp"],["Wit gemarmerd 120x60","Industry Tiles","381",46.95,100.14,"it381.webp","it381-sfeer.webp"],["Wit gezoet 120x60","Industry Tiles","253",46.95,100.14,"it253.webp","it253-sfeer.webp"],["Wit marmer 120x60","Industry Tiles","677",46.95,100.14,"it677.webp","it677-sfeer.webp"],["Beton wit","Kingsize Aqua","ELF637",31.95,80.99,"kself637.webp","kself637-sfeer.webp"],["Black","Kingsize Aqua","157",31.95,80.99,"ks157.webp","ks157-sfeer.webp"],["Black stone","Kingsize Aqua","ELF237",31.95,80.99,"kself237.webp","kself237-sfeer.webp"],["Licht grijs","Kingsize Aqua","ELF186",31.95,80.99,"kself186.webp","kself186-sfeer.webp"],["White marble","Kingsize Aqua","ELF812",31.95,80.99,"kself812.webp","kself812-groot.webp"],["Beige zand","Kingsize Aqua 4V 24 HRS","ELF661",26.95,68.32,"kstfelf661.webp","kstfelf661-sfeer.webp"],["Zacht grijs","Kingsize Aqua 4V 24 HRS","ELF662",26.95,68.32,"kstfelf662.webp","kstfelf662-sfeer.webp"],["Concrete anthracite","Smart Stone","6030",18.95,53.06,"st6030.webp","st6030-sfeer.webp"],["Concrete light grey","Smart Stone","6000",18.95,53.06,"st6000.webp","st6000-sfeer.webp"],["Granite dark","Smart Stone","6020",18.95,53.06,"st6020.webp","st6020-sfeer.webp"],["Beton tegel","Stone Expression","9560",23.95,60.35,"se9560.webp","se9560-sfeer.webp"],["Donkere tegel","Stone Expression","9570",23.95,60.35,"se9570.webp","se9570-sfeer.webp"],["Grijze tegel","Stone Expression","9580",23.95,60.35,"se9580.webp","se9580-sfeer.webp"],["Marmer tegel","Stone Expression","9550",23.95,60.35,"se9550.webp","se9550-sfeer.webp"],["Zand gouden tegel","Stone Expression","9600",23.95,60.35,"se9600.webp","se9600-sfeer.webp"],["Zand tegel","Stone Expression","9540",23.95,60.35,"se9540.webp","se9540-sfeer.webp"],["Gold stone XL","Urban Stone XL","4443",27.95,61.41,"us4443.webp"],["Grey granite XL","Urban Stone XL","30220",27.95,61.41,"us30220.webp"],["Grey stone XL","Urban Stone XL","3274",27.95,61.41,"us3274.webp"],["Light grey stone XL","Urban Stone XL","30090",27.95,61.41,"us30090.webp"],["Rusty stone XL","Urban Stone XL","4447",27.95,61.41,"us4447.webp"],["Sand stone XL","Urban Stone XL","4450",27.95,61.41,"us4450.webp"],["White Stone XL","Urban Stone XL","4448",27.95,61.41,"us4448.webp"]], 6) },
{ name: 'Visgraat laminaat', group: 'Vloeren', products: mk([["Visgraat donker bruin","Master Pieces","185",46.95,97.19,"mp185.webp","mp185-sfeer.webp"],["Visgraat grijs","Master Pieces","192",46.95,97.19,"mp192.webp","mp192-sfeer.webp"],["Visgraat natuur","Master Pieces","208",46.95,97.19,"mp208.webp","mp208-sfeer.webp"],["Visgraat bruin eiken","Ville Visgraat","63274",29.95,35.31,"ville63274.webp","ville63274-sfeer.webp"],["Visgraat donker eiken","Ville Visgraat","63273",29.95,35.31,"ville63273.webp","ville63273-sfeer.webp"],["Visgraat eiken natuur","Ville Visgraat","63262",29.95,35.31,"ville63262.webp","ville63262-sfeer.webp"],["Visgraat gerookt eiken","Ville Visgraat","63264",29.95,35.31,"ville63264.webp","ville63264-sfeer.webp"],["Visgraat grijs eiken","Ville Visgraat","63277",29.95,35.31,"ville63277.webp","ville63277-sfeer.webp"],["Visgraat licht eiken","Ville Visgraat","63276",29.95,35.31,"ville63276.webp","ville63276-sfeer.webp"],["Visgraat natuur","Ville Visgraat","64111",29.95,35.31,"ville64111.webp","ville64111-sfeer.webp"],["Visgraat natuur donker","Ville Visgraat","63271",29.95,35.31,"ville63271.webp","ville63271-sfeer.webp"],["Visgraat wit geaderd","Herringstone","23",29.95,26.15,"hs023.webp","hs023-sfeer.webp"],["Visgraat zwart leisteen","Herringstone","389",29.95,26.15,"hs389.webp","hs389-sfeer.webp"]], 7) }
];
var sel = (view < 0 || view > 7) ? 0 : view;
var INTRO = [
'Laminaat met kliksysteem: zonder lijm te leggen en prima zelf te doen. Een slijtvaste, betaalbare vloer met een natuurlijke houtlook. Kom de dessins bekijken in onze showroom.',
'Visgraatvloeren in PVC met een kliksysteem: geen lijm nodig en snel gelegd. PVC is waterbestendig en makkelijk schoon te houden. Zo krijg je de uitstraling van een klassieke visgraatvloer.',
'Visgraat PVC die op de ondergrond wordt verlijmd. Dat geeft een stevige vloer zonder kliknaden. De ondergrond moet wel vlak en schoon zijn, vraag ons gerust om advies.',
'PVC wandpanelen met een marmerlook, voor een luxe uitstraling zonder echt steen. Ze zijn waterbestendig en makkelijk schoon te maken, ook handig in de keuken of badkamer. Bekijk de uitvoeringen in onze showroom.',
'Wandpanelen met houtlook latten op een geluiddempende laag. Ze dempen galm en geven een ruimte direct sfeer. Beschikbaar in meerdere kleuren, van licht eiken tot zwart, kom ze bekijken in de showroom.',
'Vloeren in Hongaarse punt: een klassiek patroon waarbij de planken in een scherpe punt op elkaar aansluiten. Dat geeft een ruimte direct karakter en een luxe uitstraling. Kom de dessins bekijken in onze showroom.',
'Laminaat in een tegellook, met de uitstraling van beton, leisteen of marmer. Zo krijg je de sfeer van een tegelvloer, in lichte of juist donkere tinten. Kom de dessins bekijken in onze showroom.',
'Laminaat in een visgraatpatroon: de klassieke parketlook voor een betaalbare prijs. Prijzen per m² en per pak, kom de dessins bekijken in onze showroom.'
];

var jump = function (id, smooth) {
setTimeout(function () {
var el = document.getElementById(id);
if (el && el.scrollIntoView) el.scrollIntoView({ behavior: smooth ? 'smooth' : 'instant', block: 'start' });
}, smooth ? 80 : 0);
};
var stop = function (e) { if (e && e.preventDefault) e.preventDefault(); };
var CINE = ['c06198c6-6220-448f-ab5f-5ddad38c47be.jpg', 'IMG_2127.webp', 'b213159e-839c-4c8c-9822-754e3d9e163b.jpg', '46b31a75-6b80-4f23-838d-f39d89fc6ad7.jpg', 'IMG_1666.webp', 'dde75817-3653-41ad-9fef-138e7a0514da.jpg', 'd2efe171-6a21-4424-9f90-70800cd45f61.jpg', '04d3599b-ba5b-44ae-bc2c-a38eb7359a87.jpg', 'IMG_2125.webp', 'eb8c284e-0b81-42cb-a84f-16670e1108b2.jpg', 'b8de726a-b672-4a03-b83d-d20b9b985a23.jpg', '210d8ca3-72b3-4a9d-bb96-1cf687096bec.JPG', 'ffaac3a2-d913-444f-bbb5-0b4ac65b9044.jpg'];
var cineItems = [];
CINE.forEach(function (f, ci) { cineItems.push({ src: 'Cinewall/' + f, alt: 'Cinewall op maat, project ' + (ci + 1), load: ci < 4 ? 'eager' : 'lazy', open: function (e) { stop(e); self.setState({ cw: ci }); setTimeout(function () { var c = document.getElementById('cw-close'); if (c && c.focus) c.focus(); }, 0); } }); });
var CW_LED = [{ name: 'Koel wit', color: '#E8F1FF', f: 'b213159e-839c-4c8c-9822-754e3d9e163b.jpg' }, { name: 'Blauw', color: '#3B5BFF', f: 'd2efe171-6a21-4424-9f90-70800cd45f61.jpg' }, { name: 'Warm wit', color: '#FFC861', f: 'b8de726a-b672-4a03-b83d-d20b9b985a23.jpg' }];
var cwI = (typeof st.cw === 'number' && st.cw >= 0 && st.cw < CINE.length && view === 8) ? st.cw : -1;
var cwL = st.cwLed || 0;
var cwGo = function (d) { return function (e) { stop(e); if (self.state.cw >= 0) self.setState({ cw: (self.state.cw + d + CINE.length) % CINE.length }); }; };
var go = function (i) {
return function (e) {
stop(e);
self.setState({ view: i, menuOpen: false, searchOpen: false, shown: 8, cw: -1 });
jump('top', false);
};
};
var nav = function (id) {
return function (e) {
stop(e);
var wasHome = self.state.view < 0;
self.setState({ view: -1, menuOpen: false, searchOpen: false });
jump(id, wasHome);
};
};
window.__pf = window.__pf || {};
var MFAIL = window.__mFail = window.__mFail || {};
if (!window.__mFailHook) {
window.__mFailHook = true;
document.addEventListener('error', function (e) {
var t = e.target;
if (!t || t.tagName !== 'IMG') return;
var u = t.getAttribute('src') || '';
var m2 = u.match(/^vloeren2\/([a-z0-9-]+\.webp)$/);
if (m2 && !/-m\.webp$/.test(u)) { t.removeAttribute('srcset'); t.setAttribute('src', 'vloeren/' + m2[1]); return; }
var m = u.match(/^vloeren2?\/([a-z0-9]+)-m\.webp$/);
if (!m) return;
MFAIL[m[1]] = true;
t.removeAttribute('srcset');
t.setAttribute('src', vp(m[1] + '.webp'));
}, true);
}
var th = function (u) { var m = /^vloeren2?\/([a-z0-9]+)\.webp$/.exec(u); return m && !MFAIL[m[1]] && V2[m[1] + '-m.webp'] ? 'vloeren2/' + m[1] + '-m.webp' : u; };
var byKey = {};
data.forEach(function (c) { c.products.forEach(function (p) { if (p.img) byKey[p.img] = p; }); });
var favs = (st.favs || []).filter(function (k) { return byKey[k]; });
var quote = (st.quote || []).filter(function (k) { return byKey[k]; });
var isFav = function (k) { return favs.indexOf(k) >= 0; };
var setFavs = function (list) {
try { localStorage.setItem('fw-favs', JSON.stringify(list)); } catch (err) {}
self.setState({ favs: list });
};
var toggleFav = function (k) {
var l = favs.slice();
var i = l.indexOf(k);
if (i >= 0) l.splice(i, 1); else l.push(k);
setFavs(l);
};
var quoteMsg = function (keys) {
return keys.length ? 'Ik wil graag een offerte voor: ' + keys.map(function (k) { return (byKey[k].full || byKey[k].name); }).join(', ') + '.' : '';
};
var openQuote = function (keys) {
var form = {};
for (var k in self.state.form) form[k] = self.state.form[k];
var msg = quoteMsg(keys);
form['of-bericht'] = msg;
self.setState({ view: 11, menuOpen: false, searchOpen: false, lb: -1, form: form, quote: keys, autoMsg: msg, soort: -1, soortOpen: false });
var box = document.getElementById('of-bericht');
if (box) box.value = msg;
jump('top', false);
};
var ask = function (p) {
return function (e) {
stop(e);
if (p.img) { openQuote([p.img]); return; }
var form = {};
for (var k in self.state.form) form[k] = self.state.form[k];
var known = p.name.charAt(0) !== '[';
var msg = known ? 'Ik wil graag een offerte voor: ' + (p.full || p.name) + '.' : (form['of-bericht'] || '');
form['of-bericht'] = msg;
var next = { view: 11, menuOpen: false, searchOpen: false, form: form, quote: [], autoMsg: '', lb: -1 };
if (p.cat >= 0) next.soort = p.cat;
self.setState(next);
var box = document.getElementById('of-bericht');
if (box) box.value = msg;
jump('top', false);
};
};
var show = function (p, idx) {
var known = p.name.charAt(0) !== '[';
var text = known ? 'Hallo, ik heb interesse in ' + (p.full || p.name) + '. Kunnen jullie mij meer vertellen?' : 'Hallo, ik heb een vraag over jullie producten.';
var out = { loadMode: (idx || 0) < 4 ? 'eager' : 'lazy', prio: (idx || 0) < 2 ? 'high' : 'auto', sub: p.sub || '', hasSub: !!p.sub, pakText: p.pakText || '', hasPak: !!p.pakText, thumb: p.img ? th(p.img) : '', srcset: p.img && th(p.img) !== p.img ? th(p.img) + ' 480w, ' + p.img + ' 900w' : '', photo: p.photo, name: p.name, price: p.priceText || label(p), ask: ask(p), wa: WA + '?text=' + enc(text), img: p.img || '', hasImg: !!p.img, noImg: !p.img };
if (p.img) {
var on = isFav(p.img);
out.heartFill = on ? '#E5484D' : 'none';
out.heartStroke = on ? '#E5484D' : '#13244A';
out.favPressed = on ? 'true' : 'false';
out.favLabel = (on ? 'Uit selectie halen: ' : 'Zet in selectie: ') + p.name;
out.fav = function (e) { stop(e); toggleFav(p.img); };
out.open = function (e) {
stop(e);
self.setState({ lb: 0, lbKeys: [p.img] });
setTimeout(function () { var c = document.getElementById('lb-close'); if (c && c.focus) c.focus(); }, 0);
};
}
return out;
};

var products = data[sel].products.slice();
if (st.sort === 'asc' || st.sort === 'desc') {
var dir = st.sort === 'asc' ? 1 : -1;
products.sort(function (a, b) {
if (a.price == null && b.price == null) return 0;
if (a.price == null) return 1;
if (b.price == null) return -1;
return (a.price - b.price) * dir;
});
}

var pad = function (n) { return (n < 10 ? '0' : '') + n; };
var hm = function (m) { return pad(Math.floor(m / 60)) + ':' + pad(m % 60); };
var now = new Date();
var wd = now.getDay();
var mins = now.getHours() * 60 + now.getMinutes();
try {
var fmt = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Amsterdam', weekday: 'short', hour: '2-digit', minute: '2-digit', hour12: false });
var got = {};
fmt.formatToParts(now).forEach(function (p) { got[p.type] = p.value; });
var idx = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(got.weekday);
if (idx >= 0) { wd = idx; mins = (Number(got.hour) % 24) * 60 + Number(got.minute); }
} catch (err) {}
var sched = [[720, 960], null, [600, 1080], [600, 1080], [600, 1080], [600, 1080], [600, 1080]];
var dayNames = ['zondag', 'maandag', 'dinsdag', 'woensdag', 'donderdag', 'vrijdag', 'zaterdag'];
var todaySched = sched[wd];
var isOpenNow = !!todaySched && mins >= todaySched[0] && mins < todaySched[1];
var openText = '';
if (isOpenNow) openText = 'Sluit vandaag om ' + hm(todaySched[1]);
else if (todaySched && mins < todaySched[0]) openText = 'Opent vandaag om ' + hm(todaySched[0]);
else {
for (var step = 1; step <= 7 && !openText; step++) {
var nd = (wd + step) % 7;
if (sched[nd]) openText = 'Opent ' + (step === 1 ? 'morgen' : dayNames[nd]) + ' om ' + hm(sched[nd][0]);
}
}
var num = function (v) { var n = parseFloat(String(v || '').replace(',', '.')); return n > 0 ? n : 0; };
var cl = num(st.calc['calc-l']);
var cb = num(st.calc['calc-b']);
var area = cl * cb;
var need = area > 0 ? Math.ceil(area * (st.calc.extra ? 1.1 : 1)) : 0;
var nl = function (n) { return (Math.round(n * 10) / 10).toString().replace('.', ','); };

var shortNames = ['Laminaat', 'Visgraat PVC klik', 'Visgraat PVC plak', 'PVC marmerlook', 'Akoestisch', 'Hongaarse punt', 'Tegel laminaat', 'Visgraat laminaat'];
var cats = data.map(function (c, i) { return { name: c.name, short: shortNames[i], thumb: th((c.products.filter(function (x) { return x.img; })[0] || { img: 'fotos/tegellaminaat.webp' }).img), group: c.group, current: view === i, other: view !== i, go: go(i) }; });
var groupTabs = ['Vloeren', 'Wandpanelen'].map(function (g) {
var first = 0;
for (var gi = 0; gi < data.length; gi++) { if (data[gi].group === g) { first = gi; break; } }
var cur = view >= 0 && view <= 7 && data[sel].group === g;
return { name: g, current: cur, other: !cur, go: go(first) };
});
var soortOrder = [0, 6, 7, 1, 2, 5, 3, 4];
var pvcOn = sel === 1 || sel === 2;
var subCats = [0, 6, 7, 1, 5, 3, 4].map(function (i) {
var c = cats[i];
if (i !== 1) return c;
return { name: 'Visgraat PVC', short: 'Visgraat PVC', thumb: c.thumb, group: c.group, current: pvcOn, other: !pvcOn, go: go(1) };
}).filter(function (c) { return c.group === data[sel].group; });
var pvcTabs = [1, 2].map(function (i) { return { name: i === 1 ? 'Klik (zonder lijm)' : 'Plak (verlijmd)', current: sel === i, other: sel !== i, go: go(i) }; });
var CINE_SOORT = 100;
var soortNm = function (i) { return i === CINE_SOORT ? 'Cinewall op maat' : data[i].name; };
var soorten = soortOrder.concat([CINE_SOORT]).map(function (i, pos, arr) {
var c = i === CINE_SOORT ? { name: 'Cinewall op maat', group: 'Cinewalls' } : data[i];
var prevG = pos === 0 ? null : (arr[pos - 1] === CINE_SOORT ? 'Cinewalls' : data[arr[pos - 1]].group);
return {
name: c.name,
group: c.group,
head: pos === 0 || prevG !== c.group,
selected: st.soort === i,
sel: st.soort === i ? 'true' : 'false',
pick: function () { self.setState({ soort: i, soortOpen: false }); }
};
});

var f = st.form;
var val = function (k) { return (f[k] || '').trim(); };
var adres = (val('of-straat') + ' ' + val('of-huisnr') + ' ' + val('of-toev')).trim() + ', ' + val('of-postcode') + ' ' + val('of-plaats');
var quoteCats = [];
quote.forEach(function (k) { var c = byKey[k].cat; if (quoteCats.indexOf(c) < 0) quoteCats.push(c); });
var productLine = quote.length ? quoteCats.map(function (c) { return data[c].name; }).join(' + ') : (st.soort < 0 ? '' : soortNm(st.soort));
var PANEL_CATS = [3, 4];
var unit = quote.length ? (quoteCats.every(function (c) { return PANEL_CATS.indexOf(c) >= 0; }) ? 'stuks' : 'm2') : (st.soort === CINE_SOORT ? 'cine' : (PANEL_CATS.indexOf(st.soort) >= 0 ? 'stuks' : 'm2'));
window.__fwUnit = unit;
var offerteText = ['Offerteaanvraag via de website', '', 'Product: ' + productLine, (unit === 'cine' ? 'Formaat TV-kast: ' + val('of-cw-maat') + '\nKleur TV-kast: ' + val('of-cw-kleur') : (unit === 'stuks' ? 'Aantal stuks: ' : 'Aantal m2: ') + val('of-m2')), '', 'Naam: ' + (val('of-voornaam') + ' ' + val('of-achternaam')).trim(), 'Telefoon: ' + val('of-tel'), 'E-mail: ' + val('of-mail'), 'Adres: ' + adres, '', 'Bericht: ' + val('of-bericht')].join('\n');
var errors = {};
var order = ['of-voornaam', 'of-achternaam', 'of-tel', 'of-mail', 'of-straat', 'of-huisnr', 'of-postcode', 'of-plaats', 'soort', 'of-m2', 'of-cw-maat', 'of-cw-kleur'];
if (!quote.length && st.soort < 0) errors['soort'] = 'Kies een product.';
if (!val('of-voornaam')) errors['of-voornaam'] = 'Vul je voornaam in.';
if (!val('of-achternaam')) errors['of-achternaam'] = 'Vul je achternaam in.';
var digits = val('of-tel').replace(/\D/g, '');
if (digits.length < 10 || digits.length > 13) errors['of-tel'] = 'Vul een geldig telefoonnummer in.';
if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(val('of-mail'))) errors['of-mail'] = 'Vul een geldig e-mailadres in.';
if (unit === 'cine' && !val('of-cw-maat')) errors['of-cw-maat'] = 'Kies het formaat van de TV-kast.';
if (unit === 'cine' && !val('of-cw-kleur')) errors['of-cw-kleur'] = 'Kies de kleur van de TV-kast.';
if (unit !== 'cine' && !(parseFloat(val('of-m2').replace(',', '.')) > 0)) errors['of-m2'] = unit === 'stuks' ? 'Vul het aantal stuks in.' : 'Vul het aantal m² in.';
if (!val('of-straat')) errors['of-straat'] = 'Vul je straat in.';
if (!/^\d+/.test(val('of-huisnr'))) errors['of-huisnr'] = 'Vul je huisnummer in.';
if (!/^\d{4}\s?[A-Za-z]{2}$/.test(val('of-postcode'))) errors['of-postcode'] = 'Vul een geldige postcode in, bijvoorbeeld 1234 AB.';
if (!val('of-plaats')) errors['of-plaats'] = 'Vul je woonplaats in.';
var firstBad = null;
order.forEach(function (k) { if (firstBad === null && errors[k]) firstBad = k; });

var cerrors = {};
var cOrder = ['cf-voornaam', 'cf-achternaam', 'cf-mail', 'cf-tel', 'cf-vraag'];
if (!val('cf-voornaam')) cerrors['cf-voornaam'] = 'Vul je voornaam in.';
if (!val('cf-achternaam')) cerrors['cf-achternaam'] = 'Vul je achternaam in.';
if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(val('cf-mail'))) cerrors['cf-mail'] = 'Vul een geldig e-mailadres in.';
var cdigits = val('cf-tel').replace(/\D/g, '');
if (val('cf-tel') && (cdigits.length < 10 || cdigits.length > 13)) cerrors['cf-tel'] = 'Vul een geldig telefoonnummer in of laat het leeg.';
if (!val('cf-vraag')) cerrors['cf-vraag'] = 'Vul je vraag in.';
var cFirstBad = null;
cOrder.forEach(function (k) { if (cFirstBad === null && cerrors[k]) cFirstBad = k; });
var contactLines = ['Vraag via de website', '', 'Naam: ' + (val('cf-voornaam') + ' ' + val('cf-achternaam')).trim(), 'E-mail: ' + val('cf-mail')];
if (val('cf-tel')) contactLines.push('Telefoon: ' + val('cf-tel'));
if (val('cf-onderwerp')) contactLines.push('Onderwerp: ' + val('cf-onderwerp'));
contactLines.push('', 'Vraag: ' + val('cf-vraag'));
var contactText = contactLines.join('\n');
var allErrors = {};
if (st.tried) for (var ek in errors) allErrors[ek] = errors[ek];
if (st.cTried) for (var ck in cerrors) allErrors[ck] = cerrors[ck];

var allReal = [clickLam, tegel, visgraat, kunstgras];
var q = st.query.trim().toLowerCase();
var results = allReal.filter(function (p) { return !q || p.name.toLowerCase().indexOf(q) >= 0; }).map(show);

var lbKeys = st.lbKeys || [];
var lbN = lbKeys.length;
var lbKey = (st.lb >= 0 && st.lb < lbN) ? lbKeys[st.lb] : null;
var lbP = lbKey ? byKey[lbKey] : null;
var lbGo = function (d) { return function (e) { stop(e); if (lbN > 1) self.setState({ lb: (st.lb + d + lbN) % lbN }); }; };
var selNames = favs.map(function (k) { return (byKey[k].full || byKey[k].name); });
return {
lbOpen: !!lbP,
lbName: lbP ? lbP.name : '',
lbCount: lbP ? (st.lb + 1) + ' / ' + lbN : '',
lbSrc: lbP ? (lbP.room || lbKey) : '',
lbPreload: lbP && lbN > 1 ? [lbKeys[(st.lb + 1) % lbN], lbKeys[(st.lb - 1 + lbN) % lbN]].map(function (k) { return (byKey[k] && byKey[k].room) || k; }) : [],
lbMulti: lbN > 1,
lbFavOn: lbP ? isFav(lbKey) : false,
lbFavText: lbP && isFav(lbKey) ? 'In selectie' : 'Zet in selectie',
lbClose: function (e) { stop(e); self.setState({ lb: -1 }); },
lbPrev: lbGo(-1),
lbNext: lbGo(1),
lbFav: function (e) { stop(e); if (lbKey) toggleFav(lbKey); },
lbAsk: function (e) { stop(e); if (lbKey) openQuote([lbKey]); },
lbBackdrop: function (e) { if (e && e.target === e.currentTarget) self.setState({ lb: -1 }); },
selOpen: favs.length > 0 && view !== 11,
selText: favs.length === 1 ? '1 product gekozen' : favs.length + ' producten gekozen',
selThumbs: favs.slice(0, 3).map(function (k) { return { img: th(k), name: byKey[k].name }; }),
selWa: favs.length ? WA + '?text=' + enc('Hallo, ik heb interesse in: ' + selNames.join(', ') + '. Kunnen jullie mij meer vertellen?') : '',
selAsk: function (e) { stop(e); if (favs.length) openQuote(favs.slice()); },
selClear: function (e) { stop(e); setFavs([]); },
hasQuote: view === 11 && quote.length > 0,
noQuote: !(view === 11 && quote.length > 0),
quoteCatsText: quoteCats.map(function (c) { return data[c].name; }).join(' + '),
quoteItems: quote.map(function (k) {
return { name: byKey[k].name, img: th(k), remove: function (e) {
stop(e);
var l = quote.filter(function (x) { return x !== k; });
var next = { quote: l, soort: -1 };
var nf = favs.filter(function (x) { return x !== k; });
try { localStorage.setItem('fw-favs', JSON.stringify(nf)); } catch (err) {}
next.favs = nf;
var cur = (self.state.form['of-bericht'] || '').trim();
if (!cur || cur === self.state.autoMsg) {
var msg = quoteMsg(l);
var form = {};
for (var f in self.state.form) form[f] = self.state.form[f];
form['of-bericht'] = msg;
next.form = form;
next.autoMsg = msg;
var box = document.getElementById('of-bericht');
if (box) box.value = msg;
}
self.setState(next);
} };
}),
isHome: view < 0,
isCat: view >= 0 && view <= 7,
isOver: view === 10,
isCine: view === 8,
cwOpen: cwI >= 0,
cwSrc: cwI >= 0 ? 'Cinewall/' + CINE[cwI] : '',
cwAlt: cwI >= 0 ? 'Cinewall op maat, project ' + (cwI + 1) : '',
cwCount: cwI >= 0 ? (cwI + 1) + ' / ' + CINE.length : '',
cwClose: function (e) { stop(e); self.setState({ cw: -1 }); },
cwBackdrop: function (e) { if (e && e.target === e.currentTarget) self.setState({ cw: -1 }); },
cwPrev: cwGo(-1),
cwNext: cwGo(1),
cwLeds: CW_LED.map(function (l, i) { return { name: l.name, color: l.color, cls: i === cwL ? 'on' : '', pressed: i === cwL ? 'true' : 'false', pick: function (e) { stop(e); self.setState({ cwLed: i }); } }; }),
cwLedSrc: 'Cinewall/' + CW_LED[cwL].f,
cwLedAlt: 'Cinewall met ' + CW_LED[cwL].name.toLowerCase() + ' licht',
cwGoAkoe: go(4),
cwGoMarmer: go(3),
isOfferte: view === 11,
isContact: view === 12,
isThanks: view === 13,
isPrivacy: view === 14,
thanksOfferte: st.thanksKind === 'offerte',
thanksContact: st.thanksKind !== 'offerte',
cats: cats,
groupTabs: groupTabs,
subCats: subCats,
pvcTabs: pvcTabs,
isPvc: pvcOn,
soorten: soorten,
floors: soortOrder.map(function (i) { return cats[i]; }).filter(function (c) { return c.group === 'Vloeren'; }),
walls: soortOrder.map(function (i) { return cats[i]; }).filter(function (c) { return c.group === 'Wandpanelen'; }),
catName: pvcOn ? 'Visgraat PVC' : data[sel].name,
catIntro: INTRO[sel],
catHero: ({ 0: 'fotos/categorie-laminaat.webp', 1: 'fotos/categorie-visgraat-pvc-klik.webp', 2: 'fotos/categorie-visgraat-pvc-plak.webp', 3: 'fotos/categorie-pvc-marmerlook-panelen.webp', 4: 'fotos/categorie-akoestische-panelen.webp', 5: 'fotos/categorie-hongaarse-punt.webp', 6: 'fotos/categorie-tegel.webp', 7: 'fotos/categorie-visgraat.webp' })[sel] || (data[sel].products[0] && data[sel].products[0].img) || '',
catGroup: data[sel].group,
catCount: data[sel].products.length + ' producten',
examples: (function () { var ex = products.slice(0, st.shown || 8).map(show); setTimeout(function () { products.slice(0, (st.shown || 8) + 8).forEach(function (q) { if (q.img && !window.__pf[q.img]) { window.__pf[q.img] = 1; var im = new Image(); im.src = q.img; } }); }, 400); return ex; })(),
hasMore: products.length > (st.shown || 8),
moreLeft: String(Math.max(0, products.length - (st.shown || 8))),
usps: ['Alleen A-merken', 'Laagste prijs', 'Altijd garantie', 'Showroom van 3.000 m²', 'Beste service'],
hours: [
{ day: 'Maandag', time: 'Gesloten', cls: wd === 1 ? 'hrow closed today' : 'hrow closed', today: wd === 1 },
{ day: 'Dinsdag', time: '10:00 – 18:00', cls: wd === 2 ? 'hrow today' : 'hrow', today: wd === 2 },
{ day: 'Woensdag', time: '10:00 – 18:00', cls: wd === 3 ? 'hrow today' : 'hrow', today: wd === 3 },
{ day: 'Donderdag', time: '10:00 – 18:00', cls: wd === 4 ? 'hrow today' : 'hrow', today: wd === 4 },
{ day: 'Vrijdag', time: '10:00 – 18:00', cls: wd === 5 ? 'hrow today' : 'hrow', today: wd === 5 },
{ day: 'Zaterdag', time: '10:00 – 18:00', cls: wd === 6 ? 'hrow today' : 'hrow', today: wd === 6 },
{ day: 'Zondag', time: '12:00 – 16:00', cls: wd === 0 ? 'hrow today' : 'hrow', today: wd === 0 }
],
go0: cats[0].go,
go1: cats[1].go,
go2: cats[2].go,
go3: cats[3].go,
go4: cats[4].go,
go5: cats[5].go,
go6: cats[6].go,
go7: cats[7].go,
goHome: nav('top'),
navOver: go(10),
navCine: go(8),
cineItems: cineItems,
cineAsk: function (e) {
stop(e);
var msg = 'Ik wil graag een offerte voor een cinewall op maat. Hierbij de wensen: ';
var form = {};
for (var k in self.state.form) form[k] = self.state.form[k];
form['of-bericht'] = msg;
self.setState({ view: 11, menuOpen: false, searchOpen: false, form: form, quote: [], autoMsg: '', lb: -1, soort: 100, soortOpen: false });
var box = document.getElementById('of-bericht');
if (box) box.value = msg;
jump('top', false);
},
cineWa: WA + '?text=' + enc('Hallo, ik heb interesse in een cinewall op maat. Kunnen jullie mij meer vertellen?'),
navOfferte: go(11),
navContact: go(12),
navPrivacy: go(14),
rvPrev: function () { var t = document.getElementById('rv-track'); if (t) t.scrollBy({ left: -380, behavior: 'smooth' }); },
rvNext: function () { var t = document.getElementById('rv-track'); if (t) t.scrollBy({ left: 380, behavior: 'smooth' }); },
askTegel: ask(tegel),
askVisgraat: ask(visgraat),
askKunstgras: ask(kunstgras),
sendLabel: st.sending ? 'Bezig met versturen…' : 'Verstuur bericht',
sendErrO: !!st.sendErrO,
sendErrC: !!st.sendErrC,
setField: function (e) {
var t = e && e.target;
if (!t || !t.id) return;
var form = {};
for (var k in self.state.form) form[k] = self.state.form[k];
form[t.id] = t.value;
self.setState({ form: form });
},
setSort: function (e) { self.setState({ sort: e.target.value }); },
soortName: st.soort < 0 ? 'Kies een product' : soortNm(st.soort),
soortOpen: !!st.soortOpen,
offCine: unit === 'cine',
offNotCine: unit !== 'cine',
sent: !!st.sent,
resetForm: function () {
['of-voornaam', 'of-achternaam', 'of-tel', 'of-mail', 'of-m2', 'of-straat', 'of-huisnr', 'of-toev', 'of-postcode', 'of-plaats', 'of-bericht', 'of-cw-maat', 'of-cw-kleur'].forEach(function (id) {
var el = document.getElementById(id);
if (el) el.value = '';
});
self.setState({ form: {}, soort: -1, tried: false, sent: false, soortOpen: false, quote: [], autoMsg: '' });
},
isOpenNow: isOpenNow,
isClosedNow: !isOpenNow,
openDetail: openText,
calcResult: need > 0 ? need + ' m²' : '– m²',
calcSub: need > 0 ? ('Kamer van ' + nl(area) + ' m²' + (st.calc.extra ? ', plus 10% extra voor snijverlies' : ', zonder extra')) : 'Vul de lengte en breedte van de kamer in.',
setCalc: function (e) {
var t = e && e.target;
if (!t || !t.id) return;
var calc = {};
for (var k in self.state.calc) calc[k] = self.state.calc[k];
if (t.id === 'calc-extra') calc.extra = !!t.checked; else calc[t.id] = t.value;
self.setState({ calc: calc });
},
calcToOfferte: function (e) {
stop(e);
if (!(need > 0)) {
var miss = document.getElementById(cl > 0 ? 'calc-b' : 'calc-l');
if (miss && miss.focus) miss.focus();
return;
}
var form = {};
for (var k in self.state.form) form[k] = self.state.form[k];
form['of-m2'] = String(need);
self.setState({ view: 11, menuOpen: false, searchOpen: false, form: form });
var box = document.getElementById('of-m2');
if (box) box.value = String(need);
jump('top', false);
},
errors: allErrors,
formInvalid: st.tried && firstBad !== null,
cSent: !!st.cSent,
cInvalid: !!st.cTried && cFirstBad !== null,
cSubmit: function (e) {
stop(e);
if (cFirstBad === null) {
if (self.state.sending) return;
self.setState({ sending: true, sendErrC: false });
sendMessage(val('cf-onderwerp') || 'Vraag via de website', (val('cf-voornaam') + ' ' + val('cf-achternaam')).trim(), val('cf-mail'), val('cf-tel'), contactText, function () {
['cf-voornaam', 'cf-achternaam', 'cf-mail', 'cf-tel', 'cf-onderwerp', 'cf-vraag'].forEach(function (id) { var el = document.getElementById(id); if (el) el.value = ''; });
var nf = {};
for (var k in self.state.form) if (k.indexOf('cf-') !== 0) nf[k] = self.state.form[k];
self.setState({ form: nf, cTried: false, cSent: false, sending: false, sendErrC: false, menuOpen: false, searchOpen: false });
goThanks('contact');
}, function () { self.setState({ sending: false, sendErrC: true }); });
return;
}
self.setState({ cTried: true });
var el = document.getElementById(cFirstBad);
if (el) {
if (el.focus) el.focus();
if (el.scrollIntoView) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
}
},
cReset: function () {
var next = {};
for (var k in self.state.form) if (k.indexOf('cf-') !== 0) next[k] = self.state.form[k];
cOrder.concat(['cf-onderwerp']).forEach(function (id) {
var el = document.getElementById(id);
if (el) el.value = '';
});
self.setState({ form: next, cTried: false, cSent: false });
},
submitCheck: function (e) {
stop(e);
if (firstBad === null) {
if (self.state.sending) return;
self.setState({ sending: true, sendErrO: false });
sendMessage('Offerteaanvraag via de website', (val('of-voornaam') + ' ' + val('of-achternaam')).trim(), val('of-mail'), val('of-tel'), offerteText, function () {
['of-voornaam', 'of-achternaam', 'of-tel', 'of-mail', 'of-m2', 'of-straat', 'of-huisnr', 'of-toev', 'of-postcode', 'of-plaats', 'of-bericht', 'of-cw-maat', 'of-cw-kleur'].forEach(function (id) { var el = document.getElementById(id); if (el) el.value = ''; });
self.setState({ form: {}, soort: -1, tried: false, sent: false, soortOpen: false, quote: [], autoMsg: '', sending: false, sendErrO: false, menuOpen: false, searchOpen: false });
goThanks('offerte');
}, function () { self.setState({ sending: false, sendErrO: true }); });
return;
}
self.setState({ tried: true, soortOpen: false });
var el = document.getElementById(firstBad === 'soort' ? 'soort-btn' : firstBad);
if (el) {
if (el.focus) el.focus();
if (el.scrollIntoView) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
}
},
toggleSoort: function () { self.setState({ soortOpen: !self.state.soortOpen }); },
searchOpen: st.searchOpen,
toggleSearch: function (e) {
stop(e);
self.setState({ searchOpen: !self.state.searchOpen, menuOpen: false, query: '' });
var box = document.getElementById('zoek');
if (box) { box.value = ''; if (self.state.searchOpen && box.focus) box.focus(); }
},
setQuery: function (e) { self.setState({ query: e.target.value }); },
results: results,
noResults: results.length === 0,
closeMenu: function () { self.setState({ menuOpen: false }); },
menuOpen: st.menuOpen,
menuClosed: !st.menuOpen,
showMore: function () { self.setState({ shown: (self.state.shown || 8) + 8 }); },
toggleMenu: function () { self.setState({ menuOpen: !self.state.menuOpen, searchOpen: false }); }
};
};

var app = new App();

function esc(v) {
return String(v == null ? '' : v).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}
function resolve(path, scope) {
var parts = path.split('.');
var v = (scope && Object.prototype.hasOwnProperty.call(scope, parts[0])) ? scope[parts[0]] : vals[parts[0]];
for (var i = 1; i < parts.length && v != null; i++) v = v[parts[i]];
return v;
}
function each(root, sel, fn) { Array.prototype.forEach.call(root.querySelectorAll(sel), fn); }



var lastView = null;
function render() {
var keepY = window.pageYOffset || 0;
var sameView = lastView === app.state.view;
if (sameView) document.body.style.minHeight = document.documentElement.scrollHeight + 'px';
vals = app.renderVals();
each(document, '[data-for]', function (host) {
var tpl = host.querySelector('template');
if (!tpl) return;
Array.prototype.slice.call(host.children).forEach(function (ch) { if (ch !== tpl) host.removeChild(ch); });
var list = vals[host.getAttribute('data-for')] || [];
var as = host.getAttribute('data-as');
var src = tpl.innerHTML;
list.forEach(function (item) {
var scope = {};
scope[as] = item;
var html = src.replace(/\{\{\s*([\w.$]+)\s*\}\}/g, function (m, p) { return esc(resolve(p, scope)); });
var box = document.createElement('template');
box.innerHTML = html;
var frag = box.content;
each(frag, '[data-if]', function (el) {
if (!resolve(el.getAttribute('data-if'), scope)) { if (el.parentNode) el.parentNode.removeChild(el); }
else el.removeAttribute('data-if');
});
each(frag, '[data-click]', function (el) {
var fn = resolve(el.getAttribute('data-click'), scope);
el.removeAttribute('data-click');
if (typeof fn === 'function') el.addEventListener('click', fn);
});
host.appendChild(frag);
});
});
each(document, '[data-if]', function (el) { el.hidden = !resolve(el.getAttribute('data-if')); });
each(document, '[data-text]', function (el) {
var t = String(resolve(el.getAttribute('data-text')));
if (el.textContent !== t) el.textContent = t;
});
each(document, '[data-err]', function (el) {
var id = el.getAttribute('data-err');
var msg = vals.errors[id] || '';
if (el.textContent !== msg) el.textContent = msg;
var field = document.getElementById(id);
if (field) {
field.classList.toggle('invalid', !!msg);
if (msg) field.setAttribute('aria-invalid', 'true'); else field.removeAttribute('aria-invalid');
}
});
each(document, '[data-href]', function (el) {
var url = resolve(el.getAttribute('data-href'));
if (url) {
el.setAttribute('href', url);
el.removeAttribute('role');
el.removeAttribute('tabindex');
} else {
el.removeAttribute('href');
el.setAttribute('role', 'button');
el.setAttribute('tabindex', '0');
}
});
each(document, '[data-src]', function (el) {
var u = resolve(el.getAttribute('data-src'));
if (u && el.getAttribute('src') !== u) el.setAttribute('src', u);
el.setAttribute('alt', el.hasAttribute('data-alt') ? String(resolve(el.getAttribute('data-alt'))) : vals.catName + ' in een woonkamer');
});
var m2Lbl = document.querySelector('label[for="of-m2"]');
var fwUnit = window.__fwUnit || 'm2';
var m2Html = fwUnit === 'cine' ? 'Aantal m² <span style="font-weight: 400; color: #6B7487">(optioneel bij een cinewall)</span>' : (fwUnit === 'stuks' ? 'Aantal stuks' : 'Aantal m²') + ' <span class="req" aria-hidden="true">*</span>';
if (m2Lbl && m2Lbl.innerHTML !== m2Html) m2Lbl.innerHTML = m2Html;
var m2Box = document.getElementById('of-m2');
if (m2Box) m2Box.setAttribute('placeholder', fwUnit === 'stuks' ? 'Bijv. 10' : 'Bijv. 40');
var soortBtn = document.getElementById('soort-btn');
if (soortBtn) {
soortBtn.setAttribute('aria-expanded', app.state.soortOpen ? 'true' : 'false');
soortBtn.classList.toggle('dd-empty', app.state.soort < 0);
soortBtn.classList.toggle('invalid', !!vals.errors.soort);
}
var lbImg = document.getElementById('lb-img');
if (lbImg) {
if (vals.lbOpen) {
if (lbImg.getAttribute('src') !== vals.lbSrc) lbImg.setAttribute('src', vals.lbSrc);
lbImg.setAttribute('alt', vals.lbName);
(vals.lbPreload || []).forEach(function (u) { var im = new Image(); im.src = u; });
} else if (lbImg.getAttribute('src')) {
lbImg.removeAttribute('src');
}
}
var lbFavBtn = document.getElementById('lb-fav');
if (lbFavBtn) {
lbFavBtn.classList.toggle('on', !!vals.lbFavOn);
lbFavBtn.setAttribute('aria-pressed', vals.lbFavOn ? 'true' : 'false');
}
var ttl = TITLES[String(app.state.view)];
if (ttl && document.title !== ttl) document.title = ttl;
document.body.style.overflow = (vals.lbOpen || vals.cwOpen) ? 'hidden' : '';
document.body.classList.toggle('has-bar', !!vals.selOpen);
lastView = app.state.view;
if (!sameView) {
each(document, '.subnav', function (box) {
var on = box.querySelector('.chip.on');
if (!on || box.offsetParent === null) return;
var chips = Array.prototype.slice.call(box.querySelectorAll('.chip'));
var i = chips.indexOf(on);
if (i <= 0) { box.scrollLeft = 0; return; }
var prev = chips[i - 1];
var pad = parseFloat(getComputedStyle(box).paddingLeft) || 0;
var bl = box.getBoundingClientRect().left;
var pl = prev.getBoundingClientRect().left - bl + box.scrollLeft;
box.scrollLeft = Math.max(0, pl + prev.offsetWidth / 2);
});
}
if (sameView) {
document.body.style.minHeight = '';
if (Math.abs((window.pageYOffset || 0) - keepY) > 1) window.scrollTo(0, keepY);
}
}

function route() {
if (settingHash) return;
var name = '';
try { name = location.hash.replace('#', ''); } catch (err) { name = ''; }
var view = null;
for (var k in ROUTES) if (ROUTES[k] === name && name !== '') view = Number(k);
if (view === null) {
if (app.state.view === -1) return;
if (name !== '') return;
view = -1;
}
if (view !== app.state.view) {
app.state.view = view;
app.state.menuOpen = false;
app.state.searchOpen = false;
render();
var top = document.getElementById('top');
if (top && top.scrollIntoView) top.scrollIntoView({ behavior: 'instant', block: 'start' });
}
}

each(document, '[data-click]', function (el) {
var path = el.getAttribute('data-click');
el.addEventListener('click', function (e) {
var fn = resolve(path);
if (typeof fn === 'function') fn(e);
});
});
each(document, '[data-change]', function (el) {
var path = el.getAttribute('data-change');
var handler = function (e) {
var fn = resolve(path);
if (typeof fn === 'function') fn(e);
};
el.addEventListener('input', handler);
el.addEventListener('change', handler);
});
var form = document.getElementById('offerte-form');
if (form) form.addEventListener('submit', function (e) { e.preventDefault(); });
document.addEventListener('click', function (e) {
if (!app.state.soortOpen) return;
var t = e.target;
if (t && t.closest && t.closest('.dd')) return;
app.setState({ soortOpen: false });
});
document.addEventListener('keydown', function (e) {
if (vals.cwOpen) {
if (e.key === 'Escape') vals.cwClose();
else if (e.key === 'ArrowLeft') vals.cwPrev();
else if (e.key === 'ArrowRight') vals.cwNext();
return;
}
if (app.state.lb >= 0) {
if (e.key === 'Escape') vals.lbClose();
else if (e.key === 'ArrowLeft') vals.lbPrev();
else if (e.key === 'ArrowRight') vals.lbNext();
return;
}
if (e.key === 'Escape' && app.state.soortOpen) app.setState({ soortOpen: false });
});
each(document, '[data-href]', function (el) {
el.addEventListener('keydown', function (e) {
if (el.hasAttribute('href')) return;
if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); el.click(); }
});
});
var lbEl = document.getElementById('lb');
if (lbEl) {
var swipeX = null;
lbEl.addEventListener('touchstart', function (e) { swipeX = e.touches[0].clientX; }, { passive: true });
lbEl.addEventListener('touchend', function (e) {
if (swipeX === null) return;
var dx = e.changedTouches[0].clientX - swipeX;
swipeX = null;
if (Math.abs(dx) > 50) { if (dx < 0) vals.lbNext(); else vals.lbPrev(); }
}, { passive: true });
}
if ('IntersectionObserver' in window && !(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches)) {
var io = new IntersectionObserver(function (entries) {
entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
}, { threshold: 0.08, rootMargin: '0px 0px -20px 0px' });
document.documentElement.classList.add('js-rv');
var homeEl = document.querySelector('[data-if="isHome"]');
each(homeEl || document, '.view', function (v) {
if (!homeEl) return;
Array.prototype.slice.call(v.children).forEach(function (el, i) {
if (i === 0 || el.tagName !== 'SECTION') return;
el.classList.add('rv');
io.observe(el);
});
});
}
var warm = [];
var warmList = [];
for (var wk in PRELOAD) warmList.push(PRELOAD[wk]);
var warmStep = function () {
warmList.splice(0, 6).forEach(function (u) { var im = new Image(); im.src = u; warm.push(im); });
if (warmList.length) setTimeout(warmStep, 120);
};
warmList.length = Math.min(warmList.length, 0);
var fillInsta = function () {
var box = document.getElementById('insta-track');
var sec = document.getElementById('insta');
if (!box || !sec || !instaPosts || !instaPosts.length) return;
if (box.children.length) { sec.hidden = false; return; }
instaPosts.slice(0, 12).forEach(function (p) {
var src = (p.sizes && p.sizes.medium && p.sizes.medium.mediaUrl) || p.thumbnailUrl || p.mediaUrl;
if (!src || !p.permalink) return;
var a = document.createElement('a');
a.className = 'ig-card';
a.href = p.permalink;
a.target = '_blank';
a.rel = 'noopener';
var im = document.createElement('img');
im.src = src;
im.loading = 'lazy';
im.alt = (p.caption || 'Instagram-post van Floors & Walls').slice(0, 120);
a.appendChild(im);
box.appendChild(a);
});
if (box.children.length) sec.hidden = false;
};
var loadInsta = function () {
if (!INSTA_FEED) return;
try {
fetch(INSTA_FEED).then(function (r) { return r.json(); }).then(function (d) {
instaPosts = (d && d.posts) || (Array.isArray(d) ? d : []);
fillInsta();
}).catch(function () {});
} catch (err) {}
};
window.addEventListener('hashchange', route);
render();
loadInsta();
route();

// Review-datums lopen automatisch mee met de tijd
var fillReviewDates = function () {
  var els = document.querySelectorAll('.rv-date');
  var now = Date.now();
  for (var i = 0; i < els.length; i++) {
    var t = Date.parse(els[i].getAttribute('data-d') + 'T12:00:00');
    if (isNaN(t)) continue;
    var d = Math.max(0, Math.floor((now - t) / 86400000));
    var txt;
    if (d < 1) txt = 'vandaag';
    else if (d < 7) txt = d === 1 ? 'een dag' : d + ' dagen';
    else if (d < 30) { var w = Math.floor(d / 7); txt = w === 1 ? 'een week' : w + ' weken'; }
    else if (d < 365) { var mo = Math.floor(d / 30.44); txt = mo <= 1 ? 'een maand' : mo + ' maanden'; }
    else { var y = Math.floor(d / 365.25); txt = y <= 1 ? 'een jaar' : y + ' jaar'; }
    if (els[i].textContent !== txt) els[i].textContent = txt;
  }
};
fillReviewDates();
setInterval(function () { render(); fillInsta(); fillReviewDates(); }, 60000);
})();
