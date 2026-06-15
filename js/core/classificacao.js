/*
  classificacao.js
  Motor da classificação.

  Critério atual:
  1. Pontos
  2. Saldo de gols
  3. Gols marcados

  Preparado para confronto direto:
  basta inserir uma etapa antes ou depois dos gols marcados no sort.
*/

function createEmptyStats(team) {
  return {
    selecao: team,
    pontos: 0,
    jogos: 0,
    vitorias: 0,
    empates: 0,
    derrotas: 0,
    golsPro: 0,
    golsContra: 0,
    saldo: 0,
  };
}

function applyMatchToStats(tableMap, match) {
  if (!match.locked) return;

  const home = tableMap.get(match.home);
  const away = tableMap.get(match.away);

  if (!home || !away) return;

  const homeGoals = Number(match.homeGoals);
  const awayGoals = Number(match.awayGoals);

  home.jogos += 1;
  away.jogos += 1;

  home.golsPro += homeGoals;
  home.golsContra += awayGoals;

  away.golsPro += awayGoals;
  away.golsContra += homeGoals;

  if (homeGoals > awayGoals) {
    home.vitorias += 1;
    away.derrotas += 1;
    home.pontos += 3;
  } else if (homeGoals < awayGoals) {
    away.vitorias += 1;
    home.derrotas += 1;
    away.pontos += 3;
  } else {
    home.empates += 1;
    away.empates += 1;
    home.pontos += 1;
    away.pontos += 1;
  }

  home.saldo = home.golsPro - home.golsContra;
  away.saldo = away.golsPro - away.golsContra;
}

function calculateGroupStandings(group, allMatches) {
  const tableMap = new Map(group.selecoes.map((team) => [team, createEmptyStats(team)]));

  allMatches
    .filter((match) => match.groupId === group.id)
    .forEach((match) => applyMatchToStats(tableMap, match));

  return Array.from(tableMap.values()).sort(compareTeams);
}

function compareTeams(a, b) {
  return (
    b.pontos - a.pontos ||
    b.saldo - a.saldo ||
    b.golsPro - a.golsPro ||
    a.selecao.localeCompare(b.selecao, "pt-BR")
  );
}
