import { FAQItem, Testimony, BonusItem, CarouselItem } from "./types";

// Images mapped from generated assets
export const IMAGES = {
  hero: "/src/assets/images/bass_hero_1783647083791.jpg",
  hands: "/src/assets/images/bass_hands_1783647098928.jpg",
  studio: "/src/assets/images/studio_vibe_1783647111863.jpg",
  guarantees: {
    seal7Days: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&q=80&w=200", // Premium gold seal replacement
  }
};

export const FAQ_DATA: FAQItem[] = [
  {
    id: "faq-1",
    question: "Preciso saber ler partitura?",
    answer: "Não! Todo o material é acompanhado de tablaturas completas de alta resolução, digitações detalhadas passo a passo e áudio de demonstração em velocidade normal e lenta. Você pode estudar e evoluir mesmo se nunca tiver lido uma partitura na vida."
  },
  {
    id: "faq-2",
    question: "O material serve para iniciantes?",
    answer: "Com certeza! A biblioteca é dividida de forma progressiva. Se você já consegue tocar grooves básicos e conhece as notas no braço do baixo, as frases mais simples servirão como ponto de partida perfeito, enquanto as avançadas garantirão seu desenvolvimento por meses."
  },
  {
    id: "faq-3",
    question: "Como e quando recebo o acesso?",
    answer: "O acesso é 100% imediato e digital. No mesmo segundo em que a sua inscrição for confirmada (via Pix ou Cartão de Crédito), você receberá um e-mail com seus dados de login exclusivos para acessar a nossa plataforma de membros premium."
  },
  {
    id: "faq-4",
    question: "O acesso é vitalício ou tem prazo de validade?",
    answer: "O seu acesso é totalmente vitalício. Você paga uma única vez e o material é seu para sempre. Você poderá estudar no seu próprio ritmo, rever as aulas quando quiser e baixar os arquivos de áudio e PDFs sem qualquer pressa ou cobrança recorrente."
  },
  {
    id: "faq-5",
    question: "E se eu sentir que o material não é para mim?",
    answer: "Oferecemos uma Garantia Incondicional de 7 dias. Estude o material, teste as frases no seu baixo e sinta a diferença. Se por qualquer motivo você decidir que a biblioteca não vale o seu investimento, basta nos enviar uma mensagem e devolveremos 100% do seu dinheiro na hora, sem perguntas."
  }
];

export const TESTIMONIALS_DATA: Testimony[] = [
  {
    id: "test-1",
    name: "Thiago Mendes",
    role: "Baixista de Igreja & Freelancer",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150",
    rating: 5,
    topic: "Evolução musical",
    text: "O material destravou totalmente meu jeito de tocar. Eu ficava preso só tocando tônica e quinta nos grooves, parecia repetitivo. Agora, minhas transições de acordes parecem de baixista profissional de gravação. Os caras da banda notaram a evolução no primeiro ensaio!"
  },
  {
    id: "test-2",
    name: "Felipe Rocha",
    role: "Músico de Estúdio & Casamentos",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150",
    rating: 5,
    topic: "Novas ideias",
    text: "Espetacular! O bom gosto nas frases é o grande diferencial deste material. Não é fritação sem sentido: são frases extremamente melódicas que conectam os acordes perfeitamente. Sempre que estou sem ideias nas gravações, abro a biblioteca e encontro a solução ideal."
  },
  {
    id: "test-3",
    name: "Amanda Costa",
    role: "Estudante de Música e Contrabaixo",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150",
    rating: 5,
    topic: "Facilidade de estudo",
    text: "A didática e a organização do material são exemplares. Ter cada frase gravada em velocidade normal e em ritmo lento, junto com a indicação exata dos dedos para a mão esquerda, poupou semanas de tentativa e erro. A plataforma premium é linda e roda perfeitamente no celular!"
  }
];

