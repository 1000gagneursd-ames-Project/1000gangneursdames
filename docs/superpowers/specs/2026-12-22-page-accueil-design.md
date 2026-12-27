# Page d'accueil publique — conception

## Intention
Créer la page d'accueil publique du site (route `/`) avec son menu, en React,
sur la branche `feat/template-pages`. Elle doit utiliser le logo et la charte
de couleurs posés par la branche `dev` (vert forêt + or), car ce sont les
couleurs que le site gardera partout.

## Objectifs
- Menu fixe en haut : logo · Accueil · Le mouvement · Découvrir la foi ·
  Questions fréquentes · Connexion · bouton « Rejoindre une équipe ».
  Menu burger sur téléphone.
- Contenu repris du template validé
  (`~/Téléchargements/1000_Gagneurs_Page_accueil/pages/public/accueil.html`),
  textes à l'identique : héros « Transformer des vies, ensemble. », les
  5 piliers, Objectif 2030, section prière « bientôt disponible », missions
  ouvertes au public, rejoindre une équipe, appel final, pied de page.
- « Connexion » → `/connexion`, « Rejoindre une équipe » → `/inscription`.
- Le mouvement, Découvrir la foi, Questions fréquentes → une page simple
  « Bientôt disponible » (une seule, réutilisée), avec retour à l'accueil.

## Hors périmètre
- Les vraies pages Le mouvement, Découvrir la foi, FAQ, les espaces connectés.
- Toute modification des pages et composants de la collègue (le tiret doré
  sera corrigé par elle).

## Contraintes
- Uniquement les jetons de `src/index.css` (forest, gold, gold-deep, ink,
  tint, paper, sand, line, soft…) ; aucune couleur codée en dur, aucune
  ancienne couleur du template (brique, sauge…).
- Polices Hanken Grotesk / Literata déjà présentes ; logo via `<Logo />`.
- Réutiliser `Button`, `TextLink`, l'utilitaire `stagger`, `rounded-arch`.
- Aucune nouvelle dépendance. `npm run build` et `npm run lint` passent.
- Accessibilité : un seul h1, menu au clavier, burger avec `aria-expanded`,
  respect de `prefers-reduced-motion`.
- Pas de commit ni de push sans accord de Frinock.

## Approches
1. **Composants React dans la structure existante (retenue)** : réutilise
   ses composants et ses couleurs, cohérent avec son code.
2. Coller le HTML du template : garderait les anciennes couleurs et
   dupliquerait le style — écartée.
3. Ajouter une bibliothèque UI : dépendance inutile, style différent — écartée.

## Découpage prévu
- `src/components/layout/SiteHeader.tsx` (menu + burger),
  `src/components/layout/SiteFooter.tsx`
- `src/pages/public/HomePage.tsx` (+ sections dans `src/pages/public/home/`
  si le fichier devient long)
- `src/pages/public/ComingSoonPage.tsx`
- `src/routes.ts` : ajout de `movement`, `discoverFaith`, `faq` ;
  `App.tsx` : `/` → HomePage au lieu de la redirection vers `/connexion`.

## Laissé au constructeur
Images : réutiliser celles du template (`images/`) copiées dans
`src/assets/images/home/`. Ajustements de mise en page pour la nouvelle
palette (fond sombre = forest-dark au lieu de ink).
