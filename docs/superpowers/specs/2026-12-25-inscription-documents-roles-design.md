# Inscription : documents, provenance, 2 missions max, code e-mail — conception

Validée par Frinock le 2026-12-25 (suite à la réunion du 23 déc. 2026). Branche `feat/inscription-documents-roles` (depuis `dev`).

## Étape 1 « Qui es-tu ? »
- « E-mail ou téléphone » devient « E-mail » (format vérifié), puisque le code y est envoyé.
- « Provenance religieuse » : liste Catholique · Protestante · Évangélique · Pentecôtiste · Autre (obligatoire).
- « Congrégation / église locale » : champ libre, obligatoire.
- « Certificat de baptême » et « Pièce d'identité » : zones d'envoi de fichier, obligatoires, PDF/JPG/PNG, 5 Mo max ; nom du fichier affiché, bouton « Retirer » ; erreurs claires (type, taille, manquant).

## Étape 2 « Ta mission »
- Aucune consigne affichée (la phrase « Choisis une ou plusieurs missions… » est retirée).
- 2 missions maximum : dès que 2 sont cochées, les autres sont grisées (désactivées) ; en décocher une les réactive. 1 seule suffit pour continuer.
- Seul message conservé : l'erreur existante « Choisis au moins une mission. » si aucune n'est cochée.

## Étape 3 « Ton compte » puis vérification
- « Créer mon compte » mène à l'écran « Vérifie ton e-mail » : code à 5 chiffres, « Renvoyer le code » après 60 s, lien pour corriger l'e-mail (retour à l'étape 1).
- « Inscription terminée » seulement après validation du code.

## Simulation
Service simulé côté navigateur (comme `authService`) : fichiers vérifiés mais non envoyés, aucun e-mail réel. Code « 00000 » → erreur « code incorrect » ; tout autre code à 5 chiffres est accepté.

## Hors périmètre
Fonctionnalités selon le rôle (espace utilisateur à venir) ; envoi réel (backend).

## Contraintes
Jetons de couleur de `src/index.css` uniquement ; réutiliser les composants `ui/` ; aucune nouvelle dépendance ; style de code du projet (sans point-virgule, apostrophes simples) ; accessibilité (labels, erreurs reliées, focus sur la 1re erreur, cases désactivées annoncées).

## Approches
1. Étendre `RegisterPage` et `authService` en place, nouveaux petits composants (`FileField`, `EmailVerification`) dans `components/auth/` (retenue : suit la structure d'Emmanuel).
2. Réécrire le parcours d'inscription — écartée : risque et conflits inutiles.
