/* ==========================================================================
   MÚSICAS — arquivo de conteúdo
   --------------------------------------------------------------------------
   Este é o único arquivo que precisa ser editado para colocar músicas novas
   no ar. Não é preciso saber programar: siga o modelo dos comentários.
   Depois de editar, salve o arquivo e publique o site novamente
   (veja o README-DUCARMO.txt na pasta principal do site).
   ========================================================================== */

/* 1) LINKS EXTERNOS (opcional)
   Se a Du Carmo tiver perfil no Spotify, SoundCloud ou canal no YouTube
   com as músicas, cole os links completos abaixo. Um aviso com botões
   aparece automaticamente no topo da página de Músicas.
   Deixe "" (vazio) para não mostrar. */
const MUSICAS_CONFIG = {
  spotifyUrl: "",
  soundcloudUrl: "",
  youtubeUrl: ""
};

/* 2) LISTA DE MÚSICAS
   Cada música é um bloco { } dentro dos colchetes [ ] abaixo.
   Copie um bloco, cole antes do "];" final, e preencha os campos.

   Existem DUAS formas de adicionar uma música — use apenas uma delas
   em cada bloco:

   FORMA A — arquivo de áudio próprio (mp3):
   1. Coloque o arquivo .mp3 dentro da pasta assets/audio/
   2. Preencha "arquivo" com o nome exato do arquivo, exemplo: "meu-canto.mp3"
   3. Deixe "embedUrl" como ""

   FORMA B — link do Spotify/SoundCloud/YouTube:
   1. No Spotify/SoundCloud, use a opção "Compartilhar" > "Copiar código
      de incorporação" (embed) e copie apenas o link que está dentro de src="..."
   2. Preencha "embedUrl" com esse link
   3. Deixe "arquivo" como ""

   Campos:
   - titulo:      nome da música/gravação
   - descricao:   1 a 2 frases de contexto (ex: autor, ao vivo/estúdio, ano)
   - arquivo:     nome do mp3 dentro de assets/audio/  (Forma A)
   - embedUrl:    link de incorporação do Spotify/SoundCloud/YouTube (Forma B)

   Exemplo de bloco pronto para copiar (removido do site por ora,
   já que ainda não há músicas publicadas):

   {
     titulo: "Ave Maria (ao vivo)",
     descricao: "Gravado durante uma apresentação especial em 2026.",
     arquivo: "ave-maria.mp3",
     embedUrl: ""
   },
*/
const MUSICAS = [
  // adicione seus blocos de música aqui dentro dos colchetes
];
