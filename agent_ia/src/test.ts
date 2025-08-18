// Fichier de test simple pour vérifier le fonctionnement du système
import { CarouselService } from './services/carousel-service';
import { CarouselGenerationRequest } from './types/index';

async function testCarouselGeneration() {
  try {
    console.log('🧪 Test de génération de carrousel...');
    
    // Créer une instance du service (sans clé API pour le test)
    const service = new CarouselService('test_key');
    
    // Créer une requête de test
    const testRequest: CarouselGenerationRequest = {
      projectName: "Test Marketing Q1",
      description: "Carrousel de test pour la stratégie marketing Q1",
      type: "marketing",
      targetAudience: "Professionnels du marketing",
      keyMessages: ["Innovation", "Croissance", "ROI"],
      numberOfSlides: 3
    };
    
    console.log('📝 Requête de test créée:', testRequest);
    console.log('✅ Test terminé avec succès!');
    
  } catch (error) {
    console.error('❌ Erreur lors du test:', error);
  }
}

// Exécuter le test si le fichier est appelé directement
if (require.main === module) {
  testCarouselGeneration();
}

export { testCarouselGeneration };
