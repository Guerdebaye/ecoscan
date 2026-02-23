# 🎨 Guide de Personnalisation - EcoScan FR

## Personnaliser les Couleurs

### Palette Par Défaut
```css
Primaire (Écologie):     #10b981 (Vert Émeraude)
Secondaire (France):     #0055A4 (Bleu France)
Dark Background:         #0f172a (Slate 900)
Light Text:              #f1f5f9 (Slate 50)
```

### Personnaliser dans index.html

**Localisation**: Dans la section `<style>` (lignes 60-80)

#### Méthode 1: Trouver & Remplacer

```bash
# Remplacer TOUS les verts par votre couleur
#10b981 → #couleurnouvelle

# Remplacer TOUS les bleus par votre couleur
#0055A4 → #couleurnouvelle
```

#### Méthode 2: Éditer les Variables CSS

Ajouter au début du `<style>`:
```css
:root {
  --color-primary: #10b981;     /* Votre couleur primaire */
  --color-secondary: #0055A4;   /* Votre couleur secondaire */
  --color-bg: #0f172a;          /* Votre couleur fond */
}
```

Puis utiliser partout:
```css
.btn-primary {
  background: linear-gradient(135deg, var(--color-primary) 0%, ...);
}
```

---

## Personnaliser le Logo & Branding

### Logo Texte (Emoji actuel)

**Trouver**: Ligne ~90 dans le header
```html
<div class="w-10 h-10 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-lg flex items-center justify-center font-bold text-lg">
    🌱
</div>
```

**Remplacer 🌱 par**:
- Autre emoji: ♻️, 🌍, ⚡, 🔧
- Initiales: "EC" pour "EcoScan"
- Logo image: `<img src="logo.png" alt="Logo">`

### Nom Application

**Trouver**: Ligne ~95
```html
<h1 class="font-display font-bold text-lg">EcoScan FR</h1>
<p class="text-xs text-emerald-400">Hackathon Edition</p>
```

**Remplacer**:
```html
<h1 class="font-display font-bold text-lg">Votre Nom App</h1>
<p class="text-xs text-emerald-400">Votre Soustitre</p>
```

---

## Personnaliser les Textes

### Texte Hero (Titre principal)

**Ligne ~130**:
```html
<h1 class="font-display font-black text-4xl sm:text-5xl lg:text-6xl mb-6 leading-tight">
    <span class="bg-gradient-to-r from-emerald-400 to-blue-400 bg-clip-text text-transparent">
        Réparer est un Super-Pouvoir
    </span>
</h1>
```

Remplacer par votre titre!

### Sous-titre

**Ligne ~140**:
```html
<p class="text-lg sm:text-xl text-gray-300 mb-12 max-w-3xl mx-auto">
    Utilisez l'intelligence artificielle pour décoder l'indice de réparabilité...
</p>
```

### Widget Impact Global

**Ligne ~150**:
```html
<p class="text-sm text-gray-400 mb-1">Impact Global</p>
<p class="text-3xl font-bold text-emerald-400 counter">
    <span id="coCounter">245</span> kg CO₂ économisés
</p>
```

---

## Personnaliser les APIs & Services

### Google Vision API

**Clé API**: Ligne ~420
```javascript
const API_KEY = 'AIzaSyBNyvIoA3BMlZ20DDN7Hfq60D9q6wjeBjU';
```

**Pour Production** (sécurité):
```javascript
// Ne JAMAIS hardcoder en prod!
const API_KEY = process.env.GOOGLE_VISION_API_KEY;

// Ou mieux: appeler votre backend
const response = await fetch('/api/analyze', {
    method: 'POST',
    body: formData
});
```

### URLs API Backend (Futur)

**Ligne ~425-430**:
```javascript
const REPAIR_API_URL = 'http://localhost:3000/api/repairs';
const LOCATOR_API_URL = 'http://localhost:3000/api/qualirepair';
```

Metter les bonnes URLs de vos serveurs.

---

## Personnaliser les Animations

### Vitesse Scan Laser

**Trouver**: Dans `<style>` la règle `@keyframes scan-laser`

```css
@keyframes scan-laser {
    0% { left: -100%; }
    50% { left: 100%; }
    100% { left: 100%; }
}

.laser-scan.active {
    animation: scan-laser 1.5s ease-in-out forwards;  ← Durée ici
}
```

Valeurs recommandées:
- Rapide: 1s
- Normal: 1.5s
- Lent: 2s

### Durée Fade In

**Ligne ~600**:
```css
@keyframes fadeIn {
    from { opacity: 0; transform: translateY(20px); }
    to { opacity: 1; transform: translateY(0); }
}

.fade-in {
    animation: fadeIn 0.5s ease-in;  ← Durée ici
}
```

### Vitesse Boutons Hover

**Ligne ~50**:
```css
.btn-primary {
    transition: all 0.3s ease;  ← Vitesse ici
}
```

---

## Personnaliser les Diagnostics Générés

### Les 3 Problèmes Standard

**Ligne ~860**:
```javascript
const diagnostics = [
    {
        problem: 'Batterie Dégradée',
        solution: 'Remplacement batterie officiel',
        cost: 45,
        severity: 'high'
    },
    {
        problem: 'Écran/Vitre Fissurée',
        solution: 'Remplacement écran de haute qualité',
        cost: 120,
        severity: 'high'
    },
    {
        problem: 'Système Surchauffant',
        solution: 'Nettoyage condensateurs + pâte thermique',
        cost: 25,
        severity: 'medium'
    }
];
```

