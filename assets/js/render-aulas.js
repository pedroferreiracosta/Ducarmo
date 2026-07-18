/* Renderiza a página de Aulas Gravadas em um destes modos:
   1) "Pastas automáticas" — YOUTUBE_CONFIG.channelId preenchido: cada
      playlist do canal (exceto as de música) vira uma seção/pasta própria.
   2) "Playlist única" — YOUTUBE_CONFIG.aulasPlaylistId preenchido: uma
      grade só, sem seções (modo simples, sem channelId).
   3) Lista manual (aulas-data.js) e/ou estado vazio. */
(function () {
  "use strict";
  const container = document.getElementById("aulaGrid");
  const emptyState = document.getElementById("aulaEmpty");
  const channelBanner = document.getElementById("channelBanner");
  const loadingState = document.getElementById("aulaLoading");

  if (typeof AULAS_CONFIG !== "undefined" && AULAS_CONFIG.youtubeChannelUrl && channelBanner) {
    channelBanner.hidden = false;
    channelBanner.querySelector("[data-channel-link]").setAttribute("href", AULAS_CONFIG.youtubeChannelUrl);
  }

  if (!container) return;

  init();

  async function init() {
    const manual = typeof AULAS !== "undefined" ? AULAS : [];
    const cfg = typeof YOUTUBE_CONFIG !== "undefined" ? YOUTUBE_CONFIG : {};
    const modoPastas = !!(cfg.apiKey && cfg.channelId);
    const modoSimples = !modoPastas && !!(cfg.apiKey && cfg.aulasPlaylistId);

    if ((modoPastas || modoSimples) && loadingState) loadingState.hidden = false;

    let secoes = []; // [{ titulo, itens }]
    if (modoPastas) {
      const playlists = await fetchYoutubeChannelPlaylists(cfg.channelId);
      const playlistsDeAula = playlists.filter((p) => !playlistEhDeMusica(p.titulo));
      const resultados = await Promise.all(
        playlistsDeAula.map(async (p) => ({
          titulo: p.titulo,
          itens: await fetchYoutubePlaylistItems(p.id)
        }))
      );
      secoes = resultados.filter((s) => s.itens.length > 0);
    } else if (modoSimples) {
      const itens = await fetchYoutubePlaylistItems(cfg.aulasPlaylistId);
      if (itens.length) secoes.push({ titulo: "", itens });
    }

    if (loadingState) loadingState.hidden = true;

    const temManual = manual.length > 0;
    const temSecoes = secoes.length > 0;

    if (!temManual && !temSecoes) {
      if (emptyState) emptyState.hidden = false;
      container.hidden = true;
      return;
    }

    emptyState && (emptyState.hidden = true);
    container.hidden = false;
    render(manual, secoes);
  }

  function render(manual, secoes) {
    container.innerHTML = "";
    const frag = document.createDocumentFragment();

    if (manual.length) {
      frag.appendChild(buildSecao(secoes.length ? "Adicionadas manualmente" : "", manual));
    }
    secoes.forEach((s) => frag.appendChild(buildSecao(s.titulo, s.itens)));

    container.appendChild(frag);
  }

  function buildSecao(titulo, itens) {
    const wrap = document.createElement("div");
    wrap.className = "pasta-section";
    if (titulo) {
      wrap.innerHTML = `
        <div class="pasta-heading">
          <h3>${escapeHtml(titulo)}</h3>
          <span class="pasta-count">${itens.length} ${itens.length === 1 ? "vídeo" : "vídeos"}</span>
        </div>
      `;
    }
    const grid = document.createElement("div");
    grid.className = "aula-grid";
    itens.forEach((aula) => grid.appendChild(buildCard(aula)));
    wrap.appendChild(grid);
    return wrap;
  }

  function buildCard(aula) {
    const card = document.createElement("article");
    card.className = "aula-card";
    const thumbSrc = aula.youtubeId
      ? `https://img.youtube.com/vi/${aula.youtubeId}/hqdefault.jpg`
      : "assets/img/hero-ducarmo.jpg";
    card.innerHTML = `
      <div class="aula-thumb" ${aula.youtubeId ? 'data-youtube-id="' + aula.youtubeId + '" role="button" tabindex="0" aria-label="Assistir: ' + escapeHtml(aula.titulo) + '"' : ""}>
        <img src="${thumbSrc}" alt="${escapeHtml(aula.titulo)}" loading="lazy">
        ${aula.youtubeId ? `<span class="aula-play"><span class="aula-play-btn">${playIcon()}</span></span>` : ""}
      </div>
      <div class="aula-body">
        ${aula.categoria ? `<span class="aula-tag">${escapeHtml(aula.categoria)}</span>` : ""}
        <h3>${escapeHtml(aula.titulo || "")}</h3>
        ${aula.descricao ? `<p>${escapeHtml(aula.descricao)}</p>` : ""}
        <div class="aula-meta">
          ${aula.duracao ? `<span>${escapeHtml(aula.duracao)}</span>` : ""}
          ${aula.data ? `<span>${escapeHtml(aula.data)}</span>` : ""}
        </div>
      </div>
    `;
    return card;
  }

  container.addEventListener("click", (e) => {
    const thumb = e.target.closest(".aula-thumb[data-youtube-id]");
    if (!thumb) return;
    loadVideo(thumb);
  });
  container.addEventListener("keydown", (e) => {
    if (e.key !== "Enter" && e.key !== " ") return;
    const thumb = e.target.closest(".aula-thumb[data-youtube-id]");
    if (!thumb) return;
    e.preventDefault();
    loadVideo(thumb);
  });

  function loadVideo(thumb) {
    const id = thumb.getAttribute("data-youtube-id");
    thumb.innerHTML = `<iframe src="https://www.youtube.com/embed/${id}?autoplay=1&rel=0" title="Aula gravada" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>`;
  }

  function playIcon() {
    return '<svg viewBox="0 0 24 24" fill="none"><path d="M7 5v14l12-7L7 5z" fill="currentColor"/></svg>';
  }
  function escapeHtml(str) {
    return String(str).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  }
})();
