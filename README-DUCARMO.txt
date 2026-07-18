====================================================================
 SITE DA DU CARMO — GUIA RÁPIDO (sem precisar saber programar)
====================================================================

Este site foi feito à mão como presente de aniversário. Ele já está
pronto para publicar. Este guia explica, em português bem simples,
como ver o site, como colocar no ar de graça e como atualizar o
conteúdo (aulas, músicas, fotos) depois.


--------------------------------------------------------------------
1) VER O SITE NO SEU COMPUTADOR (antes de publicar)
--------------------------------------------------------------------
Dentro desta pasta ("site"), dê duplo clique no arquivo:

    index.html

Ele vai abrir no seu navegador (Chrome, Edge, etc.) e você já
consegue navegar por todas as páginas normalmente.


--------------------------------------------------------------------
2) PUBLICAR O SITE DE GRAÇA NA INTERNET (Netlify)
--------------------------------------------------------------------
O Netlify é um serviço gratuito para colocar sites como este no ar,
sem precisar mexer em programação. Passo a passo:

  1. Acesse: https://app.netlify.com/drop
  2. Se pedir, crie uma conta grátis (pode ser com o e-mail do Google).
  3. Arraste a pasta inteira "site" (esta pasta aqui) para dentro da
     área que aparece escrito "Drag and drop your site output folder".
  4. Espere alguns segundos — o Netlify vai gerar um link do tipo:
         https://algumnomealeatorio.netlify.app
  5. Pronto! O site já está no ar nesse link. Você pode compartilhar
     esse link com a Du Carmo, com a família, com os alunos, etc.

  DICA: dentro do painel do Netlify (em "Site settings" > "Change
  site name") dá para trocar esse nome aleatório por algo como
  "ducarmo-canto.netlify.app", de graça.

  Se depois quiser um domínio "de verdade" (ex: ducarmocraus.com.br),
  o Netlify também permite conectar um domínio comprado separadamente
  — mas isso é totalmente opcional, o link .netlify.app já funciona
  normalmente e pode ser usado para sempre.


--------------------------------------------------------------------
3) COMO ATUALIZAR O SITE DEPOIS DE JÁ PUBLICADO
--------------------------------------------------------------------
Sempre que você editar algum arquivo desta pasta (adicionar uma aula,
uma música, trocar uma foto...), para essas mudanças aparecerem no
site publicado, basta:

  1. Voltar em https://app.netlify.com
  2. Abrir o site que você já criou
  3. Ir na aba "Deploys"
  4. Arrastar a pasta "site" (atualizada) de novo para a área de
     upload no topo da página

  Isso substitui a versão antiga pela nova, mantendo o mesmo link.


