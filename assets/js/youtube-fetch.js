/* Busca itens de uma playlist pública do YouTube via YouTube Data API v3.
   Usado por render-aulas.js e render-musicas.js. Depende de YOUTUBE_CONFIG
   (assets/js/youtube-config.js). Se a chave/playlist não estiverem
   configuradas, ou a busca falhar por qualquer motivo, retorna [] em
   silêncio — quem chamou decide o que mostrar no lugar (lista manual ou
   estado vazio). */
async function fetchYoutubePlaylistItems(playlistId) {
  const apiKey = typeof YOUTUBE_CONFIG !== "undefined" ? YOUTUBE_CONFIG.apiKey : "";
  if (!apiKey || !playlistId) return [];

  const endpoint =
    "https://www.googleapis.com/youtube/v3/playlistItems" +
    `?part=snippet&maxResults=24&playlistId=${encodeURIComponent(playlistId)}` +
    `&key=${encodeURIComponent(apiKey)}`;

  try {
    const res = await fetch(endpoint);
    if (!res.ok) {
      console.warn("YouTube: não foi possível buscar a playlist (" + res.status + "). Mostrando conteúdo manual/local, se houver.");
      return [];
    }
    const data = await res.json();
    const items = Array.isArray(data.items) ? data.items : [];

    return items
      .filter((item) => item.snippet && item.snippet.resourceId && item.snippet.resourceId.videoId)
      .filter((item) => item.snippet.title !== "Private video" && item.snippet.title !== "Deleted video")
      .map((item) => {
        const descricaoCompleta = (item.snippet.description || "").trim();
        return {
          titulo: item.snippet.title || "",
          descricao: descricaoCompleta.split("\n")[0].slice(0, 160),
          letra: descricaoCompleta,
          youtubeId: item.snippet.resourceId.videoId,
          data: formatarData(item.snippet.publishedAt)
        };
      });
  } catch (err) {
    console.warn("YouTube: erro ao buscar playlist.", err);
    return [];
  }
}

/* Busca todas as playlists públicas de um canal (usado no modo "pastas
   automáticas" — cada playlist do canal vira uma pasta/seção no site). */
async function fetchYoutubeChannelPlaylists(channelId) {
  const apiKey = typeof YOUTUBE_CONFIG !== "undefined" ? YOUTUBE_CONFIG.apiKey : "";
  if (!apiKey || !channelId) return [];

  const endpoint =
    "https://www.googleapis.com/youtube/v3/playlists" +
    `?part=snippet&maxResults=50&channelId=${encodeURIComponent(channelId)}` +
    `&key=${encodeURIComponent(apiKey)}`;

  try {
    const res = await fetch(endpoint);
    if (!res.ok) {
      console.warn("YouTube: não foi possível buscar as playlists do canal (" + res.status + ").");
      return [];
    }
    const data = await res.json();
    const items = Array.isArray(data.items) ? data.items : [];
    return items
      .filter((item) => item.id && item.snippet)
      .map((item) => ({
        id: item.id,
        titulo: item.snippet.title || "Pasta sem nome"
      }));
  } catch (err) {
    console.warn("YouTube: erro ao buscar playlists do canal.", err);
    return [];
  }
}

/* "Minhas Músicas" -> true, "Aulas de Respiração" -> false. Sem acento e
   sem diferenciar maiúsculas/minúsculas, pra ser tolerante ao que ela
   digitar como nome da playlist. */
function playlistEhDeMusica(titulo) {
  const normalizado = (titulo || "")
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase();
  return normalizado.includes("musica");
}

function formatarData(isoString) {
  if (!isoString) return "";
  const meses = ["janeiro", "fevereiro", "março", "abril", "maio", "junho", "julho", "agosto", "setembro", "outubro", "novembro", "dezembro"];
  const d = new Date(isoString);
  if (isNaN(d)) return "";
  return `${meses[d.getMonth()]} de ${d.getFullYear()}`;
}
