# Esquadrão Aço — JWJ Produções

> Versão 41 (2026-12-28): **FASES legível + barra ESPECIAL inteira, com as músicas** (auditoria 28/12) — a v40 de músicas saiu de um ramo anterior à v38/v39 e, ao publicar, o jogo voltou a ter o FASES cinza sumindo sobre o chefão do fundo no desktop, a barra do especial fina colada na borda inferior encostando na nave e a letra menor na tela de resultado. A v41 funde tudo: pílula escura quase opaca com borda ciano e letra branca maior atrás do FASES (menu deitado e retrato), barra do especial mais alta (20 unidades) com respiro da borda, fundo quase opaco, texto sem sombra duplicada e fonte que encolhe até caber (retrato), nave parando acima da barra no centro sem perder o recuo dos cantos, letra maior do resultado (v38) de volta e as 10 músicas da v40 intactas (base64 em `musicas-b64/`, lazy load). Cache `esquadrao-aco-v41-barra-fases-musicas`. Inclui v38, v39 e v40.

> Versão 40 (2026-12-27): **10 músicas, uma por fase pelo clima** — faixas em base64 em `musicas-b64/` (lazy load, só a faixa atual baixa; fallback sintetizado se falhar), chefões com a faixa cinematic, menu/vitória/final com faixa própria. Cache `esquadrao-aco-v40-musicas-b64`.

> Versão 39 (2026-12-27): **barra ESPECIAL inteira + FASES legível** (auditoria 27/12) — a barra inferior do especial era baixa demais e o texto "⚡ ESPECIAL x2/3 — PRONTO!" ficava cortado/duplicado pela sombra; agora a barra é mais alta e o texto cabe inteiro. No menu deitado (desktop/paisagem), o rótulo FASES ganhava o fundo do chefão por cima e sumia; agora tem pílula escura atrás e letra clara. Gameplay, pixel art, save e contagens intactos. Cache `esquadrao-aco-v39-barra-especial-fases`. Inclui a v38.

> Versão 38 (2026-12-25): **letra maior na tela de resultado** — pedido do Francisco ao zerar no aparelho na noite de 24/12 (437640 pontos, recorde 1061280, 35%, AÇO-1, FÁCIL, 2 vidas): a letra do "MISSÃO CUMPRIDA!" estava bem pequena. Só essa tela muda: título, subtítulo, pontos/recorde/precisão, linha nave/dificuldade/vidas (duas linhas no retrato) e botões maiores e legíveis, painel mais alto usando o espaço livre e botões largos em duas linhas no retrato (2 + MENU); na paisagem, painel e botões mais largos. Arte, quadros do final, save e gameplay intactos. Cache `esquadrao-aco-v38-letra-maior-resultado`.

> Versão 37 (2026-12-23): **cantos livres de verdade na vertical** — correção do que o Francisco achou no aparelho ("os botões atrapalham e nao da pra recuar a nave nos cantos da tela"). Os botões de canto (BOMBA/ESPECIAL/TIRO/PAUSA) não capturam mais o toque: quem recebe é o canvas e decide pelo gesto — **toque curto sem arrastar no botão dispara; arrastar a partir do botão voa** (não gasta bomba/especial, não pausa, não trava a nave); segurar o canto recua a nave para ele. Botões menores e mais translúcidos, encostados nas bordas (retrato 46/46/48/42px; paisagem 44/44/46/40px), e só encolhem/desvanecem quando a nave realmente entra no canto deles (inclusive a pausa, que antes nunca saía da frente), voltando utilizáveis quando ela sai. Nave alcança os quatro cantos visível (asa encosta na borda sem sair da tela), recua mais fundo nos cantos inferiores do que no centro e o dedo não precisa mais colar na borda inferior. Multitouch: um dedo voando + outro tocando BOMBA/TIRO funciona; gestos 2 toques = bomba e 2 dedos = especial mantidos. 10 fases, 10 chefes, 5 naves, 6 slides do final, pixel art, pausa só Continuar/Menu e save preservados. Cache `esquadrao-aco-v37-cantos-livres-botoes`.

