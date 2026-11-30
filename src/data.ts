// Todo o texto e os dados do convite de Lucas e Mayara vivem aqui. Mude os
// nomes, a data, o local, os convidados e os presentes nesta única file.
import { longDate } from './lib/format'
import { IMAGES } from './lib/images'

export const COUPLE = {
  a: 'Lucas',
  b: 'Mayara',
  whatsapp: '5547920002728',
  whatsappLabel: '(47) 92000-2728',
}

export const EVENT = {
  date: '2027-09-11',
  time: '09:30',
  city: 'Ananindeua, PA',
  venue: {
    name: 'Bougainville Espaço',
    address: 'R. Primeira Rural, 36 · Distrito Industrial, Ananindeua, PA',
  },
  mapsUrl: 'https://maps.app.goo.gl/Cd88aXV8dk4W2aKn7?g_st=iw',
}

export const EVENT_DATE_LABEL = longDate(EVENT.date, false)

// Confirmação de presença pelo WhatsApp dos noivos.
export const WHATSAPP = {
  number: COUPLE.whatsapp,
  label: COUPLE.whatsappLabel,
  message: (name: string, people: number) =>
    `Olá! Confirmo minha presença no casamento de Lucas e Mayara, dia ${EVENT.date.split('-').reverse().join('/')}. Nome do convite: ${name}. Quantidade de pessoas: ${people}.`,
  url: (name: string, people: number) =>
    `https://wa.me/${COUPLE.whatsapp}?text=${encodeURIComponent(WHATSAPP.message(name, people))}`,
}

export const NAV = [
  { label: 'O convite', to: '/' },
  { label: 'O casal', to: '/#o-casal' },
  { label: 'Confirmação', to: '/#confirmar' },
  { label: 'Presentes', to: '/presentes' },
]

export const MENU = [
  { label: 'O convite', to: '/', note: 'O começo de tudo' },
  { label: 'O casal', to: '/#o-casal', note: 'Nossa história' },
  { label: 'Confirmação de presença', to: '/#confirmar', note: 'Pelo WhatsApp' },
  { label: 'Cerimônia', to: '/#recepcao', note: `${EVENT.venue.name} · ${EVENT.time}` },
  { label: 'O dia', to: '/detalhes', note: 'Horários e como chegar' },
  { label: 'Presentes', to: '/presentes', note: 'Lista e cota da lua de mel' },
]

export const HOME = {
  kicker: 'Vamos nos casar',
  // Texto de boas-vindas. Os trechos entre ** aparecem em negrito.
  welcome: [
    '**Querido(a) Convidado(a),**',
    'Este momento que estamos prestes a viver é um sonho sendo construído com muito amor, e não faria sentido celebrá-lo sem você. Criamos este site com carinho para compartilhar cada detalhe do nosso casamento: a **Data**, o **Local**, a **Confirmação de Presença** e a **Lista de presentes**.',
    'Ter você ao nosso lado, celebrando esse dia tão especial, tornará tudo ainda mais significativo para nós.',
    'Para que possamos preparar cada detalhe com atenção e afeto, pedimos, com carinho, que confirme sua presença no menu “**Confirme Sua Presença**”.',
    'Se desejar nos presentear, fique à vontade para escolher qualquer opção da **Lista de Presentes**. Sua presença já é um presente imenso, mas todo gesto será recebido com muita gratidão.',
    'Esperamos você de braços abertos e com o coração cheio de alegria para celebrar conosco o início dessa nova etapa das nossas vidas.',
  ],
  countdownTitle: 'Contagem regressiva',
  storyTitle: 'O casal',
  story: [
    'Foram muitos momentos, aprendizados e escolhas que nos trouxeram até aqui. Hoje, seguimos para uma nova etapa com alegria e a certeza de que é juntos que queremos caminhar... Vamos nos casar!!!',
    'Estamos preparando esse dia com muito cuidado e carinho, pensando em cada detalhe.',
    'Queremos celebrar esse momento ao lado de pessoas especiais, que fazem parte da nossa história.',
    'Será um dia simples, verdadeiro e cheio de significado para nós.',
  ],
  venueTitle: 'Cerimônia',
  venueBody:
    `O casal convida para a cerimônia no dia ${EVENT_DATE_LABEL}, às ${EVENT.time}, no ${EVENT.venue.name}, em ${EVENT.city}.`,
  rsvpTitle: 'Confirme sua presença',
  rsvpBody: 'Escreva o nome do convite e quantas pessoas vêm. A confirmação abre no WhatsApp, já com a mensagem pronta.',
  giftsTitle: 'Lista de presentes',
  giftsBody: 'Se desejar nos presentear, a lista está pronta: são itens simbólicos e uma cota para a lua de mel.',
}

