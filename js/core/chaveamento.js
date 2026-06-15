/*
  chaveamento.js

  Chaveamento da fase de 32 da Copa do Mundo 2026.

  Os confrontos de 1º e 2º colocados são fixos.
  Os confrontos contra terceiros usam grupos permitidos e são resolvidos
  automaticamente com base nos melhores terceiros classificados.

  Observação:
  A FIFA possui uma matriz completa para as 495 combinações possíveis
  de melhores terceiros. Aqui usamos um resolvedor escalável:
  - pega os 8 melhores terceiros;
  - encaixa cada um no primeiro confronto compatível;
  - impede repetir o mesmo terceiro em dois jogos.

  Depois podemos substituir esse resolvedor pela matriz exata.
*/

const ROUND_OF_32_BRACKET = [
  {
    matchNumber: 73,
    id: "M73",
    homeSeed: { type: "position", groupId: "A", position: 2 },
    awaySeed: { type: "position", groupId: "B", position: 2 },
  },
  {
    matchNumber: 74,
    id: "M74",
    homeSeed: { type: "position", groupId: "E", position: 1 },
    awaySeed: { type: "third", allowedGroups: ["A", "B", "C", "D", "F"] },
  },
  {
    matchNumber: 75,
    id: "M75",
    homeSeed: { type: "position", groupId: "F", position: 1 },
    awaySeed: { type: "position", groupId: "C", position: 2 },
  },
  {
    matchNumber: 76,
    id: "M76",
    homeSeed: { type: "position", groupId: "C", position: 1 },
    awaySeed: { type: "position", groupId: "F", position: 2 },
  },
  {
    matchNumber: 77,
    id: "M77",
    homeSeed: { type: "position", groupId: "I", position: 1 },
    awaySeed: { type: "third", allowedGroups: ["C", "D", "F", "G", "H"] },
  },
  {
    matchNumber: 78,
    id: "M78",
    homeSeed: { type: "position", groupId: "E", position: 2 },
    awaySeed: { type: "position", groupId: "I", position: 2 },
  },
  {
    matchNumber: 79,
    id: "M79",
    homeSeed: { type: "position", groupId: "A", position: 1 },
    awaySeed: { type: "third", allowedGroups: ["C", "E", "F", "H", "I"] },
  },
  {
    matchNumber: 80,
    id: "M80",
    homeSeed: { type: "position", groupId: "L", position: 1 },
    awaySeed: { type: "third", allowedGroups: ["E", "H", "I", "J", "K"] },
  },
  {
    matchNumber: 81,
    id: "M81",
    homeSeed: { type: "position", groupId: "D", position: 1 },
    awaySeed: { type: "third", allowedGroups: ["B", "E", "F", "I", "J"] },
  },
  {
    matchNumber: 82,
    id: "M82",
    homeSeed: { type: "position", groupId: "G", position: 1 },
    awaySeed: { type: "third", allowedGroups: ["A", "E", "H", "I", "J"] },
  },
  {
    matchNumber: 83,
    id: "M83",
    homeSeed: { type: "position", groupId: "K", position: 2 },
    awaySeed: { type: "position", groupId: "L", position: 2 },
  },
  {
    matchNumber: 84,
    id: "M84",
    homeSeed: { type: "position", groupId: "H", position: 1 },
    awaySeed: { type: "position", groupId: "J", position: 2 },
  },
  {
    matchNumber: 85,
    id: "M85",
    homeSeed: { type: "position", groupId: "B", position: 1 },
    awaySeed: { type: "third", allowedGroups: ["E", "F", "G", "I", "J"] },
  },
  {
    matchNumber: 86,
    id: "M86",
    homeSeed: { type: "position", groupId: "J", position: 1 },
    awaySeed: { type: "position", groupId: "H", position: 2 },
  },
  {
    matchNumber: 87,
    id: "M87",
    homeSeed: { type: "position", groupId: "K", position: 1 },
    awaySeed: { type: "third", allowedGroups: ["D", "E", "I", "J", "L"] },
  },
  {
    matchNumber: 88,
    id: "M88",
    homeSeed: { type: "position", groupId: "D", position: 2 },
    awaySeed: { type: "position", groupId: "G", position: 2 },
  },
];

const NEXT_ROUND_MAP = {
  R16: [
    ["Vencedor M73", "Vencedor M75"],
    ["Vencedor M74", "Vencedor M77"],
    ["Vencedor M76", "Vencedor M78"],
    ["Vencedor M79", "Vencedor M80"],
    ["Vencedor M83", "Vencedor M84"],
    ["Vencedor M81", "Vencedor M82"],
    ["Vencedor M86", "Vencedor M88"],
    ["Vencedor M85", "Vencedor M87"],
  ],
  QF: [
    ["Vencedor M89", "Vencedor M90"],
    ["Vencedor M93", "Vencedor M94"],
    ["Vencedor M91", "Vencedor M92"],
    ["Vencedor M95", "Vencedor M96"],
  ],
  SF: [
    ["Vencedor M97", "Vencedor M98"],
    ["Vencedor M99", "Vencedor M100"],
  ],
  TP: [["Perdedor M101", "Perdedor M102"]],
  F: [["Vencedor M101", "Vencedor M102"]],
};

function buildThirdPlaceResolver(groups, matches) {
  const bestThirds = getBestThirdPlacedTeams(groups, matches);
  const usedGroups = new Set();

  return function resolveThirdSeed(seed) {
    const candidate = bestThirds.find((third) => {
      return (
        seed.allowedGroups.includes(third.groupId) &&
        !usedGroups.has(third.groupId)
      );
    });

    if (!candidate) {
      return {
        label: `3º ${seed.allowedGroups.join("/")}`,
        team: null,
        stats: null,
        groupId: null,
      };
    }

    usedGroups.add(candidate.groupId);

    return {
      label: `3º Grupo ${candidate.groupId}`,
      team: candidate.team,
      stats: candidate.stats,
      groupId: candidate.groupId,
    };
  };
}

function getTeamBySeed(seed, groups, matches, resolveThirdSeed) {
  if (seed.type === "position") {
    const group = groups.find((item) => item.id === seed.groupId);
    const standings = calculateGroupStandings(group, matches);
    const team = standings[seed.position - 1];

    return {
      label: `${seed.position}º Grupo ${seed.groupId}`,
      team: team?.selecao ?? null,
      stats: team ?? null,
      groupId: seed.groupId,
    };
  }

  if (seed.type === "third") {
    return resolveThirdSeed(seed);
  }

  return {
    label: "A definir",
    team: null,
    stats: null,
    groupId: null,
  };
}

function buildRoundOf32(groups, matches) {
  const resolveThirdSeed = buildThirdPlaceResolver(groups, matches);

  return ROUND_OF_32_BRACKET.map((game) => {
    const home = getTeamBySeed(game.homeSeed, groups, matches, resolveThirdSeed);
    const away = getTeamBySeed(game.awaySeed, groups, matches, resolveThirdSeed);

    return {
      id: game.id,
      matchNumber: game.matchNumber,
      home,
      away,
    };
  });
}

function getNextRoundPlaceholders(roundId) {
  return NEXT_ROUND_MAP[roundId] ?? [];
}