> Versão 36 (2026-12-23): microajustes fora dos quadros do final (os 6 quadros, textos, ordem, arte 3D, gancho e encenação aprovados não mudaram). **REVER FINAL no menu só depois de vencer a Nave-Mãe Ômega** — alcançar a fase 10 não entrega mais o final antes da hora; quem já tinha completado continua vendo o botão. A partida que venceu fica salva no aparelho (pontos, precisão da última fase, nave, dificuldade e vidas restantes): rever pelo menu mostra esse resultado real, não mais PONTOS 0 / PRECISÃO 0%; save antigo sem esse registro mostra só o recorde. A tela de resultado ganhou uma linha com nave · dificuldade · vidas restantes da partida vencedora. **Fanfarra de vitória não reinicia** nas transições vitória → quadros → resultado. **Fade de ~200ms entre os quadros** (o `endingT` já existia e não era lido), sem atrasar a navegação. 10 fases, 10 chefes, 5 naves, pixel art e save preservados. Cache `esquadrao-aco-v36-final-rever-resultado`.

> Versão 35 (2026-12-23): impacto e ritmo — tiro empurra e amassa a nave atingida (faísca na direção do tiro, anel de impacto, som proporcional; nave grande mal se mexe), clarão de boca e recuo visual leve ao atirar, explosões com onda de choque, destroços girando e cadeia atrasada ao lado (teto de partículas mantido), micro-pausa só ao destruir nave grande. Cada chefão ganhou **ataque-assinatura próprio** a cada ~7s, avisado por 0,65s de carga no núcleo (anel fechando + som): cortina do Kron, anel com brecha do Vex, torpedos do Abismo, morteiros do Juggernaut, cruz de cristal do Nivar, colunas de lava com brechas do Magmar, espiral do Venom, raios do Volt, leque da broca do Krag e três braços do Ômega — todos com brecha/velocidade para desviar. Ondas novas: pinça, cobra, diagonal e parede com brecha; ordem das ondas gira por fase e o intervalo tem ritmo (rajada/respiro). Pixel art limpa, 10 fases, 10 chefes, 5 naves, 6 slides e save preservados. Cache `esquadrao-aco-v35-impacto-chefes-ritmo`.

> Versão 34 (2026-12-23): corte do excesso para jogar direto — **modo foto removido** (pausa só Continuar/Menu, tecla O livre), botão TELA CHEIA fora das OPÇÕES (tecla F continua), **paisagem maior**: sem painéis laterais, área de jogo na largura inteira da tela deitada, chefão maior e menu deitado grande em duas colunas (título + JOGAR à esquerda; fases, botões e naves à direita). **JOGAR maior e direto para a fase 1** (a história continua no botão HISTÓRIA). OPÇÕES só com dificuldade, tela (vertical/horizontal), som e botão de atirar. Cache `esquadrao-aco-v34-paisagem-maior-sem-foto`.
>
> Versão 33 (2026-12-19): cantos livres para voar — nave vai até o fundo em qualquer canto; botões TIRO/BOMBA/ESPECIAL menores (54/52/52px), bem transparentes e somem (sem capturar o toque) quando a nave chega perto. Gestos de reserva: 2 toques rápidos = bomba, 2 dedos na tela = especial. Cache `esquadrao-aco-v33-cantos-livres`.
>
> Versão 32 (2026-12-19): botões do celular menores e mais transparentes nos cantos (TIRO 64px, BOMBA/ESPECIAL 60px no retrato), sem cobrir a nave nem o centro. Cache `esquadrao-aco-v32-botoes-menores`.

> Atualização de ícone do app: tela inicial restaurada ao visual anterior aprovado; novo ícone PWA (192/512/maskable/apple-touch) para a foto do app no celular. Cache `esquadrao-aco-v16-icone-app`.

Navinha vertical arcade em pixel art 16-bit, arte original desenhada em código.
Joga no celular e no PC, direto no navegador, sem baixar nada pesado (um único
`index.html`, sem imagens externas — carregamento rápido).

## Conteúdo

