const foundingYear = 2008
const yearsInBusiness = new Date().getFullYear() - foundingYear

const email = 'contato@exemplo.com.br'
const phoneDisplay = '+55 (11) 0000-0000'
const phoneDigits = '551100000000'
const address = '[EXEMPLO] Av. Exemplo, 1000 - Centro, São Paulo - SP'
const whatsappMessage = 'Olá, gostaria de um orçamento de manutenção para minha loja'

export const siteConfig = {
  name: 'Harmenza Engenharia',
  shortName: 'Harmenza',
  foundingYear,
  yearsInBusiness,
  description:
    'Manutenção, reforma e construção de lojas para redes de varejo, com intervenções planejadas para não interromper a operação.',
  contact: {
    phoneDisplay,
    phoneHref: `tel:+${phoneDigits}`,
    email,
    emailHref: `mailto:${email}`,
    address,
    addressHref: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`,
    mapEmbedSrc: `https://www.google.com/maps?q=${encodeURIComponent(address)}&output=embed`,
    whatsappHref: `https://wa.me/${phoneDigits}?text=${encodeURIComponent(whatsappMessage)}`,
  },
}

export const navLinks = [
  { label: 'Serviços', href: '/#servicos' },
  { label: 'Sobre', href: '/sobre' },
  { label: 'Projetos', href: '/projetos' },
  { label: 'Equipe', href: '/equipe' },
  { label: 'Trabalhe conosco', href: '/trabalhe-conosco' },
  { label: 'Contato', href: '/contato' },
]

export const footerPages = [
  { label: 'Início', href: '/' },
  { label: 'Sobre', href: '/sobre' },
  { label: 'Projetos', href: '/projetos' },
  { label: 'Equipe', href: '/equipe' },
  { label: 'Trabalhe conosco', href: '/trabalhe-conosco' },
  { label: 'Contato', href: '/contato' },
]

export const heroContent = {
  title: 'Manutenção de lojas sem parar a sua operação',
  subtitle:
    'Manutenção preventiva, reforma e construção para redes de varejo. Planejamos cada intervenção para afetar o mínimo possível o atendimento, o estoque e as vendas da sua loja.',
  primaryCta: { label: 'Solicitar orçamento', href: '/contato' },
  secondaryCta: { label: 'Ver serviços', href: '/#servicos' },
  image: {
    src: '/images/hero.png',
    alt: 'Técnico de manutenção inspecionando o sistema de climatização do teto de uma loja de varejo em funcionamento',
  },
}

export const clientsStrip = {
  title: 'Clientes que confiam na Harmenza',
  names: ['Centauro', 'Nike', 'Tok&Stok'],
}

export const proofNumbers = [
  { value: `${yearsInBusiness}`, label: 'anos de mercado' },
  { value: '120+', label: '[EXEMPLO] lojas atendidas' },
  { value: '45+', label: '[EXEMPLO] projetos entregues' },
]

export const sectionCopy = {
  services: {
    eyebrow: 'Serviços',
    title: 'O que fazemos em cada loja',
    description:
      'Uma única equipe para manter, reformar ou implantar a unidade, com o mesmo padrão de registro e comunicação com o gestor.',
  },
  details: {
    eyebrow: 'Detalhamento',
    title: 'Como executamos cada serviço',
    description:
      'Cada frente tem escopo, etapas e entregas definidos antes de a obra começar.',
  },
  projects: {
    eyebrow: 'Projetos',
    title: 'Obras recentes em lojas de varejo',
    description:
      'Alguns trabalhos em lojas de varejo, com o escopo executado em cada intervenção.',
  },
}

export const services = [
  {
    id: 'manutencao',
    title: 'Manutenção',
    summary:
      'Inspeção preventiva e atendimento de chamados em lojas que seguem abertas.',
    benefit: 'Menos paradas inesperadas e custos previsíveis ao longo do ano.',
    href: '/#manutencao',
  },
  {
    id: 'reforma',
    title: 'Reforma',
    summary:
      'Atualização de layout, vitrines e fachadas com cronograma dividido em etapas.',
    benefit: 'Renove a loja sem perder o ritmo de vendas.',
    href: '/#reforma',
  },
  {
    id: 'construcao',
    title: 'Construção',
    summary:
      'Implantação de lojas novas, da análise do imóvel à entrega pronta para abrir.',
    benefit: 'Abra novas unidades na data prevista, com um único responsável técnico.',
    href: '/#construcao',
  },
]

