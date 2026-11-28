# Carraro Centro Automotivo — Site institucional

Site em React + Vite + Tailwind CSS + Framer Motion para a Carraro Centro
Automotivo (estética automotiva de alto padrão, Belo Horizonte - MG).

## Rodar localmente

```bash
npm install
npm run dev
```

Abre em `http://localhost:5173`.

## Build de produção

```bash
npm run build   # gera a pasta dist/
npm run preview # serve o build de produção localmente para conferir
```

## Onde editar o conteúdo

Quase todo o conteúdo do site (textos, serviços, depoimentos, telefone,
endereço, Instagram, horário) fica centralizado em um único arquivo:

**`src/data/content.js`**

- `business` — nome, telefone/WhatsApp, Instagram, endereço, link do Google
  Maps, nota, clientes atendidos.
- `hours` — horário de funcionamento (confirmado: seg-qui 08h-18h, sex
  08h-18h30, sáb 07h-15h, dom fechado). Se mudar, atualize também o
  `openingHoursSpecification` no `index.html` — ele é HTML estático e não lê
  esse arquivo.
- `differentiators` — os 4 diferenciais da seção "Sobre".
- `services` — os 6 serviços (o campo `featured: true` deixa o card maior no
  grid — hoje só Insulfilm e PPF).
- `testimonials` — os 10 depoimentos reais do Google. **Não invente nem edite
  depoimentos** — se quiser trocar/adicionar, use avaliações reais do Google.

Mudar qualquer coisa nesse arquivo não exige mexer nos componentes.

## Fotos

As fotos reais da loja já estão em `public/images/`:

- `oficina-atelier.png` — usada como fundo do Hero (`src/components/Hero.jsx`).
- `fachada-bmw.png`, `fachada-audi.png`, `fachada-honda.png` — usadas na
  seção "Você vê a diferença assim que chega" (`src/components/Gallery.jsx`).
  A `fachada-bmw.png` também é o `og:image` do site (`public/og-cover.png`,
  usado quando o link é compartilhado no WhatsApp/redes).

Pra trocar ou adicionar fotos: coloque o arquivo em `public/images/` e
aponte o `src` no componente correspondente (`Hero.jsx` ou `Gallery.jsx`).

**Atenção — otimizar antes de publicar:** essas 4 imagens estão como PNG
direto de captura de tela, sem compressão (juntas passam de 2,5 MB). Isso
não trava o build, mas pesa o carregamento no celular. Antes de publicar,
rode-as por um compressor (ex: [squoosh.app](https://squoosh.app) ou
TinyPNG) e exporte como `.webp` ou JPG otimizado — não tive uma ferramenta
de conversão de imagem disponível neste ambiente pra fazer isso
automaticamente.

## Scroll suave (Lenis)

O scroll suave é feito com [Lenis](https://github.com/darkroomengineering/lenis),
ligado em `src/hooks/useLenis.js` e chamado uma vez em `App.jsx`. Ele também
intercepta os cliques nos links de âncora (`#servicos`, `#sobre`, etc.) pra
rolar suave e compensar a altura do header fixo. Desliga sozinho se o
usuário tiver "reduzir movimento" ativado no sistema.

## Onde trocar a logo (ainda é só texto)

A marca hoje é o wordmark tipográfico "CARRARO" (arquivo
`src/components/Header.jsx` e `src/components/Footer.jsx`, mesma estrutura
nos dois lugares). Quando houver uma logo em SVG/PNG, é só substituir esse
bloco de texto por `<img src="/logo.svg" alt="Carraro Centro Automotivo" />`
nos dois arquivos.

## Estrutura

```
src/
  components/   Header, Hero, About, Gallery, Services, Testimonials, Location, Footer
  data/         content.js — todo o conteúdo editável
  hooks/        useLenis.js — scroll suave
  App.jsx       monta as seções na ordem
  index.css     Tailwind + tema (seleção de texto, scrollbar, foco)
```

Site é single-page com âncoras (`#inicio`, `#servicos`, `#sobre`,
`#avaliacoes`, `#localizacao`, `#contato`) e scroll suave — sem React Router.

## Próximos passos recomendados

1. **Otimizar as fotos** já adicionadas (`public/images/`) — comprimir e
   exportar em WebP antes de publicar (ver seção "Fotos" acima).
2. **Logo em SVG/PNG**, se/quando existir, substituindo o wordmark.
3. **Domínio próprio** — o `index.html` já está com `og:url` e `canonical`
   apontando para `https://www.carraroautomotivo.com.br/`; ajustar se o
   domínio real for outro.
4. **Deploy** — o projeto é estático após o build (`dist/`), compatível com
   Vercel, Netlify, Cloudflare Pages ou qualquer hosting estático.
5. **Google Search Console** — depois do deploy, cadastrar o site e enviar o
   sitemap para acelerar a indexação local.
