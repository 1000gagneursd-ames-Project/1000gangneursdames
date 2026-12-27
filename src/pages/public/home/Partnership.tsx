import { PartnershipForm } from './PartnershipForm'
import { CheckList, Emphasis } from './RichText'

/* Texte fourni : docs/contenus/devenir-partenaire.md, à reprendre mot pour mot. */
const OFFERS = [
  {
    title: "Un rapport d'impact transparent",
    body: "Chaque mois, vous recevrez un rapport clair de nos activités : nombre d'âmes gagnées, mini-croisades organisées, orphelins, malades et familles soutenus, avec photos et témoignages.",
  },
  {
    title: 'Une couverture spirituelle',
    body: "Notre équipe d'intercession prie spécialement chaque semaine pour nos partenaires, leurs familles, leurs activités et leurs projets.",
  },
  {
    title: 'Une visibilité et une reconnaissance',
    body: 'Votre nom ou le logo de votre structure sera mentionné (avec votre accord) sur notre plateforme et lors de nos événements comme partenaire officiel de la mission.',
  },
  {
    title: 'Un accès privilégié',
    body: "Invitation prioritaire à nos formations de gagneurs d'âmes, retraites, veillées et croisades. Vous recevrez aussi nos traités, enseignements et ressources en avant-première.",
  },
  {
    title: 'Un certificat de partenariat',
    body: "À la fin de chaque année, vous recevrez un certificat officiel de reconnaissance pour votre engagement.",
  },
]

const EXPECTATIONS = [
  {
    title: 'Un engagement régulier',
    body: 'Un soutien mensuel, trimestriel ou ponctuel, selon vos capacités : financier, en nature (vivres, vêtements, Bibles, traités), ou en matériel (sonorisation, transport, etc.).',
  },
  {
    title: 'Un soutien dans la prière',
    body: 'Porter la mission, les âmes à gagner et les personnes en difficulté dans vos prières personnelles.',
  },
  {
    title: 'Être un ambassadeur de la vision',
    body: "Parler de la mission autour de vous, partager nos publications, et inviter d'autres personnes à rejoindre le mouvement.",
  },
  {
    title: "La fidélité et l'intégrité",
    body: 'Respecter votre engagement pris et marcher dans les valeurs chrétiennes que nous défendons : amour, intégrité, compassion et service.',
  },
  {
    title: 'Participer selon votre disponibilité',
    body: "Prendre part, quand c'est possible, à nos actions sur le terrain : visites aux orphelins, hôpitaux, évangélisation.",
  },
]

const columnTitleClass = 'mb-6 font-display text-[22px] leading-snug font-medium text-forest'

export function Partnership() {
  return (
    <section id="devenir-partenaire" className="scroll-mt-32 bg-tint" aria-labelledby="partenaire-titre">
      <div className="mx-auto max-w-[1280px] px-4 py-20 sm:px-8 lg:px-12 lg:py-28">
        <div className="max-w-[65ch]">
          <p className="mb-2 text-[15px] text-forest">
            <Emphasis text={'*"Devenir Partenaire"*'} />
          </p>
          <p className="text-[13px] font-semibold tracking-[.14em] text-forest uppercase">
            DEVENIR PARTENAIRE DE LA MISSION 1000 GAGNEURS D'ÂMES
          </p>
          <h2 id="partenaire-titre" className="mt-3 font-display text-[34px] leading-[1.1] font-medium text-forest sm:text-[42px]">
            Ensemble, nous irons plus loin pour le Royaume.
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-soft">
            <Emphasis text={"La Mission 1000 Gagneurs d'Âmes ne peut accomplir sa vision seule. Nous croyons à la force du partenariat : des hommes, des femmes, des églises, des entreprises et des organisations qui s'unissent pour gagner des âmes et secourir les plus vulnérables."} />
          </p>
          <p className="mt-4 text-lg leading-relaxed text-soft">
            <Emphasis text={"Devenir partenaire, ce n'est pas seulement soutenir financièrement. C'est s'engager à nos côtés, porter la vision dans la prière, et participer activement à la transformation de vies."} />
          </p>
        </div>

        <div className="mt-12 grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="min-w-0">
            <h3 className={columnTitleClass}>CE QUE NOUS VOUS OFFRONS EN TANT QUE PARTENAIRE</h3>
            <CheckList items={OFFERS} />
          </div>
          <div className="min-w-0">
            <h3 className={columnTitleClass}>CE QUE NOUS ATTENDONS DE NOS PARTENAIRES</h3>
            <CheckList items={EXPECTATIONS} />
          </div>
        </div>

        <p className="mt-12 text-center text-xl leading-relaxed text-forest">
          <Emphasis text={'_Nous ne cherchons pas des donateurs, nous cherchons des partenaires de destinée._'} />
        </p>

        <PartnershipForm />
      </div>
    </section>
  )
}
