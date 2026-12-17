# JapaTattoo — Etapa 01 (adaptação do projeto base)

Site estático (HTML + CSS + JS puro). Abra `index.html` ou publique a pasta. Base: projeto da Kemlin Leticia Tattoo, com estrutura, animações, efeitos, cursor, simulador 3D e responsividade preservados.

## Dados do JapaTattoo
- Nome: JapaTattoo (só o nome escrito como assinatura; não há logotipo).
- Endereço: Rua Xavier da Silva, nº 1619, Sala 11, Centro, Campo Largo – PR (estúdio, contato, rodapé; link para o Google Maps).
- WhatsApp: +55 41 99861-2706 → `https://wa.me/5541998612706` (`CONFIG.whatsapp` em `js/main.js`; todos os botões usam esse número com mensagem pronta).

## O que mudou
- Textos, títulos e chamadas reescritos para o Japa. O lema da Kemlin foi removido; nada sobre experiência, horários, serviços ou especialidades foi inventado.
- Paleta: todo rosa/carmim virou cinza-prateado (variáveis `--magenta` e `--magenta-soft` em `css/styles.css`; brilhos e gradientes em rgba também); fundo preto, vinho e osso mantidos.
- Hero: mesma animação do nome (nome partido, parallax, cortina). O fundo é o vídeo enviado pelo Japa, sem edição de conteúdo: só convertido para web (H.264 e WebM, 1280×720, 24 fps, sem áudio; `assets/video/hero.mp4`, `hero.webm`, `hero-mobile.mp4`; poster = primeiro quadro). Ocupa toda a hero, com autoplay, loop e mudo. O enquadramento deixa de fora a faixa inferior (~9%), onde fica a marca d'água do gerador; no celular em pé o vídeo ocupa a faixa superior e dissolve no preto sob o texto. Nos últimos 0,7 s ele se dissolve sobre o poster para o loop não dar "pulo" (`js/main.js`; CSS no fim de `css/japatattoo.css`). Para trocar o vídeo, substitua esses arquivos mantendo os nomes.
- Removidos: logo, favicon, retrato, 10 fotos de trabalhos, 4 fotos do estúdio da Kemlin, Instagram dela e a lista de estilos dela. O simulador perdeu o desenho "Logo Kemlin" e foi recompilado (`sh build.sh`).
- Nova camada `css/japatattoo.css` (assinatura, espaços de foto, endereço).

## Portfólio (Etapa 02)
- 11 fotografias reais da colagem enviada pelo Japa, recortadas sem edição em `assets/portfolio/trabalho-01.jpg` … `trabalho-11.jpg`, cada uma usada uma única vez. Cada moldura segue a proporção da foto; formatos variados (retângulos, arcos, círculo), contorno deslocado, lupa, lightbox e paralaxe preservados. A 11ª peça (costas inteiras) fecha a galeria.
- Legendas (título e parte do corpo) descrevem só o que aparece na foto; não indicam estilo nem técnica. Edite em `index.html` (`.gx__t` e `.gx__m`).
- A foto circular da colagem (tatuador trabalhando) não é um trabalho e não foi usada; pode ir para `assets/about/japa.jpg`.
- A seção "O Estúdio" (parede de fotos do ambiente) foi removida junto com os links do menu e do rodapé, pois não há fotos do ambiente. O endereço segue em Orçamento e no rodapé.
- Retrato do tatuador: `assets/about/japa.jpg` (ainda pendente).

## Pendências (dependem de informação do Japa)
- Retrato do Japa (`assets/about/japa.jpg`).
- Instagram (`CONFIG.instagram`; hoje vazio e sem links).
- Texto de apresentação pessoal (`<p class="sobre__bio">` em Sobre).
- Estilos/especialidades: a seção `#estilos` está oculta (`hidden`) com instruções no `index.html`.
- Depoimentos reais (`CONFIG.depoimentos`); a seção continua oculta enquanto vazia.
- Favicon provisório: letra "J" em `assets/favicon.svg`. Troque se quiser outro.
- Desenhos de exemplo do simulador (leão, lótus, mandala, dália, fechamento de braço) vieram do projeto base; troque por desenhos do Japa quando houver (`assets/tattoos/`, `src/simulator.js`).
- Texto do guia de medidas (`assets/medidas.png`) herdado, sem marca.
- Com as fontes do Google bloqueadas, o navegador usa fonte serifada padrão no lugar da Bodoni Moda.

