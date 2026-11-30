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
  { id: '182587030', name: 'Ajuda na primeira compra do mercado', price: 135, note: '', image: 'https://cdn-assets-legacy.casar.com/thumb/400x400/dados/sitenoivos/wed1317390/presentes/xl8PC_1768357249.jpeg' },
  { id: '182449655', name: 'Ajuda no transporte dos noivos', price: 60, note: '', image: 'https://cdn-assets-legacy.casar.com/thumb/400x400/dados/sitenoivos/wed1317390/presentes/sZYd1_1768359142.jpeg' },
  { id: '182449660', name: 'Ajuda para a noiva comer e não ficar mal humorada', price: 50, note: '', image: 'https://cdn-assets-legacy.casar.com/thumb/400x400/dados/sitenoivos/wed1317390/presentes/p8Ku4_1768359760.jpeg' },
  { id: '182587441', name: 'Alexa para a noiva não mandar só no noivo', price: 286, note: '', image: 'https://cdn-assets-legacy.casar.com/thumb/400x400/dados/sitenoivos/wed1317390/presentes/lAgF9_1768357556.jpeg' },
  { id: '182449641', name: 'Aparelho de Jantar Branco - 30 Peças', price: 135, note: 'Aparelho de jantar branco com 30 peças', image: 'https://cdn-assets-legacy.casar.com/img/presentes/casamento/aparelho_de_jantar_branco.jpg' },
  { id: '182449617', name: 'Aspirador de Pó Vertical', price: 233, note: 'Aspirador de pó vertical', image: 'https://cdn-assets-legacy.casar.com/img/presentes/casamento/aspirador_po_vertical.jpg' },
  { id: '182449637', name: 'Batedeira Planetária', price: 279, note: 'Batedeira planetária', image: 'https://cdn-assets-legacy.casar.com/img/presentes/casamento/batedeira_planetaria.jpg' },
  { id: '182449597', name: 'Boleira de Vidro', price: 146, note: '', image: 'https://cdn-assets-legacy.casar.com/thumb/400x400/dados/sitenoivos/wed1317390/presentes/EQaj1_1768352337.jpeg' },
  { id: '182581559', name: 'Cobertor para a noiva estar sempre coberta de razão', price: 127, note: '', image: 'https://cdn-assets-legacy.casar.com/thumb/400x400/dados/sitenoivos/wed1317390/presentes/d1EV7_1768355462.jpeg' },
  { id: '182584197', name: 'Contribuição para a comida não acabar rápido demais', price: 140, note: '', image: 'https://cdn-assets-legacy.casar.com/thumb/400x400/dados/sitenoivos/wed1317390/presentes/AkT7b_1768356067.jpeg' },
  { id: '182588094', name: 'Corte de cabelo do noivo', price: 43, note: '', image: 'https://cdn-assets-legacy.casar.com/thumb/400x400/dados/sitenoivos/wed1317390/presentes/g5oUw_1768357836.jpeg' },
  { id: '182449607', name: 'Cota Jantar Romântico para o Casal', price: 155, note: 'Cota jantar romântico para o casal', image: 'https://cdn-assets-legacy.casar.com/img/presentes/casamento/cota_jantar_romantico_para_casal.jpg' },
  { id: '182582854', name: 'Dar pitaco/ falar mal da festa', price: 3627, note: '', image: 'https://cdn-assets-legacy.casar.com/thumb/400x400/dados/sitenoivos/wed1317390/presentes/T9cFg_1768361476.jpeg' },
  { id: '182586516', name: 'Deus tocou no seu coração e você quer ajudar na lua de mel do casal', price: 150, note: '', image: 'https://cdn-assets-legacy.casar.com/thumb/400x400/dados/sitenoivos/wed1317390/presentes/m3yfk_1768356942.jpeg' },
  { id: '182583489', name: 'Dose de paciência para a noiva', price: 100, note: '', image: 'https://cdn-assets-legacy.casar.com/thumb/400x400/dados/sitenoivos/wed1317390/presentes/c5NMw_1768355925.jpeg' },
  { id: '182449602', name: 'Escorredor de Pratos Inox', price: 114, note: 'Escorredor de pratos dobravel em bambu', image: 'https://cdn-assets-legacy.casar.com/thumb/400x400/dados/sitenoivos/wed1317390/presentes/9w8XA_1768346547.jpeg' },
  { id: '182449613', name: 'Espelho Redondo 40 cm com Alça em Couro', price: 59, note: 'Espelho redondo 40 cm com alça em couro', image: 'https://cdn-assets-legacy.casar.com/img/presentes/casamento/espelho_redondo_alca_couro.jpg' },
  { id: '182593933', name: 'Fazer pedido de casamento durante a festa', price: 1710, note: '', image: 'https://cdn-assets-legacy.casar.com/thumb/400x400/dados/sitenoivos/wed1317390/presentes/7jPBx_1768360515.jpeg' },
  { id: '182449589', name: 'Ferro de Passar a Vapor', price: 85, note: 'Ferro de passar a vapor', image: 'https://cdn-assets-legacy.casar.com/img/presentes/casamento/ferro_de_passar_a_vapor.jpg' },
  { id: '182449592', name: 'Frigideira Antiaderente - Tramontina - 3 peças', price: 118, note: 'Frigideira antiaderente', image: 'https://cdn-assets-legacy.casar.com/thumb/400x400/dados/sitenoivos/wed1317390/presentes/MP3A0_1768344645.jpeg' },
  { id: '182594802', name: 'Ir de branco no casamento', price: 5666, note: '', image: 'https://cdn-assets-legacy.casar.com/thumb/400x400/dados/sitenoivos/wed1317390/presentes/6NM9X_1768361019.jpeg' },
  { id: '182580681', name: 'Jogar o buquê na sua direção', price: 113, note: '', image: 'https://cdn-assets-legacy.casar.com/thumb/400x400/dados/sitenoivos/wed1317390/presentes/vw0SV_1768355338.jpeg' },
  { id: '182449598', name: 'Jogo de Cama Listrado', price: 173, note: 'Jogo de cama listrado', image: 'https://cdn-assets-legacy.casar.com/thumb/400x400/dados/sitenoivos/wed1317390/presentes/B13hD_1768345321.jpeg' },
  { id: '182449600', name: 'Jogo de Copos - 6 Peças', price: 48, note: 'Jogo de taças de cristal com 6 peças', image: 'https://cdn-assets-legacy.casar.com/thumb/400x400/dados/sitenoivos/wed1317390/presentes/8eypt_1768344830.jpeg' },
  { id: '182449587', name: 'Jogo de Facas - Tramontina', price: 80, note: 'Jogo de facas', image: 'https://cdn-assets-legacy.casar.com/thumb/400x400/dados/sitenoivos/wed1317390/presentes/b5VPV_1768343983.jpeg' },
  { id: '182449590', name: 'Jogo de Panelas', price: 210, note: '', image: 'https://cdn-assets-legacy.casar.com/thumb/400x400/dados/sitenoivos/wed1317390/presentes/aF2zU_1768352596.jpeg' },
  { id: '182449608', name: 'Jogo de Taças para Sobremesa - 6 peças', price: 72, note: 'Jogo de taças para sobremesa 8 peças', image: 'https://cdn-assets-legacy.casar.com/thumb/400x400/dados/sitenoivos/wed1317390/presentes/0UE86_1768349189.jpeg' },
  { id: '182449640', name: 'Jogo de Talheres Inox', price: 68, note: '', image: 'https://cdn-assets-legacy.casar.com/thumb/400x400/dados/sitenoivos/wed1317390/presentes/EH8Sr_1768353157.jpeg' },
  { id: '182449591', name: 'Jogo de Tigelas - 6 peças', price: 65, note: '', image: 'https://cdn-assets-legacy.casar.com/thumb/400x400/dados/sitenoivos/wed1317390/presentes/C6FrV_1768349524.jpeg' },
  { id: '182449609', name: 'Jogo de Xícaras para Café com Pires - 6 peças', price: 75, note: 'Jogo de xícaras para café 12 peças', image: 'https://cdn-assets-legacy.casar.com/thumb/400x400/dados/sitenoivos/wed1317390/presentes/Qzw4h_1768346896.jpeg' },
  { id: '182449635', name: 'Jogo Edredom Casal Cinza - 3 Peças', price: 136, note: 'Edredom cinza 3 peças', image: 'https://cdn-assets-legacy.casar.com/img/presentes/casamento/jogo_edredom_cinza.jpg' },
  { id: '182449595', name: 'Jogo Toalha de Banho - 4 Peças', price: 89, note: 'Jogo toalha de banho azul com 4 peças', image: 'https://cdn-assets-legacy.casar.com/thumb/400x400/dados/sitenoivos/wed1317390/presentes/3K60x_1768344423.jpeg' },
  { id: '182449599', name: 'Kit churrasco para o noivo mostrar seu talento nato como churrasqueiro', price: 170, note: '', image: 'https://cdn-assets-legacy.casar.com/thumb/400x400/dados/sitenoivos/wed1317390/presentes/jtsa1_1768350271.jpeg' },
  { id: '182593221', name: 'Levar alguém que não foi convidado', price: 1425, note: '', image: 'https://cdn-assets-legacy.casar.com/thumb/400x400/dados/sitenoivos/wed1317390/presentes/NWI3V_1768360087.jpeg' },
  { id: '182449588', name: 'Lixeira Inox 3 litros', price: 60, note: 'Lixeira inox 3 litros', image: 'https://cdn-assets-legacy.casar.com/img/presentes/casamento/lixeira_inox_3_litros.jpg' },
  { id: '182449621', name: 'Manta Tricot Cinza 125cm x 150cm', price: 50, note: 'Manta tricot cinza 125m x 150cm', image: 'https://cdn-assets-legacy.casar.com/thumb/400x400/dados/sitenoivos/wed1317390/presentes/C6t0E_1768347361.jpeg' },
  { id: '182449603', name: 'Mesa de Centro Retangular Retrô Bege/Madeira', price: 220, note: 'Mesa de centro retangular retrô bege', image: 'https://cdn-assets-legacy.casar.com/img/presentes/casamento/mesa_centro_retangular_retro.jpg' },
  { id: '182449616', name: 'Mixer 3 em 1 Vermelho', price: 225, note: 'Mixer 3 em 1 vermelho', image: 'https://cdn-assets-legacy.casar.com/img/presentes/casamento/mixer-vermelho-com-utensilios.jpg' },
  { id: '182591023', name: 'Mochila para a noiva levar só o necessário na viagem', price: 80, note: '', image: 'https://cdn-assets-legacy.casar.com/thumb/400x400/dados/sitenoivos/wed1317390/presentes/5GeFF_1768358977.jpeg' },
  { id: '182449601', name: 'Porta Tempero em Inox', price: 89, note: 'Porta condimentos base giratória', image: 'https://cdn-assets-legacy.casar.com/thumb/400x400/dados/sitenoivos/wed1317390/presentes/YB5PT_1768345001.jpeg' },
  { id: '182449586', name: 'Primeiro aluguel', price: 356, note: '', image: 'https://cdn-assets-legacy.casar.com/thumb/400x400/dados/sitenoivos/wed1317390/presentes/RAk5t_1768343419.jpeg' },
  { id: '182578995', name: 'Primeiro lugar na fila do buffet', price: 57, note: '', image: 'https://cdn-assets-legacy.casar.com/thumb/400x400/dados/sitenoivos/wed1317390/presentes/gOu7V_1768354808.jpeg' },
  { id: '182449631', name: 'Processador de Alimentos Preto - 800W', price: 198, note: 'Processador de Alimentos Preto - 800W', image: 'https://cdn-assets-legacy.casar.com/img/presentes/casamento/processador_preto_800w.jpg' },
  { id: '182449629', name: 'Quadro Decorativo', price: 75, note: 'Quadro Decorativo', image: 'https://cdn-assets-legacy.casar.com/thumb/400x400/dados/sitenoivos/wed1317390/presentes/OTQ5M_1768347683.jpeg' },
  { id: '182449636', name: 'Sapateira Compacta em Madeira', price: 123, note: 'Sapateira em madeira branca/natural', image: 'https://cdn-assets-legacy.casar.com/thumb/400x400/dados/sitenoivos/wed1317390/presentes/2Ahr1_1768352849.jpeg' },
  { id: '182576196', name: 'Só pra não dizer que não dei nada', price: 35, note: '', image: 'https://cdn-assets-legacy.casar.com/thumb/400x400/dados/sitenoivos/wed1317390/presentes/I0jjY_1768354083.jpeg' },
  { id: '182589202', name: 'Tapete de boas vindas', price: 79, note: '', image: 'https://cdn-assets-legacy.casar.com/thumb/400x400/dados/sitenoivos/wed1317390/presentes/1IPBk_1768358313.jpeg' },
  { id: '182449661', name: 'Tapete Para Sala de Estar', price: 169, note: 'Tapete persa artesanal 1,49 x 2,05cm', image: 'https://cdn-assets-legacy.casar.com/thumb/400x400/dados/sitenoivos/wed1317390/presentes/Y0SwF_1768351967.jpeg' },
  { id: '182585848', name: 'Taxa para o buquê não cair na sua namorada', price: 135, note: '', image: 'https://cdn-assets-legacy.casar.com/thumb/400x400/dados/sitenoivos/wed1317390/presentes/I7BGu_1768356740.jpeg' },
  { id: '182579331', name: 'Toma aqui seu 50 reais', price: 52, note: '', image: 'https://cdn-assets-legacy.casar.com/thumb/400x400/dados/sitenoivos/wed1317390/presentes/C3iXp_1768354974.jpeg' },
  { id: '182588413', name: 'Travesseiro para não ficarem brigando por um só', price: 72, note: '', image: 'https://cdn-assets-legacy.casar.com/thumb/400x400/dados/sitenoivos/wed1317390/presentes/my3hQ_1768358050.jpeg' },
]

export const FUND = {
  title: 'Cota da lua de mel',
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
