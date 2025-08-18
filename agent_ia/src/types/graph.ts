// Types pour le système LangGraph
import {
  CarouselProject,
  GenerationStep,
  SlideContent,
  SlideLayout,
  ColorScheme,
  Typography,
  Spacing,
  Effects
} from './carousel';

export interface GraphState {
  project: CarouselProject;
  currentStep: GenerationStep;
  steps: GenerationStep[];
  userPreferences: UserPreferences;
  context: GenerationContext;
}

export interface UserPreferences {
  stylePreferences: {
    colors: string[];
    fonts: string[];
    mood: 'professional' | 'creative' | 'minimalist' | 'bold';
    industry: string;
  };
  contentPreferences: {
    tone: 'formal' | 'casual' | 'friendly' | 'authoritative';
    language: string;
    includeExamples: boolean;
    includeStatistics: boolean;
  };
  designPreferences: {
    layoutStyle: 'grid' | 'flowing' | 'centered' | 'asymmetric';
    spacing: 'compact' | 'comfortable' | 'spacious';
    visualElements: 'minimal' | 'balanced' | 'rich';
  };
}

export interface GenerationContext {
  projectType: string;
  targetAudience: string;
  keyMessages: string[];
  industryContext: string;
  competitorAnalysis?: string;
  brandGuidelines?: string;
}

export interface NodeResult {
  success: boolean;
  data: any;
  error?: string;
  metadata: {
    tokensUsed: number;
    processingTime: number;
    model: string;
  };
}

export interface ContentGenerationResult extends NodeResult {
  data: {
    slides: SlideContent[];
    overallStructure: string;
    keyInsights: string[];
  };
}

export interface DesignGenerationResult extends NodeResult {
  data: {
    colorScheme: ColorScheme;
    typography: Typography;
    spacing: Spacing;
    effects: Effects;
    designSystem: string;
  };
}

export interface LayoutGenerationResult extends NodeResult {
  data: {
    slides: SlideLayout[];
    responsiveBreakpoints: Record<string, any>;
    accessibilityFeatures: string[];
  };
}

export interface GraphNode {
  name: string;
  description: string;
  inputSchema: any;
  outputSchema: any;
  execute: (state: GraphState, input: any) => Promise<NodeResult>;
}

export interface GraphEdge {
  from: string;
  to: string;
  condition?: (state: GraphState) => boolean;
  transform?: (data: any) => any;
}

export interface GraphConfig {
  nodes: GraphNode[];
  edges: GraphEdge[];
  entryPoint: string;
  exitPoints: string[];
  maxIterations: number;
  errorHandling: 'continue' | 'stop' | 'retry';
}
