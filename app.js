// Times que você treina (aparecem em negrito)
const MEUS_TIMES = ["Barcelona", "Brasil"];

// Associação nome do clube -> nome do arquivo de imagem na pasta "escudos/".
// Se o clube não estiver aqui, o nome do arquivo é gerado a partir do nome
// (minúsculas, sem acento, espaços viram hífen): "Celta de Vigo" -> celta-de-vigo
// A extensão é opcional: a página tenta .png, .svg, .webp e .jpg.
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
  "Young Boys": "switzerland_young-boys_256x256.football-logos.cc.png"
};

const EXTENSOES = ["png", "svg", "webp", "jpg"];
const ROTULOS = { victory: "Vitória", draw: "Empate", defeat: "Derrota" };

function slug(nome) {
  return nome.normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    .toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

function iniciais(nome) {
  return nome.split(/\s+/).filter(p => p.length > 2 || nome.split(/\s+/).length === 1)
    .slice(0, 2).map(p => p[0].toUpperCase()).join("");
}

// Converte o texto do .md em uma lista de competições com seus jogos
function lerRegistros(texto) {
  const competicoes = [];
  let atual = null;
  let jogo = null;
  const reSecao = /^#([^#].*)#\s*$/;
  const reJogo = /^(Victory|Draw|Defeat)\s*-\s*(.+?)\s+(\d+)\s*x\s*(\d+)\s+(.+?)\s*$/i;

  for (const bruta of texto.split(/\r?\n/)) {
    const linha = bruta.trim();
    if (!linha) continue;

    const s = linha.match(reSecao);
    if (s) {
      atual = { nome: s[1].trim(), jogos: [] };
      competicoes.push(atual);
      jogo = null;
      continue;
    }

    const j = linha.match(reJogo);
    if (j && atual) {
      jogo = {
        resultado: j[1].toLowerCase(),
        mandante: j[2].trim(),
        golsMandante: Number(j[3]),
        golsVisitante: Number(j[4]),
        visitante: j[5].trim(),
        resumo: "",
        titulo: false
      };
      atual.jogos.push(jogo);
      continue;
    }

    if (jogo && linha.startsWith('"')) {
      jogo.titulo = linha.includes("🏆");
      jogo.resumo = linha.replace("🏆", "").trim().replace(/^"|"$/g, "");
    }
  }
  return competicoes;
}

function criarEscudo(nome) {
  const base = ESCUDOS[nome] || slug(nome);
  const temExt = /\.(png|svg|webp|jpg|jpeg)$/i.test(base);
  const tentativas = temExt ? [base] : EXTENSOES.map(e => `${base}.${e}`);
  let i = 0;

  const img = document.createElement("img");
  img.className = "escudo";
  img.alt = `Escudo ${nome}`;
  img.loading = "lazy";
  img.src = `escudos/${tentativas[i]}`;
  img.onerror = () => {
    i++;
    if (i < tentativas.length) {
      img.src = `escudos/${tentativas[i]}`;
    } else {
      const vazio = document.createElement("span");
      vazio.className = "escudo-vazio";
      vazio.textContent = iniciais(nome);
      vazio.title = nome;
      img.replaceWith(vazio);
    }
  };
  return img;
}

function criarTime(nome) {
  const div = document.createElement("div");
  div.className = "time" + (MEUS_TIMES.includes(nome) ? " meu" : "");
  div.appendChild(criarEscudo(nome));
  const span = document.createElement("span");
  span.className = "nome";
  span.textContent = nome;
  div.appendChild(span);
  return div;
}

function celula(filho, classe) {
  const td = document.createElement("td");
  if (classe) td.className = classe;
  td.appendChild(filho);
  return td;
}

function renderizar(competicoes) {
  const raiz = document.getElementById("conteudo");
  const total = { jogos: 0, victory: 0, draw: 0, defeat: 0, titulos: 0 };

  for (const comp of competicoes) {
    const sec = document.createElement("section");
    sec.className = "competicao";
    const h2 = document.createElement("h2");
    h2.textContent = comp.nome;
    sec.appendChild(h2);

    const tabela = document.createElement("table");
    tabela.innerHTML = "<thead><tr><th>Resultado</th><th>Mandante</th><th>Placar</th><th>Visitante</th><th>Resumo</th></tr></thead>";
    const corpo = document.createElement("tbody");

    for (const j of comp.jogos) {
      total.jogos++;
      total[j.resultado]++;
      if (j.titulo) total.titulos++;

      const tr = document.createElement("tr");
      tr.className = j.resultado;

      const badge = document.createElement("span");
      badge.className = "badge";
      badge.textContent = ROTULOS[j.resultado];

      const placar = document.createElement("span");
      placar.textContent = `${j.golsMandante} x ${j.golsVisitante}`;

      const resumo = document.createElement("span");
      resumo.className = "resumo-jogo";
      resumo.textContent = j.resumo;
      if (j.titulo) {
        const taca = document.createElement("span");
        taca.className = "taca";
        taca.textContent = "🏆";
        resumo.appendChild(taca);
      }

      tr.append(
        celula(badge),
        celula(criarTime(j.mandante)),
        celula(placar, "placar"),
        celula(criarTime(j.visitante)),
        celula(resumo)
      );
      corpo.appendChild(tr);
    }

    tabela.appendChild(corpo);
    sec.appendChild(tabela);
    raiz.appendChild(sec);
  }

  const resumo = document.getElementById("resumo");
  const itens = [
    `${total.jogos} jogos`,
    `${total.victory} vitórias`,
    `${total.draw} empates`,
    `${total.defeat} derrotas`,
    `${total.titulos} 🏆 títulos`
  ];
  for (const t of itens) {
    const d = document.createElement("span");
    d.className = "item";
    d.textContent = t;
    resumo.appendChild(d);
  }
}

renderizar(lerRegistros(REGISTROS_MD));
