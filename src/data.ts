// Todo o texto e os dados do convite de Lucas e Mayara vivem aqui. Mude os
// nomes, a data, o local, os convidados e os presentes nesta única file.
import { IMAGES, type ImageKey } from './lib/images'

export const COUPLE = {
  a: 'Lucas',
  b: 'Mayara',
  email: 'lucasemayara@example.com',
  whatsapp: '+55 11 90000 0000',
}

// Dados do casamento de Lucas e Mayara (27 de dezembro de 2026).
export const EVENT = {
  date: '2026-12-27',
  time: '14h00',
  city: 'Itu, SP',
  rsvpBy: '2026-12-10',
  ceremony: {
    label: 'Cerimônia',
    place: 'Fazenda da família da noiva',
    address: 'Itu · São Paulo',
    time: '14h00',
    map: 'https://www.google.com/maps/search/?api=1&query=Itu+SP',
  },
  reception: {
    label: 'Recepção',
    place: 'Fazenda da família da noiva',
    address: 'Itu · São Paulo',
    time: 'a partir das 14h',
    map: 'https://www.google.com/maps/search/?api=1&query=Itu+SP',
  },
}

export const NAV = [
  { label: 'O convite', to: '/' },
  { label: 'O dia', to: '/detalhes' },
  { label: 'RSVP', to: '/rsvp' },
  { label: 'Presentes', to: '/presentes' },
]

export const MENU = [
  { label: 'O convite', to: '/', note: 'O começo de tudo' },
  { label: 'O dia', to: '/detalhes', note: 'Horários, endereços e traje' },
  { label: 'Confirmação de presença', to: '/rsvp', note: 'Responda até 10 de dezembro' },
  { label: 'Presentes', to: '/presentes', note: 'Lista e cota da lua de mel' },
]

export const HOME = {
  kicker: 'Vamos nos casar',
  invitation: 'Este momento que estamos prestes a viver é um sonho sendo construído com muito amor, e não faria sentido celebrá-lo sem você. Criamos este site com carinho para compartilhar cada detalhe: a data, o local, a confirmação de presença e a lista de presentes.',
  lead: 'Este momento que estamos prestes a viver é um sonho sendo construído com muito amor, e não faria sentido celebrá-lo sem você. Ter você ao nosso lado tornará tudo ainda mais especial.',
  countdownLabel: 'faltam',
  dayTitle: 'O nosso dia',
  dayBody: 'A cerimônia começa às 14h, na fazenda da família da noiva, em Itu. A recepção segue no mesmo lugar, então não há deslocamento entre uma coisa e outra.',
  storyTitle: 'Como chegamos até aqui',
  story: [
    'Foram muitos momentos, aprendizados e escolhas que nos trouxeram até aqui. Hoje, seguimos para uma nova etapa com alegria e a certeza de que é juntos que queremos caminhar. Vamos nos casar!',
    'Estamos preparando esse dia com muito cuidado e carinho, pensando em cada detalhe. Queremos celebrar esse momento ao lado de pessoas especiais, que fazem parte da nossa história. Será um dia simples, verdadeiro e cheio de significado para nós.',
  ],
  galleryTitle: 'Nós dois',
  galleryBody: 'Alguns pedaços dos últimos anos, para quem chega agora conhecer um pouco da nossa história.',
  ctaTitle: 'Vai estar com a gente?',
  ctaBody: 'Para que possamos preparar cada detalhe com atenção e afeto, pedimos, com carinho, que confirme sua presença até 10 de dezembro de 2026. Se desejar nos presentear, fique à vontade para escolher qualquer opção da lista de presentes.',
}

export const DETAILS = {
  eyebrow: 'O grande dia',
  title: '27 de dezembro de 2026',
  body: 'Cerimônia e recepção na fazenda da família da noiva, em Itu. Chegue com meia hora de antecedência para pegar um lugar na primeira fila.',
  scheduleTitle: 'A ordem do dia',
  schedule: [
    { time: '13h30', title: 'Chegada dos convidados', note: 'Café, água e um lugar à sombra para conversar.' },
    { time: '14h00', title: 'Cerimônia', note: 'No jardim da fazenda. Pedimos que os celulares fiquem guardados.' },
    { time: '15h00', title: 'Coquetel', note: 'Petiscos, drinks e a foto que a gente vai querer ter de todo mundo.' },
    { time: '17h00', title: 'Jantar', note: 'Menu servido à mesa, com opções vegetariana e sem glúten.' },
    { time: '19h00', title: 'Festa', note: 'A banda começa e a pista dificilmente esvazia.' },
    { time: '00h00', title: 'Despedida', note: 'Um café, um abraço e até a próxima.' },
  ],
  infoTitle: 'Antes de vir',
  info: [
    { icon: 'shirt' as const, title: 'Traje', body: 'Esporte fino. O chão é de terra e grama, então salto fino não é amigo do local.' },
    { icon: 'baby' as const, title: 'Crianças', body: 'Filhos são bem-vindos. Se o seu convite tiver lugares para eles, já estão contados.' },
    { icon: 'car' as const, title: 'Como chegar', body: 'A fazenda fica em Itu, no interior de São Paulo. Há estacionamento no local e carros por aplicativo chegam bem.' },
    { icon: 'bed' as const, title: 'Hospedagem', body: 'Reservamos uma tarifa em três pousadas da cidade. Escreva para a gente e ajudamos a escolher.' },
  ],
  faqTitle: 'Perguntas que sempre chegam',
  faq: [
    { q: 'Posso levar acompanhante?', a: 'O número de lugares está no seu convite, logo depois do seu nome. Se precisar de mais um, fale com a gente antes de confirmar.' },
    { q: 'Até quando posso confirmar?', a: 'Até 10 de dezembro de 2026. Depois dessa data o buffet fecha a conta e não conseguimos abrir lugar.' },
    { q: 'Tem transporte do centro?', a: 'Sim, uma van sai do centro às 15h e volta no fim da festa. Avise na confirmação se quiser um lugar.' },
    { q: 'Vai chover?', a: 'Se chover, a cerimônia vai para o salão coberto e ninguém precisa correr pelo jardim.' },
  ],
}