--------------------------------------------------------------------
4) BUSCA AUTOMÁTICA NO YOUTUBE (o site se atualiza sozinho)
--------------------------------------------------------------------
Esse é o modo recomendado: depois de configurar isso UMA VEZ, a Du
Carmo nunca mais precisa de você. Ela sobe o vídeo no YouTube, e ele
aparece no site sozinho, na próxima vez que alguém visitar a página.

  O QUE VOCÊ VAI PRECISAR CRIAR (tudo gratuito):
    a) Um canal do YouTube para a Du Carmo (se ela ainda não tiver).
    b) Duas playlists nesse canal: uma chamada "Aulas Gravadas" e
       outra chamada "Músicas".
    c) Uma chave de API gratuita do Google (explicado abaixo).

  IMPORTANTE: você NÃO precisa criar uma conta Google nova nem usar
  um número de telefone novo. A chave de API pode ser criada com
  QUALQUER conta Google que você já tenha (a sua própria, por
  exemplo) — ela não fica "vinculada" à Du Carmo, é só uma peça
  técnica que permite ao site ler playlists públicas do YouTube.

  PASSO 1 — Criar as playlists no canal da Du Carmo
    1. No YouTube, entre na conta dela (ou crie o canal, se não tiver).
    2. Vá em "Sua conta" > "YouTube Studio" > "Conteúdo" > "Playlists".
    3. Crie uma playlist "Aulas Gravadas" e outra "Músicas" (visibilidade
       Pública — os vídeos dentro dela podem ser "Não listados").
    4. Sempre que subir um vídeo novo, adicione-o na playlist certa
       (dá pra fazer isso na hora do upload, em "Playlists").
    5. Pegue o ID de cada playlist: abra a playlist, olhe a URL do
       navegador, algo como:
           https://www.youtube.com/playlist?list=PLAbCdEfGhIjK
       O ID é a parte depois de "list=" (nesse exemplo: PLAbCdEfGhIjK).
       Anote os dois IDs (Aulas e Músicas).

  PASSO 2 — Criar a chave de API gratuita (feito por você, uma vez)
    1. Acesse: https://console.cloud.google.com/
    2. Entre com sua conta Google (a mesma de sempre, sem novidade).
    3. No topo, clique em "Selecionar projeto" > "Novo projeto".
       Dê qualquer nome, ex: "site-ducarmo". Clique em "Criar".
    4. Com o projeto selecionado, vá no menu (☰) > "APIs e serviços"
       > "Biblioteca". Busque por "YouTube Data API v3" e clique em
       "Ativar".
    5. Vá em "APIs e serviços" > "Credenciais" > "Criar credenciais"
       > "Chave de API". Uma chave (uma sequência de letras e números)
       vai aparecer — copie ela.
    6. Ainda na tela da chave, clique em "Restringir chave" (isso é
       importante, evita que outras pessoas usem sua chave):
         - Em "Restrições de aplicativo", escolha "Referenciadores
           HTTP (sites)" e adicione o endereço do site publicado,
           por exemplo: ducarmo-canto.netlify.app/*
         - Em "Restrições de API", escolha "Restringir chave" e
           marque só "YouTube Data API v3".
         - Clique em "Salvar".

  PASSO 3 — Ligar tudo no site
    1. Abra o arquivo: assets/js/youtube-config.js (Bloco de Notas)
    2. Preencha os três campos com o que você anotou:
           apiKey: "sua_chave_aqui"
           aulasPlaylistId: "id_da_playlist_de_aulas"
           musicasPlaylistId: "id_da_playlist_de_musicas"
    3. Salve o arquivo e publique de novo (veja o passo 3 no topo
       deste guia).
    4. Abra o site publicado, entre em "Aulas Gravadas" — os vídeos
       da playlist devem aparecer sozinhos.

  Isso não tem custo: o uso gratuito da API do Google é bem maior do
  que um site pessoal como este jamais vai precisar.

  Enquanto esses campos estiverem vazios (""), o site continua
  funcionando normalmente com a lista manual (explicada abaixo) ou
  com a mensagem "Novas aulas em breve".


--------------------------------------------------------------------
4b) ALTERNATIVA MANUAL — adicionar uma aula sem usar a API
--------------------------------------------------------------------
Se preferir não configurar a API por enquanto, dá pra adicionar aulas
uma a uma, à mão:

  1. A aula precisa estar publicada no YouTube (pode ser "não listada",
     assim só quem tem o link consegue achar, sem aparecer numa busca).
  2. Abra o arquivo:
         assets/js/aulas-data.js
     (pode abrir com o Bloco de Notas do Windows, clicando com o
     botão direito no arquivo > Abrir com > Bloco de Notas)
  3. Dentro desse arquivo tem um exemplo comentado mostrando o formato.
     Copie o modelo, cole dentro dos colchetes [ ] da lista AULAS,
     e preencha com o título, a categoria, a descrição e o código do
     vídeo do YouTube (a parte final do link, depois de "v=").
  4. Salve o arquivo e publique de novo (veja o passo 3 no topo deste guia).

  As aulas adicionadas manualmente aqui aparecem junto com as que
  vierem automaticamente do YouTube (se você tiver configurado o
  Passo 4 acima) — uma coisa não atrapalha a outra.


--------------------------------------------------------------------
5) COMO ADICIONAR UMA MÚSICA
--------------------------------------------------------------------
O mesmo sistema automático do YouTube (item 4 acima) também funciona
para músicas, usando a playlist "Músicas" e o campo
"musicasPlaylistId". Se preferir não usar isso, dá pra adicionar à
mão, com duas formas possíveis:
Existem duas formas — escolha a que for mais fácil para vocês:

  FORMA A — arquivo de áudio (mp3):
    1. Coloque o arquivo .mp3 dentro de: assets/audio/
    2. Abra assets/js/musicas-data.js e siga o modelo comentado,
       preenchendo o campo "arquivo" com o nome exato do mp3.

  FORMA B — link do Spotify ou SoundCloud:
    1. No Spotify/SoundCloud, use "Compartilhar" > "Incorporar" e
       copie o link que aparece dentro de src="..."
    2. Cole esse link no campo "embedUrl" do mesmo arquivo.

  As instruções completas, com exemplo pronto para copiar, estão
  dentro do próprio arquivo assets/js/musicas-data.js.


--------------------------------------------------------------------
6) COMO TROCAR OU ADICIONAR FOTOS NA GALERIA
--------------------------------------------------------------------
  1. Coloque a nova foto dentro de: assets/img/
  2. Abra o arquivo galeria.html (Bloco de Notas também funciona)
  3. Copie um dos blocos que começam com <div class="gal-item" ...>
     e troque o nome do arquivo da imagem e a legenda (data-caption).


--------------------------------------------------------------------
7) SE O WHATSAPP OU INSTAGRAM MUDAR
--------------------------------------------------------------------
O número de WhatsApp e o @ do Instagram aparecem em vários lugares
(cabeçalho, rodapé, página de contato). O jeito mais simples é abrir
cada arquivo .html num editor de texto e usar "Localizar e substituir"
(Ctrl+H no Bloco de Notas) trocando o número/():

  WhatsApp atual: 5547988188148
  Instagram atual: ducarmocrauss


--------------------------------------------------------------------
ESTRUTURA DA PASTA (resumo)
--------------------------------------------------------------------
site/
  index.html         → página inicial
  sobre.html          → biografia
  aulas.html          → aulas gravadas
  musicas.html        → músicas
  galeria.html         → fotos
  contato.html        → WhatsApp e Instagram
  assets/
    css/style.css     → visual do site (cores, fontes, layout)
    js/               → comportamento do site + arquivos de conteúdo
       youtube-config.js → EDITAR para ativar a busca automática (item 4)
       aulas-data.js     → EDITAR para adicionar aulas manualmente
       musicas-data.js   → EDITAR para adicionar músicas manualmente
    img/              → fotos usadas no site
    audio/            → arquivos mp3 das músicas

Feito com carinho para a Du Carmo. Feliz aniversário! 🎶
