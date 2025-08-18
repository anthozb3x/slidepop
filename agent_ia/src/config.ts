// Configuration de l'application SlidePop AI Agent
import dotenv from 'dotenv';

// Charger les variables d'environnement
dotenv.config();

export const config = {
  // Configuration OpenAI (requis)
  openai: {
    apiKey: process.env.OPENAI_API_KEY || '',
    model: process.env.OPENAI_MODEL || 'gpt-4',
    temperature: parseFloat(process.env.OPENAI_TEMPERATURE || '0.7')
  },

  // Configuration du serveur
  server: {
    port: parseInt(process.env.PORT || '3001'),
    host: process.env.HOST || 'localhost',
    cors: {
      origin: process.env.CORS_ORIGIN?.split(',') || ['http://localhost:3000', 'http://localhost:3001'],
      credentials: process.env.CORS_CREDENTIALS === 'true'
    }
  },

  // Configuration LangChain (optionnel)
  langchain: {
    tracing: process.env.LANGCHAIN_TRACING_V2 === 'true',
    endpoint: process.env.LANGCHAIN_ENDPOINT || 'https://api.smith.langchain.com',
    apiKey: process.env.LANGCHAIN_API_KEY || '',
    project: process.env.LANGCHAIN_PROJECT || 'slidepop'
  },

  // Configuration des agents
  agents: {
    content: {
      temperature: parseFloat(process.env.CONTENT_TEMPERATURE || '0.7'),
      maxTokens: parseInt(process.env.CONTENT_MAX_TOKENS || '2000')
    },
    design: {
      temperature: parseFloat(process.env.DESIGN_TEMPERATURE || '0.8'),
      maxTokens: parseInt(process.env.DESIGN_MAX_TOKENS || '1500')
    },
    layout: {
      temperature: parseFloat(process.env.LAYOUT_TEMPERATURE || '0.6'),
      maxTokens: parseInt(process.env.LAYOUT_MAX_TOKENS || '2000')
    }
  },

  // Limites et timeouts
  limits: {
    maxRequestSize: process.env.MAX_REQUEST_SIZE || '10mb',
    requestTimeout: parseInt(process.env.REQUEST_TIMEOUT || '300000'), // 5 minutes
    maxSlides: parseInt(process.env.MAX_SLIDES || '20'),
    maxConcurrentGenerations: parseInt(process.env.MAX_CONCURRENT_GENERATIONS || '5')
  },

  // Validation de la configuration
  validate(): void {
    if (!this.openai.apiKey) {
      throw new Error('OPENAI_API_KEY est requis dans les variables d\'environnement');
    }

    if (this.server.port < 1 || this.server.port > 65535) {
      throw new Error('PORT doit être entre 1 et 65535');
    }

    if (this.limits.maxSlides < 1 || this.limits.maxSlides > 50) {
      throw new Error('MAX_SLIDES doit être entre 1 et 50');
    }
  }
};

// Valider la configuration au démarrage
// config.validate(); // Temporairement désactivé pour debug

export default config;
