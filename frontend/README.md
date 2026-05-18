# Finsab Frontend

Interface React pour l'application de gestion budgétaire Finsab.

## 🚀 Installation

### Prérequis
- Node.js 18+
- npm ou yarn

### Setup

```bash
# 1. Installer les dépendances
npm install

# 2. Lancer le serveur de développement
npm run dev

# L'application s'ouvrira à http://localhost:3001
```

## 🏗️ Architecture

### Dossiers

```
src/
├── pages/           # Pages principales
├── components/      # Composants réutilisables
├── store/          # État global (Zustand)
├── services/       # Services API
├── index.css       # Styles Tailwind
├── App.tsx         # Routeur principal
└── main.tsx        # Point d'entrée
```

### Technos

- **React 18** - Bibliothèque UI
- **Vite** - Build tool rapide
- **TypeScript** - Typage statique
- **React Router** - Navigation
- **Zustand** - État global
- **Tailwind CSS** - Stylisation
- **Axios** - Client HTTP
- **Chart.js** - Graphiques

## 📄 Pages

| Page | Path | Description |
|------|------|-------------|
| Login | `/login` | Connexion utilisateur |
| Register | `/register` | Inscription |
| Dashboard | `/` | Vue principale du budget |
| Budgets | `/budgets` | Gestion des budgets |
| Transactions | `/budgets/:id/transactions` | Liste et ajout transactions |
| OFX Import | `/budgets/:id/import-ofx` | Import fichiers bancaires |
| Settings | `/settings` | Paramètres compte |

## 🔧 Développement

```bash
# Lancer en mode dev avec hot reload
npm run dev

# Build pour production
npm run build

# Preview de la build
npm run preview

# Lint
npm run lint
```

## 📦 Build

```bash
npm run build
```

La sortie optimisée sera dans le dossier `dist/`.

## 🔗 Connexion Backend

Le frontend communique avec le backend via les endpoints définis dans `src/services/api.ts`.

Par défaut, il se connecte à `http://localhost:3000/api`.

Pour changer, modifiez la variable `API_BASE_URL` dans `api.ts` ou créez un fichier `.env` :

```
REACT_APP_API_URL=http://localhost:3000/api
```

## 🎨 Thème

Les couleurs primaires sont définies dans `tailwind.config.js` :

```javascript
primary: {
  700: '#1f4e78',
  600: '#2e75b6',
}
```

## 📝 Composants Clés

- **Navigation** - Sidebar avec menu principal
- **LoginPage** - Formulaire de connexion
- **DashboardPage** - Vue principale avec statistiques
- **TransactionsPage** - Gestion des transactions
- **OFXImportPage** - Import de relevés bancaires

## 🚢 Déploiement

Pour déployer en production :

1. Build l'app : `npm run build`
2. Uploadez le contenu du dossier `dist/` sur votre serveur
3. Configurez votre serveur web (nginx, apache) pour servir `index.html`

## 📞 Support

Pour des questions ou problèmes, consultez la page Settings > Support.

## 📄 License

MIT
