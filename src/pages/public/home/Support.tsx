import { CheckList, Emphasis } from './RichText'
import { SupportForm } from './SupportForm'

/* Texte fourni : docs/contenus/soutenir-la-mission.md, à reprendre mot pour mot. */
const CONTRIBUTIONS = [
  {
    title: "Manifester l'amour de Christ par l'œuvre sociale",
    body: "Nous venons en aide aux plus vulnérables de notre société : les orphelins sans repères, les veuves et les familles en grande difficulté, les personnes vivant avec un handicap souvent oubliées, ainsi que les malades démunis dans les hôpitaux. Vivres, vêtements, fournitures scolaires, aide aux soins, visites et prières : chaque don devient une main tendue là où l'espoir semblait perdu.",
  },
  {
    title: "Faciliter l'organisation des mini-croisades d'évangélisation",
    body: "Aller vers les âmes demande des moyens : location de sonorisation, déplacement des équipes, chaises, éclairage, communication. Votre contribution nous permet d'organiser régulièrement des mini-croisades dans les quartiers, les villages, les marchés et les lieux publics, afin que la Parole de Dieu atteigne ceux qui n'entrent pas encore dans une église.",
  },
  {
    title: "Équiper les églises pour l'affermissement des nouveaux convertis",
    body: "Gagner une âme est une chose, l'aider à grandir en est une autre. Nous équipons les églises partenaires en traités d'évangélisation, en Bibles et en supports d'enseignement pour les nouveaux convertis. Ainsi, chaque personne qui accepte Christ peut recevoir la Parole, être suivie et enracinée dans la foi.",
  },
  {
    title: "Former une nouvelle génération de gagneurs d'âmes",
    body: "Nous formons et mobilisons des jeunes et des adultes passionnés pour l'évangélisation, l'intercession et le service. Votre soutien finance les formations, les retraites spirituelles et les outils de terrain pour que 1000 ouvriers se lèvent pour la moisson.",
  },
  {
    title: 'Assurer un suivi et un impact durable',
    body: "Nous ne voulons pas d'actions ponctuelles sans lendemain. Nous assurons le suivi des âmes gagnées, l'accompagnement des familles aidées et la collaboration avec les églises locales pour un impact réel et mesurable dans les communautés.",
  },
]

export function Support() {
  return (
    <section id="soutenir" className="mx-auto max-w-[1280px] scroll-mt-32 px-4 py-20 sm:px-8 lg:px-12 lg:py-28" aria-labelledby="soutenir-titre">
      <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,500px)] lg:items-start lg:gap-16">
        <div className="max-w-[65ch] min-w-0">
          <h2 id="soutenir-titre" className="font-display text-[34px] leading-[1.1] font-medium text-forest sm:text-[42px]">
            Soutenir la mission
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-soft">
            <Emphasis text={"La Mission *1000 Gagneurs d'Âmes* est née d'une conviction simple : l'Évangile ne se prêche pas seulement avec des paroles, il se démontre aussi par des actes d'amour concrets."} />
          </p>
          <p className="mt-4 text-lg leading-relaxed text-soft">
            <Emphasis text={"Soutenir cette mission, ce n'est pas simplement faire un don. C'est devenir partenaire d'une œuvre qui touche les cœurs, soulage les souffrances et conduit des âmes à Christ."} />
          </p>
          <p className="mt-8 mb-5 text-lg text-forest">
            <Emphasis text={'*Votre soutien permet concrètement de :*'} />
          </p>
          <CheckList items={CONTRIBUTIONS} />
          <p className="mt-8 leading-relaxed text-soft">
            <span className="block text-lg text-forest">
              <Emphasis text={'*Chaque contribution compte.*'} />
            </span>
            <Emphasis text={"Que ce soit un don financier, un don en nature, du matériel, ou votre engagement comme bénévole et intercesseur, vous semez dans une terre qui porte du fruit pour l'éternité."} />
          </p>
          <blockquote className="mt-8 border-l-4 border-gold pl-5">
            <p className="font-display text-[22px] leading-snug text-forest">
              <Emphasis text={"\"Celui qui a pitié du pauvre prête à l'Éternel, qui lui rendra selon son œuvre.\""} />
            </p>
            <footer className="mt-2 text-[15px] text-gold-deep">
              <Emphasis text={'*Proverbes 19:17*'} />
            </footer>
          </blockquote>
          <p className="mt-8 text-lg leading-relaxed text-forest">
            <Emphasis text={'*Rejoignez le mouvement. Soutenez la mission. Ensemble, gagnons 1000 âmes et transformons 1000 vies.*'} />
          </p>
        </div>
        <SupportForm />
      </div>
    </section>
  )
}
