// ---------- Configuração ----------

// Os dois controladores de equipe. "identificador" é o nome que aparece nos registros.
// Uma temporada pode definir EQUIPES_TEMPORADA no próprio dados-XX.js (ex.: 2030 só tem a Seleção).
const EQUIPES = (typeof EQUIPES_TEMPORADA !== "undefined") ? EQUIPES_TEMPORADA : [
  { rotulo: "Barcelona", identificador: "Barcelona" },
  { rotulo: "Seleção Brasileira", identificador: "Brasil" }
];

// Nome do clube/seleção no registro -> arquivo dentro de "escudos/".
// Times fora desta lista usam o nome gerado automaticamente (ex.: "Celta de Vigo" -> celta-de-vigo).
const ESCUDOS = {
  "Barcelona": "barcelona.football-logos.cc.png",
  "Real Madrid": "real-madrid.football-logos.cc.png",
  "Sevilla": "sevilla.football-logos.cc.png",
  "Celta de Vigo": "celta.football-logos.cc.png",
  "Internacionale": "inter.football-logos.cc.png",
  "Brasil": "brazil-national-team.football-logos.cc.png",
  "Espanha": "spain-national-team.football-logos.cc.png",
  "Alemanha": "germany-national-team.football-logos.cc.png",
  "Panathinaikos": "panathinaikos.football-logos.cc.png",
  "Racing Genk": "genk.football-logos.cc.png",
  "Young Boys": "switzerland_young-boys_256x256.football-logos.cc.png",
  "Al-Jazira": "uae_al-jazira_128x128.football-logos.cc.png",
  "Corinthians": "brazil_corinthians_128x128.football-logos.cc.png",
  "Elche": "elche.football-logos.cc.png",
  "Girona": "girona.football-logos.cc.png",
  "Juventus": "juventus.football-logos.cc.png",
  "Borussia Dortmund": "borussia-dortmund.football-logos.cc.png",
  "Colômbia": "colombia-national-team.football-logos.cc.png",
  "Inglaterra": "england-national-team.football-logos.cc.png",
  "Portugal": "portuguese-football-federation.football-logos.cc.png",
  "Costa do Marfim": "cote-d-ivoire-national-team.football-logos.cc.png",
  "Holanda": "dutch-national-team.football-logos.cc.png",
  "Suíça": "switzerland-national-team.football-logos.cc.png",
  "França": "france-national-team.football-logos.cc.png",
  "Austrália": "australia-national-team.football-logos.cc.png",
  "Escócia": "scotland-national-team.football-logos.cc.png",
  "Canadá": "canada-national-team.football-logos.cc.png",
  "México": "mexico-national-team.football-logos.cc.png",
  "Estados Unidos": "usa-national-team.football-logos.cc.png",
  "North": "brazil_north-esporte-clube_128x128.football-logos.cc.png",
  "Uberlândia": "brazil_uberlandia_128x128.football-logos.cc.png",
  "Cruzeiro": "cruzeiro-recorte-coletiva.png",
  "América Mineiro": "america-mineiro-recorte-coletiva.png",
  "Itabirito": "itabirito-recorte-coletiva.png",
  "Atlético Mineiro": "atletico-mineiro-recorte-coletiva.png",
  "Sobradinho": "sobradinho-recorte-coletiva.png",
  "Tombense": "tombense-recorte-coletiva.png",
  "Betim": "betim-recorte-coletiva.png",
  "Brasiliense": "brasiliense-recorte-coletiva.png",
  "Democrata-SI": "democrata-si-recorte-coletiva.png",
  "Villa Nova": "villa-nova-recorte-coletiva.png",
  "URT": "urt-recorte-coletiva.png",
  "Deportivo Alavés": "deportivo.football-logos.cc.png",
  "Deportivo de La Coruña": "deportivo-la-coruna.football-logos.cc.png",
  "Sabadell": "sabadell.football-logos.cc.png",
  "Villareal": "villarreal.football-logos.cc.png",
  "Villarreal": "villarreal.football-logos.cc.png",
  "Osasuna": "osasuna.football-logos.cc.png",
  "Mallorca": "mallorca.football-logos.cc.png",
  "Rayo Vallecano": "rayo-vallecano.football-logos.cc.png",
  "Athletic Club Bilbao": "athletic-club.football-logos.cc.png",
  "Atlethic Bilbao": "athletic-club.football-logos.cc.png",
  "Las Palmas": "las-palmas.football-logos.cc.png",
  "Real Valladolid": "valladolid.football-logos.cc.png",
  "Atlético de Madrid": "atletico-madrid.football-logos.cc.png",
  "Real Sociedad": "real-sociedad.football-logos.cc.png",
  "Real Betis": "real-betis.football-logos.cc.png",
  "Eibar": "eibar.football-logos.cc.png",
  "Espanyol": "espanyol.football-logos.cc.png",
  "Leganés": "leganes.football-logos.cc.png",
  "Valencia": "valencia.football-logos.cc.png",
  "Valência": "valencia.football-logos.cc.png",
  "Levante": "levante.football-logos.cc.png",
  "Manchester City": "manchester-city.football-logos.cc.png",
  "Sporting": "sporting-cp.football-logos.cc.png",
  "Cercle Brugge": "cercle-brugge.football-logos.cc.png",
  "Club Brugge": "club-brugge.football-logos.cc.png",
  "FK Bodø/Glimt": "bodo-glimt.football-logos.cc.png",
  "Bayern Munchen": "bayern-munchen.football-logos.cc.png",
  "Paris Saint-Germain": "paris-saint-germain.football-logos.cc.png",
  "Argentina": "argentina-national-team.football-logos.cc.png",
  "Uruguai": "uruguay-national-team.football-logos.cc.png",
  "Equador": "ecuador-national-team.football-logos.cc.png",
  "Paraguai": "paraguay-national-team.football-logos.cc.png"
};

