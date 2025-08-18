"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { 
  Plus, 
  Sparkles, 
  Eye, 
  Download, 
  Edit, 
  Trash2,
  Star,
  Zap,
  Palette,
  FolderOpen
} from "lucide-react";
import Link from "next/link";



const recentProjects = [
  {
    id: 1,
    name: "Présentation Marketing Q1",
    type: "Marketing",
    status: "En cours",
    progress: 75,
    lastModified: "Il y a 2 heures",
  },
  {
    id: 2,
    name: "Carrousel Produits Tech",
    type: "Produit",
    status: "Terminé",
    progress: 100,
    lastModified: "Il y a 1 jour",
  },
  {
    id: 3,
    name: "Portfolio Entreprise",
    type: "Portfolio",
    status: "Brouillon",
    progress: 25,
    lastModified: "Il y a 3 jours",
  },
  {
    id: 4,
    name: "Présentation Événement",
    type: "Événement",
    status: "En cours",
    progress: 60,
    lastModified: "Il y a 5 heures",
  },
];

const aiTemplates = [
  {
    id: 1,
    name: "Marketing Digital",
    category: "Marketing",
    difficulty: "Facile",
    estimatedTime: "5 min",
    rating: 4.8,
    uses: 1234,
  },
  {
    id: 2,
    name: "Présentation Produit",
    category: "Produit",
    difficulty: "Moyen",
    estimatedTime: "8 min",
    rating: 4.6,
    uses: 987,
  },
  {
    id: 3,
    name: "Portfolio Créatif",
    category: "Portfolio",
    difficulty: "Facile",
    estimatedTime: "6 min",
    rating: 4.9,
    uses: 1567,
  },
];

