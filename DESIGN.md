# Design

<!-- impeccable:design-schema 1 -->

Revisado em 2026-11-28 (processo site-referencias). Substitui a direção anterior
("night atelier" com Bodoni e azul-cobalto), que não usava a marca real da Carraro.

## World

Oficina à noite, com a marca de verdade. Fundo grafite quase preto, o azul-ciano
do letreiro da fachada como única cor, fotos reais conduzindo a página (o Camaro
laranja sob o teto hexagonal de LED, a fachada com os carros dos clientes).
Precisão sem efeito: sem brilho colorido, sem vidro decorativo, sem texto em gradiente.

## Palette

- `graphite-950` `#08090b`: fundo da página. `graphite-900` `#0c0d10`: seções alternadas
  (fatos, galeria, localização). `graphite-850` `#111318`: cartões de avaliação.
- `brand-500` `#17a5ec`: a cor da logo (medida nos pixels do letreiro). Botões principais,
  estrelas, botões de serviço marcados e o bloco inteiro de fechamento (`#contato`).
- `brand-400` `#4dbcf3`: links e destaque de palavra sobre fundo escuro.
- `mist-50` a `mist-500`: texto, sempre azulado, nunca cinza puro.

## Typography

- Títulos: **Unbounded** 500 a 600 (`font-display`), larga e arredondada como o letreiro.
  Espaçamento -0,035em.
- Destaque: **Bodoni Moda** itálico (`font-serif`) em só 3 palavras da página:
  "investimento." (hero), "chega." (galeria) e "WhatsApp." (fechamento).
- Texto: **Manrope** (`font-sans`). Dados reais: **IBM Plex Mono** (`font-mono`) para nota,
  contagem, horário, CEP e telefone.
- Logotipo provisório: **Audiowide** (`font-wordmark`) em `src/components/Logo.jsx`, até
  chegar o vetor.

## Page

1. Hero: carro 3D (Three.js / React Three Fiber, `CarScene.jsx`) num estúdio escuro com o teto
   hexagonal de LED da oficina, que acende peça por peça na entrada e se reflete na pintura.
   O carro gira devagar, um feixe de luz cruza a lataria a cada 7s e a câmera segue o mouse e a
   rolagem. Texto e botões de serviço à esquerda. Plano B: a foto real do Camaro.
   Modelo: "Mclaren P1" de vecarz (Sketchfab, CC BY 4.0, crédito no rodapé), pintura em
   laranja #ff5f0f. Versão web `public/models/carro-v2.glb` (947 KB, de 12,2 MB): sem o interior,
   vidros escuros tipo insulfilm, texturas WebP 512px e meshopt. Pré-carregado no index.html e em
   cache permanente (vercel.json): ao trocar o modelo, gerar carro-v3.glb e atualizar os dois.
2. Fatos: 5.000+ clientes, 6 serviços, segunda a sábado, bairro. Pendente: anos, garantia, prazo.
3. Serviços: lista tipo ficha técnica, cada linha abre o WhatsApp com aquele serviço.
4. Sobre: frase grande que se acende com a rolagem + diferenciais em 2x2.
5. Galeria: trio da fachada revelado por recorte (no celular, carrossel com encaixe).
6. Avaliações: faixa correndo com os 10 depoimentos reais, botão de pausa.
7. Localização: endereço, horário e mapa escurecido.
8. Fechamento: fundo escuro com a foto real do Camaro na metade direita (Q-Refinish, Marque),
   título em branco e o azul só no botão do WhatsApp.

## Motion grammar

Curvas de `src/index.css`: `--ease-out` (0.23, 1, 0.32, 1) e `--ease-in-out`.

- Entrada única no carregamento: elementos do hero com `data-enter` (subida de 18px); a cena 3D
  aparece assim que o código 3D chega (o teto acende primeiro) e o carro sobe do piso em 0,9s
  quando o arquivo dele termina de baixar.
- A cena só desenha enquanto o hero está na tela (`frameloop` pausado fora dele).
- O mapa do Google só carrega quando a localização está a ~1 tela de distância.
- Dois momentos: a frase do "Sobre" (`.lit-word`, guiada pela rolagem) e a galeria (`.reveal`,
  uma vez, em sequência de 110ms).
- Nenhuma seção surge animada só por entrar na tela.
- Botões e botões de serviço afundam para 0,97 ao pressionar; hovers só com mouse
  (`@media (hover: hover)`).
- Movimento reduzido: tudo parado e visível, a faixa de avaliações vira rolagem lateral.

## Refused

- Rótulo acima do título, números de seção, texto em gradiente, brilho colorido.
- Cartões de serviço vazios esperando foto (viraram linhas de ficha técnica).
- Botão flutuante do WhatsApp sobre o hero (só aparece depois dele e some no fechamento).

## Known gaps

- Logo em vetor (SVG) para trocar o logotipo provisório e acertar o azul.
- Fotos de cada serviço (o Instagram @carraropolimento tem; precisa de autorização).
- Fotos originais pequenas (até 721px de largura): uma sessão de fotos melhoraria muito o site.
- Imagem de compartilhamento 1200x630 dedicada (hoje `og-cover.png` é a foto da fachada).
- IDs de rastreamento (Pixel da Meta, GA4, Google Ads) se houver anúncio.
- Domínio próprio: trocar canonical, og:url, sitemap e JSON-LD quando existir.