export const DETAILS = {
  eyebrow: 'O grande dia',
  title: EVENT_DATE_LABEL,
  body: `A cerimônia começa às ${EVENT.time}, no ${EVENT.venue.name}, em ${EVENT.city}. Chegue com um pouco de antecedência para se acomodar com calma.`,
  scheduleTitle: 'A ordem do dia',
  schedule: [
    { time: '09:00', title: 'Chegada dos convidados', note: 'Café, água e um lugar à sombra para conversar.' },
    { time: EVENT.time, title: 'Cerimônia', note: 'Pedimos que os celulares fiquem guardados durante a cerimônia.' },
    { time: '11h00', title: 'Coquetel', note: 'Petiscos, drinks e a foto que a gente vai querer ter de todo mundo.' },
    { time: '13h00', title: 'Almoço', note: 'Menu servido à mesa, com opções vegetariana e sem glúten.' },
    { time: '15h00', title: 'Festa', note: 'A música começa e a pista dificilmente esvazia.' },
    { time: '18h00', title: 'Despedida', note: 'Um café, um abraço e até a próxima.' },
  ],
  infoTitle: 'Antes de vir',
  info: [
    { icon: 'shirt' as const, title: 'Traje', body: 'Esporte fino. Como a celebração é durante o dia, roupas leves e confortáveis funcionam bem.' },
    { icon: 'baby' as const, title: 'Crianças', body: 'Filhos são bem-vindos. Se o seu convite tiver lugares para eles, já estão contados.' },
    { icon: 'car' as const, title: 'Como chegar', body: 'O Bougainville Espaço fica na R. Primeira Rural, 36, Distrito Industrial, em Ananindeua, na região metropolitana de Belém. Se precisar de carona ou de transporte, fale com a gente.' },
    { icon: 'bed' as const, title: 'Hospedagem', body: 'Ainda estamos fechando as dicas de onde ficar. Se precisar de ajuda para escolher, fale com a gente.' },
  ],
  faqTitle: 'Perguntas que sempre chegam',
  faq: [
    { q: 'Posso levar acompanhante?', a: 'O número de lugares está no seu convite. Se precisar de mais um, fale com a gente antes de confirmar.' },
    { q: 'Como confirmo presença?', a: 'Pelo botão “Confirmar pelo WhatsApp” no site. A mensagem já vai pronta com o nome do convite e a quantidade de pessoas.' },
    { q: 'Tem transporte do centro?', a: 'Fale com a gente pelo WhatsApp: organizamos as caronas conforme a lista de confirmados.' },
    { q: 'Vai chover?', a: 'Se chover, a cerimônia vai para um espaço coberto e ninguém precisa correr.' },
  ],
}

export const FEED = {
  kicker: 'Lucas & Mayara',
  ribbon: `${EVENT_DATE_LABEL} · ${EVENT.venue.name} · ${EVENT.city}`,
}

const couplePhoto = (file: string) => `${import.meta.env.BASE_URL}images/casal/${file}`

// Fotos reais do casal, baixadas do site do Casar.com para dentro do projeto.
export const COUPLE_PHOTOS = {
  hero: couplePhoto('carrossel-1.webp'),
  mayara: couplePhoto('mayara.webp'),
  lucas: couplePhoto('lucas.webp'),
  gallery: [
    { src: couplePhoto('carrossel-1.webp'), alt: 'Lucas e Mayara juntos, sorrindo' },
    { src: couplePhoto('carrossel-2.webp'), alt: 'Lucas e Mayara em um passeio' },
    { src: couplePhoto('carrossel-3.webp'), alt: 'Lucas e Mayara em um restaurante' },
    { src: couplePhoto('carrossel-4.webp'), alt: 'Lucas e Mayara de perto' },
  ],
}

// ---- Convidados ------------------------------------------------------------
// Substitua por seus convidados. `code` é o que vai no link pessoal
// (/rsvp?convite=LM-4K2P) e `seats` é quantas pessoas esse convite cobre.
export type Guest = { id: string; name: string; code: string; seats: number }

