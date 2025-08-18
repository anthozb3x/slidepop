// Types pour le système de carrousels SlidePop

export interface CarouselSlide {
  id: string;
  order: number;
  content: SlideContent;
  layout: SlideLayout;
  design: SlideDesign;
}

export interface SlideContent {
  title: string;
  subtitle?: string;
  body: string;
  cta?: {
    text: string;
    action: string;
    url?: string;
  };
  tags: string[];
}

export interface SlideLayout {
  type: 'hero' | 'content' | 'cta' | 'gallery' | 'testimonial' | 'pricing' | 'contact';
  grid: {
    columns: number;
    rows: number;
  };
  elements: LayoutElement[];
}

export interface LayoutElement {
  id: string;
  type: 'text' | 'image' | 'shape' | 'icon' | 'chart' | 'button';
  position: {
    x: number;
    y: number;
    width: number;
    height: number;
  };
  zIndex: number;
  properties: Record<string, any>;
}

export interface SlideDesign {
  colorScheme: ColorScheme;
  typography: Typography;
  spacing: Spacing;
  effects: Effects;
}

export interface ColorScheme {
  primary: string;
  secondary: string;
  accent: string;
  background: string;
  text: string;
  muted: string;
}

export interface Typography {
  titleFont: string;
  bodyFont: string;
  titleSize: string;
  bodySize: string;
  lineHeight: number;
  fontWeight: {
    title: number;
    body: number;
  };
}

export interface Spacing {
  padding: {
    top: number;
    right: number;
    bottom: number;
    left: number;
  };
  margin: {
    top: number;
    right: number;
    bottom: number;
    left: number;
  };
  gap: number;
}

export interface Effects {
  shadows: boolean;
  borders: boolean;
  roundedCorners: boolean;
  animations: string[];
}

export interface CarouselProject {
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
    estimatedCompletion?: string;
    tags: string[];
  };
}

export interface CarouselGenerationRequest {
  projectName: string;
  description: string;
  type: CarouselProject['type'];
  targetAudience: string;
  keyMessages: string[];
  stylePreferences?: {
    colors?: string[];
    fonts?: string[];
    mood?: 'professional' | 'creative' | 'minimalist' | 'bold';
  };
  numberOfSlides: number;
  regenerateOptions?: {
    content?: boolean;
    design?: boolean;
    layout?: boolean;
    specificSlides?: number[];
  };
}

export interface CarouselGenerationResponse {
  success: boolean;
  project: CarouselProject;
  message: string;
  generationTime: number;
  tokensUsed: number;
}

export interface GenerationStep {
  step: 'content' | 'design' | 'layout';
  status: 'pending' | 'in_progress' | 'completed' | 'failed';
  result?: any;
  error?: string;
  timestamp: Date;
}