- **História de abertura** ao iniciar: texto amarelo grande subindo em
  perspectiva sobre fundo de estrelas, com tempo de sobra para ler, botão
  PULAR (toque/clique/tecla pula) e opção HISTÓRIA na tela inicial para rever.
  A história deixa claro que foi uma **invasão alienígena**: a armada
  alienígena invadiu a Terra, dez frotas alienígenas tomaram os territórios,
  os chefões são máquinas de guerra alienígenas, a Nave-Mãe Ômega comanda a
  invasão da base espacial e o piloto do Esquadrão Aço é a última defesa da
  Terra. A música da tela inicial e da abertura é tensa, de guerra iminente.
- **10 fases** todas diferentes, com cenários texturizados que rolam: Floresta
  Verde, Deserto Dourado, Oceano Profundo, Cidade Destruída, Montanhas
  Geladas, Rio de Lava, Pântano Tóxico, Céu da Tempestade, Mina Abissal e
  Base Espacial.
- **Chefão gigante no fim de cada fase**: aviso de ALERTA com sirene e tela
  escurecendo antes da descida; nave-mãe metálica ocupando a tela, com 6
  torres giratórias destrutíveis, núcleo brilhante (ponto fraco, dano
  dobrado), barra de vida, leque de tiros, tiro radial quando enfurecido e
  reforços. Ao morrer, as torres explodem uma a uma em cadeia, com tremor
  de tela e clarão final. Cada fase tem nome e cor próprios.
- **Inimigos são só naves e helicópteros**, com silhueta e comportamento
  diferentes em cada fase: drones, naves serpenteantes, caças, interceptadores
  em zigue-zague, naves-dardo kamikaze, naves circulares, naves patrulha de
  asas largas, naves furtivas que piscam, naves de assalto, naves bimotor que
  avançam em carga, bombardeiros, cargueiros de power-up, helicópteros que
  pairam, helicópteros de ataque com foguetes e helicópteros de transporte —
  além das formações em V e em círculo.
- **Nave do jogador** com rastro de propulsor e inclinação ao mover para os
  lados; **tela de fase completa** com pontos, pontos da fase, precisão dos
  tiros e recorde.
- **Power-ups**: P sobe o tiro (duplo → triplo → quádruplo → quíntuplo →
  laser), M mísseis teleguiados, S escudo, B bomba, ⚡ especial, ♥ vida extra — todos caem das naves destruídas, no mesmo sistema de queda. A ♥ é rara nas naves comuns (8% das quedas aleatórias, cerca de 0,48% por nave) e o teto é de 6 vidas no total, mostrado no HUD como ♥ N/6.
- **Bomba** que limpa os tiros inimigos e danifica tudo na tela: só pegando a cápsula B durante a fase, estoque de no máximo 3.
- **Especial ⚡ Tempestade de Aço**: estoque de até 3 cargas, cada uma da cápsula ⚡ que cai das naves destruídas (mesmo ritmo das cápsulas de tiro); botão ESPECIAL (celular), E (PC) ou Y (controle) limpa os tiros e danifica tudo. HUD mostra 💣xN e ⚡xN/3.
- **Botão OPÇÕES na tela inicial**: dentro dele ficam dificuldade FÁCIL / MÉDIO (padrão) / DIFÍCIL (salva no aparelho; muda vida/tiros/velocidade de inimigos e chefões, vidas iniciais e pontos), orientação Vertical/Horizontal, botão **⛶ TELA CHEIA** (vira **SAIR DA
  TELA CHEIA** quando já está em tela cheia) e som ligado/desligado, com botão VOLTAR. A tela inicial fica limpa, sem fileiras soltas de dificuldade/orientação.
- Vidas, continue pela fase liberada, recorde e progresso salvos no aparelho.
- **Tela cheia responsiva**: no retrato, sem faixas pretas nem painéis laterais;
  na paisagem, painéis finos nas bordas e o restante todo de área de jogo.
  Chefão, formações, HUD e limites acompanham a proporção da tela.
- Som sintetizado: música tensa na tela inicial/abertura a partir do primeiro
  toque/clique (bloqueio de autoplay do navegador); nas fases, **rock pesado**
  com guitarra distorcida simulada, baixo e bateria (bombo, caixa e chimbal),
  com riff, tom e andamento variando por fase; fanfarra de vitória em guitarra
  ao destruir o chefão. Botão SOM LIGADO/DESLIGADO dentro de OPÇÕES, com a
  preferência salva no aparelho.
