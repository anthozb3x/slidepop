"use client";

import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { 
  Search, 
  Filter, 
  Sparkles, 
  Star, 
  Clock, 
  Users, 
  Zap,
  Heart,
  Download,
  Eye
} from "lucide-react";

const categories = [
  "Tous",
  "Marketing",
  "Produit",
  "Portfolio",
  "Événement",
  "Éducation",
  "Corporate",
  "Créatif"
];

const difficultyLevels = [
  "Tous",
  "Facile",
  "Moyen",
  "Avancé"
];

const templates = [
  {
    id: 1,
    name: "Présentation Marketing Startup",
    category: "Marketing",
    difficulty: "Facile",
    estimatedTime: "5 min",
    rating: 4.8,
    uses: 1234,
    likes: 89,
    downloads: 456,
    description: "Modèle parfait pour présenter votre startup avec un design moderne et professionnel",
    tags: ["Startup", "Tech", "Moderne", "Professionnel"],
    preview: "/templates/marketing-startup.jpg"
  },
  {
    id: 2,
    name: "Catalogue Produits E-commerce",
    category: "Produit",
    difficulty: "Moyen",
    estimatedTime: "8 min",
    rating: 4.6,
    uses: 987,
    likes: 67,
    downloads: 234,
    description: "Présentez vos produits avec style et efficacité",
    tags: ["E-commerce", "Produits", "Vente", "Catalogue"],
    preview: "/templates/ecommerce-catalog.jpg"
  },
  {
    id: 3,
    name: "Portfolio Designer Créatif",
    category: "Portfolio",
    difficulty: "Facile",
    estimatedTime: "6 min",
    rating: 4.9,
    uses: 1567,
    likes: 123,
    downloads: 789,
    description: "Montrez votre créativité avec ce portfolio élégant et inspirant",
    tags: ["Design", "Créatif", "Portfolio", "Art"],
    preview: "/templates/designer-portfolio.jpg"
  },
  {
    id: 4,
    name: "Présentation Événement Corporate",
    category: "Événement",
    difficulty: "Moyen",
    estimatedTime: "10 min",
    rating: 4.7,
    uses: 756,
    likes: 45,
    downloads: 123,
    description: "Organisez des événements professionnels avec ce modèle sophistiqué",
    tags: ["Événement", "Corporate", "Professionnel", "Business"],
    preview: "/templates/corporate-event.jpg"
  },
  {
    id: 5,
    name: "Cours Design UX/UI",
    category: "Éducation",
    difficulty: "Avancé",
    estimatedTime: "15 min",
    rating: 4.5,
    uses: 432,
    likes: 34,
    downloads: 89,
    description: "Créez des cours interactifs et engageants sur le design",
    tags: ["Éducation", "UX/UI", "Design", "Formation"],
    preview: "/templates/ux-ui-course.jpg"
  },
  {
    id: 6,
    name: "Présentation Fintech",
    category: "Corporate",
    difficulty: "Moyen",
    estimatedTime: "12 min",
    rating: 4.8,
    uses: 654,
    likes: 78,
    downloads: 234,
    description: "Présentez vos solutions financières avec confiance",
    tags: ["Fintech", "Finance", "Innovation", "Tech"],
    preview: "/templates/fintech-presentation.jpg"
  }
];

