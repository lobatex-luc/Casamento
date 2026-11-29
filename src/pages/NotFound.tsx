import { ButtonLink } from '../components/Button'
import { PageHero } from '../components/PageHero'
import { COUPLE } from '../data'
import { useDocumentTitle } from '../lib/useDocumentTitle'

export function NotFound() {
  useDocumentTitle('Página não encontrada')
  return (
    <PageHero
      eyebrow="404"
      title="Essa página não existe"
      body={`Talvez o link tenha vindo cortado na mensagem. Volte ao início do convite de ${COUPLE.a} e ${COUPLE.b}.`}
    >
      <div className="flex flex-wrap gap-3">
        <ButtonLink to="/" arrow>
          Voltar ao convite
        </ButtonLink>
        <ButtonLink to="/#confirmar" variant="outline">
          Confirmar presença
        </ButtonLink>
      </div>
    </PageHero>
  )
}