- PWA: dá para instalar na tela inicial e jogar offline depois da 1ª abertura.

## Controles

- **Tiro automático**: a nave atira sozinha o tempo todo durante o jogo, com
  ou sem dedo na tela — não há botão de atirar.
- **Celular**: arraste o dedo para mover; botão BOMBA grande no canto;
  ❚❚ pausa. A escolha Vertical/Horizontal fica só dentro de OPÇÕES na tela inicial; não há DEITAR durante o jogo.
- **PC**: setas ou WASD movem, B/X bomba, E especial, P pausa,
  **F entra/sai da tela cheia** (Esc do navegador também sai).
- **Controle Bluetooth/USB**: analógico ou setas movem, B bomba, Y especial, Start pausa.

## Publicar (Francisco)

1. Criar repositório novo no GitHub (sugestão: `esquadrao-aco`) e clonar no
   GitHub Desktop.
2. Copiar o **conteúdo** do pacote `jogo-navinha.zip` para dentro da pasta do
   clone.
3. Commit na `main` (sugestão: `Versao 22 chefao resistente canhoes destrutiveis`) e **Push origin**.
4. Na Vercel, importar o repositório como projeto novo (sem build, site
   estático) e aguardar o deploy ficar Ready.
5. Abrir o link gerado, fechar e reabrir uma vez para o cache novo entrar.

Versão atual do cache: `esquadrao-aco-v41-barra-fases-musicas` (em `sw.js`).

## Versão 12 — rock pesado, chefões com formato próprio

- **Trilha refeita**: tela inicial/abertura com tema épico de marcha (power
  chords + melodia de guitarra, progressão Am–F–C–G); fases com rock pesado
  sintetizado — riff de guitarra distorcida com palm-mute, baixo, bateria
  pesada (bumbo, caixa, chimbal, viradas) e **solo de guitarra** com bend e
  vibrato nos compassos 3–4 de cada ciclo, variando por fase (tom, andamento
  e frase de solo).
- **Muito mais inimigos na tela**: ondas maiores (linha de 7, fileira de 6,
  V com 9, círculo com 10, mergulhadores dos dois lados), escolta extra e
  reposição rápida quando a tela esvazia, com teto de segurança para não
  travar o celular. Reforços do chefão agora são 4 naves.
- **Power-up de tiro mais difícil**: cápsula P rara e **2 cápsulas** para
  subir um nível de tiro; tomar dano derruba 2 níveis, zera a carga e perde
  mísseis/laser (escudo continua absorvendo sem perda).
- **10 chefões com formato próprio**, desenhados do zero por fase: fortaleza
  de cascos gêmeos, disco solar com painéis, porta-naves de convés, couraçado
  esteira, nave-cristal em losango, forja com chaminés, nave orgânica com
  tentáculos, torre de bobinas Tesla, nave-broca e nave-mãe em anel orbital —
  cada um com ataque próprio (leque, chuva solar, lançamento de caças,
  morteiros, estilhaços, bolas de lava, espiral, raios, avanço de broca e
  espiral tripla).
- **Caça do jogador redesenhado** e maior: fuselagem afilada, asas em flecha,
  canards, cockpit, entradas de ar, mísseis sob as asas, lemes e turbinas.
- **Visual arcade limpo**: sem gradiente de iluminação, sem halo/brilho
  suave, sem sombra fotográfica — detalhe vem do desenho em cores chapadas
  com contorno. A cena de vitória não tem mais a sombra escura sobre o
  destroço do chefão.

## Versão 13 — músicas diferentes por fase, ajustes de densidade e power-up

- **Uma composição de rock pesado por fase**: cada uma das 10 fases tem
  progressão harmônica, riff A/B, melodia/solo de guitarra e levada de
  bateria próprios — não é o mesmo tema só mudando o andamento. Cada
  composição tem **64 compassos por volta** (intro → verso → refrão → verso
  variado → ponte → solo → refrão → solo final, ~1min50) e nas voltas
  seguintes a ordem das seções muda, a progressão gira e os solos são
  transpostos/variados, então a música se desenvolve por vários minutos sem
  loop curto perceptível até o fim da fase e do chefão.