export const aboutBlock = {
  title: `Qualidade e tradição desde ${foundingYear}`,
  body: 'Trabalhamos com método: vistoria no local antes de qualquer intervenção, registro de cada etapa e entrega acompanhada de documentação técnica para o gestor da loja.',
  cta: { label: 'Conheça a empresa', href: '/sobre' },
  image: {
    src: '/images/about.png',
    alt: 'Dois profissionais de engenharia analisando a planta técnica de uma loja em obra',
  },
}

export const serviceDetails = [
  {
    id: 'manutencao',
    eyebrow: 'Manutenção preventiva',
    title: 'Inspeções programadas para evitar paradas',
    body: 'Calendário de visitas técnicas para climatização, elétrica, hidráulica, fachada e pisos. Cada loja recebe um checklist próprio e o histórico fica disponível para o time de facilities.',
    points: [
      'Calendário de visitas por unidade',
      'Checklist padronizado por loja',
      'Histórico consultável de cada item',
    ],
    image: {
      src: '/images/servico-manutencao.png',
      alt: 'Técnico realizando manutenção preventiva em luminárias do teto de uma loja',
    },
  },
  {
    id: 'manutencao-corretiva',
    eyebrow: 'Manutenção corretiva',
    title: 'Atendimento a chamados que afetam a operação',
    body: 'Quando algo para, a equipe faz a triagem do chamado, diagnostica a causa e executa o reparo. Você recebe o registro do serviço com fotos e a descrição do que foi feito.',
    points: [
      'Triagem do chamado com o gestor da loja',
      'Diagnóstico com causa identificada',
      'Registro fotográfico da intervenção',
    ],
    image: {
      src: '/images/servico-corretiva.png',
      alt: 'Eletricista reparando o quadro elétrico embutido na parede de um depósito de loja',
    },
  },
  {
    id: 'reforma',
    eyebrow: 'Reforma de lojas',
    title: 'Atualize o espaço sem fechar as portas',
    body: 'Renovamos layout, vitrines, fachadas e áreas de atendimento seguindo o padrão visual da marca. As frentes de obra são divididas por fase e por horário para manter o fluxo de clientes.',
    points: [
      'Planejamento por fases',
      'Execução em horários de menor movimento',
      'Checklist de conformidade na entrega',
    ],
    image: {
      src: '/images/servico-reforma.png',
      alt: 'Equipe instalando piso novo e estantes de exposição em uma loja em reforma',
    },
  },
  {
    id: 'construcao',
    eyebrow: 'Construção de lojas',
    title: 'Da análise do imóvel à loja pronta para abrir',
    body: 'Acompanhamos a implantação completa: levantamento do ponto comercial, projeto executivo, contratação de fornecedores e cronograma até a entrega pronta para operação.',
    points: [
      'Levantamento do imóvel e do ponto',
      'Projeto executivo e aprovações',
      'Gestão de fornecedores e cronograma',
    ],
    image: {
      src: '/images/servico-construcao.png',
      alt: 'Estrutura metálica e paredes de drywall de uma loja nova em construção',
    },
  },
]

type CtaItem = { label: string; href: string }

export const ctaBanners: Record<'home' | 'sobre' | 'equipe', { title: string; description: string; primary: CtaItem; secondary?: CtaItem }> = {
  home: {
    title: 'Tem um problema em uma loja agora?',
    description:
      'Fale direto com a nossa equipe pelo WhatsApp ou deixe o pedido de orçamento pelo formulário.',
    primary: { label: 'Solicitar orçamento', href: '/contato' },
    secondary: { label: 'Falar no WhatsApp', href: siteConfig.contact.whatsappHref },
  },
  sobre: {
    title: 'Quer conhecer o método antes de contratar?',
    description:
      'Um engenheiro da Harmenza apresenta como conduzimos vistoria, execução e entrega na sua rede.',
    primary: { label: 'Conversar com um engenheiro', href: '/contato' },
  },
  equipe: {
    title: 'Precisa de atendimento para mais de uma loja?',
    description:
      'Montamos um plano de atendimento por região, com um ponto de contato para o time de facilities e de compras da sua rede.',
    primary: { label: 'Falar com a equipe', href: '/contato' },
  },
}

