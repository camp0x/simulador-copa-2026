/*
  render.js
  Camada visual. Não calcula regra de negócio: apenas lê estado e desenha UI.
*/

function renderApp() {
  const matches = buildAllMatches();

  renderGroups(matches);
  renderKnockout(matches);
}

function renderGroups(matches) {
  const root = document.querySelector("#groups-root");
  const template = document.querySelector("#group-template");

  root.innerHTML = "";

  GROUPS.forEach((group) => {
    const card = template.content.cloneNode(true);

    card.querySelector("h3").textContent = group.nome;

    const standings = calculateGroupStandings(group, matches);
    const tbody = card.querySelector("tbody");

    standings.forEach((team, index) => {
      const tr = document.createElement("tr");
      tr.innerHTML = `
        <td class="position">${index + 1}</td>
        <td>${team.selecao}</td>
        <td><strong>${team.pontos}</strong></td>
        <td>${team.jogos}</td>
        <td>${team.vitorias}</td>
        <td>${team.empates}</td>
        <td>${team.derrotas}</td>
        <td>${team.golsPro}</td>
        <td>${team.golsContra}</td>
        <td>${team.saldo}</td>
      `;
      tbody.appendChild(tr);
    });

    const matchesContainer = card.querySelector(".matches");
    matches
      .filter((match) => match.groupId === group.id)
      .forEach((match) => {
        matchesContainer.appendChild(createMatchRow(match));
      });

    root.appendChild(card);
  });

  setupGroupTabs();
}

function createMatchRow(match) {
  const row = document.createElement("div");
  row.className = `match-row ${match.locked ? "locked" : ""}`;

  const disabled = match.locked ? "disabled" : "";
  const statusLabel = match.locked
    ? match.source === "official"
      ? "Oficial"
      : "Salvo"
    : "Aberto";

  row.innerHTML = `
    <div class="team home">${match.home}</div>

    <div class="score-box">
      <input class="score-input" type="number" min="0" max="99" inputmode="numeric"
        value="${match.homeGoals ?? ""}" ${disabled} aria-label="Gols ${match.home}" />
      <span class="versus">x</span>
      <input class="score-input" type="number" min="0" max="99" inputmode="numeric"
        value="${match.awayGoals ?? ""}" ${disabled} aria-label="Gols ${match.away}" />
    </div>

    <div class="team away">${match.away}</div>

    <span class="status ${match.locked ? "locked" : ""}">${statusLabel}</span>

    <button class="btn" type="button" ${disabled}>Salvar</button>
  `;

  const [homeInput, awayInput] = row.querySelectorAll("input");
  const button = row.querySelector("button");

  button.addEventListener("click", () => {
    const homeGoals = homeInput.value;
    const awayGoals = awayInput.value;

    if (!isValidScore(homeGoals) || !isValidScore(awayGoals)) {
      showToast("Informe placares válidos para salvar.");
      return;
    }

    saveMatch({
      ...match,
      homeGoals: Number(homeGoals),
      awayGoals: Number(awayGoals),
      locked: true,
    });

    showToast("Resultado salvo e bloqueado.");
    renderApp();
  });

  return row;
}

function renderKnockout(matches) {
  const root = document.querySelector("#knockout-root");
  const rounds = getKnockoutSkeleton();
  const roundOf32 = buildRoundOf32(GROUPS, matches);

  root.innerHTML = "";

  rounds.forEach((round) => {
    const div = document.createElement("div");
    div.className = "round";

    div.innerHTML = `<h3>${round.nome}</h3>`;

    if (round.id === "R32") {
      roundOf32.forEach((game) => {
        const slot = document.createElement("div");
        slot.className = "empty-slot";

        slot.innerHTML = `
          <small>Jogo ${game.matchNumber}</small>
          <small>${game.home.label}</small>
          <strong>${game.home.team ?? "A definir"}</strong>
          <span>vs</span>
          <strong>${game.away.team ?? "A definir"}</strong>
          <small>${game.away.label}</small>
        `;

        div.appendChild(slot);
      });
    } else {
      const placeholders = getNextRoundPlaceholders(round.id);

      placeholders.forEach((game, index) => {
        const slot = document.createElement("div");
        slot.className = "empty-slot";

        slot.innerHTML = `
          <small>Jogo ${index + 1}</small>
          <strong>${game[0]}</strong>
          <span>vs</span>
          <strong>${game[1]}</strong>
        `;

        div.appendChild(slot);
      });
    }

    root.appendChild(div);
  });
}

function showToast(message) {
  const oldToast = document.querySelector(".toast");
  oldToast?.remove();

  const toast = document.createElement("div");
  toast.className = "toast";
  toast.textContent = message;
  document.body.appendChild(toast);

  setTimeout(() => toast.remove(), 2600);
}


function setupGroupTabs() {
  document.querySelectorAll(".group-card").forEach((card) => {
    const buttons = card.querySelectorAll(".tab-button");
    const contents = card.querySelectorAll(".tab-content");

    buttons.forEach((button) => {
      button.addEventListener("click", () => {
        const target = button.dataset.tab;

        buttons.forEach((item) => item.classList.remove("active"));
        contents.forEach((item) => item.classList.remove("active"));

        button.classList.add("active");
        card
          .querySelector(`[data-content="${target}"]`)
          .classList.add("active");
      });
    });
  });
}
