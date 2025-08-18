import { ChatOpenAI } from '@langchain/openai';
import { PromptTemplate } from '@langchain/core/prompts';
import { StringOutputParser } from '@langchain/core/output_parsers';
import { RunnableSequence } from '@langchain/core/runnables';
import { 
  CarouselGenerationRequest, 
  LayoutGenerationResult,
  SlideLayout,
  LayoutElement
} from '../types/index';

export class LayoutGenerationAgent {
  private model: ChatOpenAI;
  private promptTemplate: PromptTemplate;
  private outputParser: StringOutputParser;

  constructor(apiKey: string) {
    this.model = new ChatOpenAI({
      modelName: 'gpt-4',
      temperature: 0.6,
      openAIApiKey: apiKey,
    });

    this.promptTemplate = PromptTemplate.fromTemplate(`
Tu es un expert en mise en page et UX/UI pour carrousels Instagram/LinkedIn.
Ta mission est de créer des layouts optimisés et visuellement attrayants.

CONTEXTE DU PROJET:
- Nom: {projectName}
- Type: {projectType}
- Nombre de slides: {numberOfSlides}
- Contenu des slides: {slideContent}
- Système de design: {designSystem}

INSTRUCTIONS:
1. Crée un layout unique pour chaque slide
2. Optimise pour les plateformes sociales (ratio 1:1 ou 16:9)
3. Assure une hiérarchie visuelle claire
4. Utilise une grille responsive et accessible
5. Positionne les éléments de manière équilibrée

FORMAT DE SORTIE (JSON):
{{
  "slides": [
    {{
      "type": "hero|content|cta|gallery|testimonial|pricing|contact",
      "grid": {{
        "columns": 12,
        "rows": 12
      }},
      "elements": [
        {{
          "id": "element_1",
          "type": "text|image|shape|icon|chart|button",
          "position": {{
            "x": 0,
            "y": 0,
            "width": 6,
            "height": 3
          }},
          "zIndex": 1,
          "properties": {{
            "textAlign": "left",
            "fontSize": "24px",
            "color": "#000000"
          }}
        }}
      ]
    }}
  ],
  "responsiveBreakpoints": {{
    "mobile": {{ "maxWidth": 768 }},
    "tablet": {{ "maxWidth": 1024 }},
    "desktop": {{ "minWidth": 1025 }}
  }},
  "accessibilityFeatures": ["contrast", "spacing", "typography"]
}}

Réponds uniquement avec le JSON valide, sans texte supplémentaire.
    `);

    this.outputParser = new StringOutputParser();
  }

  async generateLayout(
    request: CarouselGenerationRequest,
    slideContent: any[],
    designSystem: any
  ): Promise<LayoutGenerationResult> {
    try {
      const startTime = Date.now();
      
      const chain = RunnableSequence.from([
        this.promptTemplate,
        this.model,
        this.outputParser
      ]);

      const promptVariables = {
        projectName: request.projectName,
        projectType: request.type,
        numberOfSlides: request.numberOfSlides,
        slideContent: JSON.stringify(slideContent),
        designSystem: JSON.stringify(designSystem)
      };

      const result = await chain.invoke(promptVariables);
      
      // Parse the JSON response
      const parsedResult = JSON.parse(result);
      
      const endTime = Date.now();
      const processingTime = endTime - startTime;

      return {
        success: true,
        data: {
          slides: parsedResult.slides,
          responsiveBreakpoints: parsedResult.responsiveBreakpoints,
          accessibilityFeatures: parsedResult.accessibilityFeatures
        },
        metadata: {
          tokensUsed: 0,
          processingTime,
          model: 'gpt-4'
        }
      };

    } catch (error) {
      return {
        success: false,
        data: {
          slides: [],
          responsiveBreakpoints: {},
          accessibilityFeatures: []
        },
        error: error instanceof Error ? error.message : 'Unknown error',
        metadata: {
          tokensUsed: 0,
          processingTime: 0,
          model: 'gpt-4'
        }
      };
    }
  }

  async regenerateSlideLayout(
    slideIndex: number,
    slideContent: any,
    designSystem: any
  ): Promise<LayoutGenerationResult> {
    try {
      const startTime = Date.now();
      
      const regeneratePrompt = PromptTemplate.fromTemplate(`
Tu dois régénérer le layout de la slide {slideIndex}.

CONTENU DE LA SLIDE:
{slideContent}

SYSTÈME DE DESIGN:
{designSystem}

INSTRUCTIONS:
1. Crée un layout optimisé pour cette slide spécifique
2. Assure une bonne hiérarchie visuelle
3. Optimise pour les plateformes sociales

FORMAT DE SORTIE (JSON):
{{
  "slides": [
    {{
      "type": "hero",
      "grid": {{ "columns": 12, "rows": 12 }},
      "elements": [...]
    }}
  ]
}}

Réponds uniquement avec le JSON valide.
      `);

      const chain = RunnableSequence.from([
        regeneratePrompt,
        this.model,
        this.outputParser
      ]);

      const promptVariables = {
        slideIndex: slideIndex + 1,
        slideContent: JSON.stringify(slideContent),
        designSystem: JSON.stringify(designSystem)
      };

      const result = await chain.invoke(promptVariables);
      const parsedResult = JSON.parse(result);
      
      const endTime = Date.now();
      const processingTime = endTime - startTime;

      return {
        success: true,
        data: {
          slides: parsedResult.slides,
          responsiveBreakpoints: {},
          accessibilityFeatures: []
        },
        metadata: {
          tokensUsed: 0,
          processingTime,
          model: 'gpt-4'
        }
      };

    } catch (error) {
      return {
        success: false,
        data: {
          slides: [],
          responsiveBreakpoints: {},
          accessibilityFeatures: []
        },
        error: error instanceof Error ? error.message : 'Unknown error',
        metadata: {
          tokensUsed: 0,
          processingTime: 0,
          model: 'gpt-4'
        }
      };
    }
  }
}
