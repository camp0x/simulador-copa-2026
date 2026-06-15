/*
  storage.js
  Responsável por persistência. A aplicação salva apenas jogos inseridos
  pelo usuário. Resultados oficiais vêm de dados.js.
*/

const STORAGE_KEY = "worldCup2026Simulator:savedMatches:v1";

function getSavedMatches() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) ?? [];
  } catch {
    return [];
  }
}

function saveMatch(match) {
  const savedMatches = getSavedMatches();

  const alreadyExists = savedMatches.some((item) => item.id === match.id);
  if (alreadyExists) {
    throw new Error("Este jogo já foi salvo e está bloqueado para edição.");
  }

  savedMatches.push({
    ...match,
    locked: true,
    source: "localStorage",
    savedAt: new Date().toISOString(),
  });

  localStorage.setItem(STORAGE_KEY, JSON.stringify(savedMatches));
}

function clearSavedMatches() {
  localStorage.removeItem(STORAGE_KEY);
}