// Logo de cada competição -> arquivo dentro de "competicoes/"
const LOGOS_COMPETICOES = {
  "La Liga": "laliga-spain-logo-footylogos.svg",
  "UEFA Champions League": "uefa-champions-league-logo-footylogos.svg",
  "UEFA Super Cup": "uefa-super-cup-logo-footylogos.svg",
  "SuperCopa da Espanha": "supercopa-de-espana-logo-footylogos.svg",
  "Copa da Espanha": "spain_copa-del-rey_128x128.football-logos.cc.png",
  "Copa Intercontinental FIFA": "tournaments_fifa-intercontinental-cup_128x128.football-logos.cc.png",
  "Copa do Mundo FIFA": "fifa-animated-logo.mp4",
  "Campeonato Mineiro": "brazil_campeonato-mineiro_128x128.football-logos.cc.png",
  "Brasileirão Série D": "brazil_brazilian-serie-d_128x128.football-logos.cc.png",
  "International Champions Cup NA": "international-champions-cup-na.png",
  "International Champions Cup Asia": "international-champions-cup-na.png",
  "Amistosos da FIFA": "tournaments_fifa_128x128.football-logos.cc.png",
  "Amistosos da Seleção": "tournaments_fifa_128x128.football-logos.cc.png",
  "Eliminatórias da Copa do Mundo": "tournaments_fifa_128x128.football-logos.cc.png"
};

const EXTENSOES = ["png", "svg", "webp", "jpg"];
// "final" é um jogo sem a nossa equipe (ex.: final da Copa do Mundo vista de fora): aparece em qualquer filtro.
const ROTULOS = { victory: "Vitória", draw: "Empate", defeat: "Derrota", final: "Final" };

// Cores de cada competição (borda do logo e fundo inferior), no estilo das páginas de referência
const PALETAS = [
  { borda: "#A50044", fundo: "#2A0C18" },
  { borda: "#004D98", fundo: "#07172B" },
  { borda: "#A46B00", fundo: "#2D1F06" },
  { borda: "#379000", fundo: "#0C190C" },
  { borda: "#C7FF00", fundo: "#101224" }
];
const PALETA_SELECAO = { borda: "#FFDF00", fundo: "#0C190C" };

// ---------- Utilidades ----------

