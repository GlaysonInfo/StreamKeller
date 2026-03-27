(function () {
  const pageDepth = window.location.pathname.includes('/pages/') ? '..' : '.';
  const imageBase = `${pageDepth}/assets/images/catalog`;

  const rawItems = [
  {
    "id": 1,
    "title": "Horizonte Vermelho",
    "genre": "Ficção",
    "year": 2026,
    "rating": "14",
    "duration": "2h 08min",
    "featured": true,
    "original": true,
    "synopsis": "Quando uma falha orbital ameaça a Terra, uma equipe precisa atravessar a atmosfera em uma missão extrema para evitar o colapso global.",
    "poster": "01-horizonte-vermelho.png",
    "backdrop": "01-horizonte-vermelho-backdrop.png"
  },
  {
    "id": 2,
    "title": "Cidade Submersa",
    "genre": "Drama",
    "year": 2026,
    "rating": "12",
    "duration": "1h 56min",
    "featured": true,
    "original": false,
    "synopsis": "Depois de uma enchente histórica, moradores tentam reconstruir a vida em um bairro marcado por perdas, segredos e reencontros.",
    "poster": "02-cidade-submersa.png",
    "backdrop": "02-cidade-submersa-backdrop.png"
  },
  {
    "id": 3,
    "title": "Último Protocolo",
    "genre": "Ação",
    "year": 2026,
    "rating": "16",
    "duration": "2h 01min",
    "featured": true,
    "original": true,
    "synopsis": "Um ex-agente volta à ativa quando um sistema militar autônomo sai do controle e transforma cidades inteiras em zonas de risco.",
    "poster": "03-ultimo-protocolo.png",
    "backdrop": "03-ultimo-protocolo-backdrop.png"
  },
  {
    "id": 4,
    "title": "Além da Névoa",
    "genre": "Suspense",
    "year": 2026,
    "rating": "16",
    "duration": "1h 49min",
    "featured": false,
    "original": true,
    "synopsis": "Em uma vila encoberta por neblina constante, um grupo de moradores começa a desaparecer após o surgimento de uma antiga trilha.",
    "poster": "04-alem-da-nevoa.png",
    "backdrop": "04-alem-da-nevoa-backdrop.png"
  },
  {
    "id": 5,
    "title": "Pulso da Terra",
    "genre": "Documentário",
    "year": 2026,
    "rating": "10",
    "duration": "1h 34min",
    "featured": false,
    "original": false,
    "synopsis": "Uma jornada visual por paisagens extremas e mudanças ambientais que já afetam comunidades, rios, florestas e grandes metrópoles.",
    "poster": "05-pulso-da-terra.png",
    "backdrop": "05-pulso-da-terra-backdrop.png"
  },
  {
    "id": 6,
    "title": "Código Atlas",
    "genre": "Ficção",
    "year": 2026,
    "rating": "14",
    "duration": "2h 12min",
    "featured": true,
    "original": true,
    "synopsis": "Uma inteligência artificial descobre um mapa de rotas impossíveis e passa a prever eventos antes que eles aconteçam.",
    "poster": "06-codigo-atlas.png",
    "backdrop": "06-codigo-atlas-backdrop.png"
  },
  {
    "id": 7,
    "title": "Noite de Vidro",
    "genre": "Drama",
    "year": 2026,
    "rating": "14",
    "duration": "1h 42min",
    "featured": false,
    "original": false,
    "synopsis": "Uma fotógrafa investiga a morte de um artista e descobre uma rede de manipulação que une fama, política e memória.",
    "poster": "07-noite-de-vidro.png",
    "backdrop": "07-noite-de-vidro-backdrop.png"
  },
  {
    "id": 8,
    "title": "Rota 27",
    "genre": "Ação",
    "year": 2026,
    "rating": "16",
    "duration": "1h 53min",
    "featured": false,
    "original": true,
    "synopsis": "Uma carga misteriosa atravessa o país pela rodovia mais perigosa da região enquanto mercenários tentam interceptá-la.",
    "poster": "08-rota-27.png",
    "backdrop": "08-rota-27-backdrop.png"
  }
];

  const catalog = rawItems.map((item) => ({
    ...item,
    posterUrl: `${imageBase}/${item.poster}`,
    backdropUrl: `${imageBase}/${item.backdrop}`
  }));

  window.STREAMKELLER_DATA = {
    brand: "StreamKeller",
    featuredId: 1,
    catalog
  };
})();