- **Música da tela inicial o mais imediata possível**: se o navegador já
  liberou áudio para o site (visitas anteriores/PWA instalado), ela começa
  sozinha ao abrir; senão começa no primeiro toque/clique/tecla/botão do
  controle em qualquer lugar da tela, com aviso claro. Autoplay com som sem
  nenhum gesto é proibido pelos navegadores.
- **Densidade de inimigos no meio-termo** entre a v11 e a v12: formações um
  pouco menores, teto de ~27 inimigos e reposição mais espaçada.
- **Power-up de tiro como na v11**: cápsula P frequente, **1 cápsula sobe um
  nível** e tomar dano derruba só 1 nível (mantém os mísseis).

## Versão 14 — áudio equilibrado e efeitos audíveis

- **Menos agudo**: corte de brilho na música (highshelf −10 dB acima de
  4,2 kHz), guitarra com passa-baixa em 1.750 Hz, harmônico agudo do solo
  bem mais baixo, chimbal/prato/caixa com corte de agudos e volume menor.
- **Canais separados** de música e efeitos, com compressor no mestre para
  nada estourar; explosões grandes abaixam a música por um instante
  (ducking) para aparecerem.
- **Efeitos que faltavam ou estavam enterrados sob a música**: tiro do
  jogador presente e curto, laser, tiro inimigo (naves, torres e ataques
  do chefão), impacto em nave inimiga, **chefão sendo atingido** (casco,
  torre e núcleo com som metálico próprio), explosão de nave, explosões
  em cadeia das torres e **explosão final grande do chefão** em camadas.
- Trava de repetição nos efeitos frequentes para não empilhar dezenas de
  sons iguais por segundo e virar ruído.

## Versão 16 — ícone do app

- Ícone novo do app instalado (caça/estrela arcade), tela inicial antiga
  mantida.

## Versão 17 — auditoria de bugs

- Helicóptero, transporte, gunship e bombardeiro agora descem e saem da
  tela depois de um tempo (antes ficavam pairando e atirando para sempre,
  acumulando e inundando a tela de tiros nas fases 7 e 9).
- Leque de tiros ao destruir transporte/gunship menor e mais rápido.
- COMO JOGAR corrigido: 1 cápsula P sobe o tiro (estava escrito 2).
- Tiro grande do chefão (morteiro/lava) desenhado do tamanho que acerta.
- Contador de bombas do HUD fora debaixo do botão de pausa.

## Versão 18 — continuar na mesma fase, bomba/especial de cápsula

- Morrer numa fase (ex.: fase 4) não volta mais para a fase 1: o botão do
  fim de jogo é **CONTINUAR NA FASE N** e a fase alcançada fica liberada
  para o CONTINUAR da tela inicial.
- Menos inimigos na tela: formações menores, ondas mais espaçadas, teto de
  18 simultâneos e reforços do chefão de 2 naves.
- Bomba e especial só adquiridos durante a fase, caindo das naves destruídas
  no mesmo sistema e ritmo das cápsulas de tiro (ciclo do cargueiro +
  queda aleatória), respeitando o teto de **3 bombas e 3 especiais**.
  O especial deixou de ser barra que enche e virou estoque de cargas,
  mostrado no HUD (💣xN · ⚡xN/3 e marcadores embaixo).

## Versão 19 — nave mais para trás

- A área de movimento vertical foi ampliada: no centro da tela a nave desce
  bem para trás, perto da parte inferior; perto dos cantos o limite sobe de
  forma suave para ela nunca ficar embaixo dos botões BOMBA/ESPECIAL.
- Posição inicial (e retorno após perder nave) também mais para trás.
- Vale para arrastar o dedo, teclado e controle, em retrato e paisagem.
- OPÇÕES ganhou **BOTÃO DE ATIRAR** liga/desliga (escolha salva no aparelho):
  desligado é o padrão atual (tiro automático, sem botão); ligado aparece o
  botão TIRO grande acima do BOMBA e a nave só atira segurando TIRO
  (celular), espaço (PC) ou A (controle).