export const GUESTS: Guest[] = [
  { id: 'g1', name: 'Ana Beatriz Souza', code: 'LM-4K2P', seats: 2 },
  { id: 'g2', name: 'Carlos Alberto Souza', code: 'LM-9D7T', seats: 2 },
  { id: 'g3', name: 'Fernanda Lima Rocha', code: 'LM-2M8X', seats: 1 },
  { id: 'g4', name: 'Rodrigo Rocha', code: 'LM-6B3N', seats: 2 },
  { id: 'g5', name: 'Juliana Prado', code: 'LM-1A5S', seats: 4 },
  { id: 'g6', name: 'Marcos Prado', code: 'LM-8H2V', seats: 1 },
  { id: 'g7', name: 'Patrícia Nogueira', code: 'LM-3C9J', seats: 2 },
  { id: 'g8', name: 'Thiago Nogueira', code: 'LM-5E1R', seats: 2 },
  { id: 'g9', name: 'Beatriz Almeida', code: 'LM-7T4W', seats: 1 },
  { id: 'g10', name: 'Maria Aparecida Almeida', code: 'LM-2Y6K', seats: 2 },
  { id: 'g11', name: 'Paulo e Marli Ferreira', code: 'LM-6N8L', seats: 2 },
  { id: 'g12', name: 'Pedro Henrique Dias', code: 'LM-9F3Q', seats: 1 },
]

// ---- Presentes -------------------------------------------------------------
export type Gift = { id: string; name: string; price: number; note: string; image: string }

export const GIFTS: Gift[] = [
  { id: '182587030', name: 'Ajuda na primeira compra do mercado', price: 135, note: '' },
  { id: '182449655', name: 'Ajuda no transporte dos noivos', price: 60, note: '' },
  { id: '182449660', name: 'Ajuda para a noiva comer e não ficar mal humorada', price: 50, note: '' },
  { id: '182587441', name: 'Alexa para a noiva não mandar só no noivo', price: 286, note: '' },
  { id: '182449641', name: 'Aparelho de Jantar Branco - 30 Peças', price: 135, note: 'Aparelho de jantar branco com 30 peças' },
  { id: '182449617', name: 'Aspirador de Pó Vertical', price: 233, note: 'Aspirador de pó vertical' },
  { id: '182449637', name: 'Batedeira Planetária', price: 279, note: 'Batedeira planetária' },
  { id: '182449597', name: 'Boleira de Vidro', price: 146, note: '' },
  { id: '182581559', name: 'Cobertor para a noiva estar sempre coberta de razão', price: 127, note: '' },
  { id: '182584197', name: 'Contribuição para a comida não acabar rápido demais', price: 140, note: '' },
  { id: '182588094', name: 'Corte de cabelo do noivo', price: 43, note: '' },
  { id: '182449607', name: 'Cota Jantar Romântico para o Casal', price: 155, note: 'Cota jantar romântico para o casal' },
  { id: '182582854', name: 'Dar pitaco/ falar mal da festa', price: 3627, note: '' },
  { id: '182586516', name: 'Deus tocou no seu coração e você quer ajudar na lua de mel do casal', price: 150, note: '' },
  { id: '182583489', name: 'Dose de paciência para a noiva', price: 100, note: '' },
  { id: '182449602', name: 'Escorredor de Pratos Inox', price: 114, note: 'Escorredor de pratos dobravel em bambu' },
  { id: '182449613', name: 'Espelho Redondo 40 cm com Alça em Couro', price: 59, note: 'Espelho redondo 40 cm com alça em couro' },
  { id: '182593933', name: 'Fazer pedido de casamento durante a festa', price: 1710, note: '' },
  { id: '182449589', name: 'Ferro de Passar a Vapor', price: 85, note: 'Ferro de passar a vapor' },
  { id: '182449592', name: 'Frigideira Antiaderente - Tramontina - 3 peças', price: 118, note: 'Frigideira antiaderente' },
  { id: '182594802', name: 'Ir de branco no casamento', price: 5666, note: '' },
  { id: '182580681', name: 'Jogar o buquê na sua direção', price: 113, note: '' },
  { id: '182449598', name: 'Jogo de Cama Listrado', price: 173, note: 'Jogo de cama listrado' },
  { id: '182449600', name: 'Jogo de Copos - 6 Peças', price: 48, note: 'Jogo de taças de cristal com 6 peças' },
  { id: '182449587', name: 'Jogo de Facas - Tramontina', price: 80, note: 'Jogo de facas' },
  { id: '182449590', name: 'Jogo de Panelas', price: 210, note: '' },
  { id: '182449608', name: 'Jogo de Taças para Sobremesa - 6 peças', price: 72, note: 'Jogo de taças para sobremesa 8 peças' },
  { id: '182449640', name: 'Jogo de Talheres Inox', price: 68, note: '' },
  { id: '182449591', name: 'Jogo de Tigelas - 6 peças', price: 65, note: '' },
  { id: '182449609', name: 'Jogo de Xícaras para Café com Pires - 6 peças', price: 75, note: 'Jogo de xícaras para café 12 peças' },
  { id: '182449635', name: 'Jogo Edredom Casal Cinza - 3 Peças', price: 136, note: 'Edredom cinza 3 peças' },
  { id: '182449595', name: 'Jogo Toalha de Banho - 4 Peças', price: 89, note: 'Jogo toalha de banho azul com 4 peças' },
  { id: '182449599', name: 'Kit churrasco para o noivo mostrar seu talento nato como churrasqueiro', price: 170, note: '' },
  { id: '182593221', name: 'Levar alguém que não foi convidado', price: 1425, note: '' },
  { id: '182449588', name: 'Lixeira Inox 3 litros', price: 60, note: 'Lixeira inox 3 litros' },
  { id: '182449621', name: 'Manta Tricot Cinza 125cm x 150cm', price: 50, note: 'Manta tricot cinza 125m x 150cm' },
  { id: '182449603', name: 'Mesa de Centro Retangular Retrô Bege/Madeira', price: 220, note: 'Mesa de centro retangular retrô bege' },
  { id: '182449616', name: 'Mixer 3 em 1 Vermelho', price: 225, note: 'Mixer 3 em 1 vermelho' },
  { id: '182591023', name: 'Mochila para a noiva levar só o necessário na viagem', price: 80, note: '' },
  { id: '182449601', name: 'Porta Tempero em Inox', price: 89, note: 'Porta condimentos base giratória' },
  { id: '182449586', name: 'Primeiro aluguel', price: 356, note: '' },
  { id: '182578995', name: 'Primeiro lugar na fila do buffet', price: 57, note: '' },
  { id: '182449631', name: 'Processador de Alimentos Preto - 800W', price: 198, note: 'Processador de Alimentos Preto - 800W' },
  { id: '182449629', name: 'Quadro Decorativo', price: 75, note: 'Quadro Decorativo' },
  { id: '182449636', name: 'Sapateira Compacta em Madeira', price: 123, note: 'Sapateira em madeira branca/natural' },
  { id: '182576196', name: 'Só pra não dizer que não dei nada', price: 35, note: '' },
  { id: '182589202', name: 'Tapete de boas vindas', price: 79, note: '' },
  { id: '182449661', name: 'Tapete Para Sala de Estar', price: 169, note: 'Tapete persa artesanal 1,49 x 2,05cm' },
  { id: '182585848', name: 'Taxa para o buquê não cair na sua namorada', price: 135, note: '' },
  { id: '182579331', name: 'Toma aqui seu 50 reais', price: 52, note: '' },
  { id: '182588413', name: 'Travesseiro para não ficarem brigando por um só', price: 72, note: '' },
].map((gift) => ({
  ...gift,
  image: `${import.meta.env.BASE_URL}images/presentes/${gift.id}.webp`,
}))

