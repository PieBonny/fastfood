# FastFood - Guide de Déploiement sur Vercel

## Étapes rapides

### 1. Préparation du repo GitHub
```bash
git init
git add .
git commit -m "Initial commit: FastFood app"
git branch -M main
git remote add origin https://github.com/votre-username/fastfood.git
git push -u origin main
```

### 2. Configuration Vercel

1. Allez sur [vercel.com](https://vercel.com)
2. Cliquez sur "New Project"
3. Importer votre repository GitHub
4. Configurez les variables d'environnement:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
   - `VITE_STRIPE_PUBLIC_KEY`

5. Cliquez sur "Deploy"

### 3. Configuration du domaine

1. Dans les paramètres Vercel, allez à "Domains"
2. Ajoutez votre domaine personnalisé
3. Suivez les instructions DNS

## Variables d'environnement Vercel

```
VITE_SUPABASE_URL=https://xxxx.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
VITE_STRIPE_PUBLIC_KEY=pk_test_...
VITE_API_URL=https://votre-api.com/api
```

## Monitoring et Analytics

Vercel fournit:
- Performance analytics
- Error tracking
- Log viewing
- Deployment history

## Optimisations pour Production

✅ Build Vite optimisé
✅ Code splitting automatique
✅ CDN Vercel Edge Network
✅ Compression automatique
✅ Lazy loading des images

## Support Vercel

Documentation: [vercel.com/docs](https://vercel.com/docs)