export function DashboardMain() {
  return (
    <main className="flex-1 p-6 lg:p-8">
      <div className="mx-auto max-w-7xl">
        {/* En-tête */}
        <div className="mb-12">
          <div className="bg-white rounded-3xl p-10 shadow-sm border border-slate-100">
            <h1 className="text-4xl font-bold text-black mb-4">
              Bienvenue sur SlidePop
            </h1>
            <p className="text-lg text-slate-600 max-w-3xl leading-relaxed">
              Créez des carrousels professionnels en quelques clics grâce à l'intelligence artificielle. 
              Design moderne, animations fluides, résultats exceptionnels.
            </p>
          </div>
        </div>



        {/* CTA Principal */}
        <div className="mb-12">
          <Card className="bg-black text-white border-0 shadow-lg">
            <CardContent className="p-12">
              <div className="text-center">
                <div className="inline-flex p-4 rounded-2xl bg-white/10 mb-6">
                  <Sparkles className="h-12 w-12 text-white" />
                </div>
                <h2 className="text-4xl font-bold mb-6 text-white">
                  Créez votre premier carrousel avec l'IA
                </h2>
                <p className="text-xl text-white/80 mb-8 max-w-3xl mx-auto leading-relaxed">
                  Décrivez votre projet et laissez notre intelligence artificielle créer un carrousel professionnel en quelques secondes
                </p>
                <div className="flex flex-col sm:flex-row gap-6 justify-center">
                  <Button 
                    size="lg" 
                    className="text-lg px-10 py-4 bg-white text-black hover:bg-slate-100 transition-all duration-200 font-medium" 
                    asChild
                  >
                    <Link href="/create">
                      <Plus className="mr-3 h-6 w-6" />
                      Commencer Maintenant
                    </Link>
                  </Button>
                                     <Button 
                     size="lg" 
                     variant="outline" 
                     className="text-lg px-10 py-4 border-2 border-white text-white hover:bg-white hover:text-black transition-all duration-200 font-medium bg-white/5" 
                     asChild
                   >
                     <Link href="/templates">
                       <Palette className="mr-3 h-6 w-6" />
                       Voir les Modèles
                     </Link>
                   </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Actions rapides */}
        <div className="mb-12">
          <Card className="bg-white border-slate-100 shadow-sm">
            <CardHeader className="pb-6">
              <CardTitle className="text-2xl font-bold text-black">
                Actions Rapides
              </CardTitle>
              <CardDescription className="text-slate-600 text-base">
                Accédez rapidement aux fonctionnalités principales
              </CardDescription>
            </CardHeader>
            <CardContent>
                             <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                <Link href="/create" className="group">
                  <div className="h-32 rounded-2xl bg-black p-6 flex flex-col items-center justify-center text-white hover:bg-slate-800 transition-all duration-200 shadow-sm hover:shadow-md">
                    <div className="p-3 rounded-xl bg-white/10 mb-3 group-hover:scale-105 transition-transform duration-200">
                      <Plus className="h-8 w-8" />
                    </div>
                    <span className="font-medium text-center">Nouveau Carrousel</span>
                  </div>
                </Link>
                
                <Link href="/templates" className="group">
                  <div className="h-32 rounded-2xl bg-slate-800 p-6 flex flex-col items-center justify-center text-white hover:bg-slate-700 transition-all duration-200 shadow-sm hover:shadow-md">
                    <div className="p-3 rounded-xl bg-white/10 mb-3 group-hover:scale-105 transition-transform duration-200">
                      <Sparkles className="h-8 w-8" />
                    </div>
                    <span className="font-medium text-center">Modèles IA</span>
                  </div>
                </Link>
                
                <Link href="/projects" className="group">
                  <div className="h-32 rounded-2xl bg-slate-700 p-6 flex flex-col items-center justify-center text-white hover:bg-slate-600 transition-all duration-200 shadow-sm hover:shadow-md">
                    <div className="p-3 rounded-xl bg-white/10 mb-3 group-hover:scale-105 transition-transform duration-200">
                      <FolderOpen className="h-8 w-8" />
                    </div>
                    <span className="font-medium text-center">Mes Projets</span>
                  </div>
                </Link>
                
                
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Onglets principaux */}
        <Tabs defaultValue="projects" className="space-y-8">
          <div className="flex justify-center">
            <TabsList className="grid w-full max-w-md grid-cols-2 bg-slate-100 p-1 rounded-2xl">
              <TabsTrigger 
                value="projects" 
                className="data-[state=active]:bg-white data-[state=active]:text-black data-[state=active]:shadow-sm rounded-xl transition-all duration-200"
              >
                Mes Projets
              </TabsTrigger>
              <TabsTrigger 
                value="templates" 
                className="data-[state=active]:bg-white data-[state=active]:text-black data-[state=active]:shadow-sm rounded-xl transition-all duration-200"
              >
                Modèles IA
              </TabsTrigger>
            </TabsList>
          </div>

          <TabsContent value="projects" className="space-y-6">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Projets Récents</CardTitle>
                    <CardDescription>
                      Gérez vos carrousels et présentations
                    </CardDescription>
                  </div>
                  <Button>
                    <Plus className="mr-2 h-4 w-4" />
                    Nouveau Projet
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <Table>
                                       <TableHeader>
                       <TableRow>
                         <TableHead>Nom</TableHead>
                         <TableHead>Type</TableHead>
                         <TableHead>Statut</TableHead>
                         <TableHead>Progression</TableHead>
                         <TableHead>Actions</TableHead>
                       </TableRow>
                     </TableHeader>
                  <TableBody>
                    {recentProjects.map((project) => (
                      <TableRow key={project.id}>
                        <TableCell className="font-medium">{project.name}</TableCell>
                        <TableCell>
                          <Badge variant="outline">{project.type}</Badge>
                        </TableCell>
                        <TableCell>
                          <Badge 
                            variant={project.status === "Terminé" ? "default" : project.status === "En cours" ? "secondary" : "outline"}
                          >
                            {project.status}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <div className="flex-1 bg-gray-200 rounded-full h-2">
                              <div 
                                className="bg-indigo-600 h-2 rounded-full" 
                                style={{ width: `${project.progress}%` }}
                              />
                            </div>
                            <span className="text-sm text-muted-foreground w-8">
                              {project.progress}%
                            </span>
                          </div>
                        </TableCell>
                                                 <TableCell>
                          <div className="flex items-center gap-2">
                            <Button variant="ghost" size="icon">
                              <Eye className="h-4 w-4" />
                            </Button>
                            <Button variant="ghost" size="icon">
                              <Edit className="h-4 w-4" />
                            </Button>
                            <Button variant="ghost" size="icon">
                              <Download className="h-4 w-4" />
                            </Button>
                            <Button variant="ghost" size="icon">
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="templates" className="space-y-6">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Modèles IA Recommandés</CardTitle>
                    <CardDescription>
                      Créez rapidement avec nos modèles optimisés par IA
                    </CardDescription>
                  </div>
                  <Button variant="outline">
                    <Star className="mr-2 h-4 w-4" />
                    Voir Tous
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {aiTemplates.map((template) => (
                    <Card key={template.id} className="hover:shadow-lg transition-shadow">
                      <CardHeader>
                        <div className="flex items-center justify-between">
                          <Badge variant="secondary">{template.category}</Badge>
                          <div className="flex items-center gap-1">
                            <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                            <span className="text-sm font-medium">{template.rating}</span>
                          </div>
                        </div>
                        <CardTitle className="text-lg">{template.name}</CardTitle>
                        <CardDescription>
                                                     <div className="flex items-center gap-4 text-sm">
                             <span className="flex items-center gap-1">
                               <Zap className="h-3 w-3" />
                               {template.difficulty}
                             </span>
                             <span className="flex items-center gap-1">
                               <Star className="h-3 w-3" />
                               {template.estimatedTime}
                             </span>
                           </div>
                        </CardDescription>
                      </CardHeader>
                      <CardContent>
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-muted-foreground">
                            {template.uses} utilisations
                          </span>
                          <Button size="sm">
                            <Sparkles className="mr-2 h-3 w-3" />
                            Utiliser
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          
        </Tabs>
      </div>
    </main>
  );
}
