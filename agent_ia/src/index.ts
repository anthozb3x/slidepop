import express from 'express';
import cors from 'cors';
import { CarouselService } from './services/carousel-service';
import { CarouselGenerationRequest } from './types/index';
import config from './config';

const app = express();
const PORT = config.server.port;

// Middleware
app.use(cors(config.server.cors));
app.use(express.json({ limit: config.limits.maxRequestSize }));
app.use(express.urlencoded({ extended: true }));

// Initialisation du service de génération de carrousels
const carouselService = new CarouselService(config.openai.apiKey);

// Routes de l'API

// Route de santé
app.get('/health', (req, res) => {
  res.json({
    status: 'healthy',
    service: 'SlidePop AI Agent',
    timestamp: new Date().toISOString(),
    version: '1.0.0'
  });
});

// Route de génération de carrousel
app.post('/api/carousel/generate', async (req, res) => {
  try {
    const request: CarouselGenerationRequest = req.body;
    
    // Validation basique de la requête
    if (!request.projectName || !request.description || !request.type) {
      return res.status(400).json({
        success: false,
        error: 'Données de requête incomplètes. projectName, description et type sont requis.'
      });
    }

    console.log(`📝 Nouvelle demande de génération: ${request.projectName}`);
    
    const result = await carouselService.generateCarousel(request);
    
    if (result.success) {
      res.status(200).json(result);
    } else {
      res.status(500).json(result);
    }
    
    return;
  } catch (error) {
    console.error('❌ Erreur lors de la génération:', error);
    res.status(500).json({
      success: false,
      error: 'Erreur interne du serveur',
      message: error instanceof Error ? error.message : 'Erreur inconnue'
    });
    return;
  }
});

// Route de régénération d'une étape
app.post('/api/carousel/regenerate', async (req, res) => {
  try {
    const { projectId, step } = req.body;
    const { request, existingData } = req.body;
    
    if (!['content', 'design', 'layout'].includes(step)) {
      return res.status(400).json({
        success: false,
        error: 'Étape invalide. Doit être content, design ou layout.'
      });
    }

    console.log(`🔄 Régénération de l'étape ${step} pour le projet ${projectId}`);
    
    const result = await carouselService.regenerateCarouselStep(
      projectId,
      step as 'content' | 'design' | 'layout',
      request,
      existingData
    );
    
    if (result.success) {
      res.status(200).json(result);
    } else {
      res.status(500).json(result);
    }
    
    return;
  } catch (error) {
    console.error('❌ Erreur lors de la régénération:', error);
    res.status(500).json({
      success: false,
      error: 'Erreur interne du serveur',
      message: error instanceof Error ? error.message : 'Erreur inconnue'
    });
    return;
  }
});

// Route de statut d'un projet
app.post('/api/carousel/status', async (req, res) => {
  try {
    const { projectId } = req.body;
    
    const status = await carouselService.getProjectStatus(projectId);
    res.status(200).json({
      success: true,
      data: status
    });
    
  } catch (error) {
    console.error('❌ Erreur lors de la récupération du statut:', error);
    res.status(500).json({
      success: false,
      error: 'Erreur interne du serveur',
      message: error instanceof Error ? error.message : 'Erreur inconnue'
    });
  }
});

// Route d'annulation d'une génération
app.post('/api/carousel/cancel', async (req, res) => {
  try {
    const { projectId } = req.body;
    
    const cancelled = await carouselService.cancelGeneration(projectId);
    
    res.status(200).json({
      success: true,
      data: { cancelled }
    });
    
  } catch (error) {
    console.error('❌ Erreur lors de l\'annulation:', error);
    res.status(500).json({
      success: false,
      error: 'Erreur interne du serveur',
      message: error instanceof Error ? error.message : 'Erreur inconnue'
    });
  }
});

// Route d'historique des générations
app.get('/api/carousel/history', async (req, res) => {
  try {
    const limit = parseInt(req.query.limit as string) || 10;
    
    const history = await carouselService.getGenerationHistory(limit);
    
    res.status(200).json({
      success: true,
      data: history
    });
    
  } catch (error) {
    console.error('❌ Erreur lors de la récupération de l\'historique:', error);
    res.status(500).json({
      success: false,
      error: 'Erreur interne du serveur',
      message: error instanceof Error ? error.message : 'Erreur inconnue'
    });
  }
});

// Gestion des erreurs 404 - Route simplifiée sans wildcard problématique
app.use((req, res) => {
  res.status(404).json({
    success: false,
    error: 'Route non trouvée',
    path: req.originalUrl
  });
});

// Gestion globale des erreurs
app.use((error: any, req: express.Request, res: express.Response, next: express.NextFunction) => {
  console.error('❌ Erreur globale:', error);
  res.status(500).json({
    success: false,
    error: 'Erreur interne du serveur',
    message: error.message || 'Erreur inconnue'
  });
});

// Démarrage du serveur
app.listen(PORT, () => {
  console.log(`🚀 Serveur SlidePop AI Agent démarré sur le port ${PORT}`);
  console.log(`📊 Endpoint de santé: http://localhost:${PORT}/health`);
  console.log(`🎨 API de génération: http://localhost:${PORT}/api/carousel/generate`);
  console.log(`🔄 API de régénération: http://localhost:${PORT}/api/carousel/regenerate`);
  console.log(`📈 API de statut: http://localhost:${PORT}/api/carousel/status`);
  console.log(`⏹️ API d'annulation: http://localhost:${PORT}/api/carousel/cancel`);
  console.log(`📚 API d'historique: http://localhost:${PORT}/api/carousel/history`);
});

// Gestion de l'arrêt gracieux
process.on('SIGTERM', () => {
  console.log('🛑 Signal SIGTERM reçu, arrêt gracieux du serveur...');
  process.exit(0);
});

process.on('SIGINT', () => {
  console.log('🛑 Signal SIGINT reçu, arrêt gracieux du serveur...');
  process.exit(0);
});
