/*
  dados.js
  Camada de dados inicial da aplicação.

  Alterações manuais pós-salvamento devem ser feitas aqui ou diretamente
  no LocalStorage via DevTools, porque a interface bloqueia jogos salvos.
*/

const GROUPS = [
  {
    id: "A",
    nome: "Grupo A",
    selecoes: ["México", "Coreia do Sul", "Tchéquia", "África do Sul"],
  },
  {
    id: "B",
    nome: "Grupo B",
    selecoes: ["Canadá", "Suíça", "Catar", "Bósnia e Herzegovina"],
  },
  {
    id: "C",
    nome: "Grupo C",
    selecoes: ["Escócia", "Marrocos", "Brasil", "Haiti"],
  },
  {
    id: "D",
    nome: "Grupo D",
    selecoes: ["Estados Unidos", "Austrália", "Turquia", "Paraguai"],
  },
  {
    id: "E",
    nome: "Grupo E",
    selecoes: ["Alemanha", "Costa do Marfim", "Equador", "Curaçao"],
  },
  {
    id: "F",
    nome: "Grupo F",
    selecoes: ["Suécia", "Japão", "Holanda", "Tunísia"],
  },
  {
    id: "G",
    nome: "Grupo G",
    selecoes: ["Bélgica", "Egito", "Irã", "Nova Zelândia"],
  },
  {
    id: "H",
    nome: "Grupo H",
    selecoes: ["Espanha", "Cabo Verde", "Arábia Saudita", "Uruguai"],
  },
  {
    id: "I",
    nome: "Grupo I",
    selecoes: ["França", "Senegal", "Iraque", "Noruega"],
  },
  {
    id: "J",
    nome: "Grupo J",
    selecoes: ["Argentina", "Argélia", "Áustria", "Jordânia"],
  },
  {
    id: "K",
    nome: "Grupo K",
    selecoes: ["Portugal", "RD Congo", "Uzbequistão", "Colômbia"],
  },
  {
    id: "L",
    nome: "Grupo L",
    selecoes: ["Inglaterra", "Croácia", "Gana", "Panamá"],
  },
];

const OFFICIAL_RESULTS = [
  { groupId: "A", home: "México", away: "África do Sul", homeGoals: 2, awayGoals: 0 },
  { groupId: "A", home: "Coreia do Sul", away: "Tchéquia", homeGoals: 2, awayGoals: 1 },

  { groupId: "B", home: "Canadá", away: "Bósnia e Herzegovina", homeGoals: 1, awayGoals: 1 },
  { groupId: "B", home: "Catar", away: "Suíça", homeGoals: 1, awayGoals: 1 },

  { groupId: "C", home: "Brasil", away: "Marrocos", homeGoals: 1, awayGoals: 1 },
  { groupId: "C", home: "Haiti", away: "Escócia", homeGoals: 0, awayGoals: 1 },

  { groupId: "D", home: "Estados Unidos", away: "Paraguai", homeGoals: 4, awayGoals: 1 },
  { groupId: "D", home: "Austrália", away: "Turquia", homeGoals: 2, awayGoals: 0 },

  { groupId: "E", home: "Alemanha", away: "Curaçao", homeGoals: 7, awayGoals: 1 },
  { groupId: "E", home: "Costa do Marfim", away: "Equador", homeGoals: 1, awayGoals: 0 },

  { groupId: "F", home: "Holanda", away: "Japão", homeGoals: 2, awayGoals: 2 },
  { groupId: "F", home: "Suécia", away: "Tunísia", homeGoals: 5, awayGoals: 1 },
];