function slug(nome) {
  return nome.normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    .toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

function iniciais(nome) {
  const palavras = nome.split(/\s+/);
  return palavras.filter(p => p.length > 2 || palavras.length === 1)
    .slice(0, 2).map(p => p[0].toUpperCase()).join("");
}

function criarElemento(tag, classe, texto) {
  const el = document.createElement(tag);
  if (classe) el.className = classe;
  if (texto !== undefined) el.textContent = texto;
  return el;
}

// Cria uma imagem que tenta cada caminho; se todos falharem, usa o "fallback".
function imagem(caminhos, alt, fallback) {
  let i = 0;
  const img = document.createElement("img");
  img.alt = alt;
  img.loading = "lazy";
  img.onerror = () => {
    i++;
    if (i < caminhos.length) img.src = caminhos[i];
    else img.replaceWith(fallback());
  };
  img.src = caminhos[0];
  return img;
}

// ---------- Leitura dos registros (dados.js) ----------

function lerRegistros(texto) {
  const competicoes = [];
  let atual = null;
  let jogo = null;
  const reSecao = /^#([^#].*)#\s*$/;
  const reJogo = /^(Victory|Draw|Defeat|Final)\s*-\s*(.+?)\s+(\d+)\s*x\s*(\d+)\s+(.+?)\s*$/i;

  for (const bruta of texto.split(/\r?\n/)) {
    const linha = bruta.trim();
    if (!linha) continue;

    // Divisor de fase dentro da competição: ##Taça Inconfidência##
    const d = linha.match(/^##\s*(.+?)\s*##\s*$/);
    if (d && atual) {
      atual.jogos.push({ resultado: "divisor", divisor: d[1], titulo: false, influencias: [] });
      jogo = null;
      continue;
    }

    const s = linha.match(reSecao);
    if (s) {
      atual = { nome: s[1].trim().replace(/^"|"$/g, "").trim(), jogos: [] };
      competicoes.push(atual);
      jogo = null;
      continue;
    }

    // 🏆 pode estar no fim da linha do jogo (temporada 28) ou no fim da narrativa (temporada 29)
    const j = linha.replace("🏆", "").trim().match(reJogo);
    if (j && atual) {
      jogo = {
        resultado: j[1].toLowerCase(),
        mandante: j[2].trim(),
        golsMandante: Number(j[3]),
        golsVisitante: Number(j[4]),
        visitante: j[5].trim(),
        resumo: "",
        influencias: [],
        titulo: linha.includes("🏆")
      };
      atual.jogos.push(jogo);
      continue;
    }

    // Pílulas da coletiva: "Influências: Elenco: moral +5 | Ribamar: moral +6 · forma sobe | Torcida: +1"
    const infl = linha.match(/^Influ[eê]ncias?\s*:\s*(.+)$/i);
    if (infl && jogo) {
      jogo.influencias = infl[1].split("|").map(parte => {
        const t = parte.trim();
        const i = t.indexOf(":");
        const nome = i >= 0 ? t.slice(0, i).trim() : t;
        const efeito = i >= 0 ? t.slice(i + 1).trim() : "";
        // negativo se o efeito tem número com "-" ou palavras de queda; senão positivo
        const negativo = /(^|\s)[-−]\s*\d|\b(cai|caem|queda|desce|despenca|piora)\b/i.test(efeito);
        const neutro = /^promessa/i.test(nome);
        return { nome, efeito, tom: neutro ? "neu" : (negativo ? "neg" : "pos") };
      }).filter(p => p.nome);
      continue;
    }

    // Narrativa: primeira linha de texto depois do jogo (com ou sem aspas)
    if (jogo && !jogo.resumo) {
      jogo.titulo = jogo.titulo || linha.includes("🏆");
      jogo.resumo = linha.replace("🏆", "").trim().replace(/^"|"$/g, "").trim();
    }
  }
  return competicoes;
}

const COMPETICOES = lerRegistros(REGISTROS_MD);

// ---------- Filtros ----------

function pertence(jogo, equipe) {
  if (jogo.resultado === "final" || jogo.resultado === "divisor") return true;
  return jogo.mandante.includes(equipe.identificador) || jogo.visitante.includes(equipe.identificador);
}

function jogosDaEquipe(competicao, equipe) {
  const filtrados = competicao.jogos.filter(j => pertence(j, equipe));
  // Jogos "Final" (sem a nossa equipe) só aparecem se a equipe jogou algo nessa competição
  return filtrados.some(j => j.resultado !== "final" && j.resultado !== "divisor") ? filtrados : [];
}

function temaDa(competicao, idx) {
  if (competicao.nome.includes("Amistosos")) return PALETA_SELECAO;
  return PALETAS[idx % PALETAS.length];
}

// ---------- Elementos ----------

function escudoDo(nome, classeExtra) {
  const base = ESCUDOS[nome];
  const caminhos = base
    ? [`escudos/${base}`]
    : EXTENSOES.map(e => `escudos/${slug(nome)}.${e}`);

  const wrapper = criarElemento("div", "img-wrapper" + (classeExtra ? " " + classeExtra : ""));
  wrapper.appendChild(imagem(caminhos, `Escudo ${nome}`, () => criarElemento("span", "escudo-vazio", iniciais(nome))));
  return wrapper;
}

function logoDa(competicao) {
  const arquivo = LOGOS_COMPETICOES[competicao.nome];
  const caminhos = arquivo
    ? [`competicoes/${arquivo}`]
    : EXTENSOES.map(e => `competicoes/${slug(competicao.nome)}.${e}`);
  // Logo em vídeo (.mp4/.webm): toca sozinho, em loop, sem controles
  if (arquivo && /\.(mp4|webm)$/i.test(arquivo)) {
    const v = document.createElement("video");
    v.className = "logo-video";
    v.src = caminhos[0];
    v.autoplay = true;
    v.loop = true;
    v.muted = true;
    v.defaultMuted = true;
    v.playsInline = true;
    v.controls = false;
    v.disablePictureInPicture = true;
    v.setAttribute("aria-label", `Logo ${competicao.nome}`);
    v.setAttribute("tabindex", "-1");
    v.addEventListener("canplay", () => { const p = v.play(); if (p && p.catch) p.catch(() => {}); });
    return v;
  }
  return imagem(caminhos, `Logo ${competicao.nome}`, () => criarElemento("span", "logo-monograma", iniciais(competicao.nome)));
}

function botao(texto, ativo, aoClicar, icone) {
  const b = criarElemento("button", "botao" + (ativo ? " pressed" : ""));
  b.type = "button";
  b.setAttribute("aria-pressed", String(ativo));
  if (icone) b.appendChild(icone);
  b.appendChild(criarElemento("span", "botao-texto", texto));
  b.addEventListener("click", aoClicar);
  return b;
}

function nomeTime(nome, equipe, classe) {
  const el = criarElemento("div", classe, nome);
  if (nome.includes(equipe.identificador)) el.classList.add("meu-time");
  return el;
}

function jogoDe(j, i, equipe) {
  const bloco = criarElemento("div", "jogo");
  bloco.style.setProperty("--i", i);

  const linha = criarElemento("div", "matches-row");
  linha.appendChild(criarElemento("div", `indicator indicator-${j.resultado}`));

  const row = criarElemento("div", "row");
  row.setAttribute("aria-label",
    `${ROTULOS[j.resultado]}: ${j.mandante} ${j.golsMandante} x ${j.golsVisitante} ${j.visitante}`);

  const casa = criarElemento("div", "time-casa");
  casa.append(nomeTime(j.mandante, equipe, "nome-do-time-casa"), escudoDo(j.mandante));

  const placar = criarElemento("div", "placar");
  placar.append(
    criarElemento("div", "ponto-casa", String(j.golsMandante)),
    criarElemento("div", "versus", "X"),
    criarElemento("div", "ponto-visitante", String(j.golsVisitante))
  );

  const fora = criarElemento("div", "time-visitante");
  fora.append(escudoDo(j.visitante), nomeTime(j.visitante, equipe, "nome-do-time-fora"));

  row.append(casa, placar, fora);
  linha.appendChild(row);
  bloco.appendChild(linha);

  const temPilulas = j.influencias && j.influencias.length;
  if (temPilulas || j.resumo) {
    const detalhes = criarElemento("div", "detalhes");
    detalhes.hidden = true;
    detalhes.id = `detalhes-${i}`;
    if (temPilulas) {
      const pilulas = criarElemento("div", "pilulas");
      pilulas.setAttribute("aria-label", "O que as respostas na coletiva mexeram no clube");
      j.influencias.forEach(p => {
        const el = criarElemento("span", `pilula pilula-${p.tom}`);
        el.appendChild(criarElemento("span", "pilula-nome", p.nome));
        if (p.efeito) el.appendChild(criarElemento("span", "pilula-efeito", p.efeito));
        pilulas.appendChild(el);
      });
      detalhes.appendChild(pilulas);
    }
    if (j.resumo) {
      detalhes.appendChild(criarElemento("div", "narrativa", j.resumo + (j.titulo ? " 🏆" : "")));
    }
    bloco.appendChild(detalhes);
    linha.classList.add("expansivel");
    linha.tabIndex = 0;
    linha.setAttribute("role", "button");
    linha.setAttribute("aria-expanded", "false");
    linha.setAttribute("aria-controls", detalhes.id);
    const alternar = () => {
      const abrir = detalhes.hidden || detalhes.classList.contains("fechando");
      document.querySelectorAll(".detalhes:not([hidden])").forEach(p => { if (p !== detalhes) fecharDetalhes(p); });
      document.querySelectorAll(".matches-row.expansivel").forEach(l => l.setAttribute("aria-expanded", "false"));
      if (abrir) {
        detalhes.classList.remove("fechando");
        detalhes.hidden = false;
        detalhes.classList.remove("abrindo");
        void detalhes.offsetWidth;
        detalhes.classList.add("abrindo");
        linha.setAttribute("aria-expanded", "true");
      } else {
        fecharDetalhes(detalhes);
      }
    };
    linha.addEventListener("click", alternar);
    linha.addEventListener("keydown", e => {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); alternar(); }
    });
  }
  return bloco;
}

