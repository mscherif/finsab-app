# 💰 Finsab - Application Web de Gestion Budgétaire

Application complète de gestion budgétaire basée sur la **méthode du budget base zéro** avec support d'import OFX.

## 🎯 Features

✅ **Budget Base Zéro** - Allouer chaque euro à une mission précise  
✅ **Enveloppes Budgétaires** - Créer des catégories avec limites de dépenses  
✅ **Suivi des Transactions** - Enregistrer et suivre chaque dépense  
✅ **Reste à Vivre** - Voir votre solde disponible en temps réel  
✅ **Objectifs d'Épargne** - Définir et atteindre vos objectifs  
✅ **Import OFX** - Importer directement vos relevés bancaires  
✅ **Budget Commun** - Gérer un budget à deux (Premium)  
✅ **Analyses Graphiques** - Visualiser vos dépenses  

## 📁 Structure du Projet

```
finsab-app/
├── backend/              # API Node.js + Express + TypeORM
│   ├── src/
│   ├── package.json
│   ├── tsconfig.json
│   └── Dockerfile
├── frontend/             # Interface React + Vite + Tailwind
│   ├── src/
│   ├── package.json
│   ├── vite.config.ts
│   └── tailwind.config.js
├── docker-compose.yml    # PostgreSQL + Redis + Backend
└── README.md
```

## 🚀 Démarrage Rapide

### Avec Docker (Recommandé)

```bash
# À partir de la racine du projet
docker-compose up -d

# Backend accessible à http://localhost:3000
# PostgreSQL sur localhost:5432
```

### Manuel

#### Backend

```bash
cd backend

# Installer et configurer
npm install
cp .env.example .env

# Créer la DB PostgreSQL
createdb finsab_db

# Lancer le serveur
npm run dev

# Backend sur http://localhost:3000
```

#### Frontend

```bash
cd frontend

# Installer et lancer
npm install
npm run dev

# Frontend sur http://localhost:3001
```

## 🔐 Compte de Test

```
Email: test@example.com
Mot de passe: password123
```

## 📚 Documentation

- **Backend** : Voir `backend/README.md`
- **Frontend** : Voir `frontend/README.md`
- **Cahier des Charges** : Voir `Cahier_des_Charges_Finsab_Web.docx`

## 🛠️ Stack Technique

### Backend
- **Framework** : Express.js
- **ORM** : TypeORM
- **Database** : PostgreSQL
- **Auth** : JWT
- **Cache** : Redis

### Frontend
- **Framework** : React 18
- **Build** : Vite
- **Styling** : Tailwind CSS
- **State** : Zustand
- **Router** : React Router v6
- **HTTP** : Axios

## 🔄 Flux de l'Application

```
1. L'utilisateur se connecte (Login / Register)
2. Création du budget de base (revenu, date de début)
3. Création des enveloppes (catégories de dépenses)
4. Ajout des transactions (manuellement ou par import OFX)
5. Suivi du reste à vivre et des objectifs
6. Analyses et ajustements mensuels
```

## 📊 Modèle de Données

### Entités Principales
- **User** - Utilisateur
- **Budget** - Budget (personnel ou commun)
- **Envelope** - Catégories de dépenses
- **Transaction** - Dépenses enregistrées
- **SavingsGoal** - Objectifs d'épargne
- **OFXImport** - Imports de fichiers OFX

## 🔒 Sécurité

✅ Mots de passe hashés (bcryptjs)  
✅ JWT authentification  
✅ CORS configuré  
✅ Rate limiting  
✅ Helmet.js headers  
✅ Validation des inputs  

## 🧪 Tests

```bash
# Backend
cd backend
npm test

# Frontend
cd frontend
npm test
```

## 📈 Améliorations Futures

- [ ] Graphiques avancés (recharts)
- [ ] Planification budgétaire mensuelle
- [ ] Export en PDF/Excel
- [ ] Notifications/Alertes
- [ ] Mobile app native
- [ ] Dark mode
- [ ] Intégration bancaire API (Plaid)

## 🐛 Signaler un Bug

Créez une issue sur le repo ou contactez support@finsab.com.

## 📄 License

MIT

## 👨‍💼 Auteur

Finsab Team

---

**Pour un support complet, voir la documentation dans les dossiers backend/ et frontend/**
