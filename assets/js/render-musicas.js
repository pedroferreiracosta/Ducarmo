/* Renderiza a página de Músicas em um destes modos:
   1) "Pastas automáticas" — YOUTUBE_CONFIG.channelId preenchido: cada
      playlist do canal com "música" no nome vira uma seção/pasta própria.
   2) "Playlist única" — YOUTUBE_CONFIG.musicasPlaylistId preenchido: uma
      grade só, sem seções (modo simples, sem channelId).
   3) Lista manual (musicas-data.js) e/ou estado vazio. */
(function () {
  "use strict";
  const container = document.getElementById("musicaGrid");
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

  if (!container) return;

  init();

  async function init() {
    const manual = (typeof MUSICAS !== "undefined" ? MUSICAS : []).map((m) => ({ ...m, source: "manual" }));
    const cfg = typeof YOUTUBE_CONFIG !== "undefined" ? YOUTUBE_CONFIG : {};
    const modoPastas = !!(cfg.apiKey && cfg.channelId);
    const modoSimples = !modoPastas && !!(cfg.apiKey && cfg.musicasPlaylistId);

    if ((modoPastas || modoSimples) && loadingState) loadingState.hidden = false;

    let secoes = [];
    if (modoPastas) {
      const playlists = await fetchYoutubeChannelPlaylists(cfg.channelId);
      const playlistsDeMusica = playlists.filter((p) => playlistEhDeMusica(p.titulo));
      const resultados = await Promise.all(
        playlistsDeMusica.map(async (p) => ({
          titulo: p.titulo,
          itens: (await fetchYoutubePlaylistItems(p.id)).map((v) => ({ ...v, source: "youtube" }))
        }))
      );
      secoes = resultados.filter((s) => s.itens.length > 0);
    } else if (modoSimples) {
      const itens = (await fetchYoutubePlaylistItems(cfg.musicasPlaylistId)).map((v) => ({ ...v, source: "youtube" }));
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
          <span class="pasta-count">${itens.length} ${itens.length === 1 ? "música" : "músicas"}</span>
        </div>
      `;
    }
    const grid = document.createElement("div");
    grid.className = "musica-grid";
    itens.forEach((musica) => grid.appendChild(buildCard(musica)));
    wrap.appendChild(grid);
    return wrap;
  }

  function buildCard(musica) {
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
    return card;
  }

  container.addEventListener("click", (e) => {
    const lyricsBtn = e.target.closest("[data-lyrics-toggle]");
    if (lyricsBtn) {
      toggleLyrics(lyricsBtn);
      return;
    }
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

  function toggleLyrics(btn) {
    const panel = btn.parentElement.querySelector(".musica-lyrics");
    const label = btn.querySelector("[data-lyrics-label]");
    if (!panel) return;
    const showing = panel.hidden;
    panel.hidden = !showing;
    btn.setAttribute("aria-expanded", String(showing));
    if (label) label.textContent = showing ? "Ocultar letra" : "Ver letra";
  }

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
