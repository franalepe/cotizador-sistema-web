/* ============================================================
 * Configuración general (edita tu número de WhatsApp aquí)
 * ============================================================ */
const CONFIG = {
  // Código de país + número sin "+" ni espacios (ej: "584141234567").
  WHATSAPP_NUMBER: "584126615015",

  BASE_PRICE: 140,
  BASE_DAYS: 5,
  MAX_TOTAL: 500, // Base ($140) + 12 módulos ($360) = $500 exactos
  INICIAL_PCT: 0.30,
};

// Iconos SVG minimalistas (trazo limpio 1.8px, sin emojis)
const ICONS = {
  cxc: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="5" width="20" height="14" rx="2"/><line x1="2" y1="10" x2="22" y2="10"/></svg>`,
  gastos: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 3v18h18"/><path d="m19 9-5 5-4-4-3 3"/></svg>`,
  nomina: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`,
  reportes: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>`,
  importacion: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>`,
  tickets: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1Z"/><path d="M8 7h8"/><path d="M8 11h8"/><path d="M8 15h5"/></svg>`,
  multiusuario: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>`,
  launcher: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>`,
  bot_ws: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>`,
  catalogo: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>`,
  descuentos: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><line x1="19" y1="5" x2="5" y2="19"/><circle cx="6.5" cy="6.5" r="2.5"/><circle cx="17.5" cy="17.5" r="2.5"/></svg>`,
  afiliados: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/></svg>`,
};

const MODULES = [
  // Finanzas (110)
  {
    id: "cxc",
    category: "finanzas",
    title: "Cuentas por Cobrar",
    desc: "Ventas a crédito o cuotas, registro de abonos y alertas de cobros pendientes.",
    price: 45,
    days: 3,
  },
  {
    id: "gastos",
    category: "finanzas",
    title: "Gastos y Flujo de Caja",
    desc: "Control de egresos operativos y balance real de rentabilidad mensual.",
    price: 25,
    days: 2,
  },
  {
    id: "nomina",
    category: "finanzas",
    title: "Nómina Sencilla",
    desc: "Registro de personal y control mensual de sueldos separado de tus finanzas.",
    price: 25,
    days: 2,
  },
  {
    id: "reportes",
    category: "finanzas",
    title: "Reportes Exportables",
    desc: "Exporta inventario, ventas y balances en Excel, CSV o PDF.",
    price: 15,
    days: 1,
  },

  // Operación (85)
  {
    id: "importacion",
    category: "operacion",
    title: "Importación Excel + Códigos",
    desc: "Carga masiva de productos desde hoja de cálculo con código único automático.",
    price: 20,
    days: 1,
  },
  {
    id: "tickets",
    category: "operacion",
    title: "Tickets con tu Marca",
    desc: "Comprobantes digitales con tu logo y saldo actualizado al registrar abonos.",
    price: 15,
    days: 1,
  },
  {
    id: "multiusuario",
    category: "operacion",
    title: "Multi-usuario y 2FA",
    desc: "Roles con permisos diferenciados y verificación de seguridad en 2 pasos.",
    price: 30,
    days: 2,
  },
  {
    id: "launcher",
    category: "operacion",
    title: "App Local de Escritorio (.exe)",
    desc: "Acceso directo en tu PC para abrir el sistema con un clic sin pagar hosting.",
    price: 20,
    days: 1,
  },

  // Bot y Tienda (165)
  {
    id: "bot_ws",
    category: "web",
    title: "Bot de WhatsApp",
    desc: "Envío automático de tickets/comprobantes y respuestas automáticas.",
    price: 65,
    days: 4,
  },
  {
    id: "catalogo",
    category: "web",
    title: "Catálogo / Tienda Online",
    desc: "Escaparate web conectado al stock real con carrito y pedido a WhatsApp.",
    price: 55,
    days: 4,
  },
  {
    id: "descuentos",
    category: "web",
    title: "Descuentos por Volumen",
    desc: "Reglas automáticas en carrito por monto mínimo o compras al mayor.",
    price: 15,
    days: 1,
  },
  {
    id: "afiliados",
    category: "web",
    title: "Afiliados / Partners",
    desc: "Cupones únicos por promotora, seguimiento de ventas y cálculo de comisiones.",
    price: 30,
    days: 3,
  },
];

