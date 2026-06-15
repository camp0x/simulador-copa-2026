/*
  mataMata.js

  Motor auxiliar do mata-mata.

  Regras:
  - 12 primeiros colocados
  - 12 segundos colocados
  - 8 melhores terceiros

  Os melhores terceiros usam:
  Pontos > Saldo > Gols Pró > Fair Play > Ranking FIFA.
*/

function getBestThirdPlacedTeams(groups, matches) {
  return groups
    .map((group) => {
      const standings = calculateGroupStandings(group, matches);
      const third = standings[2];

      return {
        groupId: group.id,
        position: 3,
        team: third?.selecao ?? null,
        stats: third,
      };
    })
    .filter((item) => item.team)
    .sort((a, b) => compareThirdPlacedTeams(a.stats, b.stats))
    .slice(0, 8);
}

function compareThirdPlacedTeams(a, b) {
  return (
    b.pontos - a.pontos ||
    b.saldo - a.saldo ||
    b.golsPro - a.golsPro ||
    getFairPlayScore(b) - getFairPlayScore(a) ||
    getFifaRanking(a.selecao) - getFifaRanking(b.selecao)
  );
}

function getFairPlayScore(team) {
  /*
    Placeholder para futura tela de cartões.

    Pontuação FIFA geralmente considera:
    amarelo: -1
    vermelho indireto: -3
    vermelho direto: -4
    amarelo + vermelho direto: -5

    Como ainda não cadastramos cartões, todos começam com 0.
  */
  return team?.fairPlay ?? 0;
}

function getFifaRanking(teamName) {
  /*
    Placeholder.
    Quanto menor o número, melhor o ranking.

    Depois podemos preencher rankingFifa.js com a lista real.
  */
  return FIFA_RANKING?.[teamName] ?? 999;
}

function getKnockoutSkeleton() {
  return [
    { id: "R32", nome: "32 avos", jogos: 16 },
    { id: "R16", nome: "Oitavas", jogos: 8 },
    { id: "QF", nome: "Quartas", jogos: 4 },
    { id: "SF", nome: "Semifinais", jogos: 2 },
    { id: "TP", nome: "3º lugar", jogos: 1 },
    { id: "F", nome: "Final", jogos: 1 },
  ];
}