## Versão 20 — combo, bônus e chefão enfurecido

- **Chefão com segunda fase**: ao cair para metade da vida, ele enfurece com
  aviso visual e sonoro, move-se mais rápido, atira com mais frequência,
  acrescenta tiros laterais ao padrão próprio e usa o tiro radial.
- **Aviso de tiro vindo**: torres do chefão e inimigos grandes acendem um
  brilho amarelo/vermelho na boca do canhão instantes antes de atirar.
- **Combo de pontos**: destruir naves/torres em sequência sem tomar dano
  aumenta o combo; o multiplicador sobe até **x5**, aparece discreto no HUD
  e zera ao tomar dano.
- **Fase bônus curta** depois das fases 3, 6 e 9: 18 segundos coletando
  estrelas de pontos e cápsulas, sem inimigos e sem morrer; ao terminar,
  segue para a próxima fase.
- **Vibração curta** no celular ao explodir nave grande/torre/chefão e ao
  tomar dano, quando o navegador suporta.
- Quantidade de inimigos, ritmo das cápsulas e dificuldade não foram
  alterados nesta versão.

## Versão 21 — estoque inicial, cápsula P garantida e armas do chefão

- Começa a partida (e o continuar) com **3 bombas e 2 especiais**; gastou, só repõe pegando cápsula durante a fase (teto 3/3). Próxima fase não presenteia bomba.
- Cápsula de tiro (P) corrigida: cargueiro já na 2ª onda e o primeiro solta P (antes o ciclo começava em B); queda aleatória de 6% com P como cápsula mais comum e garantia de no máximo 12 naves destruídas sem cápsula (a 12ª solta P).
- Cada arma/torre do chefão é destrutível individualmente, com barrinha de vida própria, fumaça e destroço queimado; arma destruída para de atirar, explode e derruba ~5,5% da vida da nave (6 armas ≈ 1/3). Sem armas, o núcleo fica exposto e toma dano triplicado. Bomba/especial também quebram as armas.

## Versão 22 — chefão resistente e canhões que quebram atirando neles

- **Bug corrigido**: o tiro do jogador era consumido ao entrar no retângulo
  do casco do chefão, dezenas de unidades antes de alcançar o canhão mirado —
  por isso nenhum canhão quebrava e o chefão morria pelo casco em ~19s.
  Agora o canhão tem prioridade: tiro na coluna de um canhão vivo passa pelo
  casco até acertá-lo (colisão pelo caminho percorrido no frame), mísseis
  miram no canhão vivo mais perto e o casco só consome tiro fora dessas colunas.
- **Resistência recalibrada**: vida do chefão 520 → 1050 na fase 1 (Médio),
  canhão 55 → 70; escala por fase mais suave nos canhões que no casco, Fácil
  um pouco mais leve e Difícil um pouco mais pesado. Núcleo toma x1,5 com as
  armas de pé e **x3 exposto**, como recompensa por desmontar o chefão.
  Bomba/especial quebram as armas sem dano dobrado no núcleo.
- Simulação com bot mirando (retrato, sem bomba/especial): canhão de baixo
  quebra em ~5s de tiro concentrado (nível 4); luta completa fase 1 Médio
  ~44s (antes ~19s, com zero canhões destruídos), Fácil ~28s, Difícil ~67s,
  fase 10 Médio com tiro 5 + mísseis ~93s.


## Versão 23 — final em quadrinhos e escolha de nave

- Ao derrotar a Nave-Mãe Ômega na fase 10, entra o **final em
  quadrinhos**: 6 desenhos grandes originais ocupando a maior parte da
  tela (explosão da nave-mãe, fuga do caça, frotas alienígenas recuando,
  amanhecer na Terra, retorno à base e o piloto humano do Esquadrão Aço
  de capacete na mão diante do céu livre), cada um com título e texto
  abaixo explicando o desfecho da invasão. Botões ANTERIOR, PRÓXIMO e
  PULAR (teclado: setas/Enter/Espaço avança, Esc pula; controle: A avança).