const PRESETS = [
  {
    id: "express",
    name: "Express",
    hint: "Base + tickets",
    modules: ["tickets"],
  },
  {
    id: "organizado",
    name: "Organizado",
    hint: "Control + finanzas",
    modules: ["cxc", "gastos", "tickets", "reportes", "launcher"],
  },
  {
    id: "danissa",
    name: "Tipo Danissa",
    hint: "Incluye Bot WhatsApp",
    modules: ["cxc", "gastos", "importacion", "tickets", "multiusuario", "launcher", "bot_ws"],
  },
  {
    id: "full",
    name: "Completo",
    hint: "Todas las funciones",
    modules: MODULES.map((m) => m.id),
  },
];

const HOSTING_LABELS = {
  local: "Local PC ($0/mes)",
  nube: "Nube 24/7 (aparte)",
  asesoria: "Por asesorar",
};

const state = {
  selected: new Set(["tickets"]),
  filter: "all",
  hosting: "local",
  payMode: "clasica",
  cuotas: 6,
  freq: "quincenal",
  businessType: "",
  activePreset: "express",
};

const fmtUSD = (val) => (Number.isInteger(val) ? `$${val}` : `$${val.toFixed(2)}`);

function calcTotals() {
  let extrasPrice = 0;
  let extraDays = 0;
  const chosen = [];
  for (const m of MODULES) {
    if (state.selected.has(m.id)) {
      extrasPrice += m.price;
      extraDays += m.days;
      chosen.push(m);
    }
  }
  const total = CONFIG.BASE_PRICE + extrasPrice;
  const inicial = +(total * CONFIG.INICIAL_PCT).toFixed(2);
  const saldo = +(total - inicial).toFixed(2);
  const cuotaVal = +(saldo / state.cuotas).toFixed(2);
  const minDays = CONFIG.BASE_DAYS + Math.ceil(extraDays * 0.75);
  const maxDays = CONFIG.BASE_DAYS + extraDays + 1;
  return { total, extrasPrice, inicial, saldo, cuotaVal, minDays, maxDays, chosen };
}

function getPresetPrice(modIds) {
  return CONFIG.BASE_PRICE + modIds.reduce((sum, id) => {
    const found = MODULES.find((m) => m.id === id);
    return sum + (found ? found.price : 0);
  }, 0);
}

let animatedPrice = 155;
let animFrame = null;
function updateAnimatedPrices(target) {
  const els = [
    document.getElementById("summary-price"),
    document.getElementById("topbar-price"),
    document.getElementById("mobile-price"),
  ].filter(Boolean);

  if (animFrame) cancelAnimationFrame(animFrame);
  const start = animatedPrice;
  const diff = target - start;
  if (diff === 0) {
    els.forEach((el) => (el.textContent = `$${target}`));
    return;
  }

  const t0 = performance.now();
  function tick(now) {
    const p = Math.min(1, (now - t0) / 220);
    const cur = Math.round(start + diff * (1 - Math.pow(1 - p, 3)));
    els.forEach((el) => (el.textContent = `$${cur}`));
    if (p < 1) {
      animFrame = requestAnimationFrame(tick);
    } else {
      animatedPrice = target;
    }
  }
  animFrame = requestAnimationFrame(tick);
}

let toastTimer = null;
function showToast(msg) {
  const el = document.getElementById("toast");
  if (!el) return;
  el.textContent = msg;
  el.classList.remove("hidden");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.add("hidden"), 2200);
}

function detectMatchingPreset() {
  for (const p of PRESETS) {
    if (p.modules.length === state.selected.size && p.modules.every((id) => state.selected.has(id))) {
      return p.id;
    }
  }
  return "";
}

/* ============================================================
 * Renderers
 * ============================================================ */
function renderPresets() {
  const bar = document.getElementById("presets-bar");
  bar.innerHTML = PRESETS.map((p) => {
    const price = getPresetPrice(p.modules);
    const active = state.activePreset === p.id ? "active" : "";
    return `
      <button type="button" class="preset-btn ${active}" data-preset="${p.id}">
        <div class="preset-btn-top">
          <span class="preset-name">${p.name}</span>
          <span class="preset-price">$${price}</span>
        </div>
        <span class="preset-hint">${p.hint}</span>
      </button>
    `;
  }).join("");

  bar.querySelectorAll(".preset-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const preset = PRESETS.find((p) => p.id === btn.dataset.preset);
      if (!preset) return;
      state.selected = new Set(preset.modules);
      state.activePreset = preset.id;
      renderAll();
    });
  });
}

