import { ChatOpenAI } from '@langchain/openai';
import { PromptTemplate } from '@langchain/core/prompts';
import { StringOutputParser } from '@langchain/core/output_parsers';
import { RunnableSequence } from '@langchain/core/runnables';
import { 
  CarouselGenerationRequest, 
  DesignGenerationResult,
  ColorScheme,
  Typography,
  Spacing,
  Effects
} from '../types/index';

export class DesignGenerationAgent {
  private model: ChatOpenAI;
  private promptTemplate: PromptTemplate;
  private outputParser: StringOutputParser;

  constructor(apiKey: string) {
    this.model = new ChatOpenAI({
      modelName: 'gpt-4',
      temperature: 0.8,
      openAIApiKey: apiKey,
    });

    this.promptTemplate = PromptTemplate.fromTemplate(`
Tu es un expert en design graphique et UX/UI pour carrousels Instagram/LinkedIn.
Ta mission est de créer un système de design cohérent et moderne pour {projectType}.

CONTEXTE DU PROJET:
- Nom: {projectName}
- Type: {projectType}
- Audience cible: {targetAudience}
- Messages clés: {keyMessages}
- Humeur souhaitée: {mood}
- Industrie: {industry}

PRÉFÉRENCES DE STYLE:
- Couleurs préférées: {preferredColors}
- Polices préférées: {preferredFonts}
- Style de mise en page: {layoutStyle}
- Espacement: {spacing}
- Éléments visuels: {visualElements}

INSTRUCTIONS:
1. Crée une palette de couleurs harmonieuse et accessible
2. Choisis des polices modernes et lisibles
3. Définis un système d'espacement cohérent
4. Ajoute des effets visuels appropriés
5. Assure-toi que le design est adapté aux plateformes sociales

FORMAT DE SORTIE (JSON):
{{
  "colorScheme": {{
    "primary": "#hexcode",
    "secondary": "#hexcode",
    "accent": "#hexcode",
    "background": "#hexcode",
    "text": "#hexcode",
    "muted": "#hexcode"
  }},
  "typography": {{
    "titleFont": "Nom de la police",
    "bodyFont": "Nom de la police",
    "titleSize": "Taille en px ou rem",
    "bodySize": "Taille en px ou rem",
    "lineHeight": 1.5,
    "fontWeight": {{
      "title": 700,
      "body": 400
    }}
  }},
  "spacing": {{
    "padding": {{
      "top": 16,
      "right": 16,
      "bottom": 16,
      "left": 16
    }},
    "margin": {{
      "top": 8,
      "right": 8,
      "bottom": 8,
      "left": 8
    }},
    "gap": 24
  }},
  "effects": {{
    "shadows": true,
    "borders": true,
    "roundedCorners": true,
    "animations": ["fade-in", "slide-up"]
  }},
  "designSystem": "Description du système de design créé"
}}

Réponds uniquement avec le JSON valide, sans texte supplémentaire.
    `);

    this.outputParser = new StringOutputParser();
  }

  async generateDesign(request: CarouselGenerationRequest): Promise<DesignGenerationResult> {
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
        targetAudience: request.targetAudience,
        keyMessages: request.keyMessages.join(', '),
        mood: request.stylePreferences?.mood || 'professional',
        industry: 'technology',
        preferredColors: request.stylePreferences?.colors?.join(', ') || 'moderne et professionnel',
        preferredFonts: request.stylePreferences?.fonts?.join(', ') || 'sans-serif moderne',
        layoutStyle: 'grid',
        spacing: 'comfortable',
        visualElements: 'balanced'
      };

      const result = await chain.invoke(promptVariables);
      
      // Parse the JSON response
      const parsedResult = JSON.parse(result);
      
      const endTime = Date.now();
      const processingTime = endTime - startTime;

      return {
        success: true,
        data: {
          colorScheme: parsedResult.colorScheme,
          typography: parsedResult.typography,
          spacing: parsedResult.spacing,
          effects: parsedResult.effects,
          designSystem: parsedResult.designSystem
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
          colorScheme: {
            primary: '#000000',
            secondary: '#ffffff',
            accent: '#3b82f6',
            background: '#ffffff',
            text: '#000000',
            muted: '#6b7280'
          },
          typography: {
            titleFont: 'Inter',
            bodyFont: 'Inter',
            titleSize: '24px',
            bodySize: '16px',
            lineHeight: 1.5,
            fontWeight: {
              title: 700,
              body: 400
            }
          },
          spacing: {
            padding: { top: 16, right: 16, bottom: 16, left: 16 },
            margin: { top: 8, right: 8, bottom: 8, left: 8 },
            gap: 24
          },
          effects: {
            shadows: true,
            borders: true,
            roundedCorners: true,
            animations: []
          },
          designSystem: 'Système de design par défaut'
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

  async regenerateDesign(
    request: CarouselGenerationRequest,
    existingDesign: any
  ): Promise<DesignGenerationResult> {
    try {
      const startTime = Date.now();
      
      const regeneratePrompt = PromptTemplate.fromTemplate(`
Tu dois régénérer le design pour ce carrousel en gardant la cohérence.

DESIGN EXISTANT:
{existingDesign}

CONTEXTE:
- Type: {projectType}
- Humeur: {mood}
- Industrie: {industry}

INSTRUCTIONS:
1. Améliore le design existant
2. Garde une cohérence visuelle
3. Optimise pour les plateformes sociales

FORMAT DE SORTIE (JSON):
{{
  "colorScheme": {{ ... }},
  "typography": {{ ... }},
  "spacing": {{ ... }},
  "effects": {{ ... }},
  "designSystem": "Description"
}}

Réponds uniquement avec le JSON valide.
      `);

      const chain = RunnableSequence.from([
        regeneratePrompt,
        this.model,
        this.outputParser
      ]);

      const promptVariables = {
        existingDesign: JSON.stringify(existingDesign),
        projectType: request.type,
        mood: request.stylePreferences?.mood || 'professional',
        industry: 'technology'
      };

      const result = await chain.invoke(promptVariables);
      const parsedResult = JSON.parse(result);
      
      const endTime = Date.now();
      const processingTime = endTime - startTime;

      return {
        success: true,
        data: {
          colorScheme: parsedResult.colorScheme,
          typography: parsedResult.typography,
          spacing: parsedResult.spacing,
          effects: parsedResult.effects,
          designSystem: parsedResult.designSystem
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
          colorScheme: {
            primary: '#000000',
            secondary: '#ffffff',
            accent: '#3b82f6',
            background: '#ffffff',
            text: '#000000',
            muted: '#6b7280'
          },
          typography: {
            titleFont: 'Inter',
            bodyFont: 'Inter',
            titleSize: '24px',
            bodySize: '16px',
            lineHeight: 1.5,
            fontWeight: {
              title: 700,
              body: 400
            }
          },
          spacing: {
            padding: { top: 16, right: 16, bottom: 16, left: 16 },
            margin: { top: 8, right: 8, bottom: 8, left: 8 },
            gap: 24
          },
          effects: {
            shadows: true,
            borders: true,
            roundedCorners: true,
            animations: []
          },
          designSystem: 'Système de design par défaut'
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
