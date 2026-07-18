/* Índice de busca do site: páginas fixas + conteúdo de aulas-data.js e
   musicas-data.js (carregados antes deste arquivo em todas as páginas).
   Não inclui os resultados automáticos do YouTube na busca global para
   não gastar chamadas de API em toda página — nas páginas de Aulas e
   Músicas, a busca também filtra os cards já carregados na tela. */
const SEARCH_PAGES = [
  { titulo: "Início", url: "index.html", tipo: "Página", palavras: "home inicio página principal" },
  { titulo: "Sobre", url: "sobre.html", tipo: "Página", palavras: "biografia trajetória ufsm musicall balneário camboriú história" },
  { titulo: "Aulas Gravadas", url: "aulas.html", tipo: "Página", palavras: "aulas vídeos canto técnica vocal youtube aprender" },
  { titulo: "Músicas", url: "musicas.html", tipo: "Página", palavras: "músicas gravações letra spotify ouvir" },
  { titulo: "Galeria", url: "galeria.html", tipo: "Página", palavras: "fotos galeria palco bastidores imagens" },
  { titulo: "Contato", url: "contato.html", tipo: "Página", palavras: "whatsapp instagram contato aula particular falar" }
];

function buildSearchIndex() {
  const itens = [...SEARCH_PAGES];

  (typeof AULAS !== "undefined" ? AULAS : []).forEach((a) => {
    itens.push({
      titulo: a.titulo || "",
      url: "aulas.html",
      tipo: a.categoria || "Aula",
      palavras: [a.titulo, a.categoria, a.descricao].filter(Boolean).join(" ")
    });
  });

  (typeof MUSICAS !== "undefined" ? MUSICAS : []).forEach((m) => {
    itens.push({
      titulo: m.titulo || "",
      url: "musicas.html",
      tipo: "Música",
      palavras: [m.titulo, m.descricao].filter(Boolean).join(" ")
    });
  });

  return itens;
}
