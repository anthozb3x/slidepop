import { CarouselGenerationGraph } from './carousel-graph';
import { 
  CarouselGenerationRequest, 
  CarouselGenerationResponse,
  CarouselProject 
} from '../types/index';

export class CarouselService {
  private generationGraph: CarouselGenerationGraph;

  constructor(openaiApiKey: string) {
    this.generationGraph = new CarouselGenerationGraph(openaiApiKey);
  }

  async generateCarousel(request: CarouselGenerationRequest): Promise<CarouselGenerationResponse> {
    const startTime = Date.now();
    
    try {
      console.log(`🚀 Début de la génération du carrousel: ${request.projectName}`);
      
      const project = await this.generationGraph.generateCarousel(request);
      
      const endTime = Date.now();
      const generationTime = endTime - startTime;

      console.log(`✅ Carrousel généré avec succès en ${generationTime}ms`);

      return {
        success: true,
        project: project,
        message: 'Carrousel généré avec succès',
        generationTime: generationTime,
        tokensUsed: 0 // À implémenter avec le comptage de tokens
      };

    } catch (error) {
      const endTime = Date.now();
      const generationTime = endTime - startTime;

      console.error(`❌ Erreur lors de la génération: ${error}`);

      return {
        success: false,
        project: null as any,
        message: `Erreur lors de la génération: ${error instanceof Error ? error.message : 'Erreur inconnue'}`,
        generationTime: generationTime,
        tokensUsed: 0
      };
    }
  }

  async regenerateCarouselStep(
    projectId: string,
    step: 'content' | 'design' | 'layout',
    request: CarouselGenerationRequest,
    existingData?: any
  ): Promise<CarouselGenerationResponse> {
    const startTime = Date.now();
    
    try {
      console.log(`🔄 Régénération de l'étape ${step} pour le projet ${projectId}`);
      
      const result = await this.generationGraph.regenerateStep(step, request, existingData);
      
      if (!result.success) {
        throw new Error(result.error || 'Échec de la régénération');
      }

      const endTime = Date.now();
      const generationTime = endTime - startTime;

      console.log(`✅ Étape ${step} régénérée avec succès en ${generationTime}ms`);

      return {
        success: true,
        project: null as any, // Le projet complet n'est pas retourné lors de la régénération d'une étape
        message: `Étape ${step} régénérée avec succès`,
        generationTime: generationTime,
        tokensUsed: 0
      };

    } catch (error) {
      const endTime = Date.now();
      const generationTime = endTime - startTime;

      console.error(`❌ Erreur lors de la régénération de l'étape ${step}: ${error}`);

      return {
        success: false,
        project: null as any,
        message: `Erreur lors de la régénération de l'étape ${step}: ${error instanceof Error ? error.message : 'Erreur inconnue'}`,
        generationTime: generationTime,
        tokensUsed: 0
      };
    }
  }

  async getProjectStatus(projectId: string): Promise<any> {
    // À implémenter : récupération du statut d'un projet en cours
    return {
      projectId,
      status: 'completed',
      progress: 100,
      currentStep: null,
      estimatedCompletion: null
    };
  }

  async cancelGeneration(projectId: string): Promise<boolean> {
    // À implémenter : annulation d'une génération en cours
    console.log(`⏹️ Annulation de la génération pour le projet ${projectId}`);
    return true;
  }

  async getGenerationHistory(limit: number = 10): Promise<any[]> {
    // À implémenter : historique des générations
    return [];
  }
}