---
# Histórico técnico herdado do projeto base
## Etapa 04 — Animações e experiência visual
Camada de movimento em arquivos novos, sem alterar estrutura, textos, imagens ou funções:
- `css/motion.css` e `js/motion.js` (linkados no `index.html`). Sem bibliotecas e sem ScrollTrigger.
- **Revelação no scroll**: um único IntersectionObserver; só `opacity`/`translate`/`scale`. Ao terminar, o elemento volta ao CSS original.
- **Profundidade**: parallax leve no hero (vídeo + conteúdo), nas fotos do portfólio (colunas em velocidades próximas) e na foto do Japa; no desktop, o hero e o halo do simulador respondem ao mouse. Um único rAF por scroll, só nos itens visíveis.
- **Portfólio**: inclinação de até 2,5°, luz que segue o mouse, véu bordô e recuo das fotos vizinhas.
- **Decorativos** (só rodam com a seção na tela): brilhos de fundo à deriva, halo que respira, aspas e pontos da lista pulsando.
- **Botões e links**: brilho no botão sólido, preenchimento bordô no fantasma, efeito magnético sutil, traço sob os contatos.
- **Cursor de máquina de tatuagem** (só mouse): ponta no ponteiro, balanço suave; no clique a agulha vibra, a máquina percorre ~34px e deixa um traço bordô que some em ~3 s. Em links/botões aparece um anel e a máquina se endireita; em campos de texto volta o cursor nativo; em itens desativados fica translúcida.
- **Celular/tablet**: sem cursor customizado e sem efeitos de mouse; toque normal. Parallax reduzido a 40%.
- `prefers-reduced-motion`: sem revelações, parallax ou animações; o cursor segue sem atraso e o traço aparece sem desenho.
- Se o JS falhar, o site aparece normalmente (nada fica escondido).

---

## Etapa 05 — Sobre, Estilos, Depoimentos e Orçamento
Arquivos novos: `css/sections.css` e `js/sections.js` (linkados no `index.html`). Hero, portfólio, simulador, formulário e animações da Etapa 04 foram mantidos.
- **Sobre**: arco da foto com estado de espera (logo), "Japa" em contorno ao fundo e lead em serifa grande. Nenhum dado biográfico foi criado. A foto carrega sozinha ao salvar `assets/about/kemlin.jpg`.
- **Estilos**: 5 estilos (antes 6; "Datas e homenagens" foi absorvido por "Fine line e delicados"). Cada um troca a composição de fotos reais do portfólio ao passar o mouse, tocar ou focar. Em celular o palco fica fixo sob o menu. O botão "Quero uma tattoo neste estilo" leva uma mensagem com o estilo escolhido.
- **Depoimentos**: sem textos fictícios. Vazio mostra um estado de espera; preenchendo `CONFIG.depoimentos` (`texto`, `nome`, opcionais `cidade` e `nota` de 1 a 5) as citações aparecem sozinhas.
- **Orçamento**: canais (WhatsApp e direct) logo após o título, depois o que enviar, o formulário e o guia de medidas. O bloco de contato antigo foi unificado aos canais.
- **WhatsApp**: defina `CONFIG.whatsapp` (ex.: `"5541999999999"`) em `js/main.js`. Com número, todas as chamadas abrem `wa.me` com mensagem pronta. Sem número, o painel mostra "Número em breve" e as demais chamadas copiam a mensagem e abrem o direct do Instagram.

---

## Etapa 06 — Responsividade e acabamento
- **Responsividade**: a página rolava até 14% além da largura em todas as telas (brilhos de fundo); corrigido com `overflow-x:clip`. Portfólio e Estilos mantêm a composição larga em tablets (breakpoint em 640px). Hero com ajustes para celular pequeno (320×568) e celular deitado (usa a composição larga do vídeo). Guia de medidas e anel 3D limitados em tablet/celular.
- **Menu mobile**: com a página rolada, o painel ficava preso a 76px de altura (desfoque da barra + `fill-mode` da animação de entrada). Corrigido; em celular deitado o painel rola.
- **Desempenho**: `logo-240.webp` (22 KB) no lugar do PNG de 484 KB nas miniaturas; fonte Bodoni limitada aos pesos usados; vídeo só começa a baixar depois da página carregada (`preload="metadata"`); posters pré-carregados; sem grão em tela cheia nem brilhos animados em telas de toque.
- **Console**: a busca pela foto do Japa tentava 4 extensões (4 erros 404). Agora só `assets/about/kemlin.jpg` (1 erro 404 até a foto ser adicionada).
- **Toque**: links do menu e do rodapé com área mínima de ~44px.