- Depois dos quadros, tela de **missão cumprida** com pontos, recorde e
  precisão da última fase, nave, dificuldade e vidas restantes da partida
  vencedora, com JOGAR DE NOVO, REVER FINAL e MENU. Quem já terminou o jogo
  também encontra **REVER FINAL** na tela inicial (só depois de vencer o
  Ômega; alcançar a fase 10 não basta); o término e o resultado da última
  vitória ficam salvos no aparelho.
- **Escolha de nave na tela inicial**: 5 caças com desenho próprio, nome e
  característica refletida no jogo, escolha salva no aparelho —
  **AÇO-1** equilibrada; **FALCÃO VELOZ** +18% de velocidade e especial um
  pouco menor; **TITÃ BLINDADO** começa com escudo x2 e é mais lento;
  **VÍBORA DE FOGO** com cadência de tiro 22% maior; **ESTRELA
  TEMPESTADE** começa com 3 especiais e especial com dano +35%. Todas
  começam com 3 bombas e seguem o mesmo ritmo de cápsulas.

## Versão 24 — gancho no final

- O último quadro do final aprovado ganhou o fecho misterioso
  **“Mas... realmente estamos seguros?”**, em destaque abaixo do texto,
  com um sinal distante e discreto no céu — margem para um próximo jogo,
  sem alterar a arte, as 5 naves nem o restante da aventura.

## Versão 25 — final em arte 3D renderizada

- Os 6 quadros finais foram refeitos em **arte 3D/renderizada
  cinematográfica** (estilo pôster): nave-mãe explodindo sobre a Terra,
  fuga do caça entre destroços, frotas recuando acima do planeta,
  amanhecer sobre a cidade, pouso na base com multidão e o piloto de
  jaqueta vermelha, capacete na mão, punho erguido — com o disco
  distante no céu do gancho **“Mas... realmente estamos seguros?”**.
- Textos, títulos, tamanhos de letra, botões e navegação dos quadros
  **exatamente os mesmos** da v24; as 5 naves escolhíveis e todo o jogo
  seguem intactos.
- As imagens são próprias do pacote (`final/final-1.webp` …
  `final-6.webp`, 960×720, ~596 KB no total), pré-carregadas e guardadas
  pelo service worker (cache `esquadrao-aco-v25-final-3d`): o final
  funciona offline/PWA. Recorte com ponto focal por quadro para o
  caça/piloto (e o disco do gancho) ficarem visíveis em retrato e
  paisagem; se uma imagem falhar, volta o desenho anterior.

## Versão 26 — profundidade no cenário abaixo da nave

- **Parallax em camadas**: terreno temático rolando devagar, camada
  intermediária com desenhos grandes do tema de cada fase (copas da
  floresta, cristas de duna, ondas do oceano, telhados da cidade,
  cristas de neve, basalto/lava, poças tóxicas, nuvens de tempestade,
  estratos/cristais da mina e painéis da base espacial) rolando ~35%
  mais rápido, e nuvens/névoa/fumaça chapadas passando rápido entre o
  chão e as naves (na base espacial, estrelas rápidas).
- **Sombras projetadas chapadas** (sem borrão): nave do jogador,
  inimigos e chefão projetam sombra simples deslocada no cenário,
  dando sensação de altura; véu de altitude leve separa o chão dos
  tiros e inimigos, que continuam bem visíveis.
- Gameplay, cápsulas, chefões, 5 naves e final 3D intactos.
  Service worker `esquadrao-aco-v26-profundidade-cenario`.

## Versão 27 — cápsula de vida ao destruir inimigos

- Destruir naves comuns também pode liberar a cápsula **♥ de vida extra**,
  no mesmo sistema de queda das cápsulas P/B/⚡: ela entra na distribuição
  das quedas aleatórias de 6% com fatia rara de 8% (cerca de 0,48% por
  nave comum destruída), sem aumentar a frequência geral de cápsulas.
- O cargueiro continua podendo soltar ♥ no ciclo dele; no teto, a queda
  vira escudo para não desperdiçar cápsula.
- Teto de **6 vidas no total** (nave atual + 5 de reserva). HUD mostra os
  ícones das naves e **♥ N/6**; coletar no teto avisa “VIDAS CHEIAS (6/6)”.
