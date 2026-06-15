# Simulador Copa do Mundo 2026

Projeto em HTML, CSS e JavaScript puro, sem frameworks.

## Recursos

- 12 grupos, de A até L.
- 4 seleções por grupo.
- Jogos da fase de grupos gerados automaticamente.
- Classificação automática.
- Critérios:
  1. Pontos
  2. Saldo de gols
  3. Gols marcados
  4. Ordem alfabética como fallback técnico
- Resultados oficiais iniciam bloqueados.
- Resultados inseridos pelo usuário são salvos no LocalStorage.
- Após salvar, o jogo fica bloqueado permanentemente pela interface.
- Reset limpa apenas jogos simulados, mantendo os oficiais.
- Interface responsiva com tema escuro.
- Abas por grupo: Tabela e Jogos.
- Estrutura pronta para mata-mata.

## Estrutura

```txt
simulador-copa-2026/
├── index.html
├── README.md
├── css/
│   └── style.css
└── js/
    ├── app.js
    ├── dados.js
    ├── core/
    │   ├── classificacao.js
    │   ├── mataMata.js
    │   └── storage.js
    └── ui/
        └── render.js
```

## Como rodar

Abra o arquivo `index.html` no navegador.

Para uma experiência melhor durante desenvolvimento, use uma extensão como Live Server no VS Code.

## Como alterar resultado salvo

A interface bloqueia jogos salvos. Para alterar, você pode:

1. Abrir DevTools.
2. Ir em Application > Local Storage.
3. Editar a chave:

```txt
worldCup2026Simulator:savedMatches:v1
```

Ou limpar a simulação pelo botão da interface.

## Melhorias futuras sugeridas

- Implementar confronto direto como critério de desempate.
- Cadastrar datas, horários e estádios.
- Criar chaveamento oficial completo da fase de 32.
- Permitir exportar/importar simulação em JSON.
- Adicionar bandeiras das seleções.
- Criar painel de estatísticas gerais.
- Implementar testes unitários para a classificação.
- Adicionar modo admin protegido para alterar jogos bloqueados.


## Versão v3

Correção do chaveamento:
- 1º Grupo C x 2º Grupo F
- 1º Grupo F x 2º Grupo C

Isso impede que o Brasil, estando entre os dois primeiros do Grupo C,
caia automaticamente contra outra seleção do próprio Grupo C no primeiro
jogo do mata-mata.

Também foram adicionados:
- `chaveamento.js`
- `rankingFifa.js`
- melhores terceiros
- placeholders para Fair Play e Ranking FIFA


## Versão v4

Chaveamento completo da fase de 32 adicionado:

- M73: 2º A x 2º B
- M74: 1º E x 3º A/B/C/D/F
- M75: 1º F x 2º C
- M76: 1º C x 2º F
- M77: 1º I x 3º C/D/F/G/H
- M78: 2º E x 2º I
- M79: 1º A x 3º C/E/F/H/I
- M80: 1º L x 3º E/H/I/J/K
- M81: 1º D x 3º B/E/F/I/J
- M82: 1º G x 3º A/E/H/I/J
- M83: 2º K x 2º L
- M84: 1º H x 2º J
- M85: 1º B x 3º E/F/G/I/J
- M86: 1º J x 2º H
- M87: 1º K x 3º D/E/I/J/L
- M88: 2º D x 2º G

Também foram adicionados os placeholders dos cruzamentos seguintes:
oitavas, quartas, semifinais, terceiro lugar e final.

Observação técnica:
a distribuição dos melhores terceiros usa um resolvedor automático por grupos
permitidos. Futuramente pode ser substituído pela matriz exata da FIFA.