---

## Etapa 08 — Estúdio, Residentes, Protocolo e Simulador 3D
- **O Estúdio** (`#estudio`): parede de fotos em perspectiva (inclina com o mouse, profundidade no scroll, foto sobe e acende no hover, clique abre ampliada). Usa fotos reais do portfólio e 4 quadros marcados "Foto do estúdio": salve `assets/studio/estudio-01.jpg` a `estudio-04.jpg` (precisa ser `.jpg`) e entram sozinhos.
- **Residentes** (`#residentes`): 4 cartões vazios. Fotos em `assets/residentes/artista-01.jpg` a `04.jpg`; nome e texto se editam direto no `index.html` (`<h3>` e `<p>` de cada `.res`). Para ter mais/menos cartões, duplique ou apague um `<article class="res">`.
- **Protocolo** (`#protocolo`): os 3 passos do orçamento (antes na seção Orçamento) em composição circular com linhas que se desenham, anéis girando e passo ativo que alterna sozinho (hover/clique/teclado assumem).
- **Simulador 3D** (`#simulador`): modelos feminino/masculino procedurais, giro 360° (arrastar, botões ↶ ↷, giro automático), zoom (roda, +/−, 15 regiões do corpo), tom de pele, várias tatuagens (tamanho, rotação, opacidade, espelhar, mover clicando no corpo), upload de desenho (PNG/JPG; a opção "converter em tinta preta" remove fundo claro) e download da imagem. Desenhos de exemplo: logo e 3 formas simples (substitua por desenhos reais do Japa quando quiser).
- **Código do simulador**: `src/simulator.js` (three.js). Já vem compilado em `js/simulator.bundle.js` (funciona abrindo o `index.html`, sem servidor). Para recompilar: `npm i three esbuild` e `npx esbuild src/simulator.js --bundle --minify --format=iife --loader:.webp=dataurl --outfile=js/simulator.bundle.js`.

---

## Etapa 09 — correções de qualidade
- **Modelos 3D**: corpos humanos feminino e masculino gerados a partir da base anatômica do MakeHuman (licença CC0, uso livre), com proporções reais (1,59 m e 1,73 m), rosto, olhos, cabelo curto e roupa de banho. Dados em `src/bodies.js`; código em `src/simulator.js`.
- **Simulador**: 3 passos (desenho → toque no corpo → ajuste). Tocar no corpo coloca a tatuagem, arrastar a tatuagem move, arrastar fora do desenho gira o modelo. Zoom: botões + e − (no computador, Ctrl + roda do mouse; assim a roda continua rolando a página).
- **Cursor**: `js/cursor.js`. Segue o mouse sem atraso, com a ponta da máquina no ponteiro; o clique mostra só um pequeno ponto que se expande (sem rastro).
- **Hero**: rolagem com inércia (nomes se afastam, vídeo escurece e a seção seguinte sobe como cortina). Em `js/etapa09.js` e `css/etapa09.css`.
- **Composições**: Sobre, Estilos e Orçamento ganharam layouts e entradas próprias. A seção Depoimentos fica oculta enquanto não houver depoimentos reais.
- **Espaços sem foto**: ficam vazios, sem texto. Residentes: nome e especialidade só aparecem quando preenchidos nos `<h3>` e `<p>`.

---

