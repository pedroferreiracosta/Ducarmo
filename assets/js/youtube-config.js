/* ==========================================================================
   YOUTUBE — busca automática de vídeos (opcional)
   --------------------------------------------------------------------------
   Preencha os 3 campos abaixo UMA VEZ e o site passa a puxar sozinho os
   vídeos que a Du Carmo publicar no YouTube — sem precisar editar mais
   nada nunca. Enquanto os campos estiverem vazios ("") o site continua
   funcionando normalmente com a lista manual (aulas-data.js / musicas-data.js).

   O passo a passo completo (com prints do que clicar) está no
   README-DUCARMO.txt, seção "BUSCA AUTOMÁTICA NO YOUTUBE".

   Resumo do que cada campo precisa:

   - apiKey:            uma chave gratuita do Google Cloud, restrita ao seu
                         site. Não precisa de conta nova nem telefone —
                         qualquer conta Google/Gmail que você já tenha serve.

   - aulasPlaylistId:   o ID da playlist "Aulas Gravadas" criada no canal
                         do YouTube da Du Carmo. Fica na URL da playlist,
                         depois de "list=". Exemplo:
                         https://www.youtube.com/playlist?list=PLxxxxxxxx
                                                                 ^ isso aqui

   - musicasPlaylistId: o ID da playlist "Músicas", do mesmo jeito.

   Os vídeos podem ser "Não listado" (não precisam ser públicos) — desde
   que sejam adicionados a uma playlist Pública, eles aparecem no site
   normalmente.

   LETRA DA MÚSICA: na playlist de Músicas, tudo que for colado na
   "Descrição" do vídeo/áudio no YouTube aparece no site como a letra,
   atrás de um botão "Ver letra" — sem precisar editar nada aqui.
   ========================================================================== */
const YOUTUBE_CONFIG = {
  apiKey: "",
  aulasPlaylistId: "",
  musicasPlaylistId: ""
};
