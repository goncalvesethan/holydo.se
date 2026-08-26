# HolyDose

Tire au sort le parfum [HOLY](https://fr.holy.com) du jour parmi les doses que tu as réellement
en stock. Page unique, aucune donnée envoyée nulle part : tout vit dans le `localStorage` du
navigateur.

## Fonctionnalités

- **Tirage du jour** — un parfum est tiré uniformément parmi ceux dont il reste au moins une
  dose, en évitant le parfum précédent quand le choix le permet. Le résultat est mémorisé pour
  la journée : recharger la page ne le change pas, seul un nouveau tirage le remplace.
- **Suivi du stock** — bouton « J'ai bu −1 » sur le tirage, et gestion complète dans une modale
  (ajout, doses, suppression). Chaque ligne a un champ `[−] [saisie libre] [+]`.
- **Catalogue réel** — les parfums proposés viennent du catalogue produits de `fr.holy.com`
  (84 références : Energy, Hydration, Iced Tea, Milkshake, Syrup). Impossible d'ajouter un
  parfum inexistant ou un doublon.
- **Recherche** — champ de recherche insensible à la casse et aux accents (« peche » trouve
  « Pêche blanche »), filtres par gamme, navigation clavier (↑ ↓ Entrée, Échap vide la
  recherche).
- **Bilingue** — anglais par défaut, bascule FR/EN dans l'en-tête, choix persisté.

## Démarrage

```bash
npm install
npm run dev     # http://localhost:3000
npm run build
npm run lint
```

## Stack

Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS v4. Aucune dépendance applicative
au-delà de ça : ni state manager, ni librairie d'i18n, ni UI kit.

## Structure

```
app/
├── layout.tsx                    Métadonnées, fontes, <html lang>
├── page.tsx                      Rend le composant client
├── globals.css                   Palette, fontes, classes de marque
├── lib/
│   ├── flavors.ts                Catalogue HOLY, stock de départ, tirage, (dé)sérialisation
│   ├── store.ts                  Accès localStorage via useSyncExternalStore
│   └── i18n.ts                   Dictionnaires EN / FR
└── components/
    ├── FlavorOfTheDay.tsx        Page : en-tête, tirage, grille de stock
    ├── StockManager.tsx          Modale de gestion
    ├── CatalogPicker.tsx         Recherche + liste du catalogue
    ├── ServingsField.tsx         Champ de doses avec steppers
    └── LanguageToggle.tsx        Bascule FR / EN
```

## Données

Trois clés dans le `localStorage`, propres à l'appareil et au navigateur :

| Clé | Contenu |
| --- | --- |
| `holy.flavors.v2` | Le stock : identifiant catalogue + nombre de doses |
| `holy.pick.v2` | Le tirage du jour : date locale + identifiant du parfum |
| `holy.locale.v1` | La langue choisie |

Seul le nombre de doses est écrit par l'utilisateur. Le nom, la gamme et la couleur de tuile
sont toujours relus depuis le catalogue à partir de l'identifiant, ce qui répare tout seul un
stock enregistré par une version antérieure. Une entrée dont l'identifiant n'existe plus au
catalogue est ignorée au chargement.

L'état est exposé par `useSyncExternalStore` plutôt que par un `useEffect` : le snapshot serveur
sert de rendu statique, les onglets restent synchronisés via l'événement `storage`, et aucune
lecture de `localStorage` ne peut faire tomber le rendu si le navigateur bloque le stockage.

Sans rien en mémoire, l'application démarre sur un stock de départ de 10 parfums défini dans
`STARTER_STOCK` (`app/lib/flavors.ts`) — des quantités arbitraires, à ajuster à ton vrai stock.
Les boutons « Charger / Recharger le stock de départ » le réappliquent en écrasant le stock
courant.

## Design

Reprise de l'identité HOLY relevée sur `de.holy.com` et `fr.holy.com` : jaune `#FFD007`, noir
`#0E1311`, crème `#F8F4ED`, pastels rose / violet / bleu / vert / sable, contours noirs de 3px
et ombres dures décalées. Le logo officiel est dans `public/holy-logo.png`.

Les fontes du site (ObviouslyNarrow pour les titres, PP Agrandir pour le texte) sont sous
licence commerciale : le projet utilise **Anton** et **Epilogue**, self-hostées par `next/font`,
comme équivalents libres.

## Limites

- Le stock est local à un navigateur : pas de synchronisation entre appareils.
- Les noms de parfums viennent du catalogue français et restent tels quels en anglais — ce sont
  les noms produits officiels sur ce marché.
- Projet personnel, sans affiliation avec HOLY.
