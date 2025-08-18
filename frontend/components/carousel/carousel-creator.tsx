"use client";

import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Sparkles, 
  Palette, 
  Image as ImageIcon, 
  Play, 
  Download, 
  Share2,
  Wand2,
  Lightbulb,
  Target,
  Users,
  Zap
} from "lucide-react";

const carouselTypes = [
  { id: "marketing", name: "Marketing", description: "Présentations commerciales et campagnes", icon: Target },
  { id: "product", name: "Produit", description: "Démonstrations et catalogues produits", icon: ImageIcon },
  { id: "portfolio", name: "Portfolio", description: "Présentations de travaux et réalisations", icon: Palette },
  { id: "event", name: "Événement", description: "Présentations d'événements et conférences", icon: Users },
  { id: "education", name: "Éducation", description: "Cours et formations", icon: Lightbulb },
];

const aiSuggestions = [
  "Présentation marketing pour une startup tech",
  "Portfolio d'un designer créatif",
  "Catalogue produits pour e-commerce",
  "Présentation d'événement corporate",
  "Cours de design UX/UI",
];

export function CarouselCreator() {
  const [selectedType, setSelectedType] = useState("");
  const [prompt, setPrompt] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);

  const handleGenerate = async () => {
    setIsGenerating(true);
    // Simulation de génération IA
    await new Promise(resolve => setTimeout(resolve, 3000));
    setIsGenerating(false);
  };

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-6">
      {/* En-tête */}
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-bold">Créer un Carrousel avec IA</h1>
        <p className="text-muted-foreground">
          Décrivez votre projet et laissez l'IA créer un carrousel professionnel en quelques secondes
        </p>
      </div>

      <Tabs defaultValue="ai" className="space-y-6">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="ai" className="flex items-center gap-2">
            <Sparkles className="h-4 w-4" />
            Génération IA
          </TabsTrigger>
          <TabsTrigger value="template" className="flex items-center gap-2">
            <Palette className="h-4 w-4" />
            Modèles
          </TabsTrigger>
          <TabsTrigger value="custom" className="flex items-center gap-2">
            <ImageIcon className="h-4 w-4" />
            Personnalisé
          </TabsTrigger>
        </TabsList>

        <TabsContent value="ai" className="space-y-6">
          {/* Sélection du type */}
          <Card>
            <CardHeader>
              <CardTitle>Type de Carrousel</CardTitle>
              <CardDescription>
                Choisissez le type qui correspond le mieux à votre projet
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {carouselTypes.map((type) => (
                  <Card
                    key={type.id}
                    className={`cursor-pointer transition-all hover:shadow-md ${
                      selectedType === type.id ? "ring-2 ring-primary" : ""
                    }`}
                    onClick={() => setSelectedType(type.id)}
                  >
                    <CardContent className="p-4 text-center">
                      <type.icon className="mx-auto h-8 w-8 text-primary mb-2" />
                      <h3 className="font-semibold mb-1">{type.name}</h3>
                      <p className="text-sm text-muted-foreground">{type.description}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Description du projet */}
          <Card>
            <CardHeader>
              <CardTitle>Description du Projet</CardTitle>
              <CardDescription>
                Décrivez votre projet en détail pour obtenir les meilleurs résultats
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="prompt">Description détaillée</Label>
                <Textarea
                  id="prompt"
                  placeholder="Ex: Je veux créer une présentation marketing pour une startup de fintech qui propose des solutions de paiement innovantes. Le ton doit être professionnel mais accessible, avec des couleurs modernes et un design épuré..."
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  className="min-h-[120px]"
                />
              </div>

              {/* Suggestions IA */}
              <div>
                <Label className="text-sm font-medium">Suggestions populaires</Label>
                <div className="flex flex-wrap gap-2 mt-2">
                  {aiSuggestions.map((suggestion, index) => (
                    <Badge
                      key={index}
                      variant="outline"
                      className="cursor-pointer hover:bg-primary hover:text-primary-foreground"
                      onClick={() => setPrompt(suggestion)}
                    >
                      {suggestion}
                    </Badge>
                  ))}
                </div>
              </div>

              {/* Options avancées */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <Label htmlFor="style">Style visuel</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Choisir un style" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="modern">Moderne et épuré</SelectItem>
                      <SelectItem value="creative">Créatif et coloré</SelectItem>
                      <SelectItem value="professional">Professionnel</SelectItem>
                      <SelectItem value="minimalist">Minimaliste</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="slides">Nombre de slides</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Nombre de slides" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="5">5 slides</SelectItem>
                      <SelectItem value="10">10 slides</SelectItem>
                      <SelectItem value="15">15 slides</SelectItem>
                      <SelectItem value="20">20 slides</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Bouton de génération */}
          <div className="text-center">
            <Button
              size="lg"
              onClick={handleGenerate}
              disabled={!selectedType || !prompt || isGenerating}
              className="px-8 py-3"
            >
              {isGenerating ? (
                <>
                  <Wand2 className="mr-2 h-5 w-5 animate-spin" />
                  Génération en cours...
                </>
              ) : (
                <>
                  <Sparkles className="mr-2 h-5 w-5" />
                  Générer avec l'IA
                </>
              )}
            </Button>
          </div>
        </TabsContent>

        <TabsContent value="template" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Modèles Prédéfinis</CardTitle>
              <CardDescription>
                Choisissez parmi nos modèles populaires et personnalisez-les
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-center py-12">
                <Palette className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
                <h3 className="text-lg font-medium text-muted-foreground mb-2">
                  Modèles en cours de développement
                </h3>
                <p className="text-sm text-muted-foreground">
                  Bientôt disponible : bibliothèque de modèles prêts à l'emploi
                </p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="custom" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Création Personnalisée</CardTitle>
              <CardDescription>
                Créez votre carrousel de A à Z avec nos outils avancés
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-center py-12">
                <ImageIcon className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
                <h3 className="text-lg font-medium text-muted-foreground mb-2">
                  Éditeur avancé en cours de développement
                </h3>
                <p className="text-sm text-muted-foreground">
                  Bientôt disponible : éditeur drag & drop, bibliothèques d'assets, et plus encore
                </p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
