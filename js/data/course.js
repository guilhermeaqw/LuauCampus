// Leitura do curso: ordem linear, bloqueios, XP e conclusão.
//
// A sequência de progressão intercala as aulas de cada módulo com o projeto
// do módulo. Um item só libera quando todos os anteriores estão concluídos
// (checkmarks fácil e difícil marcados).

import { PHASES } from "./curriculum.js";

export { PHASES };

// XP do projeto por fase, de 500 a 1.500.
const PROJECT_XP_BY_PHASE = { 1: 500, 2: 750, 3: 1000, 4: 1250, 5: 1500 };

// Aprendi vale 10% do XP, prática fácil 30%, prática difícil 60%.
export const LEARNED_SHARE = 0.1;
export const EASY_SHARE = 0.3;
export const HARD_SHARE = 0.6;

function buildSequence() {
  const items = [];
  for (const phase of PHASES) {
    for (const module of phase.modules) {
      for (const lesson of module.lessons) {
        items.push({
          type: "lesson",
          id: String(lesson.number),
          number: lesson.number,
          kind: lesson.kind,
          title: lesson.title,
          xp: lesson.xp,
          phaseNumber: phase.number,
          phaseTitle: phase.title,
          moduleNumber: module.number,
          moduleTitle: module.title,
        });
      }
      if (module.project) {
        items.push({
          type: "project",
          id: `projeto-${module.number}`,
          title: module.project.title,
          description: module.project.description,
          xp: PROJECT_XP_BY_PHASE[phase.number],
          phaseNumber: phase.number,
          phaseTitle: phase.title,
          moduleNumber: module.number,
          moduleTitle: module.title,
        });
      }
    }
  }
  return items;
}

export const SEQUENCE = buildSequence();
export const LESSONS = SEQUENCE.filter((item) => item.type === "lesson");
export const TOTALS = {
  phases: PHASES.length,
  modules: PHASES.reduce((sum, phase) => sum + phase.modules.length, 0),
  lessons: LESSONS.length,
};

export function itemById(id) {
  return SEQUENCE.find((item) => item.id === String(id)) ?? null;
}

export function lessonByNumber(number) {
  return LESSONS.find((lesson) => lesson.number === Number(number)) ?? null;
}

export function checksOf(state, id) {
  return state.lessons[String(id)] ?? { easy: false, hard: false };
}

export function isComplete(state, id) {
  const checks = checksOf(state, id);
  return Boolean(checks.easy && checks.hard);
}

export function xpEarned(state, item) {
  const checks = checksOf(state, item.id);
  let xp = 0;
  if (checks.learned) xp += Math.round(item.xp * LEARNED_SHARE);
  if (checks.easy) xp += Math.round(item.xp * EASY_SHARE);
  if (checks.hard) xp += Math.round(item.xp * HARD_SHARE);
  return xp;
}

export function totalXp(state) {
  return SEQUENCE.reduce((sum, item) => sum + xpEarned(state, item), 0);
}

// Primeiro item ainda não concluído: é onde o aluno está.
export function currentItem(state) {
  return SEQUENCE.find((item) => !isComplete(state, item.id)) ?? null;
}

// "done" concluído, "current" é o próximo da fila, "locked" ainda bloqueado.
export function itemStatus(state, item) {
  if (isComplete(state, item.id)) return "done";
  const current = currentItem(state);
  return current && current.id === item.id ? "current" : "locked";
}

function groupStatus(state, items) {
  if (items.length && items.every((item) => isComplete(state, item.id))) return "done";
  const current = currentItem(state);
  if (current && items.some((item) => item.id === current.id)) return "current";
  return "locked";
}

export function moduleItems(moduleNumber) {
  return SEQUENCE.filter((item) => item.moduleNumber === moduleNumber);
}

export function phaseItems(phaseNumber) {
  return SEQUENCE.filter((item) => item.phaseNumber === phaseNumber);
}

export function moduleStatus(state, moduleNumber) {
  return groupStatus(state, moduleItems(moduleNumber));
}

export function phaseStatus(state, phaseNumber) {
  return groupStatus(state, phaseItems(phaseNumber));
}

export function doneCount(state, items) {
  return items.filter((item) => item.type === "lesson" && isComplete(state, item.id)).length;
}

export function lessonCount(items) {
  return items.filter((item) => item.type === "lesson").length;
}

export function itemHref(item) {
  return item.type === "project" ? `#/projeto/${item.moduleNumber}` : `#/aula/${item.number}`;
}
