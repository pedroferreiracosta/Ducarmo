/* Renderiza a grade de Músicas: busca automática no YouTube
   (se configurada em youtube-config.js) + lista manual de musicas-data.js */
(function () {
  "use strict";
  const grid = document.getElementById("musicaGrid");
  const emptyState = document.getElementById("musicaEmpty");
  const channelBanner = document.getElementById("channelBanner");
  const loadingState = document.getElementById("musicaLoading");

  if (typeof MUSICAS_CONFIG !== "undefined" && channelBanner) {
    const links = [];
    if (MUSICAS_CONFIG.spotifyUrl) links.push({ label: "Ouvir no Spotify", href: MUSICAS_CONFIG.spotifyUrl });
    if (MUSICAS_CONFIG.soundcloudUrl) links.push({ label: "Ouvir no SoundCloud", href: MUSICAS_CONFIG.soundcloudUrl });
    if (MUSICAS_CONFIG.youtubeUrl) links.push({ label: "Ver no YouTube", href: MUSICAS_CONFIG.youtubeUrl });
    if (links.length) {
      channelBanner.hidden = false;
      const linkWrap = channelBanner.querySelector("[data-channel-links]");
      linkWrap.innerHTML = links
        .map((l) => `<a class="btn btn-outline btn-sm" href="${l.href}" target="_blank" rel="noopener">${l.label}</a>`)
        .join("");
    }
  }

  if (!grid) return;

  init();

  async function init() {
    const manual = (typeof MUSICAS !== "undefined" ? MUSICAS : []).map((m) => ({ ...m, source: "manual" }));
    const playlistId = typeof YOUTUBE_CONFIG !== "undefined" ? YOUTUBE_CONFIG.musicasPlaylistId : "";
    const autoConfigured = typeof YOUTUBE_CONFIG !== "undefined" && YOUTUBE_CONFIG.apiKey && playlistId;

    if (autoConfigured && loadingState) loadingState.hidden = false;

    const automaticas = autoConfigured ? await fetchYoutubePlaylistItems(playlistId) : [];
    const lista = [...manual, ...automaticas.map((v) => ({ ...v, source: "youtube" }))];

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
    lista.forEach((musica) => {
      const card = document.createElement("article");
      card.className = "musica-card";

      if (musica.source === "youtube") {
        const temLetra = musica.letra && musica.letra.length > 0;
        card.innerHTML = `
          <div class="aula-thumb" style="border-radius:14px; margin-bottom:20px;" data-youtube-id="${musica.youtubeId}" role="button" tabindex="0" aria-label="Ouvir: ${escapeHtml(musica.titulo)}">
            <img src="https://img.youtube.com/vi/${musica.youtubeId}/hqdefault.jpg" alt="${escapeHtml(musica.titulo)}" loading="lazy">
            <span class="aula-play"><span class="aula-play-btn">${playIcon()}</span></span>
          </div>
          <h3>${escapeHtml(musica.titulo || "")}</h3>
          ${musica.data ? `<p class="musica-sub">${escapeHtml(musica.data)}</p>` : ""}
          ${temLetra ? `
            <button class="musica-link" type="button" data-lyrics-toggle aria-expanded="false">
              <span data-lyrics-label>Ver letra</span>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 9l6 6 6-6" stroke-linecap="round" stroke-linejoin="round"/></svg>
            </button>
            <div class="musica-lyrics" hidden>${escapeHtml(musica.letra)}</div>
          ` : ""}
        `;
      } else {
        let player = "";
        if (musica.arquivo) {
          player = `<audio controls preload="none" src="assets/audio/${encodeURIComponent(musica.arquivo)}"></audio>`;
        } else if (musica.embedUrl) {
          player = `<div class="musica-embed"><iframe src="${musica.embedUrl}" height="152" loading="lazy" allow="autoplay; encrypted-media" title="${escapeHtml(musica.titulo || "")}"></iframe></div>`;
        }
        card.innerHTML = `
          <div class="musica-icon">${noteIcon()}</div>
          <h3>${escapeHtml(musica.titulo || "")}</h3>
          ${musica.descricao ? `<p class="musica-sub">${escapeHtml(musica.descricao)}</p>` : ""}
          ${player}
        `;
      }
      frag.appendChild(card);
    });
    grid.appendChild(frag);
  }

  grid.addEventListener("click", (e) => {
    const lyricsBtn = e.target.closest("[data-lyrics-toggle]");
    if (lyricsBtn) {
      toggleLyrics(lyricsBtn);
      return;
    }
    const thumb = e.target.closest(".aula-thumb[data-youtube-id]");
    if (!thumb) return;
    loadVideo(thumb);
  });

  function toggleLyrics(btn) {
    const panel = btn.parentElement.querySelector(".musica-lyrics");
    const label = btn.querySelector("[data-lyrics-label]");
    if (!panel) return;
    const showing = panel.hidden;
    panel.hidden = !showing;
    btn.setAttribute("aria-expanded", String(showing));
    if (label) label.textContent = showing ? "Ocultar letra" : "Ver letra";
  }
  grid.addEventListener("keydown", (e) => {
    if (e.key !== "Enter" && e.key !== " ") return;
    const thumb = e.target.closest(".aula-thumb[data-youtube-id]");
    if (!thumb) return;
    e.preventDefault();
    loadVideo(thumb);
  });

  function loadVideo(thumb) {
    const id = thumb.getAttribute("data-youtube-id");
    thumb.innerHTML = `<iframe src="https://www.youtube.com/embed/${id}?autoplay=1&rel=0" title="Música" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>`;
  }

  function playIcon() {
    return '<svg viewBox="0 0 24 24" fill="none"><path d="M7 5v14l12-7L7 5z" fill="currentColor"/></svg>';
  }
  function noteIcon() {
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M9 18V5l11-2v13" stroke-linecap="round" stroke-linejoin="round"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/></svg>';
  }
  function escapeHtml(str) {
    return String(str).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  }
})();
