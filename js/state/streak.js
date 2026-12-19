// Sequência de dias seguidos entrando na plataforma (o foguinho da barra
// superior). Salva neste navegador, no mesmo padrão do progresso.
// Não é conta: em outro aparelho a sequência começa do zero.
//
// Formato salvo (envelope versionado):
// { "version": 1, "revision": 3, "updatedAt": "...", "current": 4,
//   "longest": 9, "lastVisit": "2026-12-19" }
//
// "lastVisit" é a data local do aluno (não UTC): quem entra às 23h e de novo
// à 1h da manhã entrou em dois dias seguidos, mesmo com poucas horas entre.

const STORAGE_KEY = "luau-campus:streak";
const SCHEMA_VERSION = 1;
const DAY_MS = 24 * 60 * 60 * 1000;

export function localDateKey(date = new Date()) {
  const pad = (value) => String(value).padStart(2, "0");
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

function isDateKey(value) {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const [year, month, day] = value.split("-").map(Number);
  const parsed = new Date(Date.UTC(year, month - 1, day));
  return (
    parsed.getUTCFullYear() === year &&
    parsed.getUTCMonth() === month - 1 &&
    parsed.getUTCDate() === day
  );
}

// Dias entre duas datas "AAAA-MM-DD", sem fuso nem horário de verão no meio.
function daysBetween(fromKey, toKey) {
  const toUtc = (key) => {
    const [year, month, day] = key.split("-").map(Number);
    return Date.UTC(year, month - 1, day);
  };
  return Math.round((toUtc(toKey) - toUtc(fromKey)) / DAY_MS);
}

// Regra pura da sequência: dado o estado salvo e o dia de hoje, qual é o
// próximo estado. Exportada para teste e para a futura sincronização decidir
// igual no servidor.
export function nextStreak(state, todayKey) {
  if (!state.lastVisit) return { current: 1, longest: Math.max(state.longest, 1), lastVisit: todayKey };
  const gap = daysBetween(state.lastVisit, todayKey);
  if (gap <= 0) return state; // já entrou hoje, ou o relógio voltou: não mexe
  const current = gap === 1 ? state.current + 1 : 1;
  return { current, longest: Math.max(state.longest, current), lastVisit: todayKey };
}

function emptyState() {
  return { version: SCHEMA_VERSION, revision: 0, updatedAt: null, current: 0, longest: 0, lastVisit: null };
}

function isValid(parsed) {
  return (
    parsed != null &&
    typeof parsed === "object" &&
    parsed.version === SCHEMA_VERSION &&
    Number.isInteger(parsed.current) &&
    parsed.current >= 0 &&
    Number.isInteger(parsed.longest) &&
    parsed.longest >= parsed.current &&
    (parsed.lastVisit === null || isDateKey(parsed.lastVisit))
  );
}

function load() {
  let raw = null;
  try {
    raw = localStorage.getItem(STORAGE_KEY);
  } catch {
    return emptyState();
  }
  if (!raw) return emptyState();
  try {
    const parsed = JSON.parse(raw);
    if (!isValid(parsed)) throw new Error("formato desconhecido");
    return { ...emptyState(), ...parsed };
  } catch {
    try {
      localStorage.setItem(`${STORAGE_KEY}:corrupt-${Date.now()}`, raw);
    } catch {
      // Sem espaço para a cópia: segue com sequência zerada.
    }
    return emptyState();
  }
}

let state = load();
const listeners = new Set();

function notify() {
  for (const listener of listeners) listener({ state });
}

function persist() {
  state = {
    ...state,
    revision: (state.revision ?? 0) + 1,
    updatedAt: new Date().toISOString(),
  };
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Cota ou modo privativo: a sequência segue valendo nesta sessão.
  }
  notify();
}

// Outra aba registrou a visita de hoje: adota o mais novo.
window.addEventListener("storage", (event) => {
  if (event.key !== STORAGE_KEY || !event.newValue) return;
  try {
    const parsed = JSON.parse(event.newValue);
    if (isValid(parsed) && (parsed.revision ?? 0) > (state.revision ?? 0)) {
      state = { ...emptyState(), ...parsed };
      notify();
    }
  } catch {
    // Ignora escrita inválida de outra aba.
  }
});

export const streak = {
  get state() {
    return state;
  },
  subscribe(listener) {
    listeners.add(listener);
    return () => listeners.delete(listener);
  },
  // Marca a entrada de hoje. Chamar ao abrir e ao voltar para a aba, para
  // quem deixa a plataforma aberta virando o dia contar o dia novo também.
  registerVisit(now = new Date()) {
    const next = nextStreak(state, localDateKey(now));
    if (next === state) return state;
    state = { ...state, ...next };
    persist();
    return state;
  },
};
