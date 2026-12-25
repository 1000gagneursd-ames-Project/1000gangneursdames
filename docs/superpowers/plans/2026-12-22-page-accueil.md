# Page d'accueil publique — plan d'implémentation

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Ajouter la page d'accueil publique (`/`) avec menu et pied de page, aux couleurs de la charte `dev`.

**Architecture:** Composants React dans la structure existante : `components/layout/` (en-tête, pied de page), `pages/public/` (accueil, page « bientôt disponible »). Le contenu vient du template HTML validé ; seules les classes de couleur changent.

**Tech Stack:** React 18, TypeScript, react-router-dom 7, Tailwind CSS 4 (jetons `@theme` de `src/index.css`), Vite.

**Spec:** `docs/superpowers/specs/2026-12-22-page-accueil-design.md`

**Dépôt :** `/home/assmedev/1000gagneursd'ames/1000gangneursdames`, branche `feat/template-pages`.
**Source du contenu :** `/home/assmedev/Téléchargements/1000_Gagneurs_Page_accueil/pages/public/accueil.html` (textes à reprendre à l'identique, mot pour mot).

## Global Constraints
- Couleurs : uniquement les jetons de `src/index.css` (forest, forest-dark, forest-light, gold, gold-deep, ink, tint, paper, sand, line, line-strong, soft). Interdit : valeurs hex/rgb dans le TSX, et les anciens noms `brick`, `sage`, `blush`.
- Polices : `font-body` / `font-display`. Logo : composant `<Logo />` existant.
- Réutiliser `ButtonLink`, `Arrow` (`components/ui/Button.tsx`), `TextLink`, utilitaire `stagger`, `rounded-arch`.
- Aucune nouvelle dépendance. Ne pas modifier les pages/composants auth existants.
- Textes français du template repris mot pour mot ; marque écrite « 1 000 Gagneurs d’Âmes » (apostrophe typographique).
- Section prière : affichée « bientôt disponible », aucun formulaire actif.
- Accessibilité : un seul `h1` par page, burger `aria-expanded` + `aria-controls`, fermeture par Échap, focus visible.
- Pas de `git commit` ni `git push` : Frinock valide d'abord.

## Review Focus
- Écran étroit 360 px : aucun défilement horizontal, menu burger utilisable → vérifié par capture mobile (Task 4).
- Menu ouvert puis navigation vers une autre page : le menu doit se refermer → Task 2, step de vérification manuelle.
- Adresse inconnue (`/nimporte`) : doit afficher l'accueil ou la page « bientôt disponible », jamais une page blanche → Task 1.
- Écran PC 1366×768 : héros lisible sans chevauchement avec le menu fixe → capture Task 4.
- Images manquantes au build : `npm run build` échoue si un import d'image est cassé → Task 3.

---

### Task 1: Routes et page « Bientôt disponible »

**Files:**
- Modify: `src/routes.ts`, `src/App.tsx`
- Create: `src/pages/public/ComingSoonPage.tsx`, `src/pages/public/HomePage.tsx` (provisoire : un `h1` seulement, remplacé en Task 3)

**Interfaces:**
- Produces: `ROUTES.movement = '/le-mouvement'`, `ROUTES.discoverFaith = '/decouvrir-la-foi'`, `ROUTES.faq = '/questions-frequentes'` (en plus de `home`, `login`, `register`…).
- Produces: `export default function ComingSoonPage()` ; `export default function HomePage()`.

- [ ] Step 1: ajouter les 3 routes dans `ROUTES`.
- [ ] Step 2: `ComingSoonPage` : `h1` « Bientôt disponible », phrase courte, `TextLink` « Retour à l’accueil » vers `ROUTES.home`. Sera enveloppée par l'en-tête/pied en Task 2.
- [ ] Step 3: `App.tsx` : `/` → `HomePage` ; les 3 routes → `ComingSoonPage` ; `*` → `Navigate` vers `ROUTES.home` (au lieu de `login`). Les routes auth restent identiques.
- [ ] Step 4: Vérifier : `npm run build && npm run lint` → succès sans erreur.

### Task 2: En-tête (menu) et pied de page

**Files:**
- Create: `src/components/layout/SiteHeader.tsx`, `src/components/layout/SiteFooter.tsx`, `src/components/layout/PublicLayout.tsx`
- Modify: `src/pages/public/ComingSoonPage.tsx`, `src/pages/public/HomePage.tsx` (envelopper dans `PublicLayout`)

**Interfaces:**
- Produces: `export function PublicLayout({ children }: { children: ReactNode })` → `SiteHeader` + `<main id="contenu">` + `SiteFooter`, plus lien d'évitement « Aller au contenu ».

- [ ] Step 1: `SiteHeader` : sticky, `bg-paper/90 backdrop-blur border-b border-line`, hauteur 72 px. Logo (`<Logo className="h-11 w-auto" />`) lien vers l'accueil. Liens `NavLink` : Accueil, Le mouvement, Découvrir la foi, Questions fréquentes (actif = `text-forest` + soulignement or, `aria-current` fourni par NavLink). À droite : `TextLink` « Connexion » → `ROUTES.login`, bouton « Rejoindre une équipe » (`ButtonLink` avec `className` qui annule `w-full`, ex. `w-auto h-11`) → `ROUTES.register`.
- [ ] Step 2: sous `lg` : bouton burger (libellé accessible « Ouvrir le menu » / « Fermer le menu », `aria-expanded`, `aria-controls="menu-mobile"`), panneau avec les mêmes liens en colonne. Se ferme sur Échap, sur clic d'un lien et à chaque changement de `useLocation().pathname`.
- [ ] Step 3: `SiteFooter` : reprendre le pied de page du template (texte, liens « Pied de page »), couleurs de la charte ; liens internes vers `ROUTES`, liens sans page cible → `ComingSoon` via `ROUTES.faq` etc. Pas de lien externe inventé.
- [ ] Step 4: Vérifier : `npm run build && npm run lint` → succès ; `npm run dev`, ouvrir `/le-mouvement` à 375 px, ouvrir le burger, cliquer « Accueil » → le menu est fermé sur l'accueil.

### Task 3: Sections de la page d'accueil

**Files:**
- Create: `src/pages/public/home/Hero.tsx`, `Pillars.tsx`, `Goal2030.tsx`, `Prayer.tsx`, `Missions.tsx`, `JoinTeam.tsx`, `FinalCall.tsx`
- Copy: `group.jpg`, `c-letter.jpg`, `ghana-church.jpg` depuis `/home/assmedev/Téléchargements/1000_Gagneurs_Page_accueil/images/` vers `src/assets/images/home/`
- Modify: `src/pages/public/HomePage.tsx` (assemble les sections dans `PublicLayout`)

**Interfaces:**
- Consumes: `PublicLayout`, `ROUTES`, `ButtonLink`, `Arrow`, `TextLink`.
- Produces: chaque section `export function <Nom>()` sans props.

- [ ] Step 1: Pour chaque `<section>` de `accueil.html` (dans l'ordre : héros, piliers, Objectif 2030, prière, missions ouvertes, rejoindre, appel), créer le composant : même structure, mêmes textes, mêmes `alt`. Seul le héros a un `h1` (« Transformer des vies, ensemble. »), les autres des `h2`.
- [ ] Step 2: Correspondance des couleurs : `bg-ink` (bandeau sombre) → `bg-forest-dark` ; accents brique/sauge → `text-gold-deep` (texte sur clair), `bg-gold`/`text-gold` (sur sombre), `bg-forest` (boutons) ; `bg-tint`, `bg-paper`, `bg-sand`, `border-line`, `text-soft` inchangés. `font-disp` → `font-display`.
- [ ] Step 3: Liens de la page : « Rejoindre une équipe »/« Deviens l’un des 1 000 » → `ROUTES.register` ; « Se connecter » → `ROUTES.login` ; ancres internes gardées. Formulaires du template (prière, inscription) remplacés par leurs états « bientôt disponible » / lien vers `/inscription` — aucun formulaire actif.
- [ ] Step 4: Animations : `stagger` ou `animate-appear` à la place des classes `reveal`/`zoom` du template ; aucun script d'observation.
- [ ] Step 5: Vérifier : `npm run build && npm run lint` → succès ; `grep -rnE "#[0-9a-fA-F]{3,6}\b|rgb\(|brick|sage|blush" src/pages/public src/components/layout` → aucune sortie.

### Task 4: Vérification visuelle

- [ ] Step 1: `npm run build && npx vite preview --port 4173` (en arrière-plan).
- [ ] Step 2: Captures avec `google-chrome --headless --screenshot` de `/` à 1440×900, 1366×768 et 375×812, et de `/le-mouvement` à 375×812. Vérifier : pas de défilement horizontal, menu non chevauchant, couleurs vert/or, logo net.
- [ ] Step 3: Arrêter le serveur preview. Rapporter à Frinock avec les captures ; pas de commit.
