// =========================================================================
// UTILIDADES SEGURAS (EVITA INFINITY, -INFINITY Y NaN)
// =========================================================================
let mathTimer = null;
function renderMath(immediate = false) {
  if (!window.MathJax || !window.MathJax.typesetPromise) return;
  if (mathTimer) clearTimeout(mathTimer);
  const run = () => {
    window.MathJax.typesetPromise().catch(() => {});
  };
  if (immediate) run();
  else mathTimer = setTimeout(run, 220);
}

function numVal(id, fallback = 0) {
  const el = document.getElementById(id);
  if (!el) return fallback;
  const n = parseFloat(el.value);
  return Number.isFinite(n) ? n : fallback;
}

function fmtMoney(val) {
  if (!Number.isFinite(val)) return 'Dato inválido';
  return `$${val.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

function isValidFinite(val) {
  return typeof val === 'number' && Number.isFinite(val);
}

function setResultBox(id, text, isError = false) {
  const el = document.getElementById(id);
  if (!el) return;
  el.innerText = text;
  if (isError) {
    el.className = 'bg-red-950 border border-red-500/40 text-red-300 font-mono text-sm font-bold py-2 px-3 rounded-lg';
  } else {
    el.className = 'bg-emerald-950 border border-emerald-500/30 text-emerald-300 font-mono text-xl font-bold py-2 px-4 rounded-lg';
  }
}

// =========================================================================
// CONTENIDO TEÓRICO Y FÓRMULAS
// =========================================================================
const topicsData = {
  'interes-simple': {
    badge: '1. Fundamentos de Ingeniería Económica',
    title: 'Interés Simple',
    subtitle: 'El interés se calcula únicamente sobre el capital original pactado en cada periodo.',
    conceptos: `
      <div class="bg-slate-50 border-l-4 border-emerald-600 p-4 rounded-r-xl">
        <h4 class="font-bold text-slate-900 text-lg">¿Qué es el Interés Simple?</h4>
        <p class="text-sm mt-1">El interés simple es el costo o rendimiento que se produce cuando los intereses liquidados no se añaden periódicamente al capital. Se emplea habitualmente en operaciones a corto plazo.</p>
      </div>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
        <div class="border border-slate-200 rounded-xl p-4 bg-white shadow-sm"><h5 class="font-bold text-emerald-800 text-sm mb-1">Capital (C o VP)</h5><p class="text-xs text-slate-600">Suma inicial invertida o prestada sobre la que se calculan los intereses.</p></div>
        <div class="border border-slate-200 rounded-xl p-4 bg-white shadow-sm"><h5 class="font-bold text-emerald-800 text-sm mb-1">Monto (M o VF)</h5><p class="text-xs text-slate-600">Valor acumulado final: capital inicial más intereses generados ($M = C + I$).</p></div>
        <div class="border border-slate-200 rounded-xl p-4 bg-white shadow-sm"><h5 class="font-bold text-emerald-800 text-sm mb-1">Tasa de Interés (i)</h5><p class="text-xs text-slate-600">Porcentaje cobrado o pagado por el uso del dinero en un periodo pactado.</p></div>
        <div class="border border-slate-200 rounded-xl p-4 bg-white shadow-sm"><h5 class="font-bold text-emerald-800 text-sm mb-1">Plazo o Tiempo (n)</h5><p class="text-xs text-slate-600">Duración de la operación expresada en la misma unidad temporal de la tasa.</p></div>
      </div>`,
    formulas: [
      { title: 'Interés Generado', eq: 'I = C \\cdot i \\cdot n', desc: 'Calcula el interés simple en el plazo dado.' },
      { title: 'Monto Acumulado (VF)', eq: 'M = C(1 + i \\cdot n)', desc: 'Suma del capital inicial más los intereses.' },
      { title: 'Valor Presente desde Interés', eq: 'C = \\frac{I}{i \\cdot n}', desc: 'Capital inicial conociendo interés, tasa y tiempo.' },
      { title: 'Valor Presente desde Monto', eq: 'C = \\frac{M}{1 + i \\cdot n}', desc: 'Capital inicial conociendo el monto futuro.' }
    ],
    calcType: 'interes-simple'
  },

  'descuento-simple': {
    badge: '1. Fundamentos de Ingeniería Económica',
    title: 'Descuento Simple',
    subtitle: 'Deducción aplicada de manera anticipada sobre un valor nominal antes de su vencimiento.',
    conceptos: `
      <div class="bg-slate-50 border-l-4 border-emerald-600 p-4 rounded-r-xl">
        <h4 class="font-bold text-slate-900 text-lg">Concepto de Descuento Comercial</h4>
        <p class="text-sm mt-1">Consiste en descontar un monto por anticipado sobre el valor nominal ($M$) de un documento antes de su fecha de vencimiento.</p>
      </div>`,
    formulas: [
      { title: 'Descuento Comercial', eq: 'D = M \\cdot n \\cdot d', desc: 'Descuento cobrado anticipadamente.' },
      { title: 'Valor Comercial / Líquido', eq: 'P = M(1 - n \\cdot d)', desc: 'Monto efectivo recibido al descontar.' }
    ],
    calcType: 'descuento-simple'
  },

  'interes-compuesto': {
    badge: '1. Fundamentos de Ingeniería Económica',
    title: 'Interés Compuesto',
    subtitle: 'Los intereses generados en cada periodo se capitalizan y pasan a formar parte del principal.',
    conceptos: `
      <div class="bg-slate-50 border-l-4 border-emerald-600 p-4 rounded-r-xl">
        <h4 class="font-bold text-slate-900 text-lg">¿Qué es el Interés Compuesto?</h4>
        <p class="text-sm mt-1">En cada periodo de capitalización ($p$ veces al año), el interés ganado se suma al capital para generar nuevos intereses en el siguiente ciclo.</p>
      </div>`,
    formulas: [
      { title: 'Monto Compuesto (Pág. 168)', eq: 'M = C \\left(1 + \\frac{i}{p}\\right)^{np}', desc: 'Capital acumulado al cabo de np periodos.' },
      { title: 'Valor Presente Compuesto', eq: 'C = M \\left(1 + \\frac{i}{p}\\right)^{-np}', desc: 'Valor actual de un monto futuro en interés compuesto.' }
    ],
    calcType: 'interes-compuesto'
  },

  'tasas': {
    badge: '1.1 Definiciones y Conceptos',
    title: 'Tasa de Interés y Tasa de Rendimiento',
    subtitle: 'Relación entre costo de financiamiento, tasa de rendimiento y equivalencia de tasas.',
    conceptos: `
      <div class="bg-slate-50 border-l-4 border-emerald-600 p-4 rounded-r-xl">
        <h4 class="font-bold text-slate-900 text-lg">Tasa de Interés vs. Tasa de Rendimiento</h4>
        <p class="text-sm mt-1">La <strong>tasa de interés</strong> representa el costo pagado por usar dinero prestado; la <strong>tasa de rendimiento</strong> mide el retorno porcentual ganado por una inversión respecto al capital aportado.</p>
      </div>`,
    formulas: [
      { title: 'Tasa de Rendimiento / Retorno', eq: 'TR = \\frac{\\text{Ganancia Neta}}{\\text{Inversión Inicial}} \\times 100\\%', desc: 'Retorno porcentual directo sobre el capital invertido.' },
      { title: 'Tasa Efectiva Anual (Pág. 178)', eq: 'e = \\left(1 + \\frac{i}{p}\\right)^p - 1', desc: 'Tasa efectiva anual equivalente a una tasa nominal i convertible p veces.' },
      { title: 'Tasas Nominales Equivalentes', eq: '\\left(1 + \\frac{i_1}{p_1}\\right)^{p_1} = \\left(1 + \\frac{i_2}{p_2}\\right)^{p_2}', desc: 'Igualdad de tasas efectivas entre distintas frecuencias.' }
    ],
    calcType: 'tasas'
  },

  'ecuaciones-valor': {
    badge: '1.2 Ecuaciones de Valor Equivalente',
    title: 'Ecuaciones de Valor y Diagramas Temporales',
    subtitle: 'Traslado de deudas y pagos a una Fecha Focal (FF) para determinar valores equivalentes.',
    conceptos: `
      <div class="bg-slate-50 border-l-4 border-emerald-600 p-4 rounded-r-xl">
        <h4 class="font-bold text-slate-900 text-lg">Ecuación de Valor Equivalente</h4>
        <p class="text-sm mt-1">Consiste en llevar todas las obligaciones y pagos a una misma <strong>Fecha Focal (FF)</strong> aplicando la tasa periódica correspondiente para plantear la igualdad financiera.</p>
      </div>`,
    formulas: [
      { title: 'Igualdad en Fecha Focal', eq: '\\sum \\text{Deudas}_{(FF)} = \\sum \\text{Pagos}_{(FF)}', desc: 'Suma de deudas igual a suma de pagos en la fecha focal.' },
      { title: 'Factor de Traslado Compuesto', eq: 'VF = C(1 + i/p)^{k}, \\quad VP = M(1 + i/p)^{-k}', desc: 'Capitaliza hacia adelante (k > 0) o descuenta hacia atrás (k < 0).' }
    ],
    calcType: 'ecuaciones-valor'
  },

  'anualidades': {
    badge: '2. Definición de Anualidades y su Aplicación',
    title: 'Anualidades (Ordinarias y Anticipadas)',
    subtitle: 'Serie de pagos periódicos iguales: Ordinarias (vencidas) y Anticipadas (al inicio).',
    conceptos: `
      <div class="bg-slate-50 border-l-4 border-teal-600 p-4 rounded-r-xl">
        <h4 class="font-bold text-slate-900 text-lg">Dos Tipos de Anualidades</h4>
        <p class="text-sm mt-1">Trabajamos con las dos modalidades fundamentales vistas en clase:</p>
      </div>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
        <div class="border border-slate-200 rounded-xl p-4 bg-white shadow-sm">
          <h5 class="font-bold text-teal-800 text-sm mb-1">1. Anualidad Ordinaria (Vencida)</h5>
          <p class="text-xs text-slate-600">Los pagos o depósitos iguales ($R$) se realizan al <strong>final de cada periodo</strong> (1, 2, ..., np).</p>
        </div>
        <div class="border border-slate-200 rounded-xl p-4 bg-white shadow-sm">
          <h5 class="font-bold text-teal-800 text-sm mb-1">2. Anualidad Anticipada</h5>
          <p class="text-xs text-slate-600">Los pagos o depósitos iguales ($R$) se realizan al <strong>inicio de cada periodo</strong> (0, 1, ..., np-1).</p>
        </div>
      </div>`,
    formulas: [
      { title: 'VP Anualidad Ordinaria (Pág. 240)', eq: 'C = R \\left[\\frac{1 - (1 + i/p)^{-np}}{i/p}\\right]', desc: 'Valor presente de cuotas vencidas iguales.' },
      { title: 'VF Anualidad Ordinaria (Pág. 251)', eq: 'M = R \\left[\\frac{(1 + i/p)^{np} - 1}{i/p}\\right]', desc: 'Monto acumulado de cuotas vencidas iguales.' },
      { title: 'VP Anualidad Anticipada (Pág. 249)', eq: 'C = R(1 + i/p)\\left[\\frac{1 - (1 + i/p)^{-np}}{i/p}\\right]', desc: 'Valor presente de cuotas pagadas al inicio.' },
      { title: 'VF Anualidad Anticipada (Pág. 230)', eq: 'M = R(1 + i/p)\\left[\\frac{(1 + i/p)^{np} - 1}{i/p}\\right]', desc: 'Monto acumulado de depósitos al inicio.' }
    ],
    calcType: 'anualidades'
  },

  'gradientes': {
    badge: '3. Definición de Gradientes y su Aplicación',
    title: 'Gradientes (Aritmético y Geométrico)',
    subtitle: 'Flujos periódicos que cambian en una cantidad fija (d) o en un porcentaje fijo (f).',
    conceptos: `
      <div class="bg-slate-50 border-l-4 border-teal-600 p-4 rounded-r-xl">
        <h4 class="font-bold text-slate-900 text-lg">Gradientes Aritméticos y Geométricos</h4>
        <p class="text-sm mt-1">Series de pagos periódicos variables donde cada término sigue una progresión aritmética (incremento constante $d$) o geométrica (crecimiento porcentual $f$).</p>
      </div>`,
    formulas: [
      { title: 'VP Gradiente Aritmético (Pág. 323)', eq: 'C = R_1\\left[\\frac{1-(1+i_p)^{-N}}{i_p}\\right] + \\frac{d}{i_p}\\left[\\frac{1-(1+i_p)^{-N}}{i_p} - N(1+i_p)^{-N}\\right]', desc: 'Valor presente de serie lineal creciente/decreciente.' },
      { title: 'VF Gradiente Aritmético (Pág. 371)', eq: 'M = R_1\\left[\\frac{(1+i_p)^N - 1}{i_p}\\right] + \\frac{d}{i_p}\\left[\\frac{(1+i_p)^N - 1}{i_p} - N\\right]', desc: 'Monto futuro de serie lineal.' },
      { title: 'VP Gradiente Geométrico (Pág. 328)', eq: 'C = \\frac{R_1}{f - i_p}\\left[\\left(\\frac{1+f}{1+i_p}\\right)^N - 1\\right]', desc: 'Valor presente de serie porcentual (f ≠ ip).' },
      { title: 'VF Gradiente Geométrico (Pág. 376)', eq: 'M = \\frac{R_1}{f - i_p}\\left[(1+f)^N - (1+i_p)^N\\right]', desc: 'Monto futuro de serie porcentual (f ≠ ip).' }
    ],
    calcType: 'gradientes'
  }
};

// 2 EJERCICIOS POR CADA TIPO DE ANUALIDAD (4 EN TOTAL) CON DISTINTOS PUNTOS DE VISTA
const ejerciciosAnualidades = [
  {
    id: 'ord-1',
    label: 'Ordinaria Ej. 1 (Crédito / VP)',
    tipo: 'ordinaria',
    buscar: 'C',
    R: 650,
    C: 10000,
    M: 10000,
    i: 18,
    p: 12,
    np: 24,
    enunciado: 'Punto de vista del deudor: se pagan cuotas mensuales vencidas de $650 durante 2 años (24 meses) a una tasa del 18% anual convertible mensualmente. ¿Cuál es el valor presente del crédito?'
  },
  {
    id: 'ord-2',
    label: 'Ordinaria Ej. 2 (Ahorro / Renta R)',
    tipo: 'ordinaria',
    buscar: 'R-M',
    R: 500,
    C: 10000,
    M: 25000,
    i: 12,
    p: 12,
    np: 18,
    enunciado: 'Punto de vista del ahorrista: desea reunir $25,000 en 18 meses depositando al final de cada mes al 12% anual capitalizable mensualmente. ¿De cuánto debe ser cada depósito?'
  },
  {
    id: 'ant-1',
    label: 'Anticipada Ej. 1 (Arrendamiento / VP)',
    tipo: 'anticipada',
    buscar: 'C',
    R: 1200,
    C: 10000,
    M: 10000,
    i: 15,
    p: 12,
    np: 12,
    enunciado: 'Punto de vista de arrendamiento: un local se paga por adelantado al inicio de cada mes a razón de $1,200 durante 1 año (12 meses) con tasa del 15% anual convertible mensualmente. ¿A qué valor presente equivale?'
  },
  {
    id: 'ant-2',
    label: 'Anticipada Ej. 2 (Fondo / VF)',
    tipo: 'anticipada',
    buscar: 'M',
    R: 800,
    C: 10000,
    M: 10000,
    i: 16,
    p: 4,
    np: 8,
    enunciado: 'Punto de vista de inversión: una empresa deposita $800 al inicio de cada trimestre durante 2 años (8 trimestres) a una tasa del 16% anual convertible trimestralmente. ¿Qué monto acumula?'
  }
];

const presetExercises = [
  { text: "¿Qué capital produce $3,500 por concepto de intereses en 18 meses al 7.5% simple anual?", label: "Ej. Capital" },
  { text: "¿En cuántos días un capital de $65,000 produce intereses de $7,000, si se invierte al 8.25% simple anual?", label: "Ej. Tiempo" },
  { text: "¿Cuál es la tasa de interés simple anual, si un capital de $17,500 genera $750 de intereses en 65 días?", label: "Ej. Tasa" },
  { text: "¿Con cuánto se cancela a los siete meses un préstamo por $8,250 si se cargan intereses del 17.5%?", label: "Ej. Monto" }
];

let currentTopicKey = 'interes-simple';
let currentSubTab = 'calculadora';

let evDeudas = [{ monto: 78000, tiempo: 0 }];
let evPagos = [
  { monto: 18000, tiempo: 1.5 },
  { monto: 30000, tiempo: 4 }
];

window.addEventListener('DOMContentLoaded', function() {
  renderPresetButtons();
  switchTopic('interes-simple');
});

function renderPresetButtons() {
  const container = document.getElementById('preset-buttons');
  if (!container) return;
  container.innerHTML = presetExercises.map((ex, idx) =>
    `<button type="button" onclick="fillPreset(${idx})" class="bg-white border border-emerald-300 hover:bg-emerald-100 text-emerald-800 text-xs px-3 py-1.5 rounded-lg font-medium shadow-sm transition">${ex.label}</button>`
  ).join('');
}

function fillPreset(index) {
  document.getElementById('input-enunciado').value = presetExercises[index].text;
  analizarEnunciado();
}

function switchTopic(topicKey) {
  currentTopicKey = topicKey;

  document.querySelectorAll('.nav-btn').forEach(btn => {
    btn.className = "nav-btn w-full text-left px-3 py-2 rounded-xl text-sm font-medium transition flex items-center gap-2 text-slate-700 hover:bg-slate-100";
  });

  if (topicKey === 'parser') {
    document.getElementById('nav-parser').className = "w-full bg-gradient-to-r from-emerald-700 to-teal-700 text-white font-semibold py-3 px-4 rounded-xl shadow-md transition flex items-center justify-between ring-2 ring-emerald-500 group";
    document.getElementById('topic-header').classList.add('hidden');
    document.querySelectorAll('.subtab-view').forEach(v => v.classList.add('hidden'));
    document.getElementById('view-parser').classList.remove('hidden');
    renderMath(true);
    return;
  }

  document.getElementById('nav-parser').className = "w-full bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white font-semibold py-3 px-4 rounded-xl shadow-md transition flex items-center justify-between group";
  document.getElementById('topic-header').classList.remove('hidden');

  const activeNavBtn = document.getElementById(`nav-${topicKey}`);
  if (activeNavBtn) {
    activeNavBtn.className = "nav-btn w-full text-left px-3 py-2 rounded-xl text-sm font-semibold transition flex items-center gap-2 text-emerald-700 bg-emerald-50 border border-emerald-200/60 shadow-sm";
  }

  const data = topicsData[topicKey];
  if (!data) return;

  document.getElementById('topic-badge').innerText = data.badge;
  document.getElementById('topic-title').innerText = data.title;
  document.getElementById('topic-subtitle').innerText = data.subtitle;
  document.getElementById('conceptos-content').innerHTML = data.conceptos;

  document.getElementById('formulas-content').innerHTML = data.formulas.map(f => `
    <div class="border border-slate-200 rounded-xl p-4 bg-white shadow-sm space-y-2">
      <span class="text-xs font-bold text-emerald-800 uppercase tracking-wider">${f.title}</span>
      <div class="math-container text-center py-2 text-base font-bold text-slate-900">$$${f.eq}$$</div>
      <p class="text-xs text-slate-500">${f.desc}</p>
    </div>
  `).join('');

  renderCalculadoraView(data.calcType);
  switchSubTab(currentSubTab);
}

function switchSubTab(subTabName) {
  currentSubTab = subTabName;
  ['conceptos', 'formulas', 'calculadora'].forEach(st => {
    const btn = document.getElementById(`subtab-${st}`);
    const view = document.getElementById(`view-${st}`);
    if (st === subTabName) {
      btn.className = "pb-3 text-sm font-semibold text-emerald-700 border-b-2 border-emerald-600 transition flex items-center gap-2 whitespace-nowrap";
      view.classList.remove('hidden');
    } else {
      btn.className = "pb-3 text-sm font-medium text-slate-500 hover:text-slate-700 transition flex items-center gap-2 whitespace-nowrap";
      view.classList.add('hidden');
    }
  });
  document.getElementById('view-parser').classList.add('hidden');
  renderMath(true);
}

// =========================================================================
// RENDERIZADO DE CALCULADORAS Y GRÁFICOS
// =========================================================================
function renderCalculadoraView(calcType) {
  const calcContainer = document.getElementById('calculadora-content');

  if (calcType === 'interes-simple') {
    calcContainer.innerHTML = `
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div class="lg:col-span-5 bg-slate-50 p-5 rounded-xl border border-slate-200 space-y-4">
          <h3 class="font-bold text-slate-800 text-xs uppercase tracking-wider">Calculadora de Interés Simple</h3>
          <div>
            <label class="block text-xs font-semibold text-slate-600 mb-1">Variable a Calcular:</label>
            <select id="variable-buscar" onchange="actualizarCamposCalc()" class="w-full text-sm border-slate-300 rounded-md p-2 bg-white border">
              <option value="I">Interés Generado (I)</option>
              <option value="C">Capital Inicial (C)</option>
              <option value="M">Monto Acumulado / Futuro (M)</option>
              <option value="i">Tasa de Interés (i %)</option>
              <option value="n">Plazo / Tiempo (n)</option>
            </select>
          </div>
          <div id="campo-modo-C" class="hidden">
            <label class="block text-xs font-semibold text-slate-600 mb-1">Datos disponibles para C:</label>
            <select id="modo-C" onchange="actualizarCamposCalc()" class="w-full text-xs border-slate-300 rounded-md p-1.5 bg-emerald-50 border border-emerald-300 font-medium text-emerald-900">
              <option value="con-I">Conozco el Interés Generado (I)</option>
              <option value="con-M">Conozco el Monto Acumulado (M)</option>
            </select>
          </div>
          <div id="campo-C"><label class="block text-xs font-semibold text-slate-600 mb-1">Capital Inicial (C) [$]:</label><input type="number" id="val-C" value="1000" min="0" step="any" oninput="calcular()" class="w-full text-sm border-slate-300 rounded-md p-2 bg-white border"></div>
          <div id="campo-I" class="hidden"><label class="block text-xs font-semibold text-slate-600 mb-1">Interés Generado (I) [$]:</label><input type="number" id="val-I" value="200" step="any" oninput="calcular()" class="w-full text-sm border-slate-300 rounded-md p-2 bg-white border"></div>
          <div id="campo-M" class="hidden"><label class="block text-xs font-semibold text-slate-600 mb-1">Monto Acumulado (M) [$]:</label><input type="number" id="val-M" value="1200" min="0" step="any" oninput="calcular()" class="w-full text-sm border-slate-300 rounded-md p-2 bg-white border"></div>
          <div id="campo-i"><label class="block text-xs font-semibold text-slate-600 mb-1">Tasa de Interés Anual (i) [%]:</label><input type="number" id="val-i" value="15" step="any" oninput="calcular()" class="w-full text-sm border-slate-300 rounded-md p-2 bg-white border"></div>
          <div id="campo-n">
            <div class="flex justify-between items-center mb-1">
              <label class="text-xs font-semibold text-slate-600">Tiempo / Plazo (n):</label>
              <select id="unidad-tiempo" onchange="calcular()" class="text-xs border rounded p-1 bg-white">
                <option value="1">Años</option>
                <option value="12">Meses</option>
                <option value="360">Días (Comercial)</option>
              </select>
            </div>
            <input type="number" id="val-n" value="4" min="0" step="any" oninput="calcular()" class="w-full text-sm border-slate-300 rounded-md p-2 bg-white border">
          </div>
          <button type="button" onclick="calcular(); renderMath(true)" class="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-2.5 px-4 rounded-xl text-sm transition shadow">Calcular</button>
        </div>
        <div class="lg:col-span-7 bg-slate-900 text-slate-100 p-6 rounded-2xl flex flex-col justify-between shadow-inner">
          <div>
            <div class="border-b border-slate-800 pb-3 mb-4 flex justify-between items-center"><span class="text-xs font-bold text-emerald-400 uppercase tracking-wider">Desglose del Resultado</span><span class="text-xs text-slate-400">Paso a Paso</span></div>
            <div id="paso-a-paso" class="space-y-4 text-sm text-slate-200"></div>
          </div>
          <div class="mt-6 pt-4 border-t border-slate-800 flex justify-between items-center"><span class="text-xs text-slate-400">Resultado Evaluado:</span><div id="resultado-caja" class="bg-emerald-950 border border-emerald-500/30 text-emerald-300 font-mono text-xl font-bold py-2 px-4 rounded-lg">$0.00</div></div>
        </div>
      </div>`;
    actualizarCamposCalc();
  }

  else if (calcType === 'descuento-simple') {
    calcContainer.innerHTML = `
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div class="lg:col-span-5 bg-slate-50 p-5 rounded-xl border border-slate-200 space-y-4">
          <h3 class="font-bold text-slate-800 text-xs uppercase tracking-wider">Calculadora de Descuento Simple</h3>
          <div><label class="block text-xs font-semibold text-slate-600 mb-1">Valor Nominal (M) [$]:</label><input type="number" id="ds-M" value="10000" min="0" step="any" oninput="calcularDS()" class="w-full text-sm border-slate-300 rounded-md p-2 bg-white border"></div>
          <div><label class="block text-xs font-semibold text-slate-600 mb-1">Tasa de Descuento Anual (d) [%]:</label><input type="number" id="ds-d" value="12" min="0" step="any" oninput="calcularDS()" class="w-full text-sm border-slate-300 rounded-md p-2 bg-white border"></div>
          <div>
            <div class="flex justify-between items-center mb-1">
              <label class="text-xs font-semibold text-slate-600">Plazo antes del vencimiento:</label>
              <select id="ds-unit" onchange="calcularDS()" class="text-xs border rounded p-1 bg-white">
                <option value="360" selected>Días (360)</option>
                <option value="12">Meses</option>
                <option value="1">Años</option>
              </select>
            </div>
            <input type="number" id="ds-n" value="90" min="0" step="any" oninput="calcularDS()" class="w-full text-sm border-slate-300 rounded-md p-2 bg-white border">
          </div>
        </div>
        <div class="lg:col-span-7 bg-slate-900 text-slate-100 p-6 rounded-2xl flex flex-col justify-between shadow-inner">
          <div>
            <div class="border-b border-slate-800 pb-3 mb-4 flex justify-between items-center"><span class="text-xs font-bold text-emerald-400 uppercase tracking-wider">Desglose de Descuento</span><span class="text-xs text-slate-400">Unidad 1</span></div>
            <div id="ds-pasos" class="space-y-4 text-sm text-slate-200"></div>
          </div>
          <div class="mt-6 pt-4 border-t border-slate-800 flex justify-between items-center"><span class="text-xs text-slate-400">Valor Líquido (P):</span><div id="ds-res" class="bg-emerald-950 border border-emerald-500/30 text-emerald-300 font-mono text-xl font-bold py-2 px-4 rounded-lg">$0.00</div></div>
        </div>
      </div>`;
    calcularDS();
  }

  else if (calcType === 'interes-compuesto') {
    calcContainer.innerHTML = `
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div class="lg:col-span-5 bg-slate-50 p-5 rounded-xl border border-slate-200 space-y-4">
          <h3 class="font-bold text-slate-800 text-xs uppercase tracking-wider">Calculadora de Interés Compuesto</h3>
          <div>
            <label class="block text-xs font-semibold text-slate-600 mb-1">Variable a Calcular:</label>
            <select id="ic-var" onchange="actualizarCamposIC()" class="w-full text-sm border-slate-300 rounded-md p-2 bg-white border">
              <option value="M">Monto Compuesto / Futuro (M)</option>
              <option value="C">Capital Inicial / Presente (C)</option>
              <option value="np">Periodos Totales (np)</option>
              <option value="i">Tasa Nominal Anual (i %)</option>
            </select>
          </div>
          <div id="ic-campo-C"><label class="block text-xs font-semibold text-slate-600 mb-1">Capital Inicial (C) [$]:</label><input type="number" id="ic-C" value="35000" min="0" step="any" oninput="calcularIC()" class="w-full text-sm border-slate-300 rounded-md p-2 bg-white border"></div>
          <div id="ic-campo-M" class="hidden"><label class="block text-xs font-semibold text-slate-600 mb-1">Monto Futuro (M) [$]:</label><input type="number" id="ic-M" value="50504.90" min="0" step="any" oninput="calcularIC()" class="w-full text-sm border-slate-300 rounded-md p-2 bg-white border"></div>
          <div id="ic-campo-i"><label class="block text-xs font-semibold text-slate-600 mb-1">Tasa Nominal Anual (i) [%]:</label><input type="number" id="ic-i" value="18.6" step="any" oninput="calcularIC()" class="w-full text-sm border-slate-300 rounded-md p-2 bg-white border"></div>
          <div>
            <label class="block text-xs font-semibold text-slate-600 mb-1">Frecuencia por año (p):</label>
            <select id="ic-p" onchange="calcularIC()" class="w-full text-sm border-slate-300 rounded-md p-2 bg-white border">
              <option value="1">Anual (p = 1)</option>
              <option value="2">Semestral (p = 2)</option>
              <option value="4">Trimestral (p = 4)</option>
              <option value="6" selected>Bimestral (p = 6)</option>
              <option value="12">Mensual (p = 12)</option>
              <option value="24">Quincenal (p = 24)</option>
              <option value="52">Semanal (p = 52)</option>
              <option value="365">Diaria (p = 365)</option>
            </select>
          </div>
          <div id="ic-campo-np"><label class="block text-xs font-semibold text-slate-600 mb-1">Total de Periodos (np):</label><input type="number" id="ic-np" value="12" step="any" oninput="calcularIC()" class="w-full text-sm border-slate-300 rounded-md p-2 bg-white border"></div>
        </div>
        <div class="lg:col-span-7 bg-slate-900 text-slate-100 p-6 rounded-2xl flex flex-col justify-between shadow-inner">
          <div>
            <div class="border-b border-slate-800 pb-3 mb-4 flex justify-between items-center"><span class="text-xs font-bold text-emerald-400 uppercase tracking-wider">Desglose Interés Compuesto</span><span class="text-xs text-slate-400">Pág. 168</span></div>
            <div id="ic-pasos" class="space-y-4 text-sm text-slate-200"></div>
          </div>
          <div class="mt-6 pt-4 border-t border-slate-800 flex justify-between items-center"><span class="text-xs text-slate-400">Resultado Evaluado:</span><div id="ic-res" class="bg-emerald-950 border border-emerald-500/30 text-emerald-300 font-mono text-xl font-bold py-2 px-4 rounded-lg">$0.00</div></div>
        </div>
      </div>`;
    actualizarCamposIC();
  }

  else if (calcType === 'tasas') {
    calcContainer.innerHTML = `
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div class="lg:col-span-5 bg-slate-50 p-5 rounded-xl border border-slate-200 space-y-4">
          <h3 class="font-bold text-slate-800 text-xs uppercase tracking-wider">Tasas y Rendimiento</h3>
          <div>
            <label class="block text-xs font-semibold text-slate-600 mb-1">Tipo de Cálculo:</label>
            <select id="tasa-modo" onchange="actualizarCamposTasas()" class="w-full text-sm border-slate-300 rounded-md p-2 bg-white border">
              <option value="efectiva">Tasa Nominal a Efectiva Anual (e)</option>
              <option value="equivalente">Equivalencia entre Dos Tasas Nominales</option>
              <option value="rendimiento">Tasa de Rendimiento / Retorno (TR %)</option>
            </select>
          </div>
          <div id="tasa-box-1">
            <label class="block text-xs font-semibold text-slate-600 mb-1">Tasa Nominal Conocida (i) [%]:</label>
            <input type="number" id="tasa-i1" value="24" step="any" oninput="calcularTasas()" class="w-full text-sm border-slate-300 rounded-md p-2 bg-white border">
            <label class="block text-xs font-semibold text-slate-600 mt-3 mb-1">Capitalización Actual (p1):</label>
            <select id="tasa-p1" onchange="calcularTasas()" class="w-full text-sm border-slate-300 rounded-md p-2 bg-white border">
              <option value="12" selected>Mensual (p = 12)</option>
              <option value="24">Quincenal (p = 24)</option>
              <option value="6">Bimestral (p = 6)</option>
              <option value="4">Trimestral (p = 4)</option>
              <option value="2">Semestral (p = 2)</option>
              <option value="1">Anual (p = 1)</option>
              <option value="365">Diaria (p = 365)</option>
            </select>
          </div>
          <div id="tasa-box-2" class="hidden">
            <label class="block text-xs font-semibold text-slate-600 mb-1">Convertir a Capitalización (p2):</label>
            <select id="tasa-p2" onchange="calcularTasas()" class="w-full text-sm border-slate-300 rounded-md p-2 bg-white border">
              <option value="4" selected>Trimestral (p = 4)</option>
              <option value="2">Semestral (p = 2)</option>
              <option value="12">Mensual (p = 12)</option>
              <option value="24">Quincenal (p = 24)</option>
              <option value="1">Anual (p = 1)</option>
            </select>
          </div>
          <div id="tasa-box-tr" class="hidden space-y-3">
            <div><label class="block text-xs font-semibold text-slate-600 mb-1">Inversión / Capital Inicial [$]:</label><input type="number" id="tr-inv" value="15000" min="0.01" step="any" oninput="calcularTasas()" class="w-full text-sm border-slate-300 rounded-md p-2 bg-white border"></div>
            <div><label class="block text-xs font-semibold text-slate-600 mb-1">Monto Final Obtenido [$]:</label><input type="number" id="tr-fin" value="17850" min="0" step="any" oninput="calcularTasas()" class="w-full text-sm border-slate-300 rounded-md p-2 bg-white border"></div>
          </div>
        </div>
        <div class="lg:col-span-7 bg-slate-900 text-slate-100 p-6 rounded-2xl flex flex-col justify-between shadow-inner">
          <div>
            <div class="border-b border-slate-800 pb-3 mb-4 flex justify-between items-center"><span class="text-xs font-bold text-emerald-400 uppercase tracking-wider">Procedimiento de Tasas</span><span class="text-xs text-slate-400">Unidad 1.1</span></div>
            <div id="tasa-pasos" class="space-y-4 text-sm text-slate-200"></div>
          </div>
          <div class="mt-6 pt-4 border-t border-slate-800 flex justify-between items-center"><span class="text-xs text-slate-400">Tasa Resultante:</span><div id="tasa-res" class="bg-emerald-950 border border-emerald-500/30 text-emerald-300 font-mono text-xl font-bold py-2 px-4 rounded-lg">0.00%</div></div>
        </div>
      </div>`;
    actualizarCamposTasas();
  }

  else if (calcType === 'ecuaciones-valor') {
    calcContainer.innerHTML = `
      <div class="space-y-6">
        <div class="diagram-card">
          <div class="flex flex-wrap justify-between items-center mb-2 gap-2">
            <div>
              <h4 class="text-xs font-bold uppercase tracking-wider text-slate-700">Diagrama Temporal de Flujos de Efectivo</h4>
              <p class="text-xs text-slate-500">Flechas arriba: Deudas | Flechas abajo: Pagos | Línea roja punteada: Fecha Focal (FF)</p>
            </div>
            <span id="ev-diagram-badge" class="text-xs font-mono bg-slate-100 text-slate-700 px-2.5 py-1 rounded-md border">j = 24% | m = 12 | i = 2.00%</span>
          </div>
          <div class="diagram-canvas-wrap">
            <svg id="ev-svg-canvas" viewBox="0 0 820 265" class="w-full min-w-[660px] h-auto select-none"></svg>
          </div>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div class="lg:col-span-5 bg-slate-50 p-5 rounded-xl border border-slate-200 space-y-4">
            <h3 class="font-bold text-slate-800 text-xs uppercase tracking-wider">Parámetros en Fecha Focal</h3>
            <div class="grid grid-cols-2 gap-3">
              <div>
                <label class="block text-xs font-semibold text-slate-600 mb-1">Tasa Nominal (j %):</label>
                <input type="number" id="ev-j" value="24" step="any" oninput="calcularEV()" class="w-full text-sm border-slate-300 rounded-md p-2 bg-white border">
              </div>
              <div>
                <label class="block text-xs font-semibold text-slate-600 mb-1">Capitalización (m):</label>
                <select id="ev-m" onchange="calcularEV()" class="w-full text-sm border-slate-300 rounded-md p-2 bg-white border">
                  <option value="12" selected>Mensual (12)</option>
                  <option value="24">Quincenal (24)</option>
                  <option value="6">Bimestral (6)</option>
                  <option value="4">Trimestral (4)</option>
                  <option value="2">Semestral (2)</option>
                  <option value="1">Anual (1)</option>
                </select>
              </div>
            </div>

            <div class="grid grid-cols-2 gap-3">
              <div>
                <label class="block text-xs font-semibold text-red-700 mb-1">Fecha Focal FF:</label>
                <input type="number" id="ev-ff" value="8" step="any" oninput="calcularEV()" class="w-full text-sm border-red-300 rounded-md p-2 bg-red-50/40 border font-bold text-red-900">
              </div>
              <div>
                <label class="block text-xs font-semibold text-emerald-700 mb-1">Periodo de Pago X:</label>
                <input type="number" id="ev-tx" value="8" step="any" oninput="calcularEV()" class="w-full text-sm border-emerald-300 rounded-md p-2 bg-emerald-50/40 border font-bold text-emerald-900">
              </div>
            </div>

            <div class="border-t border-slate-200 pt-3">
              <div class="flex justify-between items-center mb-2">
                <span class="text-xs font-bold text-slate-700 uppercase">Deudas (Monto / Periodo):</span>
                <button type="button" onclick="agregarItemEV('deuda')" class="text-xs bg-slate-200 hover:bg-slate-300 text-slate-800 px-2 py-1 rounded font-semibold">+ Deuda</button>
              </div>
              <div id="ev-lista-deudas" class="space-y-2"></div>
            </div>

            <div class="border-t border-slate-200 pt-3">
              <div class="flex justify-between items-center mb-2">
                <span class="text-xs font-bold text-slate-700 uppercase">Pagos Conocidos (Monto / Periodo):</span>
                <button type="button" onclick="agregarItemEV('pago')" class="text-xs bg-slate-200 hover:bg-slate-300 text-slate-800 px-2 py-1 rounded font-semibold">+ Pago</button>
              </div>
              <div id="ev-lista-pagos" class="space-y-2"></div>
            </div>
          </div>

          <div class="lg:col-span-7 bg-slate-900 text-slate-100 p-6 rounded-2xl flex flex-col justify-between shadow-inner">
            <div>
              <div class="border-b border-slate-800 pb-3 mb-4 flex justify-between items-center">
                <span class="text-xs font-bold text-emerald-400 uppercase tracking-wider">Resolución en Fecha Focal</span>
                <span class="text-xs text-slate-400">Unidad 1.2</span>
              </div>
              <div id="ev-pasos" class="space-y-4 text-sm text-slate-200"></div>
            </div>
            <div class="mt-6 pt-4 border-t border-slate-800 grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div class="bg-emerald-950 border border-emerald-500/30 p-3 rounded-xl">
                <span class="text-[11px] text-emerald-400 uppercase font-bold block">Cuantía del Pago X:</span>
                <span id="ev-res-x" class="text-emerald-300 font-mono text-xl font-bold">$0.00</span>
              </div>
              <div class="bg-slate-800 border border-slate-700 p-3 rounded-xl">
                <span class="text-[11px] text-slate-400 uppercase font-bold block">Interés Total Pagado:</span>
                <span id="ev-res-int" class="text-amber-300 font-mono text-xl font-bold">$0.00</span>
              </div>
            </div>
          </div>
        </div>
      </div>`;
    renderListasEV();
    calcularEV();
  }

  else if (calcType === 'anualidades') {
    calcContainer.innerHTML = `
      <div class="space-y-6">
        <!-- 2 EJERCICIOS POR CADA TIPO DE ANUALIDAD (4 EN TOTAL) -->
        <div class="bg-teal-50/70 border border-teal-200 rounded-2xl p-4">
          <div class="flex flex-wrap justify-between items-center gap-2 mb-2">
            <span class="text-xs font-bold uppercase tracking-wider text-teal-900">Ejercicios Resueltos (2 Ordinarias / 2 Anticipadas - Distintos Enfoques)</span>
          </div>
          <div class="flex flex-wrap gap-2">
            ${ejerciciosAnualidades.map((ej, i) => `
              <button type="button" onclick="cargarEjercicioAnualidad(${i})" class="bg-white hover:bg-teal-100 text-teal-900 border border-teal-300 text-xs font-semibold px-3 py-1.5 rounded-lg shadow-sm transition">
                ${ej.label}
              </button>
            `).join('')}
          </div>
          <p id="an-enunciado-activo" class="text-xs text-slate-700 mt-3 bg-white/80 p-2.5 rounded-lg border border-teal-100">
            ${ejerciciosAnualidades[0].enunciado}
          </p>
        </div>

        <div class="diagram-card">
          <h4 class="text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">Gráfico de Flujos de la Anualidad</h4>
          <div class="diagram-canvas-wrap">
            <svg id="anual-svg-canvas" viewBox="0 0 800 180" class="w-full min-w-[620px] h-auto select-none"></svg>
          </div>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div class="lg:col-span-5 bg-slate-50 p-5 rounded-xl border border-slate-200 space-y-4">
            <h3 class="font-bold text-slate-800 text-xs uppercase tracking-wider">Calculadora de Anualidades</h3>
            <div class="grid grid-cols-2 gap-3">
              <div>
                <label class="block text-xs font-semibold text-slate-600 mb-1">Tipo de Anualidad:</label>
                <select id="an-tipo" onchange="calcularAnualidad()" class="w-full text-xs border-slate-300 rounded-md p-2 bg-white border font-semibold">
                  <option value="ordinaria">Ordinaria (Vencida)</option>
                  <option value="anticipada">Anticipada (Inicio)</option>
                </select>
              </div>
              <div>
                <label class="block text-xs font-semibold text-slate-600 mb-1">Incógnita:</label>
                <select id="an-buscar" onchange="actualizarCamposAnual()" class="w-full text-xs border-slate-300 rounded-md p-2 bg-white border font-semibold">
                  <option value="C">Valor Presente (C)</option>
                  <option value="M">Monto Futuro (M)</option>
                  <option value="R-C">Renta (R) desde VP</option>
                  <option value="R-M">Renta (R) desde VF</option>
                </select>
              </div>
            </div>
            <div id="an-box-R"><label class="block text-xs font-semibold text-slate-600 mb-1">Cuota o Depósito (R) [$]:</label><input type="number" id="an-R" value="${ejerciciosAnualidades[0].R}" min="0" step="any" oninput="calcularAnualidad()" class="w-full text-sm border-slate-300 rounded-md p-2 bg-white border"></div>
            <div id="an-box-C" class="hidden"><label class="block text-xs font-semibold text-slate-600 mb-1">Valor Presente (C) [$]:</label><input type="number" id="an-C" value="${ejerciciosAnualidades[0].C}" min="0" step="any" oninput="calcularAnualidad()" class="w-full text-sm border-slate-300 rounded-md p-2 bg-white border"></div>
            <div id="an-box-M" class="hidden"><label class="block text-xs font-semibold text-slate-600 mb-1">Monto Futuro (M) [$]:</label><input type="number" id="an-M" value="${ejerciciosAnualidades[0].M}" min="0" step="any" oninput="calcularAnualidad()" class="w-full text-sm border-slate-300 rounded-md p-2 bg-white border"></div>
            <div class="grid grid-cols-2 gap-3">
              <div><label class="block text-xs font-semibold text-slate-600 mb-1">Tasa Anual (i %):</label><input type="number" id="an-i" value="${ejerciciosAnualidades[0].i}" step="any" oninput="calcularAnualidad()" class="w-full text-sm border-slate-300 rounded-md p-2 bg-white border"></div>
              <div><label class="block text-xs font-semibold text-slate-600 mb-1">Frecuencia (p):</label>
                <select id="an-p" onchange="calcularAnualidad()" class="w-full text-sm border-slate-300 rounded-md p-2 bg-white border">
                  <option value="12" selected>Mensual (12)</option>
                  <option value="24">Quincenal (24)</option>
                  <option value="4">Trimestral (4)</option>
                  <option value="2">Semestral (2)</option>
                  <option value="1">Anual (1)</option>
                </select>
              </div>
            </div>
            <div><label class="block text-xs font-semibold text-slate-600 mb-1">Número de Periodos (np):</label><input type="number" id="an-np" value="${ejerciciosAnualidades[0].np}" min="1" max="240" step="1" oninput="calcularAnualidad()" class="w-full text-sm border-slate-300 rounded-md p-2 bg-white border"></div>
          </div>

          <div class="lg:col-span-7 bg-slate-900 text-slate-100 p-6 rounded-2xl flex flex-col justify-between shadow-inner">
            <div>
              <div class="border-b border-slate-800 pb-3 mb-4 flex justify-between items-center"><span class="text-xs font-bold text-teal-400 uppercase tracking-wider">Desglose de Anualidad</span><span class="text-xs text-slate-400">Unidad 2</span></div>
              <div id="an-pasos" class="space-y-4 text-sm text-slate-200"></div>
            </div>
            <div class="mt-6 pt-4 border-t border-slate-800 flex justify-between items-center"><span class="text-xs text-slate-400">Resultado Evaluado:</span><div id="an-res" class="bg-teal-950 border border-teal-500/30 text-teal-300 font-mono text-xl font-bold py-2 px-4 rounded-lg">$0.00</div></div>
          </div>
        </div>
      </div>`;
    actualizarCamposAnual();
  }

  else if (calcType === 'gradientes') {
    calcContainer.innerHTML = `
      <div class="space-y-6">
        <div class="diagram-card">
          <h4 class="text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">Gráfico de Flujos del Gradiente</h4>
          <div class="diagram-canvas-wrap">
            <svg id="grad-svg-canvas" viewBox="0 0 800 195" class="w-full min-w-[620px] h-auto select-none"></svg>
          </div>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div class="lg:col-span-5 bg-slate-50 p-5 rounded-xl border border-slate-200 space-y-4">
            <h3 class="font-bold text-slate-800 text-xs uppercase tracking-wider">Calculadora de Gradientes</h3>
            <div class="grid grid-cols-2 gap-3">
              <div>
                <label class="block text-xs font-semibold text-slate-600 mb-1">Tipo:</label>
                <select id="gr-tipo" onchange="actualizarCamposGrad()" class="w-full text-xs border-slate-300 rounded-md p-2 bg-white border font-semibold">
                  <option value="aritmetico">Aritmético (d)</option>
                  <option value="geometrico">Geométrico (f %)</option>
                </select>
              </div>
              <div>
                <label class="block text-xs font-semibold text-slate-600 mb-1">Calcular:</label>
                <select id="gr-buscar" onchange="calcularGradiente()" class="w-full text-xs border-slate-300 rounded-md p-2 bg-white border font-semibold">
                  <option value="C">Valor Presente (C)</option>
                  <option value="M">Monto Futuro (M)</option>
                </select>
              </div>
            </div>
            <div><label class="block text-xs font-semibold text-slate-600 mb-1">Primer Pago (R1) [$]:</label><input type="number" id="gr-R1" value="1000" min="0" step="any" oninput="calcularGradiente()" class="w-full text-sm border-slate-300 rounded-md p-2 bg-white border"></div>
            <div><label id="gr-lbl-var" class="block text-xs font-semibold text-slate-600 mb-1">Incremento Constante (d) [$]:</label><input type="number" id="gr-var" value="200" step="any" oninput="calcularGradiente()" class="w-full text-sm border-slate-300 rounded-md p-2 bg-white border"></div>
            <div class="grid grid-cols-2 gap-3">
              <div><label class="block text-xs font-semibold text-slate-600 mb-1">Tasa Anual (i %):</label><input type="number" id="gr-i" value="12" step="any" oninput="calcularGradiente()" class="w-full text-sm border-slate-300 rounded-md p-2 bg-white border"></div>
              <div><label class="block text-xs font-semibold text-slate-600 mb-1">Frecuencia (p):</label>
                <select id="gr-p" onchange="calcularGradiente()" class="w-full text-sm border-slate-300 rounded-md p-2 bg-white border">
                  <option value="1" selected>Anual (1)</option>
                  <option value="12">Mensual (12)</option>
                  <option value="4">Trimestral (4)</option>
                  <option value="2">Semestral (2)</option>
                </select>
              </div>
            </div>
            <div><label class="block text-xs font-semibold text-slate-600 mb-1">Número de Periodos (N):</label><input type="number" id="gr-N" value="6" min="1" max="120" step="1" oninput="calcularGradiente()" class="w-full text-sm border-slate-300 rounded-md p-2 bg-white border"></div>
          </div>

          <div class="lg:col-span-7 bg-slate-900 text-slate-100 p-6 rounded-2xl flex flex-col justify-between shadow-inner">
            <div>
              <div class="border-b border-slate-800 pb-3 mb-4 flex justify-between items-center"><span class="text-xs font-bold text-teal-400 uppercase tracking-wider">Desglose de Gradiente</span><span class="text-xs text-slate-400">Unidad 3</span></div>
              <div id="gr-pasos" class="space-y-4 text-sm text-slate-200"></div>
            </div>
            <div class="mt-6 pt-4 border-t border-slate-800 flex justify-between items-center"><span class="text-xs text-slate-400">Resultado Evaluado:</span><div id="gr-res" class="bg-teal-950 border border-teal-500/30 text-teal-300 font-mono text-xl font-bold py-2 px-4 rounded-lg">$0.00</div></div>
          </div>
        </div>
      </div>`;
    actualizarCamposGrad();
  }
}

// =========================================================================
// MOTOR 1: INTERÉS SIMPLE
// =========================================================================
function actualizarCamposCalc() {
  const v = document.getElementById('variable-buscar').value;
  const modoC = document.getElementById('modo-C') ? document.getElementById('modo-C').value : 'con-I';
  document.getElementById('campo-modo-C').classList.toggle('hidden', v !== 'C');
  document.getElementById('campo-C').classList.toggle('hidden', v === 'C');
  document.getElementById('campo-I').classList.toggle('hidden', !(v === 'I' || v === 'i' || v === 'n' || (v === 'C' && modoC === 'con-I')));
  document.getElementById('campo-M').classList.toggle('hidden', !(v === 'M' || (v === 'C' && modoC === 'con-M')));
  document.getElementById('campo-i').classList.toggle('hidden', v === 'i');
  document.getElementById('campo-n').classList.toggle('hidden', v === 'n');
  calcular();
}

function calcular() {
  const variable = document.getElementById('variable-buscar').value;
  const modoC = document.getElementById('modo-C') ? document.getElementById('modo-C').value : 'con-I';
  const C = numVal('val-C');
  const I_val = numVal('val-I');
  const M_val = numVal('val-M');
  const i_pct = numVal('val-i');
  const n_bruto = numVal('val-n');
  const divTiempo = numVal('unidad-tiempo', 1) || 1;
  const n = n_bruto / divTiempo;
  const i = i_pct / 100;

  let pasoHTML = '';
  let resTxt = '';
  let isError = false;

  if (variable === 'I') {
    const res = C * i * n;
    const M_calc = C + res;
    pasoHTML = `<p><strong>1. Datos:</strong> C = $${C.toFixed(2)}, i = ${i_pct}% (${i}), n = ${n.toFixed(4)} años.</p>
                <p><strong>2. Fórmula:</strong> $$I = C \\cdot i \\cdot n$$</p>
                <p><strong>3. Sustitución:</strong> $$I = ${C} \\times ${i} \\times ${n.toFixed(4)} = ${fmtMoney(res)}$$ (Monto final: ${fmtMoney(M_calc)})</p>`;
    resTxt = fmtMoney(res);
  } else if (variable === 'C') {
    if (modoC === 'con-I') {
      const denom = i * n;
      if (denom === 0) {
        pasoHTML = `<div class="error-box">La tasa (i) y el tiempo (n) deben ser distintos de cero para calcular el capital desde el interés.</div>`;
        resTxt = 'Revise i y n'; isError = true;
      } else {
        const res = I_val / denom;
        pasoHTML = `<p><strong>1. Fórmula:</strong> $$C = \\frac{I}{i \\cdot n}$$</p>
                    <p><strong>2. Sustitución:</strong> $$C = \\frac{${I_val}}{${i} \\times ${n.toFixed(4)}} = ${fmtMoney(res)}$$</p>`;
        resTxt = fmtMoney(res);
      }
    } else {
      const denom = 1 + (i * n);
      if (denom <= 0) {
        pasoHTML = `<div class="error-box">El factor (1 + i·n) debe ser mayor que cero para obtener un capital coherente.</div>`;
        resTxt = 'Revise datos'; isError = true;
      } else {
        const res = M_val / denom;
        pasoHTML = `<p><strong>1. Fórmula:</strong> $$C = \\frac{M}{1 + i \\cdot n}$$</p>
                    <p><strong>2. Sustitución:</strong> $$C = \\frac{${M_val}}{1 + (${i} \\times ${n.toFixed(4)})} = ${fmtMoney(res)}$$</p>`;
        resTxt = fmtMoney(res);
      }
    }
  } else if (variable === 'M') {
    const res = C * (1 + (i * n));
    pasoHTML = `<p><strong>1. Fórmula:</strong> $$M = C(1 + i \\cdot n)$$</p>
                <p><strong>2. Sustitución:</strong> $$M = ${C} \\times (1 + (${i} \\times ${n.toFixed(4)})) = ${fmtMoney(res)}$$</p>`;
    resTxt = fmtMoney(res);
  } else if (variable === 'i') {
    const denom = C * n;
    if (denom === 0) {
      pasoHTML = `<div class="error-box">El capital (C) y el tiempo (n) deben ser mayores que cero para calcular la tasa.</div>`;
      resTxt = 'Revise C y n'; isError = true;
    } else {
      const resDecimal = I_val / denom;
      const resPorcentaje = resDecimal * 100;
      pasoHTML = `<p><strong>1. Fórmula:</strong> $$i = \\frac{I}{C \\cdot n}$$</p>
                  <p><strong>2. Sustitución:</strong> $$i = \\frac{${I_val}}{${C} \\times ${n.toFixed(4)}} = ${resDecimal.toFixed(6)} \\; (${resPorcentaje.toFixed(2)}\\%)$$</p>`;
      resTxt = `${resPorcentaje.toFixed(2)}% anual`;
    }
  } else if (variable === 'n') {
    const denom = C * i;
    if (denom === 0) {
      pasoHTML = `<div class="error-box">El capital (C) y la tasa (i) deben ser distintos de cero para calcular el plazo.</div>`;
      resTxt = 'Revise C y i'; isError = true;
    } else {
      const resAnios = I_val / denom;
      const resDias = resAnios * 360;
      pasoHTML = `<p><strong>1. Fórmula:</strong> $$n = \\frac{I}{C \\cdot i}$$</p>
                  <p><strong>2. Sustitución:</strong> $$n = \\frac{${I_val}}{${C} \\times ${i}} = ${resAnios.toFixed(4)} \\text{ años} \\; (${Math.round(resDias)} \\text{ días})$$</p>`;
      resTxt = `${resAnios.toFixed(2)} años (${Math.round(resDias)} d)`;
    }
  }

  document.getElementById('paso-a-paso').innerHTML = pasoHTML;
  setResultBox('resultado-caja', resTxt, isError);
  renderMath(false);
}

// =========================================================================
// MOTOR 1B: DESCUENTO SIMPLE
// =========================================================================
function calcularDS() {
  const M = numVal('ds-M');
  const d = numVal('ds-d') / 100;
  const nRaw = numVal('ds-n');
  const unit = numVal('ds-unit', 360) || 360;
  const n = nRaw / unit;
  const desc = M * d * n;
  const P = M - desc;

  document.getElementById('ds-pasos').innerHTML = `
    <p><strong>1. Descuento (D):</strong> $$D = M \\cdot n \\cdot d = ${M} \\times ${n.toFixed(4)} \\times ${d} = ${fmtMoney(desc)}$$</p>
    <p><strong>2. Valor Líquido (P):</strong> $$P = M - D = ${M} - ${desc.toFixed(2)} = ${fmtMoney(P)}$$</p>`;
  setResultBox('ds-res', fmtMoney(P), false);
  renderMath(false);
}

// =========================================================================
// MOTOR 2: INTERÉS COMPUESTO
// =========================================================================
function actualizarCamposIC() {
  const v = document.getElementById('ic-var').value;
  document.getElementById('ic-campo-C').classList.toggle('hidden', v === 'C');
  document.getElementById('ic-campo-M').classList.toggle('hidden', v === 'M');
  document.getElementById('ic-campo-i').classList.toggle('hidden', v === 'i');
  document.getElementById('ic-campo-np').classList.toggle('hidden', v === 'np');
  calcularIC();
}

function calcularIC() {
  const v = document.getElementById('ic-var').value;
  const C = numVal('ic-C');
  const M = numVal('ic-M');
  const i_pct = numVal('ic-i');
  const p = numVal('ic-p', 12) || 12;
  const np = numVal('ic-np');
  const ip = (i_pct / 100) / p;
  const base = 1 + ip;

  let html = '';
  let res = '';
  let isError = false;

  if (v === 'M') {
    if (base <= 0) {
      html = `<div class="error-box">La base (1 + i/p) debe ser mayor que cero.</div>`;
      res = 'Revise tasa'; isError = true;
    } else {
      const valM = C * Math.pow(base, np);
      html = `<p><strong>1. Tasa periódica (i/p):</strong> ${ip.toFixed(6)}</p>
              <p><strong>2. Fórmula:</strong> $$M = C(1 + i/p)^{np} = ${C}(${base.toFixed(6)})^{${np}} = ${fmtMoney(valM)}$$</p>`;
      res = fmtMoney(valM);
    }
  } else if (v === 'C') {
    if (base <= 0) {
      html = `<div class="error-box">La base (1 + i/p) debe ser mayor que cero.</div>`;
      res = 'Revise tasa'; isError = true;
    } else {
      const valC = M * Math.pow(base, -np);
      html = `<p><strong>1. Tasa periódica (i/p):</strong> ${ip.toFixed(6)}</p>
              <p><strong>2. Fórmula:</strong> $$C = M(1 + i/p)^{-np} = ${M}(${base.toFixed(6)})^{-${np}} = ${fmtMoney(valC)}$$</p>`;
      res = fmtMoney(valC);
    }
  } else if (v === 'np') {
    if (C <= 0 || M <= 0 || base <= 0 || base === 1) {
      html = `<div class="error-box">Ingrese C > 0, M > 0 y una tasa válida distinta de 0% para calcular el tiempo.</div>`;
      res = 'Revise datos'; isError = true;
    } else {
      const valNP = Math.log(M / C) / Math.log(base);
      const anios = valNP / p;
      html = `<p><strong>1. Relación M/C:</strong> ${(M / C).toFixed(4)}</p>
              <p><strong>2. Periodos (np):</strong> $${valNP.toFixed(2)} \\text{ periodos} \\; (${anios.toFixed(2)} \\text{ años})$$</p>`;
      res = `${valNP.toFixed(2)} periodos`;
    }
  } else if (v === 'i') {
    if (C <= 0 || M <= 0 || np === 0) {
      html = `<div class="error-box">Ingrese C > 0, M > 0 y np distinto de cero para calcular la tasa.</div>`;
      res = 'Revise datos'; isError = true;
    } else {
      const ipCalc = Math.pow(M / C, 1 / np) - 1;
      const iAnual = ipCalc * p * 100;
      html = `<p><strong>1. Tasa periódica:</strong> ${ipCalc.toFixed(6)}</p>
              <p><strong>2. Tasa nominal anual (i):</strong> <strong>${iAnual.toFixed(2)}%</strong></p>`;
      res = `${iAnual.toFixed(2)}% anual`;
    }
  }

  document.getElementById('ic-pasos').innerHTML = html;
  setResultBox('ic-res', res, isError);
  renderMath(false);
}

// =========================================================================
// MOTOR 3: 1.1 TASAS Y RENDIMIENTO
// =========================================================================
function actualizarCamposTasas() {
  const modo = document.getElementById('tasa-modo').value;
  document.getElementById('tasa-box-1').classList.toggle('hidden', modo === 'rendimiento');
  document.getElementById('tasa-box-2').classList.toggle('hidden', modo !== 'equivalente');
  document.getElementById('tasa-box-tr').classList.toggle('hidden', modo !== 'rendimiento');
  calcularTasas();
}

function calcularTasas() {
  const modo = document.getElementById('tasa-modo').value;
  let html = '';
  let res = '';
  let isError = false;

  if (modo === 'efectiva') {
    const i = numVal('tasa-i1') / 100;
    const p = numVal('tasa-p1', 12) || 12;
    const e = (Math.pow(1 + (i / p), p) - 1) * 100;
    html = `<p><strong>1. Fórmula:</strong> $$e = \\left(1 + \\frac{i}{p}\\right)^p - 1$$</p>
            <p><strong>2. Tasa Efectiva Anual:</strong> <strong>${e.toFixed(4)}%</strong></p>`;
    res = `${e.toFixed(2)}% TEA`;
  } else if (modo === 'equivalente') {
    const i1 = numVal('tasa-i1') / 100;
    const p1 = numVal('tasa-p1', 12) || 12;
    const p2 = numVal('tasa-p2', 4) || 4;
    const i2 = p2 * (Math.pow(1 + (i1 / p1), p1 / p2) - 1) * 100;
    html = `<p><strong>1. Equivalencia de tasas:</strong> $\\left(1 + \\frac{${i1}}{${p1}}\\right)^{${p1}} = \\left(1 + \\frac{i_2}{${p2}}\\right)^{${p2}}$</p>
            <p><strong>2. Tasa Nominal Equivalente:</strong> <strong>${i2.toFixed(4)}%</strong> (capitalizable ${p2} veces/año)</p>`;
    res = `${i2.toFixed(2)}% (p=${p2})`;
  } else {
    const inv = numVal('tr-inv');
    const fin = numVal('tr-fin');
    if (inv <= 0) {
      html = `<div class="error-box">La inversión inicial debe ser mayor que cero para calcular el rendimiento.</div>`;
      res = 'Revise inversión'; isError = true;
    } else {
      const ganancia = fin - inv;
      const tr = (ganancia / inv) * 100;
      html = `<p><strong>1. Ganancia / Retorno neto:</strong> ${fmtMoney(ganancia)}</p>
              <p><strong>2. Tasa de Rendimiento (TR):</strong> $$TR = \\frac{${ganancia.toFixed(2)}}{${inv}} \\times 100\\% = ${tr.toFixed(2)}\\%$$</p>`;
      res = `${tr.toFixed(2)}% TR`;
    }
  }

  document.getElementById('tasa-pasos').innerHTML = html;
  setResultBox('tasa-res', res, isError);
  renderMath(false);
}

// =========================================================================
// MOTOR 4: 1.2 ECUACIONES DE VALOR + DIAGRAMA SVG
// =========================================================================
function renderListasEV() {
  const cDeudas = document.getElementById('ev-lista-deudas');
  cDeudas.innerHTML = evDeudas.map((d, idx) => `
    <div class="flex items-center gap-1.5">
      <input type="number" value="${d.monto}" min="0" step="any" placeholder="Monto $" oninput="evDeudas[${idx}].monto = parseFloat(this.value)||0; calcularEV()" class="w-1/2 text-xs border rounded p-1.5 bg-white">
      <input type="number" value="${d.tiempo}" step="0.5" placeholder="Periodo" oninput="evDeudas[${idx}].tiempo = parseFloat(this.value)||0; calcularEV()" class="w-1/3 text-xs border rounded p-1.5 bg-white">
      ${evDeudas.length > 1 ? `<button type="button" onclick="evDeudas.splice(${idx},1); renderListasEV(); calcularEV()" class="text-red-500 hover:text-red-700 px-1 font-bold">x</button>` : ''}
    </div>
  `).join('');

  const cPagos = document.getElementById('ev-lista-pagos');
  cPagos.innerHTML = evPagos.map((p, idx) => `
    <div class="flex items-center gap-1.5">
      <input type="number" value="${p.monto}" min="0" step="any" placeholder="Pago $" oninput="evPagos[${idx}].monto = parseFloat(this.value)||0; calcularEV()" class="w-1/2 text-xs border rounded p-1.5 bg-white">
      <input type="number" value="${p.tiempo}" step="0.5" placeholder="Periodo" oninput="evPagos[${idx}].tiempo = parseFloat(this.value)||0; calcularEV()" class="w-1/3 text-xs border rounded p-1.5 bg-white">
      <button type="button" onclick="evPagos.splice(${idx},1); renderListasEV(); calcularEV()" class="text-red-500 hover:text-red-700 px-1 font-bold">x</button>
    </div>
  `).join('');
}

function agregarItemEV(tipo) {
  if (tipo === 'deuda') evDeudas.push({ monto: 10000, tiempo: 2 });
  else evPagos.push({ monto: 15000, tiempo: 5 });
  renderListasEV();
  calcularEV();
}

function calcularEV() {
  const j = numVal('ev-j');
  const m = numVal('ev-m', 12) || 12;
  const ff = numVal('ev-ff');
  const tx = numVal('ev-tx');
  const i = (j / 100) / m;
  const base = 1 + i;

  document.getElementById('ev-diagram-badge').innerText = `j = ${j}% | m = ${m} | i = ${(i * 100).toFixed(2)}%`;

  if (base <= 0) {
    document.getElementById('ev-pasos').innerHTML = `<div class="error-box">La tasa periódica genera una base menor o igual a cero.</div>`;
    setResultBox('ev-res-x', 'Revise tasa', true);
    document.getElementById('ev-res-int').innerText = '-';
    return;
  }

  let sumaDeudasFF = 0;
  let sumDeudasNominal = 0;
  let texDeudas = [];
  evDeudas.forEach(d => {
    const exp = ff - d.tiempo;
    sumaDeudasFF += d.monto * Math.pow(base, exp);
    sumDeudasNominal += d.monto;
    texDeudas.push(`${d.monto.toLocaleString('en-US')}(${base.toFixed(4)})^{${exp}}`);
  });

  let sumaPagosFF = 0;
  let sumPagosConocidosNominal = 0;
  let texPagos = [];
  evPagos.forEach(p => {
    const exp = ff - p.tiempo;
    sumaPagosFF += p.monto * Math.pow(base, exp);
    sumPagosConocidosNominal += p.monto;
    texPagos.push(`${p.monto.toLocaleString('en-US')}(${base.toFixed(4)})^{${exp}}`);
  });

  const expX = ff - tx;
  const factorX = Math.pow(base, expX);
  const valorX = factorX !== 0 ? (sumaDeudasFF - sumaPagosFF) / factorX : 0;
  const interesTotal = (sumPagosConocidosNominal + valorX) - sumDeudasNominal;

  document.getElementById('ev-pasos').innerHTML = `
    <p><strong>1. Tasa periódica (i = j/m):</strong> ${j}% / ${m} = ${(i * 100).toFixed(2)}% (${i.toFixed(4)})</p>
    <p><strong>2. Ecuación en Fecha Focal (FF = ${ff}):</strong></p>
    <div class="math-container text-center py-2 bg-slate-800 rounded text-xs">
      $$${texDeudas.join(' + ')} = ${texPagos.length ? texPagos.join(' + ') + ' + ' : ''} X(${base.toFixed(4)})^{${expX}}$$
    </div>
    <p><strong>3. Totales en FF:</strong> Deudas = ${fmtMoney(sumaDeudasFF)} | Pagos conocidos = ${fmtMoney(sumaPagosFF)}</p>
  `;

  setResultBox('ev-res-x', fmtMoney(valorX), !isValidFinite(valorX));
  document.getElementById('ev-res-int').innerText = isValidFinite(interesTotal) ? fmtMoney(interesTotal) : '-';

  dibujarDiagramaEV(j, m, i, ff, tx, valorX);
  renderMath(false);
}

function dibujarDiagramaEV(j, m, i, ff, tx, valorX) {
  const svg = document.getElementById('ev-svg-canvas');
  const allTimes = [0, ff, tx, ...evDeudas.map(d => d.tiempo), ...evPagos.map(p => p.tiempo)];
  const maxT = Math.max(...allTimes, 1);
  const startX = 80;
  const endX = 730;
  const axisY = 135;
  const scaleX = (t) => startX + (t / maxT) * (endX - startX);

  let content = `
    <defs>
      <marker id="arrow-up" markerWidth="8" markerHeight="8" refX="4" refY="4" orient="auto">
        <path d="M0,8 L4,0 L8,8 Z" fill="#0f172a"/>
      </marker>
      <marker id="arrow-down" markerWidth="8" markerHeight="8" refX="4" refY="4" orient="auto">
        <path d="M0,0 L4,8 L8,0 Z" fill="#0f172a"/>
      </marker>
      <marker id="arrow-curve" markerWidth="7" markerHeight="7" refX="3.5" refY="3.5" orient="auto">
        <path d="M0,1 L7,3.5 L0,6 Z" fill="#334155"/>
      </marker>
    </defs>
    <line x1="${startX}" y1="${axisY}" x2="${endX}" y2="${axisY}" stroke="#334155" stroke-width="2"/>
    <text x="${(startX + endX) / 2}" y="${axisY - 8}" text-anchor="middle" font-size="11" font-weight="bold" fill="#1e293b">
      j = ${j}%   m = ${m}   i = ${(i * 100).toFixed(2)}%
    </text>
  `;

  const ffX = scaleX(ff);
  content += `
    <line x1="${ffX}" y1="45" x2="${ffX}" y2="${axisY + 45}" stroke="#dc2626" stroke-width="2.5" stroke-dasharray="5,4"/>
    <text x="${ffX + 8}" y="58" font-size="13" font-weight="bold" fill="#dc2626">FF</text>
  `;

  const uniqueTimes = [...new Set(allTimes)].sort((a, b) => a - b);
  uniqueTimes.forEach(t => {
    const x = scaleX(t);
    content += `
      <line x1="${x}" y1="${axisY - 5}" x2="${x}" y2="${axisY + 5}" stroke="#334155" stroke-width="1.5"/>
      <text x="${x}" y="${axisY + 18}" text-anchor="middle" font-size="11" font-weight="600" fill="#475569">${t}</text>
    `;
  });

  evDeudas.forEach((d, idx) => {
    const x = scaleX(d.tiempo);
    const topY = axisY - 42;
    content += `
      <line x1="${x}" y1="${axisY}" x2="${x}" y2="${topY}" stroke="#0f172a" stroke-width="2" marker-end="url(#arrow-up)"/>
      <text x="${x - 6}" y="${topY + 10}" text-anchor="end" font-size="10.5" font-weight="bold" fill="#0f172a">$${d.monto.toLocaleString('en-US')}</text>
    `;
    if (d.tiempo !== ff) {
      const midX = (x + ffX) / 2;
      const ctrlY = Math.max(12, 24 - (idx * 10));
      const diff = Math.abs(ff - d.tiempo);
      content += `
        <path d="M ${x + 4} ${topY - 4} Q ${midX} ${ctrlY} ${ffX - 6} ${topY - 4}" fill="none" stroke="#334155" stroke-width="1.3" marker-end="url(#arrow-curve)"/>
        <text x="${midX}" y="${ctrlY + 14}" text-anchor="middle" font-size="10" font-weight="600" fill="#334155">${diff} m.</text>
      `;
    }
  });

  evPagos.forEach((p, idx) => {
    const x = scaleX(p.tiempo);
    const botY = axisY + 42;
    content += `
      <line x1="${x}" y1="${axisY}" x2="${x}" y2="${botY}" stroke="#0f172a" stroke-width="2" marker-end="url(#arrow-down)"/>
      <text x="${x - 6}" y="${botY - 4}" text-anchor="end" font-size="10.5" font-weight="bold" fill="#0f172a">$${p.monto.toLocaleString('en-US')}</text>
    `;
    if (p.tiempo !== ff) {
      const midX = (x + ffX) / 2;
      const ctrlY = Math.min(250, 232 + (idx * 12));
      const diff = Math.abs(ff - p.tiempo);
      content += `
        <path d="M ${x + 4} ${botY + 4} Q ${midX} ${ctrlY} ${ffX - 6} ${botY + 4}" fill="none" stroke="#334155" stroke-width="1.3" marker-end="url(#arrow-curve)"/>
        <text x="${midX}" y="${ctrlY - 10}" text-anchor="middle" font-size="10" font-weight="600" fill="#334155">${diff} m.</text>
      `;
    }
  });

  const xPos = scaleX(tx);
  const botX = axisY + 45;
  const xLabel = isValidFinite(valorX) ? `X = $${valorX.toLocaleString('en-US', { maximumFractionDigits: 2 })}` : 'X';
  content += `
    <line x1="${xPos}" y1="${axisY}" x2="${xPos}" y2="${botX}" stroke="#15803d" stroke-width="2.5" marker-end="url(#arrow-down)"/>
    <text x="${xPos}" y="${botX + 16}" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#15803d">${xLabel}</text>
  `;

  svg.innerHTML = content;
}

// =========================================================================
// MOTOR 5: ANUALIDADES (ORDINARIAS Y ANTICIPADAS - 2 EJERCICIOS CADA UNA)
// =========================================================================
function cargarEjercicioAnualidad(index) {
  const ej = ejerciciosAnualidades[index];
  if (!ej) return;
  document.getElementById('an-enunciado-activo').innerText = ej.enunciado;
  document.getElementById('an-tipo').value = ej.tipo;
  document.getElementById('an-buscar').value = ej.buscar;
  document.getElementById('an-R').value = ej.R;
  document.getElementById('an-C').value = ej.C;
  document.getElementById('an-M').value = ej.M;
  document.getElementById('an-i').value = ej.i;
  document.getElementById('an-p').value = ej.p;
  document.getElementById('an-np').value = ej.np;
  actualizarCamposAnual();
  renderMath(true);
}

function actualizarCamposAnual() {
  const b = document.getElementById('an-buscar').value;
  document.getElementById('an-box-R').classList.toggle('hidden', b.startsWith('R'));
  document.getElementById('an-box-C').classList.toggle('hidden', b !== 'R-C');
  document.getElementById('an-box-M').classList.toggle('hidden', b !== 'R-M');
  calcularAnualidad();
}

function calcularAnualidad() {
  const tipo = document.getElementById('an-tipo').value;
  const buscar = document.getElementById('an-buscar').value;
  const R_in = numVal('an-R');
  const C_in = numVal('an-C');
  const M_in = numVal('an-M');
  const i = numVal('an-i') / 100;
  const p = numVal('an-p', 12) || 12;
  const np = Math.max(1, Math.min(600, Math.round(numVal('an-np', 1))));
  const ip = i / p;
  const base = 1 + ip;

  if (base <= 0) {
    document.getElementById('an-pasos').innerHTML = `<div class="error-box">La tasa periódica produce una base inválida para anualidades.</div>`;
    setResultBox('an-res', 'Revise tasa', true);
    return;
  }

  const factorAnt = tipo === 'anticipada' ? base : 1;
  const factVP = Math.abs(ip) > 1e-12 ? (1 - Math.pow(base, -np)) / ip : np;
  const factVF = Math.abs(ip) > 1e-12 ? (Math.pow(base, np) - 1) / ip : np;

  let resVal = 0;
  let R_graf = R_in;
  let html = '';

  if (buscar === 'C') {
    resVal = R_in * factorAnt * factVP;
    html = `<p><strong>1. Modalidad:</strong> Anualidad ${tipo === 'anticipada' ? 'Anticipada (pago al inicio)' : 'Ordinaria (pago al final)'} | $i_p = ${ip.toFixed(6)}$.</p>
            <p><strong>2. Fórmula:</strong> $$C = R ${tipo === 'anticipada' ? '(1 + i_p)' : ''} \\left[\\frac{1 - (1 + i_p)^{-np}}{i_p}\\right]$$</p>
            <p><strong>3. Valor Presente:</strong> <strong>${fmtMoney(resVal)}</strong></p>`;
  } else if (buscar === 'M') {
    resVal = R_in * factorAnt * factVF;
    html = `<p><strong>1. Modalidad:</strong> Anualidad ${tipo === 'anticipada' ? 'Anticipada (depósito al inicio)' : 'Ordinaria (depósito al final)'} | $i_p = ${ip.toFixed(6)}$.</p>
            <p><strong>2. Fórmula:</strong> $$M = R ${tipo === 'anticipada' ? '(1 + i_p)' : ''} \\left[\\frac{(1 + i_p)^{np} - 1}{i_p}\\right]$$</p>
            <p><strong>3. Monto Futuro:</strong> <strong>${fmtMoney(resVal)}</strong></p>`;
  } else if (buscar === 'R-C') {
    const denom = factorAnt * factVP;
    resVal = denom !== 0 ? C_in / denom : 0;
    R_graf = resVal;
    html = `<p><strong>1. Despeje de Renta desde VP (${fmtMoney(C_in)}):</strong></p>
            <p><strong>2. Cuota Periódica (R):</strong> <strong>${fmtMoney(resVal)}</strong></p>`;
  } else {
    const denom = factorAnt * factVF;
    resVal = denom !== 0 ? M_in / denom : 0;
    R_graf = resVal;
    html = `<p><strong>1. Despeje de Renta desde VF (${fmtMoney(M_in)}):</strong></p>
            <p><strong>2. Depósito Periódico (R):</strong> <strong>${fmtMoney(resVal)}</strong></p>`;
  }

  const valid = isValidFinite(resVal);
  document.getElementById('an-pasos').innerHTML = valid ? html : `<div class="error-box">No se pudo calcular un resultado finito con los valores ingresados.</div>`;
  setResultBox('an-res', valid ? fmtMoney(resVal) : 'Revise datos', !valid);
  dibujarDiagramaAnualidad(tipo, np, valid ? R_graf : 0);
  renderMath(false);
}

function dibujarDiagramaAnualidad(tipo, np, R) {
  const svg = document.getElementById('anual-svg-canvas');
  const nShow = Math.min(np, 12);
  const startX = 60;
  const endX = 740;
  const axisY = 65;
  const step = (endX - startX) / nShow;

  let s = `<line x1="${startX}" y1="${axisY}" x2="${endX}" y2="${axisY}" stroke="#334155" stroke-width="2"/>`;
  for (let k = 0; k <= nShow; k++) {
    const x = startX + k * step;
    const label = (np > 12 && k === nShow) ? `np=${np}` : k;
    s += `<line x1="${x}" y1="${axisY - 4}" x2="${x}" y2="${axisY + 4}" stroke="#334155" stroke-width="1.5"/>
          <text x="${x}" y="${axisY - 10}" text-anchor="middle" font-size="10" fill="#475569">${label}</text>`;

    const drawArrow = (tipo === 'ordinaria' && k >= 1) || (tipo === 'anticipada' && k < nShow);
    if (drawArrow) {
      s += `<line x1="${x}" y1="${axisY}" x2="${x}" y2="${axisY + 55}" stroke="#0d9488" stroke-width="2"/>
            <polygon points="${x - 4},${axisY + 50} ${x + 4},${axisY + 50} ${x},${axisY + 58}" fill="#0d9488"/>
            <text x="${x}" y="${axisY + 72}" text-anchor="middle" font-size="9" font-weight="bold" fill="#0f766e">$${R.toFixed(0)}</text>`;
    }
  }
  svg.innerHTML = s;
}

// =========================================================================
// MOTOR 6: GRADIENTES
// =========================================================================
function actualizarCamposGrad() {
  const tipo = document.getElementById('gr-tipo').value;
  document.getElementById('gr-lbl-var').innerText = tipo === 'aritmetico' ? 'Incremento Constante (d) [$]:' : 'Tasa de Crecimiento (f) [%]:';
  document.getElementById('gr-var').value = tipo === 'aritmetico' ? 200 : 5;
  calcularGradiente();
}

function calcularGradiente() {
  const tipo = document.getElementById('gr-tipo').value;
  const buscar = document.getElementById('gr-buscar').value;
  const R1 = numVal('gr-R1');
  const v = numVal('gr-var');
  const i = numVal('gr-i') / 100;
  const p = numVal('gr-p', 1) || 1;
  const N = Math.max(1, Math.min(120, Math.round(numVal('gr-N', 1))));
  const ip = i / p;
  const baseI = 1 + ip;

  if (baseI <= 0) {
    document.getElementById('gr-pasos').innerHTML = `<div class="error-box">La tasa periódica genera una base inválida.</div>`;
    setResultBox('gr-res', 'Revise tasa', true);
    return;
  }

  let resVal = 0;
  let html = '';
  let flujos = [];

  if (tipo === 'aritmetico') {
    for (let k = 1; k <= N; k++) flujos.push(Math.max(0, R1 + (k - 1) * v));
    if (buscar === 'C') {
      const term1 = Math.abs(ip) > 1e-12 ? R1 * ((1 - Math.pow(baseI, -N)) / ip) : R1 * N;
      const term2 = Math.abs(ip) > 1e-12 ? (v / ip) * (((1 - Math.pow(baseI, -N)) / ip) - (N * Math.pow(baseI, -N))) : 0;
      resVal = term1 + term2;
      html = `<p><strong>1. VP Base (R1):</strong> ${fmtMoney(term1)} + <strong>VP Gradiente:</strong> ${fmtMoney(term2)}</p>
              <p><strong>2. Valor Presente Total (C):</strong> <strong>${fmtMoney(resVal)}</strong></p>`;
    } else {
      const term1 = Math.abs(ip) > 1e-12 ? R1 * ((Math.pow(baseI, N) - 1) / ip) : R1 * N;
      const term2 = Math.abs(ip) > 1e-12 ? (v / ip) * (((Math.pow(baseI, N) - 1) / ip) - N) : 0;
      resVal = term1 + term2;
      html = `<p><strong>1. VF Base (R1):</strong> ${fmtMoney(term1)} + <strong>VF Gradiente:</strong> ${fmtMoney(term2)}</p>
              <p><strong>2. Monto Futuro Total (M):</strong> <strong>${fmtMoney(resVal)}</strong></p>`;
    }
  } else {
    const f = v / 100;
    const baseF = 1 + f;
    if (baseF <= 0) {
      document.getElementById('gr-pasos').innerHTML = `<div class="error-box">La tasa de crecimiento f es demasiado negativa.</div>`;
      setResultBox('gr-res', 'Revise f', true);
      return;
    }
    for (let k = 1; k <= N; k++) flujos.push(R1 * Math.pow(baseF, k - 1));
    if (buscar === 'C') {
      resVal = Math.abs(f - ip) < 1e-9
        ? (N * R1) / baseI
        : (R1 / (f - ip)) * (Math.pow(baseF / baseI, N) - 1);
      html = `<p><strong>1. f = ${v}% | ip = ${(ip * 100).toFixed(2)}%</strong></p>
              <p><strong>2. Valor Presente Geométrico (C):</strong> <strong>${fmtMoney(resVal)}</strong></p>`;
    } else {
      resVal = Math.abs(f - ip) < 1e-9
        ? N * R1 * Math.pow(baseI, N - 1)
        : (R1 / (f - ip)) * (Math.pow(baseF, N) - Math.pow(baseI, N));
      html = `<p><strong>1. f = ${v}% | ip = ${(ip * 100).toFixed(2)}%</strong></p>
              <p><strong>2. Monto Futuro Geométrico (M):</strong> <strong>${fmtMoney(resVal)}</strong></p>`;
    }
  }

  const valid = isValidFinite(resVal);
  document.getElementById('gr-pasos').innerHTML = valid ? html : `<div class="error-box">No se pudo calcular un resultado finito con los datos actuales.</div>`;
  setResultBox('gr-res', valid ? fmtMoney(resVal) : 'Revise datos', !valid);
  dibujarDiagramaGradiente(flujos);
  renderMath(false);
}

function dibujarDiagramaGradiente(flujos) {
  const svg = document.getElementById('grad-svg-canvas');
  const nShow = Math.min(flujos.length, 10);
  const maxVal = Math.max(...flujos.slice(0, nShow), 1);
  const startX = 60;
  const endX = 740;
  const axisY = 45;
  const step = (endX - startX) / nShow;

  let s = `<line x1="${startX}" y1="${axisY}" x2="${endX}" y2="${axisY}" stroke="#334155" stroke-width="2"/>`;
  for (let k = 1; k <= nShow; k++) {
    const x = startX + k * step;
    const val = flujos[k - 1] || 0;
    const h = 25 + (val / maxVal) * 75;
    s += `<line x1="${x}" y1="${axisY}" x2="${x}" y2="${axisY + h}" stroke="#059669" stroke-width="2.5"/>
          <polygon points="${x - 4},${axisY + h - 5} ${x + 4},${axisY + h - 5} ${x},${axisY + h + 3}" fill="#059669"/>
          <text x="${x}" y="${axisY - 8}" text-anchor="middle" font-size="10" fill="#475569">${k}</text>
          <text x="${x}" y="${axisY + h + 16}" text-anchor="middle" font-size="9.5" font-weight="bold" fill="#065f46">$${val.toFixed(0)}</text>`;
  }
  svg.innerHTML = s;
}

// =========================================================================
// PARSER DE ENUNCIADOS (CON PROTECCIÓN CONTRA DIVISIÓN POR CERO)
// =========================================================================
function analizarEnunciado() {
  const texto = document.getElementById('input-enunciado').value;
  if (!texto.trim()) return;
  document.getElementById('parser-result').classList.remove('hidden');

  let capital = null;
  let interes = null;
  let tasa = null;

  const matchMontos = [...texto.matchAll(/\$\s*([\d\.,]+)/g)].map(m => {
    let numStr = m[1];
    if (numStr.includes('.') && numStr.length - numStr.indexOf('.') === 4) {
      numStr = numStr.replace(/\./g, '');
    } else if (numStr.includes(',')) {
      numStr = numStr.replace(',', '.');
    }
    return parseFloat(numStr);
  }).filter(n => Number.isFinite(n));

  const matchTasa = texto.match(/([\d\.]+)\s*%/);
  if (matchTasa) tasa = parseFloat(matchTasa[1]);

  const wordToNum = { un: 1, una: 1, uno: 1, dos: 2, tres: 3, cuatro: 4, cinco: 5, seis: 6, siete: 7, ocho: 8, nueve: 9, diez: 10, once: 11, doce: 12 };
  let aniosVal = 0;
  let mesesVal = 0;
  let diasVal = 0;

  const matchAniosNum = texto.match(/([\d\.]+)\s*(?:años|anos)/i);
  const matchAniosTxt = texto.match(new RegExp(`(${Object.keys(wordToNum).join('|')})\\s*(?:años|anos)`, 'i'));
  if (matchAniosNum) aniosVal = parseFloat(matchAniosNum[1]) || 0;
  else if (matchAniosTxt) aniosVal = wordToNum[matchAniosTxt[1].toLowerCase()] || 0;

  const matchMesesNum = texto.match(/(\d+)\s*meses/i);
  const matchMesesTxt = texto.match(new RegExp(`(${Object.keys(wordToNum).join('|')})\\s*meses`, 'i'));
  if (matchMesesNum) mesesVal = parseFloat(matchMesesNum[1]) || 0;
  else if (matchMesesTxt) mesesVal = wordToNum[matchMesesTxt[1].toLowerCase()] || 0;

  const matchDiasNum = texto.match(/(\d+)\s*(?:días|dias)/i);
  if (matchDiasNum) diasVal = parseFloat(matchDiasNum[1]) || 0;

  let totalAnios = null;
  if (aniosVal > 0 || mesesVal > 0 || diasVal > 0) {
    totalAnios = aniosVal + (mesesVal / 12) + (diasVal / 360);
  }

  const buscaCapital = /qué capital|cuál es el capital|cuanto dinero se invirtio|capital inicial/i.test(texto);
  const buscaTasa = /cuál es la tasa|tasa de interés|tipo de interés/i.test(texto);
  const buscaTiempo = /en cuántos días|en cuánto tiempo|cuántos meses/i.test(texto);
  const buscaMonto = /con cuánto se cancela|monto acumulado|monto final/i.test(texto);

  let incognita = 'Interés Generado (I)';
  let tema = 'Interés Simple';
  let pasosHTML = '';
  let resultadoFinal = '$0.00 USD';

  if (buscaCapital) {
    incognita = 'Capital Inicial (C)';
    interes = matchMontos[0] ?? 3500;
    tasa = tasa ?? 7.5;
    const n_anios = totalAnios || 1.5;
    const i_dec = tasa / 100;
    if (i_dec * n_anios === 0) {
      pasosHTML = `<div class="error-box">Tasa y plazo deben ser mayores que cero.</div>`;
      resultadoFinal = 'Dato inválido';
    } else {
      const resC = interes / (i_dec * n_anios);
      pasosHTML = `<p>1. <strong>Datos:</strong> I = $${interes}, i = ${tasa}%, n = ${n_anios.toFixed(4)} años.</p><p>2. <strong>Fórmula:</strong> $$C = \\frac{I}{i \\cdot n} = ${fmtMoney(resC)}$$</p>`;
      resultadoFinal = `${fmtMoney(resC)} USD`;
    }
  } else if (buscaTiempo) {
    incognita = 'Tiempo / Plazo (n)';
    capital = matchMontos[0] ?? 65000;
    interes = matchMontos[1] ?? 7000;
    tasa = tasa ?? 8.25;
    const i_dec = tasa / 100;
    if (capital * i_dec === 0) {
      pasosHTML = `<div class="error-box">Capital y tasa deben ser mayores que cero.</div>`;
      resultadoFinal = 'Dato inválido';
    } else {
      const n_anios = interes / (capital * i_dec);
      pasosHTML = `<p>1. <strong>Datos:</strong> C = $${capital}, I = $${interes}, i = ${tasa}%.</p><p>2. <strong>Fórmula:</strong> $$n = \\frac{I}{C \\cdot i} = ${n_anios.toFixed(4)} \\text{ años} \\; (${Math.round(n_anios * 360)} \\text{ días})$$</p>`;
      resultadoFinal = `${(n_anios * 360).toFixed(1)} días`;
    }
  } else if (buscaTasa) {
    incognita = 'Tasa de Interés (i)';
    capital = matchMontos[0] ?? 17500;
    interes = matchMontos[1] ?? 750;
    const n_anios = totalAnios || (65 / 360);
    if (capital * n_anios === 0) {
      pasosHTML = `<div class="error-box">Capital y plazo deben ser mayores que cero.</div>`;
      resultadoFinal = 'Dato inválido';
    } else {
      const i_pct = (interes / (capital * n_anios)) * 100;
      pasosHTML = `<p>1. <strong>Datos:</strong> C = $${capital}, I = $${interes}, n = ${n_anios.toFixed(4)} años.</p><p>2. <strong>Fórmula:</strong> $$i = \\frac{I}{C \\cdot n} \\times 100 = ${i_pct.toFixed(2)}\\% \\text{ anual}$$</p>`;
      resultadoFinal = `${i_pct.toFixed(2)}% anual`;
    }
  } else if (buscaMonto) {
    incognita = 'Monto Final (M)';
    capital = matchMontos[0] ?? 8250;
    tasa = tasa ?? 17.5;
    const n_anios = totalAnios || (7 / 12);
    const resM = capital * (1 + ((tasa / 100) * n_anios));
    pasosHTML = `<p>1. <strong>Datos:</strong> C = $${capital}, i = ${tasa}%, n = ${n_anios.toFixed(4)} años.</p><p>2. <strong>Fórmula:</strong> $$M = C(1 + i \\cdot n) = ${fmtMoney(resM)}$$</p>`;
    resultadoFinal = `${fmtMoney(resM)} USD`;
  } else {
    capital = matchMontos[0] ?? 1000;
    tasa = tasa ?? 15;
    const n_anios = totalAnios || (4 / 12);
    const resI = capital * (tasa / 100) * n_anios;
    pasosHTML = `<p>1. <strong>Datos:</strong> C = $${capital}, i = ${tasa}%, n = ${n_anios.toFixed(4)} años.</p><p>2. <strong>Fórmula:</strong> $$I = C \\cdot i \\cdot n = ${fmtMoney(resI)}$$</p>`;
    resultadoFinal = `${fmtMoney(resI)} USD`;
  }

  const tiempoStr = totalAnios !== null ? `${aniosVal > 0 ? aniosVal + 'a ' : ''}${mesesVal > 0 ? mesesVal + 'm ' : ''}${diasVal > 0 ? diasVal + 'd' : ''}`.trim() : '-';
  document.getElementById('parse-tema').innerText = tema;
  document.getElementById('parse-incognita').innerText = incognita;
  document.getElementById('parse-valores').innerText = `C=${capital ?? '-'} | I=${interes ?? '-'} | i=${tasa ?? '-'}% | n=${tiempoStr}`;
  document.getElementById('parse-pasos').innerHTML = pasosHTML;
  document.getElementById('parse-resultado').innerText = resultadoFinal;
  renderMath(true);
}