export function TemplatesGallery() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("Tous");
  const [selectedDifficulty, setSelectedDifficulty] = useState("Tous");
  const [sortBy, setSortBy] = useState("popular");

  const filteredTemplates = templates.filter(template => {
    const matchesSearch = template.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         template.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         template.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    
    const matchesCategory = selectedCategory === "Tous" || template.category === selectedCategory;
    const matchesDifficulty = selectedDifficulty === "Tous" || template.difficulty === selectedDifficulty;
    
    return matchesSearch && matchesCategory && matchesDifficulty;
  });

  const sortedTemplates = [...filteredTemplates].sort((a, b) => {
    switch (sortBy) {
      case "popular":
        return b.uses - a.uses;
      case "rating":
        return b.rating - a.rating;
      case "newest":
        return b.id - a.id;
      case "downloads":
        return b.downloads - a.downloads;
      default:
        return 0;
    }
  });

  return (
    <div className="max-w-7xl mx-auto p-6 lg:p-8">
      {/* En-tête */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight text-gray-900">
          Modèles IA
        </h1>
        <p className="mt-2 text-sm text-gray-600">
          Explorez notre collection de modèles optimisés par IA pour créer des carrousels professionnels
        </p>
      </div>

      {/* Filtres et recherche */}
      <div className="mb-8 space-y-4">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          {/* Barre de recherche */}
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Rechercher des modèles..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-9"
            />
          </div>

          {/* Filtres */}
          <div className="flex gap-2">
            <Select value={selectedCategory} onValueChange={setSelectedCategory}>
              <SelectTrigger className="w-[140px]">
                <SelectValue placeholder="Catégorie" />
              </SelectTrigger>
              <SelectContent>
                {categories.map((category) => (
                  <SelectItem key={category} value={category}>
                    {category}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select value={selectedDifficulty} onValueChange={setSelectedDifficulty}>
              <SelectTrigger className="w-[140px]">
                <SelectValue placeholder="Difficulté" />
              </SelectTrigger>
              <SelectContent>
                {difficultyLevels.map((level) => (
                  <SelectItem key={level} value={level}>
                    {level}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger className="w-[140px]">
                <SelectValue placeholder="Trier par" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="popular">Popularité</SelectItem>
                <SelectItem value="rating">Note</SelectItem>
                <SelectItem value="newest">Plus récent</SelectItem>
                <SelectItem value="downloads">Téléchargements</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Statistiques */}
        <div className="flex items-center gap-4 text-sm text-muted-foreground">
          <span>{filteredTemplates.length} modèles trouvés</span>
          <span>•</span>
          <span>Total: {templates.length} modèles</span>
        </div>
      </div>

      {/* Grille de modèles */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {sortedTemplates.map((template) => (
          <Card key={template.id} className="group hover:shadow-lg transition-all duration-200">
            {/* Image de prévisualisation */}
            <div className="relative aspect-video bg-gradient-to-br from-gray-100 to-gray-200 rounded-t-lg flex items-center justify-center">
              <div className="text-center">
                <Sparkles className="mx-auto h-12 w-12 text-muted-foreground mb-2" />
                <p className="text-sm text-muted-foreground">Aperçu</p>
              </div>
              <div className="absolute top-2 right-2">
                <Button variant="ghost" size="icon" className="h-8 w-8">
                  <Heart className="h-4 w-4" />
                </Button>
              </div>
            </div>

            <CardHeader className="pb-3">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <CardTitle className="text-lg line-clamp-2">{template.name}</CardTitle>
                  <CardDescription className="mt-1 line-clamp-2">
                    {template.description}
                  </CardDescription>
                </div>
              </div>
            </CardHeader>

            <CardContent className="space-y-4">
              {/* Métadonnées */}
              <div className="flex items-center gap-4 text-sm">
                <div className="flex items-center gap-1">
                  <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  <span className="font-medium">{template.rating}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Users className="h-4 w-4 text-muted-foreground" />
                  <span>{template.uses}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Clock className="h-4 w-4 text-muted-foreground" />
                  <span>{template.estimatedTime}</span>
                </div>
              </div>

              {/* Tags */}
              <div className="flex flex-wrap gap-1">
                {template.tags.slice(0, 3).map((tag, index) => (
                  <Badge key={index} variant="secondary" className="text-xs">
                    {tag}
                  </Badge>
                ))}
                {template.tags.length > 3 && (
                  <Badge variant="outline" className="text-xs">
                    +{template.tags.length - 3}
                  </Badge>
                )}
              </div>

              {/* Actions */}
              <div className="flex items-center gap-2">
                <Button className="flex-1" size="sm">
                  <Sparkles className="mr-2 h-4 w-4" />
                  Utiliser
                </Button>
                <Button variant="outline" size="icon">
                  <Eye className="h-4 w-4" />
                </Button>
                <Button variant="outline" size="icon">
                  <Download className="h-4 w-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Pagination ou "Charger plus" */}
      {filteredTemplates.length === 0 && (
        <div className="text-center py-12">
          <Search className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
          <h3 className="text-lg font-medium text-muted-foreground mb-2">
            Aucun modèle trouvé
          </h3>
          <p className="text-sm text-muted-foreground">
            Essayez de modifier vos filtres ou votre recherche
          </p>
        </div>
      )}
    </div>
  );
}
