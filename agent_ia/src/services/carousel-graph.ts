import { StateGraph, START, END, Annotation } from '@langchain/langgraph';
import { ContentGenerationAgent } from '../agents/content-agent';
import { DesignGenerationAgent } from '../agents/design-agent';
import { LayoutGenerationAgent } from '../agents/layout-agent';
import {
  CarouselGenerationRequest,
  CarouselProject,
  CarouselSlide,
  ContentGenerationResult,
  DesignGenerationResult,
  LayoutGenerationResult
} from '../types/index';

export class CarouselGenerationGraph {
  private contentAgent: ContentGenerationAgent;
  private designAgent: DesignGenerationAgent;
  private layoutAgent: LayoutGenerationAgent;
  private app: any;

  constructor(openaiApiKey: string) {
    this.contentAgent = new ContentGenerationAgent(openaiApiKey);
    this.designAgent = new DesignGenerationAgent(openaiApiKey);
    this.layoutAgent = new LayoutGenerationAgent(openaiApiKey);
    this.app = this.buildGraph();
  }

  // Définition du schéma d'état avec LangGraph Annotations
  private getAnnotation() {
    return Annotation.Root({
      request: Annotation<CarouselGenerationRequest>(),
      content: Annotation<ContentGenerationResult | undefined>(),
      design: Annotation<DesignGenerationResult | undefined>(),
      layout: Annotation<LayoutGenerationResult | undefined>(),
      project: Annotation<CarouselProject | undefined>()
    });
  }

  private buildGraph() {
    const GraphState = this.getAnnotation();

    const builder = new StateGraph(GraphState);

    // Node: Génération du contenu
    builder.addNode('generate_content', async (state: any) => {
      const contentResult = await this.contentAgent.generateContent(state.request);
      if (!contentResult.success) {
        throw new Error(contentResult.error || 'Échec génération contenu');
      }
      return { content: contentResult };
    });

    // Node: Génération du design
    builder.addNode('generate_design', async (state: any) => {
      const designResult = await this.designAgent.generateDesign(state.request);
      if (!designResult.success) {
        throw new Error(designResult.error || 'Échec génération design');
      }
      return { design: designResult };
    });

    // Node: Génération du layout
    builder.addNode('generate_layout', async (state: any) => {
      if (!state.content?.data || !state.design?.data) {
        throw new Error('Contenu ou design manquant pour générer le layout');
      }
      const layoutResult = await this.layoutAgent.generateLayout(
        state.request,
        state.content.data.slides,
        state.design.data
      );
      if (!layoutResult.success) {
        throw new Error(layoutResult.error || 'Échec génération layout');
      }
      return { layout: layoutResult };
    });

    // Node: Assemblage du carrousel
    builder.addNode('assemble_carousel', async (state: any) => {
      if (!state.content?.data || !state.design?.data || !state.layout?.data) {
        throw new Error('Étapes manquantes pour assembler le carrousel');
      }
      const project = this.assembleCarousel(
        state.request,
        state.content.data,
        state.design.data,
        state.layout.data
      );
      return { project };
    });

    // Edges
    // Casts to relax TS constraints due to generic inference limitations
    builder.addEdge(START as any, 'generate_content' as any);
    builder.addEdge('generate_content' as any, 'generate_design' as any);
    builder.addEdge('generate_design' as any, 'generate_layout' as any);
    builder.addEdge('generate_layout' as any, 'assemble_carousel' as any);
    builder.addEdge('assemble_carousel' as any, END as any);

    return builder.compile();
  }

  async generateCarousel(request: CarouselGenerationRequest): Promise<CarouselProject> {
    const finalState = await this.app.invoke({ request });
    if (!finalState.project) {
      throw new Error('Projet non généré');
    }
    return finalState.project as CarouselProject;
  }

  private assembleCarousel(
    request: CarouselGenerationRequest,
    contentData: any,
    designData: any,
    layoutData: any
  ): CarouselProject {
    // Assemblage des slides
    const slides: CarouselSlide[] = contentData.slides.map((content: any, index: number) => ({
      id: `slide_${index + 1}`,
      order: index + 1,
      content: content,
      layout: layoutData.slides[index] || this.createDefaultLayout(),
      design: designData
    }));

    // Création du projet final
    const project: CarouselProject = {
      id: `project_${Date.now()}`,
      name: request.projectName,
      description: request.description,
      type: request.type,
      status: 'completed',
      progress: 100,
      slides: slides,
      metadata: {
        createdAt: new Date(),
        updatedAt: new Date(),
        tags: contentData.keyInsights || []
      }
    };

    return project;
  }

  private createDefaultLayout(): any {
    return {
      type: 'content',
      grid: { columns: 12, rows: 12 },
      elements: [
        {
          id: 'title',
          type: 'text',
          position: { x: 1, y: 1, width: 10, height: 2 },
          zIndex: 1,
          properties: { textAlign: 'center', fontSize: '24px' }
        },
        {
          id: 'body',
          type: 'text',
          position: { x: 1, y: 4, width: 10, height: 6 },
          zIndex: 1,
          properties: { textAlign: 'left', fontSize: '16px' }
        }
      ]
    };
  }

  async regenerateStep(
    step: 'content' | 'design' | 'layout',
    request: CarouselGenerationRequest,
    existingData?: any
  ): Promise<any> {
    console.log(`🔄 Régénération de l'étape: ${step}`);
    
    switch (step) {
      case 'content':
        return await this.contentAgent.regenerateSlideContent(0, request, existingData?.slides || []);
      case 'design':
        return await this.designAgent.regenerateDesign(request, existingData);
      case 'layout':
        return await this.layoutAgent.regenerateSlideLayout(0, existingData?.slides?.[0], existingData);
      default:
        throw new Error(`Étape inconnue: ${step}`);
    }
  }
}