## Etapa 10 — Simulador redesenhado do zero
Nova composição (substitui a interface das etapas 08 e 09; o resto do site não mudou).
- **Palco**: estúdio claro e quente, modelo grande no centro com luz de softbox, contraluz e sombra de contato. Sem fundo vinho, sem painel lateral.
- **Controles mínimos**: faixa de desenhos embaixo; modelo (feminino/masculino) e tom de pele no topo; girar/aproximar à direita. Ao tocar numa tatuagem aparece uma barra discreta no topo (tamanho, girar, espelhar, ver de perto, adicionar outra, remover). Pontos-guia no corpo mostram onde aplicar e somem depois da primeira tatuagem.
- **Como usar**: tocar no corpo (ou num ponto-guia) aplica; arrastar a tatuagem move; arrastar fora gira o modelo; tocar no fundo solta a seleção. Aproximar no computador: botões + e −, ou Ctrl + roda.
- **Tatuagem aplicada ao corpo**: o desenho é projetado em volta do braço, perna ou tronco (comprimento de arco, seguindo a superfície) e entra na pele por multiplicação, então escurece conforme o tom de pele e a luz. Ao trocar de modelo, cada tatuagem vai para o mesmo ponto anatômico.
- **Modelos**: mesma base MakeHuman (CC0), agora com braços mais junto ao corpo, olhos fechados (aparência serena, sem olhar artificial), sobrancelhas, lábios, cabelo (coque no feminino, curto no masculino), roupa com tecido e costuras, pele com variação e translucidez simulada.
- **Desenhos**: Logo, Ramo, Lua, Sol, Ondas, Flor e Constelação, em traço fino. "Meu desenho" aceita PNG/JPG.
- **Código**: `src/simulator.js`, `css/simulador.css`. Para recompilar: `npm i three esbuild` e `sh build.sh`. O resultado já está em `js/simulator.bundle.js`.

## Etapa 11 — Fotos reais integradas
- **Estúdio**: `assets/studio/estudio-01.jpg` a `04.jpg`, recortadas da colagem enviada (sem edição de conteúdo): sala de atendimento, recepção, sala com espelho e fachada. O recorte também deixa de fora a marca "Dola AI" do canto das imagens. Entram nos quadros da parede em perspectiva, com as mesmas animações.
- **Sobre**: `assets/about/kemlin.jpg`, único retrato do Japa que veio na colagem (é uma ilustração, não uma foto). Se enviar fotos dela, é só trocar esse arquivo.
- **Residentes** continuam vazios: são outros artistas, não o Japa.

---

## Etapa 12 — Qualidade das imagens, "A artista por trás da tinta" e galeria editorial
Camada nova em `css/etapa12.css` e `js/etapa12.js` (linkados por último no `index.html`). Identidade, cores, fontes, Hero, Estúdio, Estilos, Simulador e Orçamento foram mantidos.
- **Imagens**: a colagem original não veio no pacote, então a base são os recortes já existentes (390–610 px). Todos foram reprocessados com o upscaler de IA Real-ESRGAN (`realesr-general-x4v3`), misturado 72% com um upscale Lanczos para manter a textura natural da pele, e salvos em ~2,5× (fotos de trabalho e estúdio) e 3× (retrato). Nada foi esticado, não há filtros de cor. Fotos: `assets/portfolio/`, `assets/studio/`, `assets/about/`.
- **Hero**: o vídeo foi refeito quadro a quadro com o mesmo método, em 1920×972 (desktop) e 960×972 (celular), e os posters acompanham. Mesmos nomes de arquivo (`hero.mp4`, `hero.webm`, `hero-mobile.mp4`, `poster*.jpg`). A resolução real do vídeo continua limitada pelo arquivo de origem (1280×648); com um original em resolução maior, a qualidade sobe ainda mais: basta trocar os arquivos.
- **A artista por trás da tinta** (`#artista`, antes "Residentes"): o nome e os 4 cartões vazios saíram; o menu e o rodapé mostram "A artista". Arco com o retrato, selo giratório com a logo, fumaça de tinta ao fundo (`assets/artista/tinta.webp`, recorte do próprio vídeo), texto, especialidades e chamadas. O texto usa só o que o site já dizia, sem dados biográficos inventados. A foto é `assets/about/kemlin.jpg`, único retrato do Japa no material: é uma ilustração. Para usar uma foto real, troque o `src` em `index.html` (seção `#artista`).
- **Galeria** (`#portfolio`): a fila horizontal foi substituída por uma composição editorial em 3 capítulos. Formatos, tamanhos e posições variados (retângulo, arco, círculo), contorno deslocado, legenda com estilo e local, revelação em cortina, paralaxe leve, lupa que mostra o detalhe real da tatuagem ao passar o mouse e lightbox com setas, teclado (← → Esc) e deslize no celular. Respeita `prefers-reduced-motion`.

---