export const RSVP = {
  eyebrow: 'Confirmação',
  title: 'Você vem?',
  body: 'Cada convidado tem o próprio convite. Digite seu nome como está no convite ou abra o seu link pessoal, e a sua confirmação aparece aqui.',
  findLabel: 'Seu nome no convite',
  findHint: 'Nome e sobrenome, sem abreviações.',
  findCta: 'Abrir meu convite',
  notFound: 'Não encontramos esse nome. Tente o nome completo como está no convite ou fale com a gente.',
  thanks: 'Está confirmado. Guardamos sua resposta e você pode mudá-la até a data limite.',
  accepts: 'Sim, estarei lá',
  declines: 'Não poderei ir',
  change: 'Mudar minha resposta',
  seatsHint: 'Este convite cobre',
}

export const FEED = {
  kicker: 'Lucas & Mayara',
  ribbon: '27 de dezembro de 2026 · Fazenda da família da noiva · Itu, SP',
}

export const PADRINHOS = {
  title: 'Padrinhos',
  body: 'Aos nossos queridos padrinhos: é uma emoção única e indescritível tê-los ao nosso lado e poder partilhar com vocês toda a felicidade dessa nova etapa das nossas vidas. Desejamos tê-los como testemunhas do nosso sonho e do nosso amor.',
  names: ['Ana Clara', 'Daiana', 'Bianca', 'Rafael', 'Breno', 'Kauê'],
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
export type Gift = { id: string; name: string; price: number; note: string; image: ImageKey }

export const GIFTS: Gift[] = [
  { id: 'primeira-noite', name: 'A primeira noite', price: 480, note: 'Uma diária na pousada da vila onde a gente começa a viagem.', image: 'vVineyard' },
  { id: 'cafe-terraco', name: 'Café da manhã no terraço', price: 120, note: 'Pão, fruta e café forte, duas vezes, com o mar na frente.', image: 'yellowFlowers' },
  { id: 'aula-cozinha', name: 'Aula de cozinha para dois', price: 320, note: 'Feira de manhã e almoço longo com uma cozinheira da região.', image: 'vLoft' },
  { id: 'barco', name: 'Uma tarde no barco', price: 260, note: 'Barco de madeira, um comandante e nenhum plano para o resto do dia.', image: 'vCoast' },
  { id: 'jantar-galpao', name: 'Jantar no galpão antigo', price: 380, note: 'A mesa para dois no restaurante da fazenda que a gente guarda há anos.', image: 'vBarn' },
  { id: 'jardim', name: 'Um dia no jardim murado', price: 190, note: 'Entrada nos jardins e piquenique debaixo das tílias, se o tempo deixar.', image: 'vGarden' },
  { id: 'degustacao', name: 'Visita e degustação', price: 150, note: 'Uma hora com o enólogo e três taças no terraço antes do jantar.', image: 'wHall' },
  { id: 'disco', name: 'Um disco para a primeira dança', price: 90, note: 'A gente vai colocar para tocar em todo aniversário, alto, na cozinha.', image: 'wDance' },
]

export const FUND = {
  title: 'Cota da lua de mel',
  body: 'Três semanas pela América do Sul, quase tudo de trem. Contribua com o que quiser para as passagens, as pousadas e os almoços compridos.',
  min: 50,
  max: 5000,
  presets: [100, 200, 500, 1000],
}

export const GIFTS_COPY = {
  eyebrow: 'Com carinho',
  title: 'Presentes',
  body: 'Devido à mudança para outro estado, não poderemos receber presentes físicos. Pensando nisso, disponibilizamos com carinho uma lista de presentes em formato de contribuição: os valores são simbólicos e nos ajudam a iniciar essa nova fase. Aqui estão os dias que estamos esperando viver — uma noite na vila, um almoço longo, um barco sem plano.',
  fundNote: 'Pode dividir um presente com outras pessoas ou deixar com a gente como usar.',
  thanks: 'Obrigado! O pagamento passou e o seu presente está marcado abaixo.',
  cancelled: 'Você fechou a página de pagamento antes de pagar. Nada foi cobrado.',
  given: 'Presenteado',
  listTitle: 'A lista',
  listNote: 'Os valores são simbólicos. Você pode escolher até três presentes por compra.',
}

export const FOOTER = {
  blurb: 'Lucas e Mayara se casam em 27 de dezembro de 2026, na fazenda da família da noiva, em Itu. Este site é o convite, a confirmação e a lista de presentes.',
  columns: [
    { title: 'O casamento', links: [{ label: 'O convite', to: '/' }, { label: 'O dia', to: '/detalhes' }] },
    { title: 'Para os convidados', links: [{ label: 'Confirmar presença', to: '/rsvp' }, { label: 'Presentes', to: '/presentes' }] },
  ],
}

export { IMAGES }
