// Progresso do aluno, salvo no navegador. Este é o único módulo que acessa
// o localStorage. Contrato completo em docs/arquitetura.md.
//
// Formato salvo (envelope versionado):
// {
//   "version": 1,
//   "revision": 42,
//   "updatedAt": "2026-12-19T17:54:00.000Z",
//   "lessons": { "1": { "easy": true, "hard": false }, "projeto-1": { ... } }
// }
//
// A chave de "lessons" é o número da aula ou "projeto-<módulo>", e nunca muda
// de significado. XP e bloqueios são derivados deste estado, nunca salvos.

const STORAGE_KEY = "luau-campus:progress";
const SCHEMA_VERSION = 1;

function emptyState() {
  return { version: SCHEMA_VERSION, revision: 0, updatedAt: null, lessons: {} };
}

function isValid(parsed) {
  return (
    parsed != null &&
    typeof parsed === "object" &&
    parsed.version === SCHEMA_VERSION &&
    typeof parsed.lessons === "object" &&
    parsed.lessons !== null
  );
}

function load() {
  let raw = null;
  try {
    raw = localStorage.getItem(STORAGE_KEY);
  } catch {
    return { state: emptyState(), hadSave: false };
  }
  if (!raw) return { state: emptyState(), hadSave: false };

  try {
    const parsed = JSON.parse(raw);
    if (!isValid(parsed)) throw new Error("formato desconhecido");
    return { state: { ...emptyState(), ...parsed }, hadSave: true };
  } catch {
    // Dado corrompido ou de versão futura: guarda uma cópia para diagnóstico
    // e sobe com progresso vazio, nunca com a tela quebrada.
    try {
      localStorage.setItem(`${STORAGE_KEY}:corrupt-${Date.now()}`, raw);
    } catch {
      // Sem espaço para a cópia: segue mesmo assim.
    }
    return { state: emptyState(), hadSave: false };
  }
}

const loaded = load();
let state = loaded.state;
let saveStatus = loaded.hadSave ? "saved" : "idle"; // idle | saving | saved
let savedTimer = null;
const listeners = new Set();

function notify() {
  for (const listener of listeners) listener({ state, saveStatus });
}

function persist() {
  state = {
    ...state,
    revision: (state.revision ?? 0) + 1,
    updatedAt: new Date().toISOString(),
  };
  saveStatus = "saving";
  notify();
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Cota ou modo privativo: o progresso segue valendo nesta sessão.
  }
  clearTimeout(savedTimer);
  savedTimer = setTimeout(() => {
    saveStatus = "saved";
    notify();
  }, 450);
}

// Outra aba salvou: adota o estado mais novo em vez de sobrescrever depois.
window.addEventListener("storage", (event) => {
  if (event.key !== STORAGE_KEY || !event.newValue) return;
  try {
    const parsed = JSON.parse(event.newValue);
    if (isValid(parsed) && (parsed.revision ?? 0) > (state.revision ?? 0)) {
      state = { ...emptyState(), ...parsed };
      saveStatus = "saved";
      notify();
    }
  } catch {
    // Ignora escrita inválida de outra aba.
  }
});

export const progress = {
  get state() {
    return state;
  },
  get saveStatus() {
    return saveStatus;
  },
  subscribe(listener) {
    listeners.add(listener);
    return () => listeners.delete(listener);
  },
  checksFor(id) {
    return state.lessons[String(id)] ?? { easy: false, hard: false };
  },
  setCheck(id, part, value) {
    const key = String(id);
    const lessons = { ...state.lessons, [key]: { ...progress.checksFor(key), [part]: value } };
    state = { ...state, lessons };
    persist();
  },
};
