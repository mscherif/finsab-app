# Finsab Backend API

Application de gestion budgétaire avec support d'import OFX.

## 🚀 Installation

### Prérequis
- Node.js 16+
- PostgreSQL 12+
- npm ou yarn

### Setup

```bash
# 1. Installer les dépendances
npm install

# 2. Créer le fichier .env
cp .env.example .env

# 3. Configurer les variables d'environnement
# Éditer .env avec vos paramètres de base de données

# 4. Créer la base de données PostgreSQL
createdb finsab_db

# 5. Lancer le serveur en mode développement
npm run dev

# Ou en mode production
npm run build
npm start
```

## 📚 API Documentation

### Authentication

**Register**
```bash
POST /api/auth/register
Content-Type: application/json

{
  "email": "user@example.com",
  "name": "John Doe",
  "password": "securepassword123"
}
```

**Login**
```bash
POST /api/auth/login
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "securepassword123"
}
```

**Get Current User**
```bash
GET /api/auth/me
Authorization: Bearer <token>
```

### Budgets

**List All Budgets**
```bash
GET /api/budgets
Authorization: Bearer <token>
```

**Create Budget**
```bash
POST /api/budgets
Authorization: Bearer <token>
Content-Type: application/json

{
  "name": "Monthly Budget",
  "monthlyIncome": 3000,
  "budgetStartDate": "2024-05-18",
  "budgetDayOfMonth": 18,
  "type": "personal"
}
```

**Get Single Budget**
```bash
GET /api/budgets/{budgetId}
Authorization: Bearer <token>
```

**Update Budget**
```bash
PUT /api/budgets/{budgetId}
Authorization: Bearer <token>
Content-Type: application/json

{
  "name": "Updated Budget",
  "monthlyIncome": 3500
}
```

**Delete Budget**
```bash
DELETE /api/budgets/{budgetId}
Authorization: Bearer <token>
```

### Envelopes (Budget Categories)

**Get Envelopes**
```bash
GET /api/budgets/{budgetId}/envelopes
Authorization: Bearer <token>
```

**Create Envelope**
```bash
POST /api/budgets/{budgetId}/envelopes
Authorization: Bearer <token>
Content-Type: application/json

{
  "name": "Groceries",
  "limit": 500,
  "color": "#FF5733",
  "order": 0
}
```

### Transactions

**Get Transactions**
```bash
GET /api/budgets/{budgetId}/transactions
Authorization: Bearer <token>

# Optional query parameters
?startDate=2024-05-01&endDate=2024-05-31
```

**Create Transaction**
```bash
POST /api/budgets/{budgetId}/transactions
Authorization: Bearer <token>
Content-Type: application/json

{
  "envelopeId": "uuid",
  "amount": 45.50,
  "description": "Grocery shopping",
  "date": "2024-05-18",
  "isChecked": false,
  "notes": "Weekly shopping",
  "beneficiary": "Carrefour"
}
```

**Update Transaction**
```bash
PUT /api/budgets/{budgetId}/transactions/{transactionId}
Authorization: Bearer <token>
Content-Type: application/json

{
  "isChecked": true
}
```

**Delete Transaction**
```bash
DELETE /api/budgets/{budgetId}/transactions/{transactionId}
Authorization: Bearer <token>
```

### Savings Goals

**Get Savings Goals**
```bash
GET /api/budgets/{budgetId}/savings-goals
Authorization: Bearer <token>
```

**Create Savings Goal**
```bash
POST /api/budgets/{budgetId}/savings-goals
Authorization: Bearer <token>
Content-Type: application/json

{
  "name": "Summer Vacation",
  "targetAmount": 2000,
  "monthlyContribution": 200
}
```

### OFX Import

**Upload OFX File**
```bash
POST /api/ofx/upload
Authorization: Bearer <token>
Content-Type: application/json

{
  "budgetId": "uuid",
  "fileContent": "<OFX file content as string>"
}
```

**Confirm Import**
```bash
POST /api/ofx/{importId}/confirm
Authorization: Bearer <token>
Content-Type: application/json

{
  "budgetId": "uuid",
  "envelopeId": "uuid",
  "transactionsToImport": [
    {
      "date": "2024-05-18",
      "amount": 45.50,
      "description": "Supermarket",
      "id": "txn_123"
    }
  ]
}
```

**Get Import History**
```bash
GET /api/ofx/history/{budgetId}
Authorization: Bearer <token>
```

## 🏗️ Architecture

- **Framework**: Express.js
- **ORM**: TypeORM
- **Database**: PostgreSQL
- **Authentication**: JWT
- **Validation**: class-validator
- **Security**: bcryptjs, helmet, rate limiting

## 📁 Project Structure

```
backend/
├── src/
│   ├── config/          # Configuration (JWT, etc.)
│   ├── database/        # Database connection
│   ├── entities/        # TypeORM entities
│   ├── middleware/      # Express middleware
│   ├── routes/          # API routes
│   ├── services/        # Business logic
│   └── index.ts         # Application entry
├── dist/                # Compiled JavaScript
├── package.json
├── tsconfig.json
├── .env.example
└── README.md
```

## 🔒 Security

- Passwords hashed with bcryptjs (12 rounds)
- JWT authentication with 30min access tokens
- CORS configured for frontend origin
- Rate limiting on API endpoints
- Helmet.js for HTTP headers
- Input validation on all endpoints

## 🧪 Testing

```bash
npm test
```

## 🚢 Deployment

For production deployment:

1. Set `NODE_ENV=production`
2. Update database credentials
3. Use strong JWT_SECRET
4. Enable HTTPS
5. Configure CORS_ORIGIN
6. Set up environment variables in your hosting platform

## 📝 Environment Variables

See `.env.example` for all required variables.

## 🤝 Contributing

Contributions welcome! Please follow the code structure and add tests for new features.

## 📄 License

MIT
