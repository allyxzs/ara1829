// Trilingual page (EN default / PT / ES), ticket-stub interface.
export const I18N: Record<string, Record<string, string>> = {
 "en": {
  "demo": "Load demo",
  "details": "Breakdown",
  "error": "Could not calculate — check the values.",
  "f_attractions": "Attractions (JSON)",
  "f_pass_days": "Pass days",
  "f_pass_price": "Pass price",
  "f_transport_per_day": "Transport value / day",
  "hero_hint": "Tap a stub to include or drop that attraction from the pile.",
  "loading": "Loading demo…",
  "local": "Local only · 127.0.0.1 · no cloud",
  "results": "Results",
  "run": "Calculate",
  "s_break_even": "Break-even attractions",
  "s_hours_per_day": "Visit hours / day",
  "s_pass_price": "Pass price",
  "s_roi_pct": "Return %",
  "s_savings": "Savings",
  "s_value": "Included value",
  "subtitle": "Does the city pass pay for itself? Count the stubs before you buy.",
  "title": "City Pass Calculator",
  "v_borderline": "Borderline — depends on your pace",
  "v_not_worth": "Not worth it — pay at the door",
  "v_worth_it": "Worth it — the pass pays for itself",
  "verdict": "Verdict",
  "w_expensive_excluded": "An expensive attraction is NOT included in the pass — budget it separately.",
  "w_never_breaks_even": "Even visiting everything included does not cover the pass price.",
  "w_too_many_hours": "Packed days: over 9 visiting hours a day is exhausting; drop or move an attraction.",
  "warnings": "Heads up"
 },
 "es": {
  "demo": "Cargar demo",
  "details": "Desglose",
  "error": "No se pudo calcular — revisa los valores.",
  "f_attractions": "Atracciones (JSON)",
  "f_pass_days": "Días del pase",
  "f_pass_price": "Precio del pase",
  "f_transport_per_day": "Valor del transporte / día",
  "hero_hint": "Toca un talón para incluir o quitar esa atracción de la pila.",
  "loading": "Cargando demo…",
  "local": "Solo local · 127.0.0.1 · sin nube",
  "results": "Resultados",
  "run": "Calcular",
  "s_break_even": "Atracciones p/ equilibrio",
  "s_hours_per_day": "Horas de visita / día",
  "s_pass_price": "Precio del pase",
  "s_roi_pct": "Retorno %",
  "s_savings": "Ahorro",
  "s_value": "Valor incluido",
  "subtitle": "¿El pase de ciudad se paga solo? Cuenta los talones antes de comprar.",
  "title": "Calculadora de Pase de Ciudad",
  "v_borderline": "Al límite — depende de tu ritmo",
  "v_not_worth": "No merece la pena — paga en puerta",
  "v_worth_it": "Merece la pena — el pase se paga solo",
  "verdict": "Veredicto",
  "w_expensive_excluded": "Una atracción cara NO está incluida en el pase — presupuéstala aparte.",
  "w_never_breaks_even": "Ni visitando todo lo incluido se cubre el precio del pase.",
  "w_too_many_hours": "Días saturados: más de 9 horas de visita al día agota; quita o mueve una atracción.",
  "warnings": "Atención"
 },
 "pt": {
  "demo": "Carregar demo",
  "details": "Detalhamento",
  "error": "Não deu para calcular — confira os valores.",
  "f_attractions": "Atrações (JSON)",
  "f_pass_days": "Dias do passe",
  "f_pass_price": "Preço do passe",
  "f_transport_per_day": "Valor do transporte / dia",
  "hero_hint": "Toque num canhoto para incluir ou tirar aquela atração da pilha.",
  "loading": "Carregando demo…",
  "local": "Só local · 127.0.0.1 · sem nuvem",
  "results": "Resultados",
  "run": "Calcular",
  "s_break_even": "Atrações p/ equilíbrio",
  "s_hours_per_day": "Horas de visita / dia",
  "s_pass_price": "Preço do passe",
  "s_roi_pct": "Retorno %",
  "s_savings": "Economia",
  "s_value": "Valor incluído",
  "subtitle": "O passe da cidade se paga? Conte os canhotos antes de comprar.",
  "title": "Calculadora de Passe da Cidade",
  "v_borderline": "No limite — depende do seu ritmo",
  "v_not_worth": "Não vale — pague na porta",
  "v_worth_it": "Vale a pena — o passe se paga",
  "verdict": "Veredito",
  "w_expensive_excluded": "Uma atração cara NÃO está incluída no passe — orce à parte.",
  "w_never_breaks_even": "Mesmo visitando tudo que está incluído, não cobre o preço do passe.",
  "w_too_many_hours": "Dias lotados: mais de 9 horas de visita por dia cansa; tire ou mova uma atração.",
  "warnings": "Atenção"
 }
};