function renderModules() {
  const grid = document.getElementById("modules-grid");
  const list = MODULES.filter((m) => {
    if (state.filter === "all") return true;
    if (state.filter === "selected") return state.selected.has(m.id);
    return m.category === state.filter;
  });

  if (list.length === 0) {
    grid.innerHTML = `<div class="empty-state">No hay módulos activos en esta vista.</div>`;
    return;
  }

  grid.innerHTML = list.map((m) => {
    const sel = state.selected.has(m.id);
    return `
      <button type="button" class="module-card ${sel ? "selected" : ""}" data-mod="${m.id}" aria-pressed="${sel}">
        <div class="module-top">
          <div class="module-lead">
            <span class="module-svg" aria-hidden="true">${ICONS[m.id] || ""}</span>
            <h3 class="module-title">${m.title}</h3>
          </div>
          <div class="module-right">
            <span class="module-price">+$${m.price}</span>
            <span class="module-box" aria-hidden="true">
              <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
            </span>
          </div>
        </div>
        <p class="module-desc">${m.desc}</p>
      </button>
    `;
  }).join("");

  grid.querySelectorAll(".module-card").forEach((card) => {
    card.addEventListener("click", () => {
      const id = card.dataset.mod;
      if (state.selected.has(id)) state.selected.delete(id);
      else state.selected.add(id);
      state.activePreset = detectMatchingPreset();
      renderAll();
    });
  });
}

function renderHosting() {
  document.querySelectorAll("[data-hosting]").forEach((el) => {
    const isSel = el.dataset.hosting === state.hosting;
    el.classList.toggle("selected", isSel);
    if (el.hasAttribute("aria-checked")) el.setAttribute("aria-checked", String(isSel));
  });
}

function renderPayment() {
  const { total, inicial, saldo, cuotaVal } = calcTotals();

  document.querySelectorAll("[data-mode]").forEach((card) => {
    const isSel = card.dataset.mode === state.payMode;
    card.classList.toggle("selected", isSel);
    card.setAttribute("aria-checked", String(isSel));
  });

  document.getElementById("classic-preview").textContent =
    `Inicial: ${fmtUSD(inicial)} · Entrega: ${fmtUSD(saldo)}`;

  const freqShort = state.freq === "quincenal" ? "quinc." : "mens.";
  document.getElementById("cashea-preview").textContent =
    `Inicial: ${fmtUSD(inicial)} + ${state.cuotas} cuotas ${freqShort} de ${fmtUSD(cuotaVal)}`;

  const box = document.getElementById("installments-box");
  box.classList.toggle("hidden", state.payMode !== "cuotas");
  document.getElementById("inst-total-label").textContent = `$${total}`;

  document.querySelectorAll(".seg-btn").forEach((b) => b.classList.toggle("active", b.dataset.freq === state.freq));
  document.querySelectorAll(".cuota-pill").forEach((b) => b.classList.toggle("active", Number(b.dataset.cuotas) === state.cuotas));

  const freqLabel = state.freq === "quincenal" ? "quincenales" : "mensuales";
  document.getElementById("inst-summary-strip").innerHTML = `
    <div class="inst-metric">
      <span>Inicial hoy (30%)</span>
      <strong>${fmtUSD(inicial)}</strong>
    </div>
    <div class="inst-metric">
      <span>${state.cuotas} cuotas ${freqLabel}</span>
      <strong>${fmtUSD(cuotaVal)} c/u</strong>
    </div>
    <div class="inst-metric">
      <span>Saldo financiado (70%)</span>
      <strong>${fmtUSD(saldo)}</strong>
    </div>
  `;
}

