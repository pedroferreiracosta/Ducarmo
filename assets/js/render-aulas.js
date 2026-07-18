/* Renderiza a grade de Aulas Gravadas: busca automática no YouTube
   (se configurada em youtube-config.js) + lista manual de aulas-data.js */
(function () {
  "use strict";
  const grid = document.getElementById("aulaGrid");
  const emptyState = document.getElementById("aulaEmpty");
  const channelBanner = document.getElementById("channelBanner");
  const loadingState = document.getElementById("aulaLoading");

  if (typeof AULAS_CONFIG !== "undefined" && AULAS_CONFIG.youtubeChannelUrl && channelBanner) {
    channelBanner.hidden = false;
    channelBanner.querySelector("[data-channel-link]").setAttribute("href", AULAS_CONFIG.youtubeChannelUrl);
  }

  if (!grid) return;

  init();

  async function init() {
    const manual = typeof AULAS !== "undefined" ? AULAS : [];
    const playlistId = typeof YOUTUBE_CONFIG !== "undefined" ? YOUTUBE_CONFIG.aulasPlaylistId : "";
    const autoConfigured = typeof YOUTUBE_CONFIG !== "undefined" && YOUTUBE_CONFIG.apiKey && playlistId;

    if (autoConfigured && loadingState) loadingState.hidden = false;

    const automaticas = autoConfigured ? await fetchYoutubePlaylistItems(playlistId) : [];
    const lista = [...manual, ...automaticas.map((v) => ({ ...v, categoria: v.categoria || "Aula" }))];

    if (loadingState) loadingState.hidden = true;

    if (!lista.length) {
      if (emptyState) emptyState.hidden = false;
      grid.hidden = true;
      return;
    }

    emptyState && (emptyState.hidden = true);
    grid.hidden = false;
    render(lista);
  }

  function render(lista) {
    grid.innerHTML = "";
    const frag = document.createDocumentFragment();
    lista.forEach((aula) => {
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
      frag.appendChild(card);
    });
    grid.appendChild(frag);
  }

  grid.addEventListener("click", (e) => {
    const thumb = e.target.closest(".aula-thumb[data-youtube-id]");
    if (!thumb) return;
    loadVideo(thumb);
  });
  grid.addEventListener("keydown", (e) => {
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
