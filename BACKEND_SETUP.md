# 🔧 Setup Backend - MÉTHODE RECOMMANDÉE ⭐ 

## ⚡ POUR TESTER MAINTENANT (Recruteurs & Évaluateurs)

```bash
# Terminal 1
cd c:\Users\PC\Desktop\EcoSen_FR
npm install
node api.js

# Terminal 2  
python -m http.server 8000

# Puis: http://localhost:8000
```

---

## ❌ Le Problème Original

Google Vision API ne peut **pas** être appelée directement depuis le navigateur à cause des **erreurs CORS**. Il est nécessaire d'utiliser un **backend proxy**.

## ✅ La Solution

J'ai créé un backend Node.js simple qui:
- Reçoit l'image en Base64 depuis le navigateur
- Appelle Google Vision API de manière sécurisée
- Retourne les résultats au frontend

---

## 🚀 Comment Utiliser

### Étape 1: Installer les dépendances

```bash
cd c:\Users\PC\Desktop\EcoSen_FR
npm install
```

Cela installe:
```json
{
  "express": "^4.18.2",      // Framework web
  "cors": "^2.8.5",          // Gestion CORS
  "axios": "^1.6.0",         // Requêtes HTTP
  "dotenv": "^16.0.3"        // Variables d'environnement
}
```

### Étape 2: Lancer le Backend

**Terminal 1 - Backend (API)**
```bash
cd c:\Users\PC\Desktop\EcoSen_FR
node api.js

# Résultat attendu:
# 🚀 Server running on http://localhost:3000
# 📸 Upload images to http://localhost:3000
```

**Terminal 2 - Frontend (App Web)**
```bash
# Dans un autre terminal
python -m http.server 8000

# ou si Python n'est pas dispo:
npx http-server -p 8000
```

### Étape 3: Tester

Ouvrir: **http://localhost:8000**
- Uploader une image
- ✅ Ça doit fonctionner maintenant!

---

## 📂 Fichiers Modifiés

### Nouveaux Fichiers
- ✅ `api.js` - Backend Express simple

### Fichiers Modifiés
- ✅ `index.html` - Modifié pour appeler `/api/analyze`
- ✅ `package.json` - Ajout dépendances

---

## 🔐 Configuration API Key

### En Développement
La clé API est prédéfinie dans `api.js`:
```javascript
const API_KEY = 'AIzaSyBNyvIoA3BMlZ20DDN7Hfq60D9q6wjeBjU';
```

### En Production
**IMPORTANT**: Avant de déployer:

1. **Créer fichier `.env`**:
```env
GOOGLE_VISION_API_KEY=votre_nouvelle_clé_ici
```

2. **Ou définir variable d'environnement**:
```bash
# Windows
set GOOGLE_VISION_API_KEY=votre_clé

# ou dans Vercel/Netlify dashboard
# Environment Variables > Add
```

3. **Code utilisera automatiquement**:
```javascript
const API_KEY = process.env.GOOGLE_VISION_API_KEY || 'fallback_key';
```

---

## 🚢 Déploiement avec Backend

### Option 1: Vercel (Recommandé)

Vercel peut exécuter `api.js` automatiquement! 

**Créer `vercel.json`**:
```json
{
  "buildCommand": "npm install",
  "devCommand": "node api.js",
  "env": {
    "GOOGLE_VISION_API_KEY": "@google_vision_key"
  }
}
```

Puis:
```bash
vercel env add GOOGLE_VISION_API_KEY
# Entrer votre clé API
vercel --prod
```

### Option 2: Render/Railway

```bash
# Créer app, connecter repo GitHub
# Config: 
# Build command: npm install
# Start command: node api.js
```

### Option 3: Docker

```bash
docker-compose up -d
# Inclut déjà le backend!
```

---

## 🧪 Test Local Complet

### Script de Test (Windows PowerShell)

```powershell
# 1. Installer dépendances
npm install

# 2. Lancer backend en arrière-plan
Start-Job -ScriptBlock {
    Push-Location "c:\Users\PC\Desktop\EcoSen_FR"
    node api.js
}

# 3. Lancer frontend
python -m http.server 8000

# 4. Ouvrir navigateur
Start-Process "http://localhost:8000"

# 5. TESTER: Uploader une image!
```

---

## 🐛 Troubleshooting

### ❌ "Cannot POST /api/analyze"
**Solutions**:
1. Vérifier que le backend (Terminal 1) est lancé
2. Vérifier que port 3000 n'est pas occupé
3. ```bash
   netstat -ano | findstr :3000  # Windows
   lsof -i :3000                  # Mac/Linux
   ```

### ❌ "Error: No API Key"
**Solution**: Vérifier `.env` ou variable d'environnement définie

### ❌ "Cannot find module 'express'"
**Solutions**:
```bash
npm install express cors axios dotenv
# ou
npm install
```

### ❌ "Port 3000 already in use"
**Solution**: Changer le port dans `api.js`:
```javascript
const PORT = process.env.PORT || 4000;  // Utiliser port 4000
```

Et dans `index.html`:
```javascript
const apiUrl = 'http://localhost:4000/api/analyze';
```

### ❌ "Erreur lors de l'analyse"
1. Ouvrir **DevTools** (F12)
2. Onglet **Network**
3. Chercher requête **POST /api/analyze**
4. Voir la réponse exacte
5. Vérifier la clé API en `api.js`

---

## 📝 Architecture Finale

```
CLIENT (index.html)
       ↓ Upload image (Base64)
BACKEND (api.js)
       ↓ Envoie à Google Vision API
GOOGLE VISION API
       ↓ Analyse l'image
BACKEND (reçoit résultats)
       ↓ Retourne JSON au client
CLIENT (affiche résultats)
```

**Pas de CORS error** ✅ Le backend gère tout!

---

## ✨ Bonus: Fonction Debug

Ajouter à `api.js` pour voir les requêtes:

```javascript
app.post('/api/analyze', async (req, res) => {
    const { image } = req.body;
    console.log('📸 Image reçue:', image.substring(0, 50) + '...');
    console.log('📏 Taille:', (image.length / 1024).toFixed(2), 'KB');
    
    try {
        // ... reste du code
        console.log('✅ Analyse réussie!');
    } catch (error) {
        console.error('❌ Erreur:', error.message);
    }
});
```

---

## 🎯 Résumé Commandes

```bash
# Installation
npm install

# Développement (2 terminaux)
Terminal 1: node api.js
Terminal 2: python -m http.server 8000

# Production
vercel --prod
ou
netlify deploy --prod
ou
docker-compose up -d
```

---

**C'est maintenant corrigé! Upload d'images = ✅ FONCTIONNEL**

*Dernière mise à jour: 23 Février 2026*