function renderSummary() {
  const { total, inicial, saldo, cuotaVal, minDays, maxDays, chosen } = calcTotals();
  updateAnimatedPrices(total);

  const tabSel = document.getElementById("filter-selected-btn");
  if (tabSel) tabSel.textContent = `Activos (${chosen.length})`;

  const pct = Math.min(100, Math.max(28, (total / CONFIG.MAX_TOTAL) * 100));
  document.getElementById("progress-fill").style.width = `${pct}%`;
  document.getElementById("progress-label").textContent =
    chosen.length === 0
      ? "Solo Sistema Base"
      : `${chosen.length} de ${MODULES.length} extras`;

  document.getElementById("summary-inicial").textContent = fmtUSD(inicial);
  document.getElementById("summary-hosting").textContent = HOSTING_LABELS[state.hosting];
  document.getElementById("summary-days").textContent = `${minDays}–${maxDays} días hábiles`;

  if (state.payMode === "cuotas") {
    const f = state.freq === "quincenal" ? "quinc." : "mens.";
    document.getElementById("summary-saldo-label").textContent = `${state.cuotas} cuotas ${f}`;
    document.getElementById("summary-saldo").textContent = `${fmtUSD(cuotaVal)} c/u`;
    document.getElementById("mobile-sub").textContent =
      `Inicial ${fmtUSD(inicial)} + ${state.cuotas}× ${fmtUSD(cuotaVal)} · Ver detalle`;
  } else {
    document.getElementById("summary-saldo-label").textContent = "Al entregar (70%)";
    document.getElementById("summary-saldo").textContent = fmtUSD(saldo);
    document.getElementById("mobile-sub").textContent =
      `Inicial ${fmtUSD(inicial)} · Ver detalle`;
  }

  document.getElementById("summary-count").textContent = String(chosen.length + 1);

  const listHtml = [
    `<li><span>Sistema Base</span><span class="li-right">$${CONFIG.BASE_PRICE}</span></li>`,
    ...chosen.map(
      (m) => `<li><span>${m.title}</span><span class="li-right">+$${m.price}<button type="button" data-remove="${m.id}" aria-label="Quitar ${m.title}">×</button></span></li>`
    ),
  ].join("");

  const listEl = document.getElementById("summary-list");
  listEl.innerHTML = listHtml;
  listEl.querySelectorAll("button[data-remove]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.selected.delete(btn.dataset.remove);
      state.activePreset = detectMatchingPreset();
      renderAll();
    });
  });

  // Mobile sheet mirror
  const drawer = document.getElementById("mobile-drawer-content");
  if (drawer) {
    drawer.innerHTML = `
      <dl class="summary-kv" style="margin-bottom:14px;">
        <div><dt>Estimado referencial</dt><dd>$${total} USD</dd></div>
        <div><dt>Inicial (30%)</dt><dd>${fmtUSD(inicial)}</dd></div>
        <div>
          <dt>${state.payMode === "cuotas" ? `${state.cuotas} cuotas (${state.freq})` : "Al entregar (70%)"}</dt>
          <dd>${state.payMode === "cuotas" ? `${fmtUSD(cuotaVal)} c/u` : fmtUSD(saldo)}</dd>
        </div>
        <div><dt>Alojamiento</dt><dd>${HOSTING_LABELS[state.hosting]}</dd></div>
        <div><dt>Entrega aprox.</dt><dd>${minDays}–${maxDays} días hábiles</dd></div>
      </dl>
      <ul class="selected-list" style="max-height:none;margin-bottom:18px;">${listHtml}</ul>
      <div class="summary-cta-stack">
        <a href="#enviar" class="btn btn-primary btn-full" id="drawer-go-send">Continuar al envío</a>
        <button type="button" class="btn btn-secondary btn-full" id="drawer-whatsapp-btn">Enviar por WhatsApp</button>
      </div>
    `;
    drawer.querySelectorAll("button[data-remove]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.selected.delete(btn.dataset.remove);
        state.activePreset = detectMatchingPreset();
        renderAll();
      });
    });
    drawer.querySelector("#drawer-go-send")?.addEventListener("click", closeDrawer);
    drawer.querySelector("#drawer-whatsapp-btn")?.addEventListener("click", openWhatsApp);
  }

  syncHiddenFields();
}

