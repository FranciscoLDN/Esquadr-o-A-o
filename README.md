# Esquadrão Aço — JWJ Produções

Navinha vertical arcade em pixel art 16-bit, arte original desenhada em código.
Joga no celular e no PC, direto no navegador, sem baixar nada pesado (um único
`index.html`, sem imagens externas — carregamento rápido).

## Conteúdo

- **História de abertura** ao iniciar: texto amarelo subindo em perspectiva
  sobre fundo de estrelas, com botão PULAR (toque/clique/tecla pula) e opção
  HISTÓRIA na tela inicial para rever.
- **5 fases** com cenários texturizados que rolam: Floresta Verde, Deserto
  Dourado, Oceano Profundo, Cidade Destruída e Base Espacial.
- **Chefão gigante no fim de cada fase**: aviso de ALERTA com sirene e tela
  escurecendo antes da descida; nave-mãe metálica ocupando a tela, com 6
  torres giratórias destrutíveis, núcleo brilhante (ponto fraco, dano
  dobrado), barra de vida, leque de tiros, tiro radial quando enfurecido e
  reforços. Ao morrer, as torres explodem uma a uma em cadeia, com tremor
  de tela e clarão final. Cada fase tem nome e cor próprios.
- **Inimigos variados**: drones, caças que mergulham, bombardeiros, naves que
  serpenteiam, cargueiros que soltam power-up e formações em V e em círculo.
- **Nave do jogador** com rastro de propulsor e inclinação ao mover para os
  lados; **tela de fase completa** com pontos, pontos da fase, precisão dos
  tiros e recorde.
- **Power-ups**: P sobe o tiro (duplo → triplo → quádruplo → quíntuplo →
  laser), M mísseis teleguiados, S escudo, B bomba extra, ♥ vida extra.
- **Bomba limitada** que limpa os tiros inimigos e danifica tudo na tela.
- Vidas, continue pela fase liberada, recorde e progresso salvos no aparelho.
- **Tela cheia responsiva**: no retrato, sem faixas pretas nem painéis laterais;
  na paisagem, painéis finos nas bordas e o restante todo de área de jogo.
  Chefão, formações, HUD e limites acompanham a proporção da tela.
- Som sintetizado: música, tiros, explosões, alarme do chefão.
- PWA: dá para instalar na tela inicial e jogar offline depois da 1ª abertura.

## Controles

- **Tiro automático**: a nave atira sozinha o tempo todo durante o jogo, com
  ou sem dedo na tela — não há botão de atirar.
- **Celular**: arraste o dedo para mover; botão BOMBA grande no canto;
  ❚❚ pausa; DEITAR gira a tela (vertical/horizontal).
- **PC**: setas ou WASD movem, B/X bomba, P pausa.
- **Controle Bluetooth/USB**: analógico ou setas movem, B bomba, Start pausa.

## Publicar (Francisco)

1. Criar repositório novo no GitHub (sugestão: `esquadrao-aco`) e clonar no
   GitHub Desktop.
2. Copiar o **conteúdo** do pacote `jogo-navinha.zip` para dentro da pasta do
   clone.
3. Commit na `main` (sugestão: `Versao 5 tela cheia`) e **Push origin**.
4. Na Vercel, importar o repositório como projeto novo (sem build, site
   estático) e aguardar o deploy ficar Ready.
5. Abrir o link gerado, fechar e reabrir uma vez para o cache novo entrar.

Versão atual do cache: `esquadrao-aco-v5-tela-cheia` (em `sw.js`).