const PAGE = `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>ARA 1829 — City Pass Calculator</title>
<style>
*{box-sizing:border-box}body{margin:0;font-family:system-ui,-apple-system,'Segoe UI',sans-serif;background:#070b14;color:#eef4ff;min-height:100vh}
body::before{content:'';position:fixed;inset:0;background:radial-gradient(720px 420px at 12% -6%,#e879f933,transparent 60%),radial-gradient(640px 420px at 96% 108%,#818cf822,transparent 60%),linear-gradient(160deg,#0a1020,#070b14 55%,#0b0f1c);z-index:-1}
.wrap{max-width:1180px;margin:0 auto;padding:22px 18px 44px}
.top{display:flex;flex-wrap:wrap;gap:14px;align-items:center;justify-content:space-between}
.brand{display:flex;gap:14px;align-items:center;flex-wrap:wrap}
.logo{width:54px;height:54px;border-radius:16px;background:linear-gradient(140deg,#e879f9,#818cf8);display:grid;place-items:center;font-weight:900;color:#0a0f1a;font-size:15px;box-shadow:0 10px 30px #e879f944}
h1{font-size:clamp(24px,4vw,38px);margin:0;letter-spacing:-.02em}
.sub{color:#a9bad6;margin:4px 0 0;max-width:640px}
.pills{display:flex;gap:8px;flex-wrap:wrap}
.pill{border:1px solid #ffffff2e;background:#ffffff14;color:#dbe7ff;border-radius:999px;padding:8px 16px;cursor:pointer;font-weight:700;backdrop-filter:blur(8px)}
.pill.on{background:#e879f9;color:#0a0f1a;border-color:transparent}
.grid{display:grid;gap:18px;margin-top:20px}
.layout-a .grid{grid-template-columns:1fr}.layout-a .cols{display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:18px}
.layout-b .grid{grid-template-columns:minmax(300px,5fr) minmax(300px,6fr)}
.layout-c .grid{grid-template-columns:minmax(300px,6fr) minmax(280px,5fr)}
.layout-d .grid{grid-template-columns:minmax(320px,6fr) minmax(280px,5fr)}
@media(max-width:820px){.grid{grid-template-columns:1fr!important}}
.card{background:#ffffff10;border:1px solid #ffffff22;border-radius:24px;padding:20px;backdrop-filter:blur(14px);box-shadow:0 18px 44px #00000055;min-width:0}
.card h2{margin:0 0 14px;font-size:17px;letter-spacing:.04em;text-transform:uppercase;color:#e879f9}
.fields{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:12px}
label{font-size:13px;color:#b9c9e4;display:flex;flex-direction:column;gap:6px}
input,select,textarea{background:#0a1222cc;border:1px solid #ffffff2a;border-radius:12px;color:#fff;padding:10px 12px;font-size:15px;width:100%}
textarea{font-family:ui-monospace,monospace;font-size:12.5px;min-height:150px}
.btns{display:flex;gap:10px;flex-wrap:wrap;margin-top:16px}
.btn{background:linear-gradient(135deg,#e879f9,#818cf8);color:#0a0f1a;border:0;border-radius:999px;padding:12px 24px;font-weight:900;cursor:pointer;font-size:15px}
.btn.ghost{background:#ffffff14;color:#e6efff;border:1px solid #ffffff2e}
.stats{display:grid;grid-template-columns:repeat(auto-fit,minmax(128px,1fr));gap:12px}
.stat{background:#0a1222aa;border:1px solid #ffffff1e;border-radius:18px;padding:14px}
.stat b{display:block;font-size:clamp(22px,3vw,32px);color:#e879f9;letter-spacing:-.02em;overflow-wrap:anywhere}
.stat span{font-size:12px;color:#a9bad6;text-transform:uppercase;letter-spacing:.05em}
table{width:100%;border-collapse:collapse;font-size:14px}td,th{padding:8px 6px;border-bottom:1px solid #ffffff18;text-align:left;overflow-wrap:anywhere}
.warn{background:#f59e0b22;border:1px solid #f59e0b66;border-radius:14px;padding:10px 14px;margin-top:10px;font-size:14px}
.verdict{font-size:19px;font-weight:800;color:#818cf8;margin:6px 0}
.hint{color:#93a7c8;font-size:13px;margin-top:10px}
footer{color:#7e92b5;font-size:13px;margin-top:24px;display:flex;gap:10px;flex-wrap:wrap;justify-content:space-between}
.stubs{display:flex;gap:12px;flex-wrap:wrap}
.stub{flex:1 1 96px;min-width:92px;border:2px solid #e879f9;border-radius:16px;padding:14px 10px;text-align:center;cursor:pointer;background:#14102a;position:relative;transition:all .2s}
.stub::after{content:'';position:absolute;left:8px;right:8px;bottom:44px;border-top:3px dashed #ffffff44}
.stub b{display:block;font-size:26px;color:#e879f9;margin-top:22px}
.stub span{font-size:12px;color:#c4b5fd;text-transform:uppercase;letter-spacing:.05em}
.stub.off{opacity:.32;filter:grayscale(1);transform:rotate(-2deg)}</style></head>
<body class="layout-c"><div class="wrap">
<header class="top"><div class="brand"><div class="logo">ARA<br>1829</div>
<div><h1 data-i18n="title"></h1><p class="sub" data-i18n="subtitle"></p></div></div>
<nav class="pills"><button class="pill" data-lang="en">EN</button><button class="pill" data-lang="pt">PT</button><button class="pill" data-lang="es">ES</button></nav></header>
<div class="grid"><div style="display:grid;gap:18px"><section class="card"><h2 data-i18n="hero_hint"></h2>
<div class="stubs" id="stubs"></div><p class="hint" id="stubCount"></p></section><section class="card"><h2 data-i18n="run"></h2><div class="fields"><label><span data-i18n="f_pass_price"></span><input type="number" step="any" data-field="pass_price" id="f_pass_price" value="109"></label>
<label><span data-i18n="f_pass_days"></span><input type="number" step="any" data-field="pass_days" id="f_pass_days" value="2"></label>
<label><span data-i18n="f_transport_per_day"></span><input type="number" step="any" data-field="transport_per_day" id="f_transport_per_day" value="9"></label>
<label style="grid-column:1/-1"><span data-i18n="f_attractions"></span><textarea data-field="attractions" data-type="json" spellcheck="false">{
 "attractions": [
  {
   "name": "City Museum",
   "price": 38,
   "hours": 3,
   "included": true
  },
  {
   "name": "Tower Deck",
   "price": 34,
   "hours": 1.5,
   "included": true
  },
  {
   "name": "River Cruise",
   "price": 29,
   "hours": 2,
   "included": true
  },
  {
   "name": "Zoo",
   "price": 24,
   "hours": 4,
   "included": true
  },
  {
   "name": "Palace",
   "price": 31,
   "hours": 2.5,
   "included": false
  }
 ]
}</textarea></label></div>
<div class="btns"><button class="btn" id="run" data-i18n="run"></button>
<button class="btn ghost" id="demo" data-i18n="demo"></button></div></section></div><div><section class="card"><h2 data-i18n="results"></h2>
<div class="verdict" id="verdict"></div><div class="stats" id="stats"></div>
<h2 style="margin-top:20px" data-i18n="details"></h2>
<table><tbody id="rows"></tbody></table><div id="warns"></div></section></div></div>
<footer><span data-i18n="local"></span><span>ara1829 · 127.0.0.1:18290</span></footer>
</div><script>
const I18N = @@I18N@@;
let lang = localStorage.getItem('ara1829-lang') || 'en';
if (!I18N[lang]) lang = 'en';
let last = null;
const $ = s => document.querySelector(s);
function t(k){ return (I18N[lang] && I18N[lang][k]) || I18N.en[k] || k; }
function applyLang(){
  document.documentElement.lang = lang === 'pt' ? 'pt-BR' : lang;
  document.querySelectorAll('[data-i18n]').forEach(el => { el.textContent = t(el.dataset.i18n); });
  document.querySelectorAll('.pill[data-lang]').forEach(b => b.classList.toggle('on', b.dataset.lang === lang));
  if (last) render(last);
}
document.querySelectorAll('.pill[data-lang]').forEach(b => b.addEventListener('click', () => {
  lang = b.dataset.lang; localStorage.setItem('ara1829-lang', lang); applyLang();
}));
function collect(){
  const body = {};
  document.querySelectorAll('[data-field]').forEach(el => {
    const k = el.dataset.field;
    if (el.dataset.type === 'json') { try { Object.assign(body, JSON.parse(el.value)); } catch(e){} }
    else if (el.type === 'checkbox') body[k] = el.checked;
    else if (el.tagName === 'SELECT') body[k] = el.value;
    else body[k] = parseFloat(el.value);
  });
  return body;
}
function fmt(v){
  if (typeof v !== 'number') return String(v);
  return Number.isInteger(v) ? String(v) : v.toFixed(2).replace(/0+$/,'').replace(/\.$/,'');
}
function render(r){
  last = r;
  const st = $('#stats'); st.innerHTML = '';
  Object.keys(r.stats).forEach(k => {
    const d = document.createElement('div'); d.className = 'stat';
    d.innerHTML = '<b></b><span></span>';
    d.querySelector('b').textContent = fmt(r.stats[k]);
    d.querySelector('span').textContent = t('s_' + k);
    st.appendChild(d);
  });
  $('#verdict').textContent = t('v_' + r.verdict);
  const tb = $('#rows'); tb.innerHTML = '';
  (r.rows || []).forEach(row => {
    const tr = document.createElement('tr');
    row.forEach((c, i) => {
      const td = document.createElement('td');
      td.textContent = (i === 0 && I18N.en['r_' + c]) ? t('r_' + c) : fmt(c);
      tr.appendChild(td);
    });
    tb.appendChild(tr);
  });
  const w = $('#warns'); w.innerHTML = '';
  (r.warnings || []).forEach(code => {
    const d = document.createElement('div'); d.className = 'warn'; d.textContent = t('w_' + code); w.appendChild(d);
  });
  if (window.onResult) window.onResult(r);
}
async function post(){
  try {
    const res = await fetch('/api/calculate', {method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify(collect())});
    render(await res.json());
  } catch(e){ $('#verdict').textContent = t('error'); }
}
async function demo(){
  try { const res = await fetch('/api/demo'); render(await res.json()); }
  catch(e){ $('#verdict').textContent = t('error'); }
}
$('#run').addEventListener('click', post);
$('#demo').addEventListener('click', demo);
applyLang(); demo();
const stubData=[['MUSEUM',38],['TOWER',34],['CRUISE',29],['ZOO',24],['PALACE',31]];
const stubs=document.getElementById('stubs');
function stubTotal(){let s=0,c=0;document.querySelectorAll('.stub').forEach(el=>{
 if(!el.classList.contains('off')){s+=parseFloat(el.dataset.price);c++;}});
 document.getElementById('stubCount').textContent=c+' · '+s;}
stubData.forEach(function(pair,i){const d=document.createElement('div');
 d.className='stub'+(i===4?' off':'');d.dataset.price=pair[1];
 d.innerHTML='<span>'+pair[0]+'</span><b>'+pair[1]+'</b>';
 d.addEventListener('click',()=>{d.classList.toggle('off');stubTotal();});
 stubs.appendChild(d);});
stubTotal();
</script></body></html>
`;

export function paginaHtml(): string {
  return PAGE.replace("@@I18N@@", JSON.stringify(I18N));
}