// Fecha os detalhes (pílulas e comentário) com a animação de entrada ao contrário, em metade do tempo
function fecharDetalhes(p) {
  if (p.hidden || p.classList.contains("fechando")) return;
  p.classList.remove("abrindo");
  p.classList.add("fechando");
  p.addEventListener("animationend", () => {
    if (p.classList.contains("fechando")) {
      p.hidden = true;
      p.classList.remove("fechando");
    }
  }, { once: true });
}

function tabelaDe(jogos, equipe) {
  const tabela = criarElemento("div", "tabela");
  tabela.id = "tabela";

  if (!jogos.length) {
    tabela.appendChild(criarElemento("div", "vazio", "Nenhum jogo registrado para esta equipe nesta competição."));
    return tabela;
  }

  jogos.forEach((j, i) => {
    if (j.divisor) {
      const div = criarElemento("div", "divisor-fase", j.divisor);
      div.style.setProperty("--i", i);
      tabela.appendChild(div);
    } else {
      tabela.appendChild(jogoDe(j, i, equipe));
    }
  });
  return tabela;
}

// ---------- Estado e renderização ----------

// Página inicial padrão (se não existir, cai para a primeira disponível).
// Cada temporada pode definir PADRAO_TEMPORADA no seu dados-XX.js; senão vale Barcelona, La Liga.
const PADRAO = (typeof PADRAO_TEMPORADA !== "undefined") ? PADRAO_TEMPORADA : { equipe: "Barcelona", competicao: "La Liga" };

