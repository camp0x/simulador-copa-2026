/*
  app.js
  Orquestração geral.

  Fluxo:
  1. Carrega grupos e resultados oficiais.
  2. Gera automaticamente todos os jogos da fase de grupos.
  3. Mescla jogos salvos do LocalStorage.
  4. Renderiza tabelas e partidas.
*/

document.addEventListener("DOMContentLoaded", () => {
  document.querySelector("#btn-reset").addEventListener("click", () => {
    const confirmed = confirm(
      "Deseja apagar apenas os resultados simulados? Resultados oficiais continuarão bloqueados."
    );

    if (!confirmed) return;

    clearSavedMatches();
    showToast("Simulação resetada.");
    renderApp();
  });

  renderApp();
});

function buildAllMatches() {
  const generatedMatches = GROUPS.flatMap((group) => generateGroupMatches(group));
  const officialMatches = OFFICIAL_RESULTS.map(toOfficialMatch);
  const savedMatches = getSavedMatches();

  return generatedMatches.map((generatedMatch) => {
    const official = officialMatches.find((match) => match.id === generatedMatch.id);
    if (official) return official;

    const saved = savedMatches.find((match) => match.id === generatedMatch.id);
    if (saved) return saved;

    return generatedMatch;
  });
}

function generateGroupMatches(group) {
  const teams = group.selecoes;
  const matches = [];

  for (let i = 0; i < teams.length; i += 1) {
    for (let j = i + 1; j < teams.length; j += 1) {
      matches.push({
        id: createMatchId(group.id, teams[i], teams[j]),
        groupId: group.id,
        home: teams[i],
        away: teams[j],
        homeGoals: null,
        awayGoals: null,
        locked: false,
        source: "generated",
      });
    }
  }

  return matches;
}

function toOfficialMatch(match) {
  return {
    ...match,
    id: createMatchId(match.groupId, match.home, match.away),
    locked: true,
    source: "official",
  };
}

function createMatchId(groupId, home, away) {
  return `${groupId}:${normalizeTeamName(home)}:${normalizeTeamName(away)}`;
}

function normalizeTeamName(team) {
  return team
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

function isValidScore(value) {
  if (value === "" || value === null || value === undefined) return false;

  const number = Number(value);
  return Number.isInteger(number) && number >= 0 && number <= 99;
}