export const BONUS_DATA: BonusItem[] = [
  {
    id: "bonus-1",
    title: "Guia de Estudos Práticos do Baixista",
    description: "Um cronograma de estudos passo a passo de 30 dias que mostra exatamente como organizar sua rotina diária para absorver, fixar e aplicar as frases 3 vezes mais rápido na sua forma de tocar.",
    value: "R$ 49,00",
    badge: "GRÁTIS",
    iconName: "CalendarDays"
  },
  {
    id: "bonus-2",
    title: "Exercícios & Backing Tracks de Aplicação",
    description: "Áudios de apoio (bateria + teclado) de altíssima fidelidade gravados em diferentes andamentos (BPMs) para você praticar as frases em um ambiente de banda real, ganhando precisão rítmica.",
    value: "R$ 59,00",
    badge: "GRÁTIS",
    iconName: "Music"
  },
  {
    id: "bonus-3",
    title: "Suporte VIP Direto no WhatsApp",
    description: "Acesso de canal direto exclusivo por 12 meses com o professor para enviar vídeos tocando as frases, tirar dúvidas sobre digitações, técnica de digitação ou dúvidas teóricas sobre o material.",
    value: "R$ 97,00",
    badge: "EXCLUSIVO",
    iconName: "MessageCircle"
  }
];

export const CAROUSEL_DATA: CarouselItem[] = [
  {
    id: "car-1",
    title: "Área de Membros Premium",
    description: "Plataforma ultra-moderna e fluida, otimizada para computadores, tablets e celulares. Estude de onde estiver, com marcação de progresso e navegação intuitiva por módulos.",
    image: "https://images.unsplash.com/photo-1548345680-f5475ea5df84?auto=format&fit=crop&q=80&w=600", // abstract modern UI dark style placeholder
    type: "members"
  },
  {
    id: "car-2",
    title: "Organização por Estilos & Tons",
    description: "Encontre a frase perfeita em segundos! Filtre por gênero musical (Samba-Reggae, Pagode, Jazz, Fusion, Funk, Gospel) ou pelo campo harmônico do acorde alvo.",
    image: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&q=80&w=600", // audio visualizer studio console mixer board
    type: "organization"
  },
  {
    id: "car-3",
    title: "Exemplos das Frases em PDF e Áudio",
    description: "Cada frase conta com sua pauta musical, tablatura em PDF de alta qualidade para download e reprodutores de áudio integrados (com velocidade rápida e lenta).",
    image: "https://images.unsplash.com/photo-1511192336575-5a79af67a629?auto=format&fit=crop&q=80&w=600", // notes sheets classical style moody
    type: "phrases"
  },
  {
    id: "car-4",
    title: "Digitação Mão Esquerda Detalhada",
    description: "Esqueça as dúvidas sobre qual dedo usar. Nossos diagramas gráficos detalham qual dedo da mão esquerda deve pressionar cada corda em cada intervalo rítmico.",
    image: "https://images.unsplash.com/photo-1510915228340-29c85a43dcfe?auto=format&fit=crop&q=80&w=600", // close-up electric guitar strings frets dark background
    type: "content"
  },
  {
    id: "car-5",
    title: "Biblioteca Vitalícia de Updates",
    description: "Receba novas frases adicionadas à biblioteca regularmente sem pagar absolutamente nada a mais por isso. O acervo cresce e seu repertório expande continuamente.",
    image: "https://images.unsplash.com/photo-1465847899084-d164df4dedc6?auto=format&fit=crop&q=80&w=600", // records, studio room warm lighting
    type: "content"
  }
];

export const BUYER_NAMES = [
  "Adriano Silva", "Bruno Medeiros", "Carlos Henrique", "Daniel Gomes", "Eduardo Santos",
  "Felipe Rezende", "Gustavo Lima", "Hugo Oliveira", "Igor Cavalcanti", "João Pedro",
  "Lucas Antunes", "Mateus Rocha", "Natan Costa", "Otávio Menezes", "Paulo Vieira",
  "Rafael Albuquerque", "Samuel Prado", "Tiago Ferreira", "Victor Hugo", "William Dias",
  "Amanda Santos", "Letícia Gouveia", "Patrícia Lemos", "Beatriz Lima", "Renata Souza"
];

export const BRAZILIAN_CITIES = [
  "São Paulo - SP", "Rio de Janeiro - RJ", "Belo Horizonte - MG", "Salvador - BA", "Fortaleza - CE",
  "Brasília - DF", "Curitiba - PR", "Manaus - AM", "Recife - PE", "Porto Alegre - RS",
  "Belém - PA", "Goiânia - GO", "Campinas - SP", "São Luís - MA", "Maceió - AL",
  "Natal - RN", "Florianópolis - SC", "João Pessoa - PB", "Aracaju - SE", "Cuiabá - MT"
];
