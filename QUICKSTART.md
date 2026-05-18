# 🚀 Quick Start - Finsab

Guide rapide pour démarrer Finsab en 5 minutes.

## Option 1 : Avec Docker (Recommandé) ⚡

Le plus simple pour démarrer rapidement.

```bash
# À partir du dossier finsab-app/
docker-compose up -d

# Attendez 30s que PostgreSQL se démare
sleep 30

# Backend : http://localhost:3000/health
# Créer un compte et accéder au frontend : http://localhost:3001
```

**C'est tout !** Les services suivants sont maintenant actifs :

- ✅ PostgreSQL sur `localhost:5432`
- ✅ Redis sur `localhost:6379`
- ✅ Backend sur `http://localhost:3000`
- ✅ Frontend sur `http://localhost:3001`

### Arrêter les services

```bash
docker-compose down
```

---

## Option 2 : Installation Manuelle 🛠️

### Prérequis Système

- Node.js 18+ ([télécharger](https://nodejs.org))
- PostgreSQL 12+ ([télécharger](https://www.postgresql.org))
- Git

### 1. Configurer PostgreSQL

```bash
# Créer la base de données
createdb finsab_db

# Ou via psql
psql -U postgres
CREATE DATABASE finsab_db;
```

### 2. Démarrer le Backend

```bash
cd backend

# Installer les dépendances
npm install

# Configurer les variables d'environnement
cp .env.example .env

# Modifier .env si nécessaire (DB credentials, PORT, etc.)

# Lancer le serveur en mode développement
npm run dev

# Sortie attendue:
# ✅ Database connected successfully
# 🎉 Finsab Backend Running!
# http://localhost:3000
```

### 3. Démarrer le Frontend

Dans un **nouveau terminal** :

```bash
cd frontend

# Installer les dépendances
npm install

# Lancer le serveur de développement
npm run dev

# Sortie attendue:
# VITE v5.0.8  ready in XXX ms
# ➜  Local:   http://localhost:3001
```

### Accès

- **Backend API** : http://localhost:3000
- **Frontend** : http://localhost:3001

---

## 🧪 Tester l'Application

### 1. Créer un Compte

1. Allez à http://localhost:3001
2. Cliquez sur "S'inscrire"
3. Remplissez le formulaire :
   - Nom : Votre nom
   - Email : votre@email.com
   - Mot de passe : SecurePassword123!

### 2. Créer un Budget

1. Cliquez sur "Budgets" dans le menu
2. Cliquez sur "Nouveau budget"
3. Remplissez :
   - Nom : "Budget Avril 2024"
   - Revenu mensuel : 3000
   - Date de début : Choisir une date
4. Cliquez "Créer le budget"

### 3. Ajouter des Enveloppes

1. Depuis le Dashboard, créez quelques catégories :
   - Alimentation : 500€
   - Loisirs : 300€
   - Transports : 200€

### 4. Ajouter des Transactions

1. Cliquez sur "Ajouter une transaction"
2. Sélectionnez une enveloppe
3. Entrez un montant et une description
4. Validez

### 5. Importer des Transactions OFX

1. Allez à "Importer OFX"
2. Téléchargez un fichier OFX depuis votre banque
3. Collez son contenu
4. Sélectionnez la catégorie cible
5. Confirmez l'import

---

## 📝 Fichiers Importants

| Fichier | Localisation | Description |
|---------|-------------|-------------|
| `.env` | `backend/` | Variables d'environnement backend |
| `vite.config.ts` | `frontend/` | Configuration Vite (port, proxy) |
| `docker-compose.yml` | Racine | Services Docker |
| `tsconfig.json` | `backend/` & `frontend/` | Config TypeScript |

---

## 🔗 API Endpoints

### Health Check
```bash
curl http://localhost:3000/health
```

### Login
```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password123"}'
```

### Get Budgets
```bash
curl -H "Authorization: Bearer YOUR_TOKEN" \
  http://localhost:3000/api/budgets
```

---

## 🐛 Dépannage

### Backend ne démarre pas

```bash
# Vérifier que PostgreSQL est actif
psql -U finsab_user -d finsab_db -c "SELECT 1"

# Reconstruire les migrations
cd backend
npm run build
npm run migration:run
```

### Frontend ne peut pas atteindre le backend

```bash
# Vérifier que le backend est en cours d'exécution
curl http://localhost:3000/health

# Si vous utilisez un port différent, modifiez vite.config.ts :
# proxy: {
#   '/api': {
#     target: 'http://localhost:YOUR_PORT',
#   }
# }
```

### Base de données vide après redémarrage Docker

```bash
# Le volume est supprimé avec docker-compose down
# Utilisez plutôt :
docker-compose stop  # Au lieu de down
docker-compose start
```

---

## 📚 Documentation Complète

Pour des informations détaillées :

- **Backend** : `backend/README.md`
- **Frontend** : `frontend/README.md`
- **Cahier des Charges** : `Cahier_des_Charges_Finsab_Web.docx`

---

## 🎯 Prochaines Étapes

1. ✅ L'app est en cours d'exécution
2. Créez un budget et testez les fonctionnalités
3. Modifiez le code et changez la couleur du thème dans `tailwind.config.js`
4. Consultez les logs pour comprendre les appels API
5. Explorez les fichiers source

---

## 📞 Besoin d'Aide?

Consultez les README des dossiers backend/ et frontend/ pour plus de détails techniques.

**Bonne utilisation de Finsab! 💰**
