# 🚀 Configuration de SlidePop AI Agent

## 📋 Prérequis

- Node.js 18+ installé
- Clé API OpenAI valide
- Port 3001 disponible

## ⚙️ Configuration

### 1. Créer le fichier .env

Créez un fichier `.env` à la racine du projet avec le contenu suivant :

```env
# Configuration OpenAI (REQUIS)
OPENAI_API_KEY=sk-your_openai_api_key_here

# Configuration du serveur
PORT=3001
HOST=localhost

# Configuration CORS
CORS_ORIGIN=http://localhost:3000,http://localhost:3001
CORS_CREDENTIALS=true

# Configuration des agents (optionnel)
CONTENT_TEMPERATURE=0.7
DESIGN_TEMPERATURE=0.8
LAYOUT_TEMPERATURE=0.6

# Configuration LangChain (optionnel)
LANGCHAIN_TRACING_V2=false
LANGCHAIN_ENDPOINT=https://api.smith.langchain.com
LANGCHAIN_API_KEY=your_langchain_api_key_here
LANGCHAIN_PROJECT=slidepop
```

### 2. Installer les dépendances

```bash
npm install
```

### 3. Compiler le projet

```bash
npm run build
```

## 🚀 Démarrage

### Mode développement (avec rechargement automatique)

```bash
npm run dev
```

### Mode production

```bash
npm run build
npm start
```

### Script Windows

Double-cliquez sur `start.bat` ou exécutez :

```cmd
start.bat
```

## 🧪 Test

### 1. Vérifier que le serveur fonctionne

```bash
curl http://localhost:3001/health
```

Réponse attendue :
```json
{
  "status": "healthy",
  "service": "SlidePop AI Agent",
  "timestamp": "2025-08-18T...",
  "version": "1.0.0"
}
```

### 2. Tester la génération d'un carrousel

Utilisez le fichier `test-api.http` avec VS Code ou un autre client HTTP.

Exemple de requête :
```bash
curl -X POST http://localhost:3001/api/carousel/generate \
  -H "Content-Type: application/json" \
  -d '{
    "projectName": "Test Marketing",
    "description": "Carrousel de test",
    "type": "marketing",
    "targetAudience": "Professionnels",
    "keyMessages": ["Innovation", "Croissance"],
    "numberOfSlides": 3
  }'
```

## 🔧 Dépannage

### Erreur "OPENAI_API_KEY manquante"
- Vérifiez que le fichier `.env` existe
- Vérifiez que la clé API est correcte
- Redémarrez le serveur

### Erreur de port déjà utilisé
- Changez le port dans `.env` : `PORT=3002`
- Ou arrêtez le processus qui utilise le port 3001

### Erreur de compilation TypeScript
- Vérifiez que toutes les dépendances sont installées
- Exécutez `npm run build` pour voir les erreurs détaillées

## 📚 Documentation

- `README.md` : Documentation complète du projet
- `src/types/` : Types TypeScript et interfaces
- `src/agents/` : Agents IA spécialisés
- `src/services/` : Services métier et orchestration

## 🔗 Intégration avec le frontend

Le serveur est configuré pour accepter les requêtes du frontend sur `http://localhost:3000`.

Pour tester l'intégration complète :
1. Démarrez le frontend sur le port 3000
2. Démarrez l'agent IA sur le port 3001
3. Testez la génération depuis l'interface utilisateur

## 📞 Support

En cas de problème :
1. Vérifiez les logs du serveur
2. Consultez la documentation des types
3. Testez avec l'endpoint `/health`
4. Vérifiez votre clé API OpenAI