export const projects = [
  {
    id: 'projeto-moda-fachada',
    client: '[EXEMPLO] Rede de moda',
    city: 'São Paulo, SP',
    scope: 'Reforma de fachada e layout',
    description:
      'Renovação da fachada e reorganização do salão para ampliar os provadores e facilitar a circulação de clientes nos horários de pico.',
    image: '/images/projeto-1.png',
    alt: 'Interior de loja de moda reformada, com layout reorganizado e iluminação clara',
  },
  {
    id: 'projeto-esportes-iluminacao',
    client: '[EXEMPLO] Rede de artigos esportivos',
    city: 'Campinas, SP',
    scope: 'Manutenção elétrica e iluminação',
    description:
      'Revisão completa do sistema de iluminação, substituição de luminárias com falha e novo painel de exposição, executados em turnos noturnos.',
    image: '/images/projeto-2.png',
    alt: 'Loja de artigos esportivos com parede de exposição nova e iluminação direcionada',
  },
  {
    id: 'projeto-moveis-forro',
    client: '[EXEMPLO] Rede de móveis',
    city: 'Curitiba, PR',
    scope: 'Manutenção de forro e climatização',
    description:
      'Substituição de trechos de forro, revisão dos dutos de ar-condicionado e pintura da área de showroom.',
    image: '/images/projeto-3.png',
    alt: 'Showroom de móveis com forro revisado e ambiente neutro e iluminado',
  },
  {
    id: 'projeto-shopping-vidro',
    client: '[EXEMPLO] Centro de compras',
    city: 'Belo Horizonte, MG',
    scope: 'Nova fachada em vidro',
    description:
      'Instalação de fachada em vidro e área para sinalização, com coordenação do acesso à loja durante toda a obra.',
    image: '/images/projeto-4.png',
    alt: 'Fachada de loja em centro de compras, com vidro novo e área de sinalização',
  },
  {
    id: 'projeto-calcados-piso',
    client: '[EXEMPLO] Rede de calçados',
    city: 'Recife, PE',
    scope: 'Troca de piso e estantes modulares',
    description:
      'Troca do piso e instalação de sistema modular de estantes, com entrega em etapas para manter a loja aberta.',
    image: '/images/projeto-5.png',
    alt: 'Loja de calçados com piso polido novo e estantes modulares',
  },
  {
    id: 'projeto-implantacao',
    client: '[EXEMPLO] Rede de varejo',
    city: 'Porto Alegre, RS',
    scope: 'Construção e implantação completa',
    description:
      'Implantação de uma loja nova, do levantamento do imóvel à entrega ajustada à data de inauguração da rede.',
    image: '/images/projeto-6.png',
    alt: 'Loja nova pronta para inauguração, com piso polido e prateleiras vazias',
  },
]

export type Project = (typeof projects)[number]

export const teamMembers = [
  {
    id: 'diretora-tecnica',
    name: '[EXEMPLO] Ana Paula Ribeiro',
    role: 'Diretora técnica',
    photo: '/placeholder.svg',
  },
  {
    id: 'gerente-obras',
    name: '[EXEMPLO] Carlos Eduardo Lima',
    role: 'Gerente de obras',
    photo: '/placeholder.svg',
  },
  {
    id: 'coordenadora-manutencao',
    name: '[EXEMPLO] Fernanda Alves',
    role: 'Coordenadora de manutenção',
    photo: '/placeholder.svg',
  },
  {
    id: 'engenheiro-projetos',
    name: '[EXEMPLO] Rafael Teixeira',
    role: 'Engenheiro de projetos',
    photo: '/placeholder.svg',
  },
]