function buildPlainSummary() {
  const { total, inicial, saldo, cuotaVal, minDays, maxDays, chosen } = calcTotals();
  const nombre = (document.getElementById("input-nombre")?.value || "").trim();
  const negocio = (document.getElementById("input-negocio")?.value || "").trim();
  const extra = (document.getElementById("input-requerimientos")?.value || "").trim();
  const presupuesto = (document.getElementById("input-presupuesto")?.value || "").trim();
  const cuando = (document.getElementById("input-cuando")?.value || "").trim();

  return [
    "Hola, armé mi cotización referencial del sistema web:",
    nombre ? `Nombre: ${nombre}` : null,
    negocio ? `Negocio: ${negocio}` : null,
    state.businessType ? `Rubro: ${state.businessType}` : null,
    "",
    "Módulos seleccionados:",
    `- Sistema Base ($${CONFIG.BASE_PRICE})`,
    ...chosen.map((m) => `- ${m.title} (+$${m.price})`),
    "",
    `Estimado referencial: $${total} USD`,
    `Entrega aprox.: ${minDays}–${maxDays} días hábiles`,
    `Alojamiento: ${HOSTING_LABELS[state.hosting]}`,
    state.payMode === "cuotas"
      ? `Modalidad: Cuotas Flexibles (Estilo Cashea) — Inicial 30% (${fmtUSD(inicial)}) + ${state.cuotas} cuotas ${state.freq}es de ${fmtUSD(cuotaVal)}`
      : `Modalidad: Clásica 30/70 — Inicial ${fmtUSD(inicial)} / Entrega ${fmtUSD(saldo)}`,
    presupuesto ? `Presupuesto en mente: ${presupuesto}` : null,
    cuando ? `Fecha ideal: ${cuando}` : null,
    extra ? `\nRequerimientos extra:\n${extra}` : null,
    "\n(Montos referenciales sujetos a revisión final.)",
  ]
    .filter((l) => l !== null)
    .join("\n");
}

function syncHiddenFields() {
  const { total, inicial, saldo, cuotaVal, minDays, maxDays, chosen } = calcTotals();
  document.getElementById("field-modulos").value = [
    `Sistema Base ($${CONFIG.BASE_PRICE})`,
    ...chosen.map((m) => `${m.title} (+$${m.price})`),
  ].join(", ");
  document.getElementById("field-cantidad-extras").value = String(chosen.length);
  document.getElementById("field-total").value = `$${total} USD (referencial)`;
  document.getElementById("field-dias").value = `${minDays}–${maxDays} días hábiles`;
  document.getElementById("field-alojamiento").value = HOSTING_LABELS[state.hosting];
  document.getElementById("field-modalidad").value =
    state.payMode === "cuotas" ? "Cuotas Flexibles (Estilo Cashea)" : "Clásica 30% / 70%";
  document.getElementById("field-cuotas").value =
    state.payMode === "cuotas"
      ? `${state.cuotas} cuotas ${state.freq}es de ${fmtUSD(cuotaVal)}`
      : "Pago único al entregar";
  document.getElementById("field-inicial").value = fmtUSD(inicial);
  document.getElementById("field-saldo").value = fmtUSD(saldo);
  document.getElementById("field-tipo-negocio").value = state.businessType || "No especificado";
  document.getElementById("field-resumen").value = buildPlainSummary();
}

function openWhatsApp() {
  const text = encodeURIComponent(buildPlainSummary());
  const url = CONFIG.WHATSAPP_NUMBER
    ? `https://wa.me/${CONFIG.WHATSAPP_NUMBER}?text=${text}`
    : `https://wa.me/?text=${text}`;
  window.open(url, "_blank", "noopener,noreferrer");
}

function openDrawer() {
  document.getElementById("mobile-drawer").classList.remove("hidden");
  document.getElementById("mobile-drawer-backdrop").classList.remove("hidden");
  document.getElementById("mobile-drawer-toggle").setAttribute("aria-expanded", "true");
}

function closeDrawer() {
  document.getElementById("mobile-drawer").classList.add("hidden");
  document.getElementById("mobile-drawer-backdrop").classList.add("hidden");
  document.getElementById("mobile-drawer-toggle").setAttribute("aria-expanded", "false");
}

function renderAll() {
  renderPresets();
  renderModules();
  renderHosting();
  renderPayment();
  renderSummary();
}