const estado = {
  equipe: Math.max(0, EQUIPES.findIndex(e => e.rotulo === PADRAO.equipe)),
  competicao: Math.max(0, COMPETICOES.findIndex(c => c.nome === PADRAO.competicao))
};

// Ícone pequeno de competição, usado dentro do dropdown
function iconeCompeticao(competicao) {
  const w = criarElemento("span", "icone-comp");
  w.appendChild(logoDa(competicao));
  return w;
}

// Dropdown: botão com a opção atual + lista de opções
function dropdown(el, opcoes, selecionado, aoEscolher) {
  const atual = opcoes[selecionado] || opcoes[0];
  const btn = criarElemento("button", "botao dd-botao");
  btn.type = "button";
  btn.setAttribute("aria-haspopup", "listbox");
  btn.setAttribute("aria-expanded", "false");
  if (atual.icone) btn.appendChild(atual.icone());
  btn.appendChild(criarElemento("span", "botao-texto", atual.texto));

  const lista = criarElemento("div", "dd-lista");
  lista.setAttribute("role", "listbox");
  lista.hidden = true;

  opcoes.forEach((o, i) => {
    const item = criarElemento("button", "dd-item" + (i === selecionado ? " ativo" : ""));
    item.type = "button";
    item.setAttribute("role", "option");
    item.setAttribute("aria-selected", String(i === selecionado));
    if (o.icone) item.appendChild(o.icone());
    item.appendChild(criarElemento("span", "dd-item-texto", o.texto));
    item.addEventListener("click", e => {
      e.stopPropagation();
      aoEscolher(i);
    });
    lista.appendChild(item);
  });

  btn.addEventListener("click", e => {
    e.stopPropagation();
    const abrir = lista.hidden;
    fecharDropdowns();
    lista.hidden = !abrir;
    btn.setAttribute("aria-expanded", String(abrir));
  });

  el.replaceChildren(btn, lista);
}

