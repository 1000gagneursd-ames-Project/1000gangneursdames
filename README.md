# 1 000 Gagneurs d’Âmes — application web

React 18 + TypeScript + Vite + Tailwind CSS 4.

## Lancer le projet

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # vérifie les types puis compile
npm run lint
```

## Pages de compte (front uniquement)

| Adresse | Page |
|---|---|
| `/connexion` | Connexion |
| `/inscription` | Inscription en 3 étapes (identité, missions, compte) |
| `/mot-de-passe-oublie` | Demande du lien de réinitialisation |
| `/nouveau-mot-de-passe?token=…` | Choix du nouveau mot de passe |

Toutes les autres adresses renvoient vers `/connexion` en attendant la page d’accueil publique.

**Aucun backend n’est branché.** `src/features/auth/authService.ts` simule les réponses du serveur :

- connexion : le mot de passe `erreur` affiche le message « identifiants incorrects » ;
- nouveau mot de passe : le jeton `expire` affiche « lien plus valable ».

Pour brancher l’API, il suffit de remplacer le contenu des fonctions de ce fichier par de vrais appels (mêmes signatures) : les pages ne changent pas.

Règles métier appliquées côté formulaire (dans `src/features/auth/validation.ts`) : 16 ans minimum, accord d’un parent ou tuteur avant 18 ans, mot de passe de 8 caractères minimum avec au moins un chiffre. Le serveur devra les vérifier aussi.

## Organisation

```
src/
  assets/            polices (Hanken Grotesk, Literata) et photos
  components/ui/     bouton, champs, case à cocher, alerte, lien
  components/auth/   mise en page commune, étapes, force du mot de passe, confirmation
  features/auth/     types, règles de validation, service simulé
  pages/auth/        les 4 pages
  routes.ts          adresses des pages
  index.css          charte (couleurs, polices, animations)
```