document.addEventListener("DOMContentLoaded", () => {
  // Tabs
  document.querySelectorAll(".tab-btn").forEach((tab) => {
    tab.addEventListener("click", () => {
      document.querySelectorAll(".tab-btn").forEach((t) => t.classList.remove("active"));
      tab.classList.add("active");
      state.filter = tab.dataset.filter;
      renderModules();
    });
  });

  // Reset extras
  document.getElementById("btn-reset-extras").addEventListener("click", () => {
    state.selected.clear();
    state.activePreset = "";
    renderAll();
    showToast("Solo quedó el Sistema Base");
  });

  // Hosting
  document.querySelectorAll("[data-hosting]").forEach((el) => {
    el.addEventListener("click", () => {
      state.hosting = el.dataset.hosting;
      renderHosting();
      renderSummary();
    });
  });

  // Payment mode
  document.querySelectorAll("[data-mode]").forEach((card) => {
    card.addEventListener("click", () => {
      state.payMode = card.dataset.mode;
      renderPayment();
      renderSummary();
    });
  });

  // Frequency & cuotas
  document.querySelectorAll(".seg-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.freq = btn.dataset.freq;
      renderPayment();
      renderSummary();
    });
  });

  document.querySelectorAll(".cuota-pill").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.cuotas = Number(btn.dataset.cuotas);
      renderPayment();
      renderSummary();
    });
  });

  // Business chips
  document.querySelectorAll(".soft-chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      const active = chip.classList.contains("active");
      document.querySelectorAll(".soft-chip").forEach((c) => c.classList.remove("active"));
      if (active) {
        state.businessType = "";
      } else {
        chip.classList.add("active");
        state.businessType = chip.dataset.biz;
      }
      syncHiddenFields();
    });
  });

  ["input-nombre", "input-negocio", "input-requerimientos", "input-presupuesto", "input-cuando"].forEach((id) => {
    document.getElementById(id)?.addEventListener("input", syncHiddenFields);
  });

  // Drawer
  document.getElementById("mobile-drawer-toggle").addEventListener("click", openDrawer);
  document.getElementById("mobile-drawer-close").addEventListener("click", closeDrawer);
  document.getElementById("mobile-drawer-backdrop").addEventListener("click", closeDrawer);

  // WhatsApp & Copy
  document.getElementById("btn-whatsapp").addEventListener("click", openWhatsApp);
  document.getElementById("modal-whatsapp-btn").addEventListener("click", openWhatsApp);
  document.getElementById("summary-whatsapp-btn")?.addEventListener("click", openWhatsApp);

  document.getElementById("btn-copy").addEventListener("click", async () => {
    const text = buildPlainSummary();
    try {
      await navigator.clipboard.writeText(text);
      showToast("Resumen copiado al portapapeles");
    } catch {
      const ta = document.createElement("textarea");
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
      showToast("Resumen copiado al portapapeles");
    }
  });

  document.getElementById("modal-close-btn").addEventListener("click", () => {
    document.getElementById("success-modal").classList.add("hidden");
  });

  // Form submit (Netlify Forms)
  const form = document.getElementById("quote-form");
  const feedback = document.getElementById("form-feedback");
  const submitBtn = document.getElementById("btn-submit");

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    syncHiddenFields();
    feedback.textContent = "";
    feedback.className = "form-feedback";
    submitBtn.disabled = true;
    submitBtn.textContent = "Enviando...";

    try {
      const isLocal = location.hostname === "localhost" || location.hostname === "127.0.0.1" || location.protocol === "file:";
      if (!isLocal) {
        const res = await fetch("/", {
          method: "POST",
          headers: { "Content-Type": "application/x-www-form-urlencoded" },
          body: new URLSearchParams(new FormData(form)).toString(),
        });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
      }
      const { total } = calcTotals();
      document.getElementById("success-name").textContent =
        document.getElementById("input-nombre").value.trim() || "gracias";
      document.getElementById("success-total").textContent = `$${total} USD`;
      document.getElementById("success-modal").classList.remove("hidden");
      feedback.className = "form-feedback success";
      feedback.textContent = isLocal
        ? "Vista previa local: al desplegar en Netlify, el envío llegará a Netlify Forms."
        : "Solicitud enviada correctamente.";
    } catch {
      feedback.className = "form-feedback error";
      feedback.textContent = "No se pudo enviar el formulario. Puedes usar el botón de WhatsApp o copiar el resumen.";
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = "Enviar solicitud";
    }
  });

  renderAll();
});
