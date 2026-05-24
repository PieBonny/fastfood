# 🍔 FastFood App - Système de Commande Moderne

Une application de prise de commande de fast-food complète, construite avec **React**, **TypeScript**, **Tailwind CSS** et **Supabase**.

## 🚀 Fonctionnalités

### 📱 Côté Client
- **Menu Interactif :** Parcourez les produits par catégorie avec des animations fluides.
- **Panier Persistant :** Gestion du panier avec stockage local (Zustand + Persist).
- **Commande Rapide :** Processus de commande simple avec validation immédiate.
- **Design Responsive :** Optimisé pour mobile, tablette et desktop.

### 🛠️ Côté Admin
- **Tableau de Bord :** Statistiques en temps réel (Revenu, Commandes en cours, Total).
- **Gestion des Commandes :** Suivi en temps réel des commandes via Supabase Realtime.
- **Mise à jour des Statuts :** Changez l'état des commandes (En cours -> Prêt -> Livré) en un clic.
- **Gestion de l'Inventaire :** Visualisez et gérez votre catalogue de produits.

## 🛠️ Stack Technique
- **Frontend :** React 18, Vite, TypeScript
- **Styling :** Tailwind CSS, Framer Motion (animations)
- **State Management :** Zustand
- **Backend/Base de données :** Supabase (PostgreSQL + Realtime)
- **Icônes :** Lucide React

## 📦 Installation et Configuration Locale

1. **Cloner le projet :**
   ```bash
   git clone <votre-repo-url>
   cd fastfood
   ```

2. **Installer les dépendances :**
   ```bash
   npm install
   ```

3. **Configurer les variables d'environnement :**
   Créez un fichier `.env` à la racine et ajoutez vos clés Supabase :
   ```env
   VITE_SUPABASE_URL=votre_url_supabase
   VITE_SUPABASE_ANON_KEY=votre_cle_anon_supabase
   ```

4. **Lancer le serveur de développement :**
   ```bash
   npm run dev
   ```

## 🚀 Déploiement sur Vercel

1. Poussez votre code sur un dépôt GitHub.
2. Connectez votre dépôt à Vercel.
3. Ajoutez les variables d'environnement `VITE_SUPABASE_URL` et `VITE_SUPABASE_ANON_KEY` dans les paramètres Vercel.
4. Déployez !

## 🗄️ Schéma de Base de Données (Supabase)

Exécutez ce SQL dans votre éditeur Supabase pour initialiser les tables :

```sql
-- Activez l'extension pour les UUID
create extension if not exists "uuid-ossp";

-- Table des catégories
CREATE TABLE categories (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  icon TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Table des produits
CREATE TABLE products (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  description TEXT,
  price DECIMAL(10,2) NOT NULL,
  image_url TEXT,
  category_id UUID REFERENCES categories(id) ON DELETE CASCADE,
  is_available BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Table des commandes
CREATE TABLE orders (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  customer_name TEXT NOT NULL,
  total_price DECIMAL(10,2) NOT NULL,
  status TEXT DEFAULT 'pending',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Table des items de commande
CREATE TABLE order_items (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  order_id UUID REFERENCES orders(id) ON DELETE CASCADE,
  product_id UUID REFERENCES products(id),
  quantity INTEGER NOT NULL,
  price_at_time DECIMAL(10,2) NOT NULL
);
```
