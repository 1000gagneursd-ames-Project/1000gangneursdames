# Page d'accueil v2 — conception (validée par Frinock le 2026-12-25)

## Intention
Suite à la réunion du 23 déc. 2026 : donner à la page d'accueil une identité
propre (distincte des pages de connexion), retirer « Bienvenue », ajouter la
vision, un bandeau partenaires et les formulaires « Soutenir la mission » et
« Devenir partenaire ».

## Décisions
- Héros : photo pleine largeur + voile vert foncé (`forest-dark`), texte blanc,
  h1 « Transformer des vies, ensemble. », sous-titre et 2 boutons du héros actuel.
  Plus d'arche, plus de « BIENVENUE », plus de marque-page doré. (choix Claude)
- Bandeau partenaires défilant, collé sous le menu (sticky avec lui), page
  d'accueil seulement. Contenu provisoire : « Votre logo ici · Devenez
  partenaire », lien vers `#devenir-partenaire`. Arrêté si
  `prefers-reduced-motion`. (choix Claude, en attendant la liste réelle)
- Section Vision après le héros : emplacement prêt, texte provisoire marqué
  « Texte de la vision à venir ». (texte fourni plus tard)
- Ordre : Héros · Vision · Piliers · Objectif 2030 · Prière · Soutenir ·
  Devenir partenaire · Missions · Rejoindre · Appel final.
- Menu : ajout « Soutenir » → `/#soutenir` (choix Claude).
- Soutenir la mission : texte de `docs/contenus/soutenir-la-mission.md` mot pour
  mot, puis formulaire (champs du template Dons, choix Claude) : montant FCFA
  (1 000 / 2 500 / 5 000 / Autre montant), fréquence (Ponctuel / Mensuel /
  Trimestriel / Annuel), type de don (Financier / En nature / Matériel /
  Bénévolat), moyen de paiement (Mobile Money / Carte bancaire — seulement si
  Financier), nom et prénoms, téléphone WhatsApp ou e-mail, bouton
  « Envoyer mon soutien ».
- Devenir partenaire : texte de `docs/contenus/devenir-partenaire.md` mot pour
  mot et formulaire d'engagement complet (6 parties, case d'engagement, bouton
  « Valider mon engagement »).
- Envoi : service simulé côté navigateur (comme `authService`), message de
  confirmation ; rien n'est envoyé ni payé.
- Photos du template conservées en attendant les photos locales.

## Contraintes
Jetons de couleur de `src/index.css` uniquement ; composants `ui/` réutilisés
(TextField, SelectField, Checkbox, Button, Alert) ; aucune nouvelle dépendance ;
pas de modification des pages auth ; textes fournis repris mot pour mot (seules
les marques `*…*` deviennent du gras/italique, les ☑️ deviennent une liste à
coches) ; accessibilité (labels, erreurs reliées, focus sur la 1re erreur).

## Approches
1. Tout sur la page d'accueil, formulaires visibles dans leurs sections (retenue :
   c'est ce que la réunion demande).
2. Pages séparées /soutenir et /devenir-partenaire — écartée : la réunion veut
   ces éléments sur l'accueil.
