# Arnaud Fleury — Portfolio créatif

Un portfolio éditorial et immersif construit avec Next.js, React, TypeScript et Tailwind CSS. La direction visuelle associe typographie expressive, scène de particules WebGL, animations au scroll et études de cas générées depuis du MDX.

> **Contenus de démonstration** : l’identité, les projets, les chiffres, les résultats, l’e-mail, le domaine et les liens sociaux sont des exemples à remplacer avant publication. Les informations de personnalisation sont centralisées dans `lib/site.ts` et `content/projects/`.

## Stack

- **Next.js 16 / React 19** — App Router, routes statiques et métadonnées.
- **TypeScript strict** — composants et contenus typés.
- **Tailwind CSS 4** — design system utilitaire et variables CSS clair/sombre.
- **Motion** — révélations, transitions de filtres et interactions.
- **Three.js** — sphère de particules interactive, chargée uniquement côté client.
- **Lenis** — défilement fluide, désactivé si l’utilisateur préfère réduire les animations.
- **MDX + gray-matter** — études de cas éditoriales avec frontmatter validé.
- **Vitest** — tests des utilitaires et du chargement des contenus.

## Démarrer

Prérequis : Node.js `22.12+` et npm.

```bash
npm install
npm run dev -- --hostname 127.0.0.1
```

Ouvrir ensuite `http://127.0.0.1:3000`.

## Vérifications

```bash
npm run typecheck
npm run lint
npm run test
npm run build
```

Ou tout enchaîner :

```bash
npm run check
```

## Personnaliser

### Identité et coordonnées

Modifier `lib/site.ts` : nom, rôle, description, URL canonique, e-mail, localisation, disponibilité, navigation et réseaux sociaux.

### Couleurs et typographie

Les variables clair/sombre se trouvent au début de `app/globals.css`. Les polices Manrope et Instrument Serif sont auto-hébergées via Fontsource : aucun appel à Google Fonts n’est nécessaire.

### Projets

Chaque fichier de `content/projects/*.mdx` produit une page `/projets/<slug>`. Le frontmatter attend :

```yaml
---
title: "Nom du projet"
description: "Résumé affiché dans les cartes et les métadonnées."
category: "Produit" # Produit, Expérience ou Identité
year: "2026"
cover: "/projects/mon-projet.svg"
tags: ["Next.js", "TypeScript"]
role: "Design & développement"
timeline: "8 semaines"
accent: "#c8ff5a"
featured: true
---
```

Le corps du fichier utilise le Markdown/MDX classique. Ajouter ou remplacer les visuels dans `public/projects/`.

### Formulaire de contact

Le formulaire ne simule pas un envoi serveur : il ouvre le client e-mail avec un message prérempli via `mailto:`. Pour un envoi direct, brancher `components/contact.tsx` à un service transactionnel ou à une Route Handler, puis ajouter la validation et la protection anti-spam adaptées.

## Accessibilité et performance

- Navigation clavier, lien d’évitement, libellés et états `aria`.
- Contrastes et focus visibles dans les deux thèmes.
- `prefers-reduced-motion` respecté pour Lenis, Motion et WebGL.
- Curseur personnalisé limité aux pointeurs précis.
- Scène Three.js allégée sur mobile, nettoyée au démontage et mise en pause onglet masqué.
- Images responsives, routes statiques, sitemap et métadonnées Open Graph.

## Structure

```text
app/                    Routes, layout, SEO et styles globaux
components/             Interface et interactions client
content/projects/       Études de cas MDX
public/projects/        Visuels des projets
lib/                    Configuration, contenus et utilitaires
tests/                  Tests Vitest
```

## Feuille de route sur quatre semaines

Le socle livré est déjà fonctionnel. Ce plan sert de base pour transformer la démo en portfolio personnel abouti :

| Semaine | Focus | Livrables |
| --- | --- | --- |
| 1 | Identité et fondations | Textes réels, coordonnées, visuel de profil, couleurs et nom de domaine. |
| 2 | Études de cas | 3 à 6 vrais projets, images optimisées, résultats vérifiables et liens publics. |
| 3 | Finitions d’interaction | Tests sur appareils réels, accessibilité, performances et ajustements des animations. |
| 4 | Publication | Nom de domaine, déploiement, analytics respectueux de la vie privée et validation SEO. |

## Déploiement

Le projet peut être déployé sur toute plateforme compatible Next.js. Commande de build : `npm run build`. Penser à remplacer `siteConfig.url` par l’URL de production afin que le sitemap, les URLs canoniques et les métadonnées sociales soient corrects.