export const FUND = {
  title: 'Quer ajudar na lua de mel?',
  body: 'Se preferir, contribua com o valor que quiser para a nossa lua de mel: as passagens, as pousadas e os almoços compridos.',
  min: 50,
  max: 5000,
  presets: [100, 200, 500, 1000],
}

export const GIFTS_COPY = {
  eyebrow: 'Com carinho',
  title: 'Presentes',
  body: 'Devido à mudança para outro estado, não poderemos receber presentes físicos. Pensando nisso, disponibilizamos com carinho uma lista de presentes em formato de contribuição: os itens são simbólicos e o valor escolhido chega para a gente em dinheiro, ajudando a montar o nosso novo lar. Contribua com o que couber no bolso — a sua presença já é o presente maior.',
  fundNote: 'Pode dividir um presente com outras pessoas ou deixar com a gente como usar.',
  thanks: 'Obrigado! O pagamento passou e o seu presente está marcado abaixo.',
  cancelled: 'Você fechou a página de pagamento antes de pagar. Nada foi cobrado.',
  given: 'Presenteado',
  listTitle: 'A lista',
  listNote: 'Os itens são ilustrativos e o casal recebe o valor escolhido. Você pode escolher até três presentes por compra.',
}

export const FOOTER = {
  blurb: `Lucas e Mayara se casam em ${EVENT_DATE_LABEL}, no ${EVENT.venue.name}, em Ananindeua. Este site é o convite, a confirmação e a lista de presentes.`,
  columns: [
    { title: 'O casamento', links: [{ label: 'O convite', to: '/' }, { label: 'O casal', to: '/#o-casal' }, { label: 'O dia', to: '/detalhes' }] },
    { title: 'Para os convidados', links: [{ label: 'Confirmar presença', to: '/#confirmar' }, { label: 'Presentes', to: '/presentes' }] },
  ],
}

export { IMAGES }