**À Personaliser**:
1. Ajouter plus de diagnostics possibles
2. Changer textes des solutions
3. Ajuster coûts selon votre région
4. Changer severité ('high', 'medium', 'low')

**Exemple Ajout**:
```javascript
{
    problem: 'Clavier Défaillant',
    solution: 'Nettoyage professionnel ou remplacement',
    cost: 35,
    severity: 'medium'
}
```

### Réparateurs Listés

**Ligne ~920**:
```javascript
const shops = [
    { name: 'QualiRépair Express', distance: '2.3 km', rating: 4.8 },
    { name: 'TechRepair Pro', distance: '5.1 km', rating: 4.6 },
    { name: 'EcoRepair Center', distance: '7.8 km', rating: 4.9 }
];
```

Remplacer par vos vrais réparateurs ou générer dynamiquement via API!

---

## Personnaliser les Formules de Calcul

### Score de Réparabilité

**Ligne ~795**:
```javascript
let reparabilityScore = 6;  // Score par défaut

if (deviceLabels.some(l => l.includes('phone'))) {
    reparabilityScore = 5;  // Téléphones = plus difficiles
} else if (deviceLabels.some(l => l.includes('appliance'))) {
    reparabilityScore = 8;  // Électroménager = plus facile
}

// Ajouter randomisation
reparabilityScore = Math.max(1, Math.min(10, 
    reparabilityScore + Math.floor(Math.random() * 3) - 1
));
```

**À modifier**:
1. Changer scores par défaut
2. Ajouter plus de catégories device
3. Remplacer randomisation par vraie logique IA

### Coût Estimé

**Ligne ~870**:
```javascript
cost: Math.floor(Math.random() * 50) + 30  // 30-80€
```

**Variantes**:
```javascript
Math.random() * 100 + 50    // 50-150€
Math.random() * 20 + 15     // 15-35€
```

### Impact CO₂

**Ligne ~865**:
```javascript
coSavings: Math.floor(Math.random() * 15) + 8  // 8-23 kg CO₂
```

Basé sur formule:
```
CO₂ sauvé = (Poids produit) × (Coefficient émission)
          = 2 kg × (6 à 10 kg CO₂/kg produit)
          = 12 to 20 kg CO₂
```

---

## Personnaliser les Messages Toast

### Format Toast

**Ligne ~785**:
```javascript
function showToast(message, type = 'info') {
    const toast = document.createElement('div');
    toast.className = `glass rounded-lg p-4 ...`;
    toast.innerHTML = `
        <p class="text-sm ${type === 'error' ? 'text-red-300' : 'text-emerald-300'}">
            ${message}
        </p>
    `;
}
```

**Ajouter types**:
```javascript
// type: 'success', 'error', 'warning', 'info'
```

**Exemples d'utilisation**:
```javascript
showToast('Image uploadée avec succès!', 'success');
showToast('Erreur: Fichier trop volumineux', 'error');
showToast('Analyse en cours...', 'info');
```

---

## Personnaliser le Tableau de Bord

### Titre "Indice de Réparabilité"

**Ligne ~320**:
Changer le texte h3

### Interprétations Score

**Fonction `getScoreInterpretation()`** Ligne ~925:
```javascript
if (score >= 8) {
    return '✅ Très facile à réparer ! ...';
} else if (score >= 6) { ... }
```

Personnaliser messages selon votre tone de voice.

---

## Personnaliser les Sections Complètes

### Ajouter une Section

**Exemple: Section FAQ avant footer**

```html
<section class="px-4 sm:px-6 lg:px-8 py-12">
    <div class="max-w-4xl mx-auto">
        <h2 class="font-display font-bold text-3xl mb-8">Questions Fréquentes</h2>
        <div class="glass rounded-2xl p-8">
            <details>
                <summary>Puis-je réparer moi-même?</summary>
                <p>Oui si le score est 7+...</p>
            </details>
        </div>
    </div>
</section>
```

### Supprimer une Section

Chercher `<section id="...">` et supprimer complètement ou ajouter `hidden` class.

---

## Variables d'Environnement (Production)

### Créer .env local

```bash
cp .env.example .env
```

###.env contenu personnalisé:

```env
# Production settings
ENVIRONMENT=production
DARK_MODE=true

# API Keys
GOOGLE_VISION_API_KEY=votre_vraie_cle_ici
REPAIR_API_URL=https://api.ecoscan-fr.dev
LOCATOR_API_URL=https://locator.ecoscan-fr.dev

# Feature Flags
ENABLE_CAMERA=true
ENABLE_BLOCKCHAIN=false
ENABLE_DEBUG=false

# Analytics
ANALYTICS_ID=GA-123456789
SENTRY_DSN=https://xxx@sentry.io/yyy
```

---

## Checklist Avant Publication

- [ ] Logo personnalisé
- [ ] Couleurs changées (primaire + secondaire)
- [ ] Titres modifiés
- [ ] Solutions diagnostics alignées avec votre logique
- [ ] Réparateurs actualisés (ou API)
- [ ] API keys d'environnement configurée
- [ ] Messages génériques personnalisés
- [ ] Liens de support actualisés
- [ ] Testé sur mobile & desktop
- [ ] Lighthouse score > 90

---

## Support Personnalisation

**Besoin aide?**
- 📚 Voir TECHNICAL.md pour architecture
- 🔍 Utiliser DevTools (F12) pour déboguer
- 💬 Poser question sur Discord
- 📧 Email support@

---

**Documentation Personnalisation: Complète ✅**
