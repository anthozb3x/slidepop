# SlidePop AI Agent

Agent IA pour la génération de carrousels avec LangChain et LangGraph.

## 🚀 Fonctionnalités

- **Génération complète de carrousels** : Contenu, design et layout en une seule requête
- **Mode hybride** : Possibilité de régénérer uniquement le contenu, le design ou le layout
- **Architecture modulaire** : Agents spécialisés pour chaque aspect de la génération
- **API REST complète** : Interface simple pour intégration avec le frontend
- **Workflow LangGraph** : Orchestration intelligente des étapes de génération

## 🏗️ Architecture

### Agents IA

1. **ContentGenerationAgent** : Génère le contenu des slides (titres, textes, CTA)
2. **DesignGenerationAgent** : Crée le système de design (couleurs, typographie, espacement)
3. **LayoutGenerationAgent** : Génère la mise en page et le positionnement des éléments

### Workflow LangGraph

```
generate_content → generate_design → generate_layout → assemble_carousel
```

Chaque étape est **idempotente** et peut être régénérée indépendamment.

## 📦 Installation

```bash
# Installer les dépendances
npm install

# Créer le fichier .env
cp .env.example .env
# Éditer .env avec votre clé API OpenAI
```

## 🔧 Configuration

Créez un fichier `.env` avec :

```env
OPENAI_API_KEY=your_openai_api_key_here
PORT=3001
NODE_ENV=development
```

## 🚀 Utilisation

### Démarrage du serveur

```bash
# Mode développement
npm run dev

# Mode production
npm run build
npm start
```

### API Endpoints

#### 1. Génération de carrousel
```http
POST /api/carousel/generate
Content-Type: application/json

{
  "projectName": "Présentation Marketing Q1",
  "description": "Carrousel pour la stratégie marketing Q1",
  "type": "marketing",
  "targetAudience": "Professionnels du marketing",
  "keyMessages": ["Innovation", "Croissance", "ROI"],
  "numberOfSlides": 5,
  "stylePreferences": {
    "mood": "professional",
    "colors": ["#3b82f6", "#1e40af"],
    "fonts": ["Inter", "Roboto"]
  }
}
```

#### 2. Régénération d'une étape
```http
POST /api/carousel/{projectId}/regenerate/{step}
Content-Type: application/json

{
  "request": { ... },
  "existingData": { ... }
}
```

Où `{step}` peut être : `content`, `design`, ou `layout`

#### 3. Statut d'un projet
```http
GET /api/carousel/{projectId}/status
```

#### 4. Annulation d'une génération
```http
POST /api/carousel/{projectId}/cancel
```

#### 5. Historique des générations
```http
GET /api/carousel/history?limit=10
```

## 🎯 Exemples d'utilisation

### Génération complète
```typescript
import { CarouselService } from './src/services';

const service = new CarouselService(process.env.OPENAI_API_KEY!);

const request = {
  projectName: "Portfolio Tech",
  description: "Présentation de nos solutions technologiques",
  type: "portfolio",
  targetAudience: "Directeurs techniques",
  keyMessages: ["Innovation", "Fiabilité", "Performance"],
  numberOfSlides: 6
};

const result = await service.generateCarousel(request);
console.log(result.project);
```

### Régénération d'une étape
```typescript
// Régénérer uniquement le design
const designResult = await service.regenerateCarouselStep(
  'project_123',
  'design',
  request,
  existingProject
);
```

## 🔍 Structure des données

### CarouselProject
```typescript
interface CarouselProject {
  id: string;
  name: string;
  description: string;
  type: 'marketing' | 'product' | 'portfolio' | 'event' | 'education' | 'corporate';
  status: 'draft' | 'in_progress' | 'completed' | 'archived';
  progress: number;
  slides: CarouselSlide[];
  metadata: {
    createdAt: Date;
    updatedAt: Date;
    tags: string[];
  };
}
```

### CarouselSlide
```typescript
interface CarouselSlide {
  id: string;
  order: number;
  content: SlideContent;
  layout: SlideLayout;
  design: SlideDesign;
}
```

## 🛠️ Développement

### Structure des dossiers
```
src/
├── agents/           # Agents IA spécialisés
├── services/         # Services métier et orchestration
├── types/           # Types TypeScript
└── index.ts         # Point d'entrée du serveur
```

### Ajout d'un nouvel agent
1. Créer la classe dans `src/agents/`
2. Implémenter l'interface `GraphNode`
3. Ajouter le nœud dans `CarouselGenerationGraph`
4. Mettre à jour les types si nécessaire

### Tests
```bash
# À implémenter
npm test
```

## 📊 Monitoring

Le serveur expose des logs détaillés :
- 🚀 Début de génération
- ✅ Succès des étapes
- ❌ Erreurs et exceptions
- 🔄 Régénérations
- ⏹️ Annulations

## 🔒 Sécurité

- Validation des entrées utilisateur
- Limitation de la taille des requêtes (10MB)
- Gestion des erreurs sans exposition de données sensibles
- CORS configuré pour le développement

## 🚧 Limitations actuelles

- Pas de persistance des projets (à implémenter avec une base de données)
- Pas de comptage de tokens OpenAI
- Pas de système de cache
- Pas de gestion des sessions utilisateur

## 🔮 Roadmap

- [ ] Persistance des projets avec base de données
- [ ] Système de cache Redis
- [ ] Authentification et autorisation
- [ ] Comptage des tokens et facturation
- [ ] Interface d'administration
- [ ] Tests unitaires et d'intégration
- [ ] Monitoring et métriques
- [ ] Support multi-langues
- [ ] Templates prédéfinis
- [ ] Export vers différents formats

## 📞 Support

Pour toute question ou problème :
1. Vérifiez les logs du serveur
2. Consultez la documentation des types
3. Testez avec l'endpoint `/health`
4. Vérifiez votre clé API OpenAI

## 📄 Licence

ISC
