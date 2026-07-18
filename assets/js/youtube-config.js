/* ==========================================================================
   YOUTUBE — busca automática de vídeos, músicas e "pastas" (opcional)
   --------------------------------------------------------------------------
   Preencha os campos abaixo UMA VEZ e o site passa a puxar sozinho o que a
   Du Carmo publicar no YouTube — sem precisar editar mais nada nunca.
   Enquanto os campos estiverem vazios ("") o site continua funcionando
   normalmente com a lista manual (aulas-data.js / musicas-data.js).

   O passo a passo completo (com prints do que clicar) está no
   README-DUCARMO.txt, seção "BUSCA AUTOMÁTICA NO YOUTUBE".

   - apiKey:     uma chave gratuita do Google Cloud, restrita ao seu site.
                 Não precisa de conta nova nem telefone — qualquer conta
                 Google/Gmail que você já tenha serve.

   - channelId:  MODO RECOMENDADO — "pastas" automáticas. Preenchendo isso,
                 CADA PLAYLIST que a Du Carmo criar no canal dela vira uma
                 pasta/seção no site sozinha, sem precisar editar nada aqui
                 de novo. Ela só cria a playlist no YouTube Studio.

                 Convenção simples para o site saber onde mostrar cada uma:
                   - Se o NOME da playlist contiver a palavra "música"
                     (ex: "Minhas Músicas", "Música - Ao vivo"), ela aparece
                     como uma pasta na página Músicas.
                   - Qualquer outro nome de playlist aparece como uma pasta
                     na página Aulas Gravadas.

                 Onde achar o ID do canal: no YouTube Studio, vá em
                 Configurações > Canal > Informações básicas do canal >
                 "ID do canal do YouTube" (começa com "UC...").

   - aulasPlaylistId / musicasPlaylistId: MODO SIMPLES (alternativa) — usado
                 só se "channelId" estiver vazio. Mostra uma única playlist
                 de Aulas e uma única de Músicas, sem dividir em pastas.
                 O ID fica na URL da playlist, depois de "list=":
                 https://www.youtube.com/playlist?list=PLxxxxxxxx
                                                         ^ isso aqui

   Os vídeos podem ser "Não listado" (não precisam ser públicos) — desde
   que sejam adicionados a uma playlist Pública, eles aparecem no site
   normalmente.

   LETRA DA MÚSICA: na página Músicas, tudo que for colado na "Descrição"
   do vídeo/áudio no YouTube aparece no site como a letra, atrás de um
   botão "Ver letra" — sem precisar editar nada aqui.
   ========================================================================== */
const YOUTUBE_CONFIG = {
  apiKey: "AIzaSyBKYRlkLXAHpfuWr4Z4KdYyRyPkv-A2ZOs",
  channelId: "",
  aulasPlaylistId: "",
  musicasPlaylistId: ""
};