## Etapa 13 — Simulador: enquadramento automático por região
Só mudaram `src/simulator.js` (recompilado em `js/simulator.bundle.js`), `index.html` (painel da tatuagem) e `css/simulador.css`.
- **Botão "Enquadrar"**: ajusta tamanho, rotação e posição da tatuagem selecionada à região do corpo em que ela está. Cada região tem a sua regra: ombro, braço, antebraço, coxa, perna, panturrilha, peito, barriga, costas, lombar, costela, pescoço e nuca. Os pontos-guia do corpo já aplicam a tatuagem enquadrada; ao tocar direto no corpo ela entra no ponto tocado (10 cm) e o botão encaixa depois.
- **Proporção preservada**: o desenho nunca é esticado. O enquadramento só escolhe o maior tamanho que cabe na região e, em membros, deita o desenho ao longo do braço/perna quando ele é mais largo que alto ("fechamentos" acompanham o comprimento).
- **Segue o corpo**: o desenho é desenrolado pelo comprimento real da pele em cada altura (perfil de cada parte do corpo), não mais num cilindro perfeito. Tronco achatado, braço afunilado e panturrilha deixam de deformar. Cada trecho respeita os limites da parte do corpo e da roupa (a faixa visível do peito/costas no feminino é menor porque o top cobre o resto; use Barriga/Lombar para peças maiores).
- **Câmera parada**: aplicar ou enquadrar não dá zoom nem move a câmera. Se a tatuagem cair do lado oculto, um aviso diz para girar o modelo. "Ver de perto" continua disponível, só por clique.
- **Ajustes manuais**: Tamanho (3–60 cm), **Rotação** (slider de -180° a 180°, substitui os botões de 15°), espelhar e arrastar. Ao arrastar, a tatuagem mantém o ponto onde foi pega (antes o centro pulava para o dedo/mouse). Enquadrar pode ser usado de novo depois de qualquer ajuste.
- **Novas zonas**: Pescoço, Lombar e Panturrilha; nomes concordam em gênero (coxa esquerda, perna esquerda…).
- **Painel**: no computador fica à esquerda (não cobre o corpo); no celular, sobre a faixa de desenhos.
- Para recompilar: `npm i three esbuild` e `sh build.sh`.


---

## Etapa 14 — Fechamento de braço (desenho "Fechamento de braço")
- Novo desenho na faixa do simulador, a partir da referência enviada: fundo removido (sobram só a arte e suas sombras, em `assets/tattoos/fechamento-braco.webp`; silhueta por linha em `src/fechamento-braco.json`).
- Aplicação: escolha o desenho e toque no braço, antebraço ou ombro (ou use os pontos-guia). Ele cobre o braço todo, do ombro ao pulso, como uma peça só que dobra no cotovelo.
- A arte é desenrolada pelo comprimento real da pele, na mesma escala nos dois sentidos (com leve alargamento horizontal para cobrir mais do braço). O que passa da borda da arte é refletido nela: ao girar o modelo não há corte, emenda nem pele sem tinta.
- Ajustes: Tamanho (comprimento), Rotação (gira a arte em volta do braço), arrastar (gira e sobe/desce), espelhar e Enquadrar (volta ao braço inteiro, de frente).
- Só funciona no braço; em outra região avisa para tocar no braço.

## Etapa 15: aplicação por região (braço, costas, peito, coxa, panturrilha)

**Por que a aplicação estava errada.** A malha do corpo não tem UV; os anéis de vértices dos membros ficam a 3–5 cm; a "região" de cada vértice era a cápsula mais próxima com raios fixos (o pescoço ficava com 4.416 de 13.380 vértices, a coxa com 349); os contornos por fatia misturavam tronco e braço; o decalque era feito de triângulos inteiros com UV interpolado (bordas serrilhadas) e uma só função `fit()` deitava a arte a −90° no peito e nas costas, reaproveitando a lógica do braço.

**Como é agora** (`src/tattoo/`): cada região é um sistema independente, com área anatômica, grade UV própria sobre a pele, capacidade e âncora próprias.
- `limb.js`: fatias da malha real perpendiculares ao eixo do membro, raios a partir do centro de cada fatia (96 ângulos), tabela de comprimento de arco. Usado por coxa, panturrilha e braço.
- Braço: cadeia braço + antebraço com mistura no cotovelo (planos de corte, `localClippingEnabled`).
- `torso.js`: mapas de profundidade frente/costas; U = arco a partir da linha média, V = arco vertical. Peito e costas têm janelas próprias (com o top do modelo feminino considerado).
- `patch.js`: mover/girar/espelhar/redimensionar recalcula só UV e índices; nunca estica a arte (modo "painel" ou "envolver").
- Compatibilidade: arte feita para uma região só entra nela; para outras regiões permitidas, abaixo de 92% do tamanho ideal avisa e abaixo de 60% bloqueia.