function fecharDropdowns() {
  document.querySelectorAll(".dd-lista").forEach(l => { l.hidden = true; });
  document.querySelectorAll(".dd-botao").forEach(b => b.setAttribute("aria-expanded", "false"));
}

document.addEventListener("click", fecharDropdowns);
document.addEventListener("keydown", e => { if (e.key === "Escape") fecharDropdowns(); });

// Reinicia a animação de entrada de um elemento já existente na página
function reanimar(el) {
  el.style.animation = "none";
  void el.offsetWidth;
  el.style.animation = "";
}

function render() {
  const equipe = EQUIPES[estado.equipe];

  // Só mostra as competições em que a equipe selecionada tem jogos
  const disponiveis = COMPETICOES
    .map((_, i) => i)
    .filter(i => jogosDaEquipe(COMPETICOES[i], equipe).length > 0);

  if (!disponiveis.includes(estado.competicao)) {
    estado.competicao = disponiveis.length ? disponiveis[0] : 0;
  }

  const idx = estado.competicao;
  const competicao = COMPETICOES[idx];
  const jogos = jogosDaEquipe(competicao, equipe);
  const titulos = jogos.filter(j => j.titulo).length;

  const container = document.getElementById("container");
  const tema = temaDa(competicao, idx);
  container.style.setProperty("--cor-borda", tema.borda);
  container.style.setProperty("--cor-fundo", tema.fundo);

  const logoEl = logoDa(competicao);
  const logoBox = document.getElementById("logo");
  logoBox.classList.toggle("com-video", logoEl.tagName === "VIDEO");
  logoBox.replaceChildren(logoEl);
  document.getElementById("nome-competicao").textContent =
    competicao.nome + (titulos ? " 🏆" : "");

  // Dropdown de temporada (navega para a página da temporada escolhida)
  const PAGINAS = [
    { texto: "Temporada 2028", href: "temporada-2028.html" },
    { texto: "Temporada 2029", href: "temporada-2029.html" },
    { texto: "Temporada 2030", href: "index.html" }
  ];
  const paginaAtual = decodeURIComponent(location.pathname.split("/").pop() || "index.html");
  const iTemp = Math.max(0, PAGINAS.findIndex(p => p.href === paginaAtual));
  dropdown(
    document.getElementById("dd-temporada"),
    PAGINAS.map(p => ({ texto: p.texto })),
    iTemp,
    i => { if (i !== iTemp) location.href = PAGINAS[i].href; else fecharDropdowns(); }
  );

  // Dropdowns de equipe e de competição, lado a lado acima do logo
  dropdown(
    document.getElementById("dd-equipe"),
    EQUIPES.map(e => ({ texto: e.rotulo, icone: () => escudoDo(e.identificador, "escudo-botao") })),
    estado.equipe,
    i => { estado.equipe = i; render(); }
  );

  dropdown(
    document.getElementById("dd-competicao"),
    disponiveis.map(i => ({ texto: COMPETICOES[i].nome, icone: () => iconeCompeticao(COMPETICOES[i]) })),
    disponiveis.indexOf(idx),
    k => { estado.competicao = disponiveis[k]; render(); }
  );

  document.getElementById("equipe-nome").textContent = equipe.rotulo;

  // Repete a animação de entrada do cabeçalho em cada troca
  [".seletores", ".competicao"].forEach(sel => reanimar(document.querySelector(sel)));
  reanimar(document.getElementById("equipe-nome").parentElement);

  // Recria a tabela para que as animações de entrada rodem a cada troca
  document.getElementById("tabela").replaceWith(tabelaDe(jogos, equipe));
}

render();