export const aboutPage = {
  pillars: [
    {
      title: 'Missão',
      text: 'Cuidar da infraestrutura das lojas para que cada unidade opere com segurança e previsibilidade.',
    },
    {
      title: 'Visão',
      text: 'Ser a contratada de referência em facilities e obras para redes de varejo de grande porte.',
    },
  ],
  valuesHeading: {
    eyebrow: 'Valores',
    title: 'O que guia cada obra',
  },
  values: [
    {
      title: 'Segurança',
      description:
        'Áreas isoladas e procedimentos de segurança definidos antes de cada intervenção.',
    },
    {
      title: 'Transparência',
      description:
        'Escopo, custos e cronograma apresentados por escrito antes da execução.',
    },
    {
      title: 'Pontualidade',
      description:
        'Cronograma por etapas, com ajustes comunicados ao gestor da loja antes que virem atraso.',
    },
    {
      title: 'Cuidado com a operação',
      description:
        'Obras planejadas para preservar o atendimento, o estoque e a circulação de clientes.',
    },
  ],
  textBlocks: [
    {
      title: 'Da vistoria à entrega',
      body: 'Toda intervenção começa com vistoria no local. Registramos o estado atual do ativo, definimos o escopo com o gestor da loja e só então iniciamos a execução, com cronograma por etapas.',
      image: {
        src: '/images/sobre-missao.png',
        alt: 'Supervisor de obra segurando uma planta técnica e uma trena dentro de uma loja em reforma',
      },
    },
    {
      title: 'Relacionamento de longo prazo',
      body: 'Atendemos as redes com um ponto de contato definido, relatórios ao final de cada etapa e histórico das intervenções, para planejar os próximos ciclos de manutenção com dados.',
      image: {
        src: '/images/sobre-visao.png',
        alt: 'Fachada de loja recém-reformada ao entardecer, com iluminação arquitetural',
      },
    },
  ],
}

export const contactPage = {
  formTitle: 'Pedido de orçamento',
  detailsTitle: 'Fale com a Harmenza',
  interests: [
    { value: 'manutencao', label: 'Manutenção' },
    { value: 'reforma', label: 'Reforma' },
    { value: 'construcao', label: 'Construção' },
    { value: 'outro', label: 'Outro assunto' },
  ],
}

export const careerPage = {
  formTitle: 'Envie seu currículo',
  areas: [
    { value: 'engenharia', label: 'Engenharia' },
    { value: 'obras', label: 'Obras e campo' },
    { value: 'compras', label: 'Compras e suprimentos' },
    { value: 'administrativo', label: 'Administrativo' },
    { value: 'outra', label: 'Outra área' },
  ],
}

export const lgpdConsentText =
  'Concordo com o tratamento dos meus dados pessoais pela Harmenza Engenharia, conforme a Lei Geral de Proteção de Dados (LGPD), para contato e análise desta solicitação.'

export const pageIntros = {
  sobre: {
    eyebrow: 'Quem somos',
    title: 'Sobre a Harmenza',
    description:
      'Atuamos com manutenção, reforma e construção de lojas. Nosso foco é o varejo: entendemos o ritmo de abertura, o fluxo de clientes e a necessidade de cada intervenção não atrapalhar a venda.',
  },
  projetos: {
    eyebrow: 'Portfólio',
    title: 'Projetos realizados',
    description:
      'Obras de manutenção, reforma e construção em lojas de varejo. Expanda cada projeto para ver o escopo executado.',
  },
  equipe: {
    eyebrow: 'Equipe',
    title: 'Quem conduz as obras e a manutenção',
    description:
      'Engenheiros, técnicos e coordenadores que acompanham cada loja, do levantamento inicial até a entrega.',
  },
  trabalheConosco: {
    eyebrow: 'Carreiras',
    title: 'Faça parte da equipe Harmenza',
    description:
      'Buscamos profissionais de engenharia, obras, compras e administração com experiência em varejo.',
  },
  contato: {
    eyebrow: 'Contato',
    title: 'Solicite seu orçamento',
    description:
      'Descreva o que está acontecendo na sua loja ou o projeto que você tem em mente. Nossa equipe responde com a avaliação técnica e a proposta comercial.',
  },
}

export const pageSeo = {
  sobre: {
    title: 'Sobre',
    description:
      'Missão, visão e valores da Harmenza Engenharia, especializada em manutenção e reforma de lojas de varejo.',
  },
  projetos: {
    title: 'Projetos',
    description:
      'Projetos de manutenção, reforma e construção em lojas de redes de varejo.',
  },
  equipe: {
    title: 'Equipe',
    description:
      'Engenheiros, técnicos e coordenadores responsáveis pelas obras e pela manutenção das lojas.',
  },
  trabalheConosco: {
    title: 'Trabalhe conosco',
    description:
      'Envie seu currículo em PDF para vagas de engenharia, obras, compras e administração na Harmenza.',
  },
  contato: {
    title: 'Contato',
    description:
      'Solicite um orçamento de manutenção, reforma ou construção de lojas. Telefone, e-mail, endereço e WhatsApp.',
  },
}
