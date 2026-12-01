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

As fotos reais da loja ficam em `public/images/`, em WebP, em dois tamanhos
(`nome-480.webp` para celular e `nome.webp` no tamanho original):

- `oficina-atelier`: o Camaro sob o teto hexagonal, no hero (`Hero.jsx`).
- `fachada-bmw`, `fachada-audi`, `fachada-honda`: galeria (`Gallery.jsx`).
- `public/og-cover.png`: imagem de compartilhamento (foto da fachada).

Os PNG originais ficam em `fotos-originais/` (fora do que é publicado). Para
gerar os WebP de fotos novas: coloque o JPG/PNG em `fotos-originais/` e rode
`node "<Agência>/.claude/skills/site-referencias/scripts/webp-chrome.js" fotos-originais 480,1000 0.82`,
depois mova os `.webp` para `public/images/`.

## Scroll suave (Lenis)

O scroll suave é feito com [Lenis](https://github.com/darkroomengineering/lenis),
ligado em `src/hooks/useLenis.js` e chamado uma vez em `App.jsx`. Ele também
intercepta os cliques nos links de âncora (`#servicos`, `#sobre`, etc.) pra
rolar suave e compensar a altura do header fixo. Desliga sozinho se o
usuário tiver "reduzir movimento" ativado no sistema.

## Onde trocar a logo (ainda é só texto)

O logotipo hoje é "Carraro" escrito em Audiowide, a fonte livre mais parecida
com o letreiro, em `src/components/Logo.jsx` (usado no cabeçalho e no rodapé).
Quando chegar a logo em SVG, troque o `<span>` desse arquivo por
`<img src="/logo.svg" alt="Carraro Centro Automotivo" />` e acerte o azul
`brand` em `tailwind.config.js` com o valor exato do vetor.

## Estrutura

```
src/
  components/   Header, Logo, Hero, Facts, Services, About, Gallery, Testimonials,
                Location, BookingBand, Footer, FloatingWhatsApp
  data/         content.js — todo o conteúdo editável
  hooks/        useLenis.js (scroll suave), useReveal.js (revelar fotos uma vez)
  App.jsx       monta as seções na ordem
  index.css     Tailwind + tema (seleção de texto, scrollbar, foco)
```

Site é single-page com âncoras (`#inicio`, `#servicos`, `#sobre`,
`#avaliacoes`, `#localizacao`, `#contato`) e scroll suave — sem React Router.

## Próximos passos recomendados

1. **Fotos de cada serviço** (o Instagram tem; pedir autorização ao cliente).
2. **Logo em SVG/PNG**, se/quando existir, substituindo o wordmark.
3. **Domínio próprio**: hoje `canonical`, `og:url`, `sitemap.xml`, `robots.txt` e o
   JSON-LD apontam para `https://carraro-centro-automotivo.vercel.app/`. Trocar
   todos quando o domínio existir.
4. **Deploy** — o projeto é estático após o build (`dist/`), compatível com
   Vercel, Netlify, Cloudflare Pages ou qualquer hosting estático.
5. **Google Search Console** — depois do deploy, cadastrar o site e enviar o
   sitemap para acelerar a indexação local.
