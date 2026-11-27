# Lucas & Mayara: site de convite

O convite de casamento, com quatro páginas: a capa com o convite e a contagem
regressiva, o dia em detalhes (horários, endereços, traje, perguntas frequentes),
a confirmação de presença de cada convidado e a lista de presentes com pagamento
por cartão.

Roda em Vite + React, com uma API pequena em Hono servida por uma função do
Netlify. Nenhum serviço de IA, nenhuma chave além da do Stripe para os presentes.

```sh
bun install
bun run dev        # http://localhost:5347, com a API junto
bun run typecheck && bun run build
```

## Trocar pelos dados reais

Tudo está em `src/data.ts`:

| O que | Onde |
| --- | --- |
| Nomes, e-mail e WhatsApp do casal | `COUPLE` |
| Data, horários, locais, prazo do RSVP | `EVENT` |
| Textos da capa, história e chamada final | `HOME` |
| Horários do dia, traje, hospedagem, FAQ | `DETAILS` |
| **Convidados** (nome, código do link, lugares) | `GUESTS` |
| Presentes e cota da lua de mel | `GIFTS`, `FUND` |

A data em `EVENT.date` é um rascunho; troque pela data real.

## Confirmação de presença, por convidado

Cada pessoa da lista tem um convite próprio:

```ts
{ id: 'g1', name: 'Ana Beatriz Souza', code: 'LM-4K2P', seats: 2 }
```

- `code` vai no link pessoal: `/rsvp?convite=LM-4K2P`.
- `seats` é quantas pessoas o convite cobre; a API recusa mais do que isso.
- Quem perder o link digita o **nome completo** na página `/rsvp` e abre o convite
  do mesmo jeito (comparação sem acento e sem caixa, e sem listar os outros
  convidados).

O convidado escolhe se vem, quantas pessoas e a restrição alimentar, deixa um
recado e pode mudar a resposta até a data limite. As respostas são guardadas por
código no **Netlify Blobs** (store `rsvp`), então sobrevivem ao navegador e ao
deploy:

```sh
netlify blobs:list rsvp            # com o Netlify CLI, na raiz do site
```

Localmente (`bun run dev`) não há Blobs, então as respostas ficam na memória do
processo e se perdem ao reiniciar.

## Presentes e pagamento

`/presentes` lista os presentes e a cota da lua de mel. O botão abre o **Stripe
Checkout** criado no servidor (`src/server/stripe.ts`): o cartão nunca passa por
este site e a chave secreta fica em variável de ambiente. Sem
`STRIPE_SECRET_KEY`, a página avisa que o cartão ainda não está ativo e o
convidado pode falar direto com os noivos.

Para testar: copie `.env.example` para `.env`, coloque uma chave `sk_test_…` e
use o cartão `4242 4242 4242 4242`.

Os presentes pagos ficam marcados no navegador do convidado. Para um registro no
servidor, o próximo passo é um webhook do Stripe gravando o pagamento.

## Publicar no Netlify

1. Suba o repositório no GitHub.
2. No Netlify: **Add new project → Import an existing project**, escolha o
   repositório e aceite o que ele detectar. O `netlify.toml` já define a build
   (`bun run build`), a pasta publicada (`dist`), a pasta das funções e os
   redirects (`/api/*` para a função, o resto para `index.html`).
3. Variáveis de ambiente opcionais: `STRIPE_SECRET_KEY` e `SITE_ORIGIN` (só se o
   domínio público diferir do `URL` do Netlify). `BUN_VERSION` apenas para fixar
   a versão do Bun.

## Onde fica cada coisa

| O que | Onde |
| --- | --- |
| Textos e dados | `src/data.ts` |
| Fotografias (um mapa só) | `src/lib/images.ts`, arquivos em `public/images/` |
| Cores, tipografia, sombras, animações | `src/styles.css` (`@theme`) |
| Páginas | `src/pages/` |
| Componentes | `src/components/` |
| Validação compartilhada entre site e API | `src/shared/validation.ts` |
| Rotas da API (Hono) | `src/server/app.ts` |
| Respostas no Blobs | `src/server/replies.ts` |
| Função do Netlify | `netlify/functions/api.ts` |
| API no `bun run dev` | `vite.config.ts` |

## Fotografias

As fotos são imagens de apoio de casais e lugares fictícios. Troque cada arquivo
em `public/images/` (ou o caminho em `src/lib/images.ts`) pelas fotos de vocês.
As fontes são Instrument Serif e Instrument Sans, do Google Fonts.
