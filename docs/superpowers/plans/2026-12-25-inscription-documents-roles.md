# Inscription v2 — plan d'implémentation

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Documents + provenance à l'étape 1, 2 missions max à l'étape 2, vérification par code e-mail après l'étape 3.
**Architecture:** Extension de `src/pages/auth/RegisterPage.tsx`, types/validation/service dans `src/features/auth/`, nouveaux composants dans `src/components/auth/`.
**Tech Stack:** React 18, TS, react-router-dom 7, Tailwind 4, Vite.
**Spec:** `docs/superpowers/specs/2026-12-25-inscription-documents-roles-design.md`

## Global Constraints
- Couleurs : uniquement les jetons de `src/index.css` ; aucune valeur hex/rgb ajoutée dans le TSX.
- Réutiliser `TextField`, `SelectField`, `Checkbox`, `Button`, `Arrow`, `Alert` (`components/ui/`), `focusFirstInvalid`, `FieldErrors`, `hasErrors`, `isBlank`. Ne pas modifier `src/components/ui/` ; aucune nouvelle dépendance.
- Style de code du projet : sans point-virgule, apostrophes simples, textes français avec apostrophe typographique (’) comme le reste de la page.
- Accessibilité : chaque champ a un label ; erreurs reliées (`aria-describedby`) ; focus sur la première erreur ; cases désactivées réellement `disabled`.
- Pages de connexion / mot de passe non modifiées. `npm run build` et `npm run lint` passent. Pas de git commit/add/push.

## Review Focus
- Fichier > 5 Mo, ou de type .docx/.exe → refusé avec message ; même fichier retiré puis remis → accepté.
- 2 missions cochées → les 4 autres désactivées ; décocher une → réactivées ; revenir de l'étape 3 à 2 conserve l'état.
- Code de moins de 5 chiffres ou avec lettres → erreur sans appel au service ; « 00000 » → « code incorrect ».
- « Renvoyer le code » inactif pendant 60 s, puis actif ; minuterie nettoyée en quittant l'écran.
- Mineur (16-17 ans) : le parcours parent/tuteur existant fonctionne toujours jusqu'au message final.

---

### Task 1: Étape 1 (e-mail, provenance, documents) et étape 2 (2 missions max)

**Files:** Modify `src/pages/auth/RegisterPage.tsx`, `src/features/auth/types.ts`, `src/features/auth/validation.ts`, `src/features/auth/authService.ts` ; Create `src/components/auth/FileField.tsx`.

**Interfaces:**
- Produces (`types.ts`): `RELIGIOUS_BACKGROUNDS = ['Catholique', 'Protestante', 'Évangélique', 'Pentecôtiste', 'Autre'] as const` ; `MAX_MISSIONS = 2` ; `RegisterPayload` gagne `email: string` (remplace `contact`), `religiousBackground: string`, `congregation: string`, `baptismCertificate: File`, `identityDocument: File`.
- Produces (`validation.ts`): `ACCEPTED_DOCUMENT_TYPES = ['application/pdf', 'image/jpeg', 'image/png']`, `MAX_DOCUMENT_BYTES = 5 * 1024 * 1024`, `documentError(file: File | null): string | undefined` (« Ajoute ce document. » / « Formats acceptés : PDF, JPG ou PNG. » / « Le fichier dépasse 5 Mo. »), `isEmail(value: string): boolean`.
- Produces (`FileField.tsx`): `FileField({ label, hint, file, onChange, error }: { label: string; hint?: string; file: File | null; onChange: (file: File | null) => void; error?: string })` — input file visuellement masqué + bouton « Choisir un fichier » (label), nom du fichier et bouton « Retirer » quand un fichier est choisi ; `accept=".pdf,.jpg,.jpeg,.png"` ; même style d'erreur que `TextField`.

- [ ] Étape 1 : champ « E-mail » (`type="email"`, `autoComplete="email"`, erreur « Indique ton e-mail. » / « Cet e-mail n’est pas valide. ») ; `SelectField` « Provenance religieuse » avec option vide initiale « Choisis… » (obligatoire, « Choisis ta provenance religieuse. ») ; `TextField` « Congrégation / église locale » (« Indique ta congrégation. ») ; deux `FileField` « Certificat de baptême » et « Pièce d’identité », hint « PDF, JPG ou PNG · 5 Mo max ». Ordre : prénom/nom, e-mail, date/pays, provenance/congrégation, documents. Le message existant « trop jeune » reste.
- [ ] Étape 2 : supprimer le paragraphe d'aide (« Choisis une ou plusieurs missions… ») ; quand `form.missions.length >= MAX_MISSIONS`, les missions non cochées ont `disabled` + style grisé (`opacity-50 cursor-not-allowed`, pas de hover) ; `toggleMission` ignore l'ajout au-delà de 2. Erreur 0 mission inchangée.
- [ ] `authService.register` : adapter au nouveau payload (pas d'envoi des fichiers ; commentaire « mock »).
- [ ] Vérifier : `npm run build && npm run lint` OK.

### Task 2: Vérification par code e-mail

**Files:** Modify `src/pages/auth/RegisterPage.tsx`, `src/features/auth/authService.ts`, `src/features/auth/types.ts` ; Create `src/components/auth/EmailVerification.tsx`.

**Interfaces:**
- Consumes: payload de Task 1.
- Produces (`authService.ts`): `register(payload): Promise<RegisterResult>` envoie (simulé) le code ; `verifyEmailCode(email: string, code: string): Promise<void>` (lève `AuthError('invalid_code', 'Ce code est incorrect. Vérifie ton e-mail et réessaie.')` pour « 00000 ») ; `resendEmailCode(email: string): Promise<void>`.
- Produces (`types.ts`): `VERIFICATION_CODE_LENGTH = 5`, `RESEND_DELAY_SECONDS = 60`.
- Produces (`EmailVerification.tsx`): `EmailVerification({ email, onVerified, onEditEmail }: { email: string; onVerified: () => void; onEditEmail: () => void })`.

- [ ] Après succès de `register`, afficher `EmailVerification` (dans `AuthLayout`, titre via `PageIntro` eyebrow « Vérification », titre « Vérifie ton e-mail », texte « Nous avons envoyé un code à 5 chiffres à <email>. »).
- [ ] Champ unique « Code de vérification » (`inputMode="numeric"`, `autoComplete="one-time-code"`, `maxLength=5`, chiffres seulement) ; validation locale (« Le code contient 5 chiffres. ») avant appel ; bouton `Button loading` « Valider le code » ; erreur service affichée sous le champ et focus.
- [ ] « Renvoyer le code » : désactivé avec décompte « Renvoyer le code (52 s) » pendant 60 s, puis actif ; message `role="status"` « Un nouveau code a été envoyé. » ; minuterie nettoyée au démontage.
- [ ] « Modifier mon e-mail » → `onEditEmail` : retour à l'étape 1 avec le formulaire conservé, focus sur le champ e-mail.
- [ ] Code validé → `SuccessMessage` existant « Inscription terminée » (messages mineur/majeur inchangés).
- [ ] Vérifier : build + lint OK.

### Task 3: Vérification dans le navigateur
- [ ] `vite preview` + Chrome sans interface : parcours complet adulte et mineur, fichiers invalides, 2 missions, code « 00000 » puis valide ; captures 1440 et 375 px ; pas de commit.
