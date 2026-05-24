# FastFood - Système de Gestion de Commandes

Une application React moderne et complète pour un restaurant de fast food avec dashboards client et admin.

## 🚀 Fonctionnalités

### Client
- ✅ Authentification utilisateur (inscription/connexion)
- ✅ Consultez le menu avec les catégories
- ✅ Panier avec gestion des quantités
- ✅ Réservation avec options de livraison/à emporter
- ✅ Suivi des commandes en temps réel
- ✅ Historique des commandes

### Admin
- ✅ Dashboard avec statistiques
- ✅ Gestion des produits (CRUD)
- ✅ Gestion des commandes avec statuts
- ✅ Suivi des revenus
- ✅ Graphiques et analytics

## 🛠️ Stack Technologique

- **Frontend**: React 19 + TypeScript
- **Styling**: Tailwind CSS
- **Routing**: React Router v6
- **State Management**: Redux Toolkit
- **API**: React Query + Axios
- **Database**: Supabase (PostgreSQL)
- **Payment**: Stripe (ready to integrate)
- **Build Tool**: Vite
- **Icons**: Lucide React
- **Charts**: Recharts

## 📦 Installation

1. **Installer les dépendances**
```bash
npm install
```

2. **Configurer les variables d'environnement**

Créez un fichier `.env.local` à la racine:
```
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key
VITE_STRIPE_PUBLIC_KEY=pk_test_your_key
VITE_API_URL=http://localhost:3000/api
```

3. **Lancer le serveur de développement**
```bash
npm run dev
```

L'application sera accessible à `http://localhost:5173`

## 🏗️ Structure du Projet

```
src/
├── components/          # Composants réutilisables
│   ├── Header.tsx
│   ├── Footer.tsx
│   ├── ProductCard.tsx
│   ├── OrderItem.tsx
│   └── Button.tsx
├── pages/               # Pages de l'application
│   ├── HomePage.tsx
│   ├── MenuPage.tsx
│   ├── CartPage.tsx
│   ├── LoginPage.tsx
│   ├── SignupPage.tsx
│   ├── OrdersPage.tsx
│   ├── OrderDetailsPage.tsx
│   ├── AdminDashboardPage.tsx
│   ├── AdminOrdersPage.tsx
│   └── AdminProductsPage.tsx
├── layouts/             # Layouts
│   ├── MainLayout.tsx
│   └── AdminLayout.tsx
├── services/            # Services API et Supabase
│   ├── supabase.ts
│   └── api.ts
├── store/               # Redux store
│   ├── authSlice.ts
│   ├── cartSlice.ts
│   └── index.ts
├── hooks/               # Custom hooks
│   ├── useAuth.ts
│   ├── useQuery.ts
│   └── useCustom.ts
├── types/               # Types TypeScript
│   └── index.ts
├── utils/               # Fonctions utilitaires
│   └── helpers.ts
└── App.tsx              # Application principale
```

## 🔐 Authentification

L'application utilise Supabase Auth avec:
- Inscription par email
- Connexion sécurisée
- JWT tokens automatiques
- Gestion des sessions

## 💳 Configuration Supabase

### Tables à créer:

```sql
-- Users
CREATE TABLE users (
  id UUID PRIMARY KEY,
  email VARCHAR UNIQUE NOT NULL,
  name VARCHAR NOT NULL,
  role VARCHAR DEFAULT 'customer',
  phone VARCHAR,
  address TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Categories
CREATE TABLE categories (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name VARCHAR NOT NULL,
  description TEXT,
  image TEXT
);

-- Menu Items
CREATE TABLE menu_items (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name VARCHAR NOT NULL,
  description TEXT,
  price DECIMAL,
  categoryId UUID REFERENCES categories(id),
  image TEXT,
  available BOOLEAN DEFAULT true,
  preparationTime INTEGER,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Orders
CREATE TABLE orders (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  userId UUID REFERENCES users(id),
  totalPrice DECIMAL,
  status VARCHAR,
  deliveryType VARCHAR,
  deliveryAddress TEXT,
  notes TEXT,
  estimatedTime INTEGER,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP,
  completedAt TIMESTAMP
);

-- Order Items
CREATE TABLE order_items (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  orderId UUID REFERENCES orders(id),
  menuItemId UUID REFERENCES menu_items(id),
  quantity INTEGER,
  price DECIMAL,
  specialInstructions TEXT
);

-- Reviews
CREATE TABLE reviews (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  orderId UUID REFERENCES orders(id),
  userId UUID REFERENCES users(id),
  rating INTEGER,
  comment TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

## 🚀 Déploiement sur Vercel

1. **Pousser votre code sur GitHub**
```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/votre-username/fastfood.git
git push -u origin main
```

2. **Importer le projet dans Vercel**
- Allez à [vercel.com](https://vercel.com)
- Connectez votre compte GitHub
- Importez le repository
- Configurez les variables d'environnement

3. **Déployer**
```bash
npm run build
```

## 📱 Responsive Design

L'application est entièrement responsive:
- Mobile first design
- Breakpoints: sm (640px), md (768px), lg (1024px), xl (1280px)

## 🎨 Palette de Couleurs

- **Primary**: #FF6B35 (Orange)
- **Secondary**: #004E89 (Bleu)
- **Accent**: #F77F00 (Orange foncé)

## 🔧 Commandes Disponibles

```bash
# Développement
npm run dev

# Build
npm run build

# Preview
npm run preview

# Lint
npm run lint

# Type check
npm run type-check
```

## 📝 À faire

- [ ] Intégration Stripe pour les paiements
- [ ] WebSocket pour les mises à jour en temps réel
- [ ] Système de notation et avis
- [ ] Promotions et codes promo
- [ ] Email notifications
- [ ] SMS notifications
- [ ] PWA support
- [ ] Tests unitaires
- [ ] Tests d'intégration

## 🤝 Contribution

Les contributions sont bienvenues! N'hésitez pas à ouvrir des issues ou des pull requests.

## 📄 Licence

MIT

## 👨‍💻 Support

Pour toute question, contactez: [votre-email@example.com]