- Estoque de bombas/especiais, cápsulas P/B/⚡, chefões, profundidade do
  cenário e final 3D intactos.
  Service worker `esquadrao-aco-v27-capsula-vida`.

## Versão 28 — tela cheia no PC

- Botão **⛶ TELA CHEIA** em OPÇÕES > TELA (abaixo de Vertical/Horizontal);
  em tela cheia o rótulo vira **⛶ SAIR DA TELA CHEIA**. Não trava a
  orientação — é só a tela cheia do navegador.
- Tecla **F** entra/sai da tela cheia em qualquer tela (menu, opções ou
  durante a partida), sem conflito com os controles existentes
  (WASD/setas, B/X, E, P); Ctrl+F continua sendo do navegador e segurar
  o F não alterna repetido. Esc também sai, como em qualquer site.
- Ao entrar/sair o layout é recalculado; botões do celular, HUD e demais
  opções intactos. No COMO JOGAR (PC) e na tela de pausa consta o F.
- Profundidade do cenário, final 3D com gancho, 5 naves e cápsulas
  (incl. a ♥ de vida da v27) intactos.
  Service worker `esquadrao-aco-v28-tela-cheia`.

## Versão 29 — pausa com foto e menu (igual à Luma)

- A pausa agora tem painel com **▶ CONTINUAR**, **📸 MODO FOTO** e
  **🏠 MENU**, igual às opções da pausa da Luma.
- **Modo foto**: salva a imagem da partida em PNG (`esquadrao-aco-foto.png`)
  ou abre o compartilhar do aparelho quando ele suporta compartilhar
  arquivo. A foto sai limpa, sem painel de pausa, HUD nem botões de
  toque, com flash e aviso “📸 Foto salva!” na pausa. Tirar a foto não
  despausa nem altera a partida. Tecla **O** também tira foto (igual à
  Luma), durante o jogo ou na pausa.
- **Menu**: volta à tela inicial preservando o progresso já salvo —
  fase liberada (botão CONTINUAR · FASE N) e recorde, que é atualizado
  se os pontos da partida forem maiores.
- COMO JOGAR ganhou a linha da pausa. Profundidade do cenário, final
  3D com gancho, 5 naves, cápsulas (incl. a ♥) e tela cheia intactos.
  Service worker `esquadrao-aco-v29-pausa-foto-menu`.

## Versão 30 — chefões realmente diferentes e controle na pausa/menus

- **Cada chefão tem tamanho e formato próprios**: Kron largo e baixo de cascos
  gêmeos; Vex disco solar achatado; Abismo porta-naves alto e estreito com
  núcleo na torre; Juggernaut bloco blindado de núcleo baixo; Nivar cristal
  alto em losango; Magmar forja com núcleo-fornalha alto; Venom hidra larga de
  núcleo-boca baixo; Volt torre alta com núcleo no topo; Krag broca alta;
  Ômega anel orbital enorme.
- **Canhões em lugares e quantidades diferentes** (5 a 8 armas por chefão) e
  de tipos diferentes — simples, duplo, pesado, rápido, leque e raio — cada
  um com desenho, resistência, cadência e padrão de tiro próprios. Destruir
  as armas continua derrubando cerca de 1/3 da vida no total e expondo o
  núcleo (dano x3); a segunda fase enfurecida foi mantida.
- **Movimento e ataque principal próprios**: varredura dos cascos gêmeos,
  pairar solar com chuva em colunas, avanço do porta-naves lançando caças,
  deslocamento de esteira com morteiros, círculo do cristal, balanço da
  forja com lava das chaminés, balanço da hidra em espiral, disparada do
  Volt com raios das bobinas, investida da broca e órbita do anel Ômega.
- **Controle corrigido na pausa e nos menus**: antes o gamepad só era lido
  com o jogo rodando, então pausar pelo Start prendia o jogador. Agora o
  controle é lido em todas as telas — analógico ou setas navegam com foco
  amarelo visível, **A confirma, B volta/despausa e Start pausa/despausa** —
  na pausa, tela inicial (incl. fases e escolha de nave), OPÇÕES, COMO
  JOGAR, fase completa, fim de jogo e final.
  Service worker `esquadrao-aco-v30-chefes-diferentes-controle`.
