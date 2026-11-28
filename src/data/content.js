// Conteúdo editável do site. Logo em imagem ainda falta — o ponto de troca
// está descrito no README.

export const business = {
  name: 'Carraro Centro Automotivo',
  wordmark: 'CARRARO',
  phoneDisplay: '(31) 97119-5575',
  phoneE164: '5531971195575',
  whatsappMessage: 'Olá! Gostaria de agendar um serviço na Carraro Centro Automotivo.',
  instagramHandle: '@carraropolimento',
  instagramUrl: 'https://www.instagram.com/carraropolimento',
  mapsUrl: 'https://maps.app.goo.gl/ZYJAwBmBaBrzb33K9',
  address: {
    street: 'Av. João Samaha, 1109',
    neighborhood: 'São João Batista',
    city: 'Belo Horizonte - MG',
    zip: '31515-393',
  },
  rating: {
    value: '5,0',
    count: 72,
  },
  clientsServed: '5.000+',
}

export const whatsappUrl = `https://wa.me/${business.phoneE164}?text=${encodeURIComponent(
  business.whatsappMessage,
)}`

export const navLinks = [
  { label: 'Início', href: '#inicio' },
  { label: 'Serviços', href: '#servicos' },
  { label: 'Sobre', href: '#sobre' },
  { label: 'Avaliações', href: '#avaliacoes' },
  { label: 'Localização', href: '#localizacao' },
  { label: 'Contato', href: '#contato' },
]

// Se o horário mudar, atualize também o JSON-LD (openingHoursSpecification)
// em index.html — ele é HTML estático e não lê este arquivo.
export const hours = [
  { days: 'Segunda a Quinta', time: '08:00 – 18:00' },
  { days: 'Sexta', time: '08:00 – 18:30' },
  { days: 'Sábado', time: '07:00 – 15:00' },
  { days: 'Domingo', time: 'Fechado' },
]

export const differentiators = [
  {
    icon: 'Users',
    title: 'Equipe Especializada',
    description:
      'Profissionais treinados para cada etapa do processo, do diagnóstico do veículo à entrega final.',
  },
  {
    icon: 'ShieldCheck',
    title: 'Produtos Premium',
    description:
      'Películas, PPF e produtos de proteção de linha alta, escolhidos pela durabilidade e pelo acabamento.',
  },
  {
    icon: 'Focus',
    title: 'Atenção aos Detalhes',
    description:
      'Cada centímetro do carro é tratado como se fosse único — sem atalho, sem pressa.',
  },
  {
    icon: 'Building2',
    title: 'Loja Impecável',
    description:
      'Ambiente organizado e climatizado, do mesmo padrão do serviço que sai de dentro dele.',
  },
]

export const services = [
  {
    icon: 'Layers',
    title: 'Aplicação de Película Automotiva',
    subtitle: 'Insulfilm',
    description:
      'Redução de calor e luminosidade com corte de precisão, sem bolhas e sem sobra nas bordas.',
    featured: true,
  },
  {
    icon: 'ShieldHalf',
    title: 'PPF — Proteção de Pintura',
    subtitle: 'Paint Protection Film',
    description:
      'Película de proteção transparente contra pedras, riscos finos e desgaste do dia a dia.',
    featured: true,
  },
  {
    icon: 'Sparkles',
    title: 'Polimento Automotivo',
    description: 'Remoção de marcas de uso e recuperação do brilho original da pintura.',
  },
  {
    icon: 'Droplets',
    title: 'Vitrificação de Pintura',
    description: 'Camada de proteção de longa duração que mantém o brilho e facilita a limpeza.',
  },
  {
    icon: 'SprayCan',
    title: 'Higienização Interna',
    description: 'Limpeza profunda de bancos, forração e painel, devolvendo o carro ao estado de loja.',
  },
  {
    icon: 'CircleDot',
    title: 'Polimento de Faróis',
    description: 'Remoção da opacidade amarelada e recuperação da transparência original.',
  },
]

// Depoimentos reais extraídos do Google Meu Negócio da Carraro — usar como estão,
// sem editar nome, tempo ou essência do texto.
export const testimonials = [
  {
    name: 'Gustavo Henrique da S. Costa',
    timeAgo: '8 meses atrás',
    text: 'Atendimento ímpar, loja impecável e notória qualidade no serviço entregue. Sucesso à Carraro e equipe!',
  },
  {
    name: 'Aldemi Martins',
    timeAgo: '6 meses atrás',
    text: 'Fez a instalação de insulfilm no Civic! Recomendo o lugar, os caras são tranquilos e o serviço mexem nos mínimos detalhes.',
  },
  {
    name: 'Douglas Denis',
    timeAgo: 'editado há 1 ano',
    text: 'Atendimento top e serviço também. Já é meu segundo carro que levo para colocar Insulfilm, fora a lavagem pessoal e serviço de primeira.',
  },
  {
    name: 'Pedro Henrique',
    timeAgo: '1 ano atrás',
    text: 'A Estética Automotiva Carraro é, sem dúvidas, a melhor da região! Serviços impecáveis, cuidado nos mínimos detalhes e uma equipe extremamente profissional e atenciosa.',
  },
  {
    name: 'Star Vidros',
    timeAgo: '2 meses atrás',
    localGuide: true,
    text: 'Os melhores de BH! Atendimento premium.',
  },
  {
    name: 'rone fadel',
    timeAgo: '9 meses atrás',
    text: 'Melhor Estética automotiva da região, pessoal super profissional, PPF de qualidade e bem instalado.',
  },
  {
    name: 'Wanderson De Jesus Souza',
    timeAgo: 'editado há 2 anos',
    localGuide: true,
    text: 'Qualidade e profissionalismo é o que define a Carraro, levei meu carro para polir farol e aplicar proteção na pintura, além de realizar uma limpeza interna. Recomendo a todos.',
  },
  {
    name: 'selma carraro',
    timeAgo: 'editado há 2 anos',
    text: 'Atendimento excelente. Ambiente agradável e os serviços prestados pela Carraro de altíssima qualidade. Recomendo sempre. Breno super gente boa e toda sua equipe.',
  },
  {
    name: 'Istarley Monteiro',
    timeAgo: '2 anos atrás',
    text: 'Excelentes profissionais e pessoas de confiança. Sempre atenciosos e claro cuidam do carro como uma jóia.',
  },
  {
    name: 'Jackson Roney',
    timeAgo: '2 anos atrás',
    localGuide: true,
    text: 'Melhor estética automotiva da região, atendimento sem igual e principalmente a qualidade do serviço, impecável!!!',
  },
]