Zonas antigas sem sistema próprio (barriga, lombar, costela, pescoço, nuca) foram retiradas; podem voltar seguindo o mesmo padrão.
As artes de referência vêm de recortes de baixa resolução (~200 px); a nitidez é limitada por isso.

---

## Etapa 16 — correção das roupas e dos modelos 3D
Só o visual dos modelos; interface e sistema de tatuagens intactos.
- **Masculino**: calção folgado (barra mais baixa, com leve caimento) no lugar da cueca justa. O ponto-guia da coxa masculina fica abaixo da barra.
- **Feminino**: top esportivo com alças e short de corte uniforme (antes: faixa sem alças e calcinha com corte diferente na frente e atrás).
- **Pele feminina**: removidas as manchas rosadas e a variação de tom em grandes áreas.
- **Mãos**: o polegar e os dedos rasgavam ao posar o braço; agora a mão gira inteira.
- Arquivos: `src/simulator.js`, `src/tattoo/pose.js`, `src/tattoo/regions.js` (só o ponto-guia da coxa masculina); recompilado em `js/simulator.bundle.js`.

---

## Etapa 17 — tatuagem da panturrilha
- A área da panturrilha agora vai de logo abaixo do joelho até perto do tornozelo (antes parava ~8 cm acima do tornozelo e ~5 cm antes do joelho). Ajuste em `src/tattoo/regions.js` (janela da região `panturrilha`).
- "Mandala de perna" e "Enquadrar" preenchem essa área inteira: ~29 cm no feminino e ~35 cm no masculino (antes 24 e ~30 cm). A proporção da arte é mantida e ela acompanha a curvatura da perna.
- Braços, coxa, peito, costas e interface não foram alterados. Recompilado em `js/simulator.bundle.js`.

---

## Etapa 18 — tatuagem nas costas
- **Costas inteiras**: o desenho agora é dimensionado pela largura das costas na altura dos ombros e escápulas (e não pela mediana da janela, puxada para baixo pela cintura). O "Leão geométrico" vai dos ombros à cintura e de um flanco ao outro: ~33×40 cm no feminino e ~39×48 cm no masculino (antes 22×27 e ~30×37 cm). A proporção da arte é mantida; a arte já afunila como as costas.
- **Região própria**: a grade das costas (`src/tattoo/torso.js`) agora aceita as costas até a raiz do braço (corte por pixel, borda suave) e não exige mais que exista frente atrás do ponto. A frente (peito) continua como antes. Nada do enquadramento dos braços foi usado ou alterado.
- **Roupa**: nas costas o top feminino é só uma faixa fina e as alças não descem, deixando a arte à mostra. A arte também deixou de aparecer por cima do tecido (top, calção, short): onde há roupa, ela fica escondida. Braços ficam de fora dessa regra.
- Arquivos: `src/tattoo/torso.js`, `src/tattoo/regions.js`, `src/tattoo/patch.js`, `src/simulator.js`; recompilado em `js/simulator.bundle.js`.

---

## Etapa 19 — costas maiores: do ombro à cintura, sem vazios
- **Janela das costas maior** (`src/tattoo/regions.js`, `BACK_WIN_F` / `BACK_WIN_M`): sobe até a raiz do pescoço/ombros e desce até a cintura, rente ao short. O "Enquadrar" agora usa essa janela: Leão geométrico ~50×34 cm no feminino (antes 40×33) e ~53×43 cm no masculino (antes 48×39).
- **Arte estendida** (`assets/tattoos/costas-leao.webp` feminina, `costas-leao-m.webp` masculina): as quinas brancas dos ombros foram preenchidas com o mesmo padrão geométrico; o topo completa o medalhão central e a base continua os losangos e os padrões laterais. A versão feminina é mais alta (as costas femininas têm mais altura útil); a masculina é quase a original. Nada foi esticado: a proporção de cada arte é mantida.
- **Uma arte por corpo** (`src/simulator.js`): entradas com `urlM` ganham `byBody`; `useBodyArt()` troca a imagem ao mudar o corpo.
- **Borda suave** (`src/tattoo/patch.js`, `src/simulator.js`): a grade do tronco terminava em degraus de célula (serrilhado nos ombros e flancos). Cada vértice agora tem `aEdge` e a tinta esmaece nas últimas 3 células (≈1 cm). Vale para todas as regiões de tronco (costas e peito); braço e membros não mudam.
- Recompilado em `js/simulator.bundle.js` (`sh build.sh`, three r187).

