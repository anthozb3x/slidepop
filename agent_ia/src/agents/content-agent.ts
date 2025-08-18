import { ChatOpenAI } from '@langchain/openai';
import { PromptTemplate } from '@langchain/core/prompts';
import { StringOutputParser } from '@langchain/core/output_parsers';
import { RunnableSequence } from '@langchain/core/runnables';
import { 
  CarouselGenerationRequest, 
  SlideContent, 
  ContentGenerationResult,
  NodeResult 
} from '../types/index';

export class ContentGenerationAgent {
  private model: ChatOpenAI;
  private promptTemplate: PromptTemplate;
  private outputParser: StringOutputParser;

  constructor(apiKey: string) {
    this.model = new ChatOpenAI({
      modelName: 'gpt-4',
      temperature: 0.7,
      openAIApiKey: apiKey,
    });

    this.promptTemplate = PromptTemplate.fromTemplate(`
Tu es un expert en création de contenu pour carrousels Instagram/LinkedIn. 
Ta mission est de créer du contenu engageant et percutant pour {projectType}.

CONTEXTE DU PROJET:
- Nom: {projectName}
- Description: {description}
- Type: {projectType}
- Audience cible: {targetAudience}
- Messages clés: {keyMessages}
- Nombre de slides: {numberOfSlides}

STYLE ET TON:
- Ton: {tone}
- Langue: {language}
- Inclure des exemples: {includeExamples}
- Inclure des statistiques: {includeStatistics}

INSTRUCTIONS:
1. Crée {numberOfSlides} slides avec du contenu engageant
2. Chaque slide doit avoir un titre accrocheur, un sous-titre optionnel, et un corps de texte
3. Inclus des CTA (Call-to-Action) pertinents
4. Utilise des tags pour catégoriser le contenu
5. Assure-toi que le contenu suit une progression logique
6. Adapte le contenu à la plateforme (Instagram/LinkedIn)

FORMAT DE SORTIE (JSON):
{{
  "slides": [
    {{
      "title": "Titre accrocheur",
      "subtitle": "Sous-titre optionnel",
      "body": "Contenu principal de la slide",
      "cta": {{
        "text": "Texte du CTA",
        "action": "Action à effectuer"
      }},
      "tags": ["tag1", "tag2"]
    }}
  ],
  "overallStructure": "Description de la structure globale",
  "keyInsights": ["Insight 1", "Insight 2"]
}}

Réponds uniquement avec le JSON valide, sans texte supplémentaire.
    `);

    this.outputParser = new StringOutputParser();
  }

  async generateContent(request: CarouselGenerationRequest): Promise<ContentGenerationResult> {
    try {
      const startTime = Date.now();
      
      const chain = RunnableSequence.from([
        this.promptTemplate,
        this.model,
        this.outputParser
      ]);

      const promptVariables = {
        projectName: request.projectName,
        description: request.description,
        projectType: request.type,
        targetAudience: request.targetAudience,
        keyMessages: request.keyMessages.join(', '),
        numberOfSlides: request.numberOfSlides,
        tone: 'friendly',
        language: 'français',
        includeExamples: true,
        includeStatistics: true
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
          overallStructure: parsedResult.overallStructure,
          keyInsights: parsedResult.keyInsights
        },
        metadata: {
          tokensUsed: 0, // Will be updated when we have token counting
          processingTime,
          model: 'gpt-4'
        }
      };

    } catch (error) {
      return {
        success: false,
        data: {
          slides: [],
          overallStructure: '',
          keyInsights: []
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

  async regenerateSlideContent(
    slideIndex: number, 
    request: CarouselGenerationRequest,
    existingContent: SlideContent[]
  ): Promise<ContentGenerationResult> {
    try {
      const startTime = Date.now();
      
      const regeneratePrompt = PromptTemplate.fromTemplate(`
Tu dois régénérer le contenu de la slide {slideIndex} pour ce carrousel.

CONTEXTE EXISTANT:
{existingContext}

SLIDE À RÉGÉNÉRER:
- Index: {slideIndex}
- Contenu actuel: {currentSlideContent}

INSTRUCTIONS:
1. Garde la cohérence avec les autres slides
2. Améliore le contenu en le rendant plus engageant
3. Assure-toi que la progression logique est maintenue

FORMAT DE SORTIE (JSON):
{
  "slides": [
    {
      "title": "Nouveau titre",
      "subtitle": "Nouveau sous-titre",
      "body": "Nouveau contenu",
      "cta": {
        "text": "Nouveau CTA",
        "action": "Nouvelle action"
      },
      "tags": ["tag1", "tag2"]
    }
  ]
}

Réponds uniquement avec le JSON valide.
      `);

      const chain = RunnableSequence.from([
        regeneratePrompt,
        this.model,
        this.outputParser
      ]);

      const promptVariables = {
        slideIndex: slideIndex + 1,
        existingContext: JSON.stringify(existingContent),
        currentSlideContent: JSON.stringify(existingContent[slideIndex])
      };

      const result = await chain.invoke(promptVariables);
      const parsedResult = JSON.parse(result);
      
      const endTime = Date.now();
      const processingTime = endTime - startTime;

      return {
        success: true,
        data: {
          slides: parsedResult.slides,
          overallStructure: '',
          keyInsights: []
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
          overallStructure: '',
          keyInsights: []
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