---

## Etapa 20 — peito: o desenho preenche o peitoral de um lado ao outro
Só o peito mudou; costas, braços, coxa e panturrilha estão idênticos (conferido por comparação de imagem).
- **Arte sem vazios**: o "Lótus de peito" original era um recorte irregular (quinas brancas no alto e nos cantos) e por isso parecia solto sobre a pele. Agora há uma arte retangular por corpo, `assets/tattoos/peito-lotus.webp` (feminina) e `peito-lotus-m.webp` (masculina). O lótus e as mandalas laterais são os da arte original; as áreas que estavam vazias foram preenchidas com fundo escuro e a treliça "flor da vida" que a própria arte já tem na base. A sombra clara do recorte foi removida.
- **Janela do peito** (`src/tattoo/regions.js`, `CHEST_WIN_F` / `CHEST_WIN_M`): da base da clavícula (logo antes de a pele abrir para o ombro) até a base do peitoral. No feminino a janela é .688–.805 da altura; no masculino, .645–.795.
- **Cobertura total** (`src/tattoo/regions.js`, `src/simulator.js`): a região do peito agora usa a regra "cobrir". A altura da arte é a da janela, e a largura é a das linhas mais largas do peitoral. O que passa do tronco é cortado pela grade da pele, não esticado. A proporção da arte nunca muda. O excesso de altura, se houver, desce (no feminino fica sob o top), e a borda de cima fica na clavícula.
- **Borda**: a tinta esmaece em ~1,8 cm nas laterais (antes ~1 cm), só no peito (`edgeCells` em `regions.js` e `patch.js`).
- **Uma arte por corpo**: usa o mesmo mecanismo das costas (`urlM` / `byBody`).
- Recompilado em `js/simulator.bundle.js` (`sh build.sh`, three r187).

---

## Etapa 21 — movimento e interatividade
Camada nova (`css/etapa21.css` + `js/etapa21.js`), só acrescenta: a hero (vídeo incluso), o simulador e as etapas anteriores não foram alterados.
- **Títulos** (Sobre, Portfólio, O tatuador, Simulador, Orçamento, Protocolo): cada linha sobe de dentro de uma máscara.
- **Manifesto**: as palavras acendem conforme a rolagem e as linhas do cartão se desenham.
- **Seções**: divisória fina que se desenha no topo de cada uma, barra de progresso da página, menu com a seção ativa, paralaxe leve no "Japa" gigante, na tinta da artista e na figura de medidas, entrada em cascata no formulário e no fim da galeria.
- **Galeria**: peças entram por direções alternadas; cada uma acompanha a rolagem em velocidade levemente diferente; a foto desliza dentro da moldura conforme o mouse; deriva lenta de repouso (só na faixa central da tela e pausada durante a rolagem); brilho de luz no hover; legenda em cascata. No celular (sem hover), a peça no centro da tela recebe o destaque.
- **Retratos** (Sobre e A artista): mesmo brilho e deslocamento quando a foto for enviada.
- **Desempenho/acessibilidade**: um único loop de scroll, só transform/opacity; `prefers-reduced-motion` desliga tudo; aparelhos com ≤2 núcleos ou ≤2 GB desligam a deriva e o brilho; se o JS falhar, o conteúdo aparece normalmente.

---

## Etapa 22 — tela de carregamento
Logo branca (`assets/logo/japatattoo-logo-branca.webp`, gerada do arquivo enviado) sobre fundo preto, barra fina branca em trilho cinza escuro e a frase "Carregando uma obra de arte...". A barra acompanha o carregamento real; a tela sai com um esmaecimento. Arquivos: bloco `#jtLoader` no `index.html`, `css/loader.css` e `js/loader.js`.

---

## Etapa 23 — acabamento da hero
`css/hero.css` (sombras, posição do nome, enquadramento no celular) e versões tratadas do mesmo vídeo com sufixo `-hd` em `assets/video/` (1080p no computador, 900p no celular; leve nitidez, contraste e redução de ruído). Os arquivos originais foram mantidos.
