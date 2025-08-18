"use client";

import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { 
  Plus, 
  Search, 
  Filter, 
  Eye, 
  Edit, 
  Download, 
  Trash2, 
  Share2,
  Calendar,
  Clock,
  Users,
  BarChart3,
  FolderOpen,
  Sparkles
} from "lucide-react";
import Link from "next/link";

const projectStatuses = [
  "Tous",
  "Brouillon",
  "En cours",
  "Terminé",
  "Archivé"
];

const projectTypes = [
  "Tous",
  "Marketing",
  "Produit",
  "Portfolio",
  "Événement",
  "Éducation",
  "Corporate"
];

const projects = [
  {
    id: 1,
    name: "Présentation Marketing Q1",
    type: "Marketing",
    status: "En cours",
    progress: 75,
    lastModified: "Il y a 2 heures",
    estimatedCompletion: "3 jours",
    tags: ["Marketing", "Q1", "Stratégie"]
  },
  {
    id: 2,
    name: "Carrousel Produits Tech",
    type: "Produit",
    status: "Terminé",
    progress: 100,
    lastModified: "Il y a 1 jour",
    estimatedCompletion: "Terminé",
    tags: ["Tech", "Produits", "Innovation"]
  },
  {
    id: 3,
    name: "Portfolio Entreprise",
    type: "Portfolio",
    status: "Brouillon",
    progress: 25,
    lastModified: "Il y a 3 jours",
    estimatedCompletion: "1 semaine",
    tags: ["Portfolio", "Entreprise", "Design"]
  },
  {
    id: 4,
    name: "Présentation Événement",
    type: "Événement",
    status: "En cours",
    progress: 60,
    lastModified: "Il y a 5 heures",
    estimatedCompletion: "2 jours",
    tags: ["Événement", "Corporate", "Présentation"]
  },
  {
    id: 5,
    name: "Catalogue Produits E-commerce",
    type: "Produit",
    status: "Terminé",
    progress: 100,
    lastModified: "Il y a 2 jours",
    estimatedCompletion: "Terminé",
    tags: ["E-commerce", "Catalogue", "Vente"]
  },
  {
    id: 6,
    name: "Formation Design UX/UI",
    type: "Éducation",
    status: "En cours",
    progress: 40,
    lastModified: "Il y a 1 jour",
    estimatedCompletion: "1 semaine",
    tags: ["Formation", "UX/UI", "Design"]
  }
];

export function ProjectsList() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("Tous");
  const [selectedType, setSelectedType] = useState("Tous");
  const [sortBy, setSortBy] = useState("recent");

  const filteredProjects = projects.filter(project => {
    const matchesSearch = project.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         project.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    
    const matchesStatus = selectedStatus === "Tous" || project.status === selectedStatus;
    const matchesType = selectedType === "Tous" || project.type === selectedType;
    
    return matchesSearch && matchesStatus && matchesType;
  });

  const sortedProjects = [...filteredProjects].sort((a, b) => {
    switch (sortBy) {
      case "recent":
        return new Date(b.lastModified).getTime() - new Date(a.lastModified).getTime();
      case "name":
        return a.name.localeCompare(b.name);
      case "progress":
        return b.progress - a.progress;
      case "views":
        return b.views - a.views;
      default:
        return 0;
    }
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Terminé":
        return "default";
      case "En cours":
        return "secondary";
      case "Brouillon":
        return "outline";
      case "Archivé":
        return "destructive";
      default:
        return "outline";
    }
  };

  return (
    <div className="max-w-7xl mx-auto p-6 lg:p-8">
      {/* En-tête avec CTA */}
      <div className="mb-8">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-gray-900">
              Mes Projets
            </h1>
            <p className="mt-2 text-sm text-gray-600">
              Gérez tous vos carrousels et présentations en un seul endroit
            </p>
          </div>
          <div className="flex gap-3">
            <Button variant="outline" size="lg">
              <Share2 className="mr-2 h-4 w-4" />
              Partager
            </Button>
            <Button size="lg" asChild>
              <Link href="/create">
                <Plus className="mr-2 h-4 w-4" />
                Nouveau Projet
              </Link>
            </Button>
          </div>
        </div>
      </div>

      {/* Statistiques rapides */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 mb-8">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <FolderOpen className="h-5 w-5 text-blue-600" />
              <div>
                <p className="text-2xl font-bold">{projects.length}</p>
                <p className="text-sm text-muted-foreground">Total Projets</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <Clock className="h-5 w-5 text-orange-600" />
              <div>
                <p className="text-2xl font-bold">{projects.filter(p => p.status === "En cours").length}</p>
                <p className="text-sm text-muted-foreground">En Cours</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <BarChart3 className="h-5 w-5 text-green-600" />
              <div>
                <p className="text-2xl font-bold">{projects.filter(p => p.status === "Terminé").length}</p>
                <p className="text-sm text-muted-foreground">Terminés</p>
              </div>
            </div>
          </CardContent>
        </Card>

      </div>

      {/* Filtres et recherche */}
      <Card className="mb-6">
        <CardHeader>
          <CardTitle>Filtres et Recherche</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Rechercher des projets..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-9"
              />
            </div>
            <div className="flex gap-2">
              <Select value={selectedStatus} onValueChange={setSelectedStatus}>
                <SelectTrigger className="w-[140px]">
                  <SelectValue placeholder="Statut" />
                </SelectTrigger>
                <SelectContent>
                  {projectStatuses.map((status) => (
                    <SelectItem key={status} value={status}>
                      {status}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Select value={selectedType} onValueChange={setSelectedType}>
                <SelectTrigger className="w-[140px]">
                  <SelectValue placeholder="Type" />
                </SelectTrigger>
                <SelectContent>
                  {projectTypes.map((type) => (
                    <SelectItem key={type} value={type}>
                      {type}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger className="w-[140px]">
                  <SelectValue placeholder="Trier par" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="recent">Plus récent</SelectItem>
                  <SelectItem value="name">Nom</SelectItem>
                  <SelectItem value="progress">Progression</SelectItem>
                  <SelectItem value="views">Vues</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Tableau des projets */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Projets ({filteredProjects.length})</CardTitle>
              <CardDescription>
                {filteredProjects.length === projects.length 
                  ? "Tous vos projets" 
                  : `${filteredProjects.length} projets trouvés sur ${projects.length}`
                }
              </CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Projet</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Statut</TableHead>
                <TableHead>Progression</TableHead>
                <TableHead>Dernière modification</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {sortedProjects.map((project) => (
                <TableRow key={project.id}>
                  <TableCell>
                    <div className="flex flex-col">
                      <span className="font-medium">{project.name}</span>
                      <div className="flex flex-wrap gap-1 mt-1">
                        {project.tags.slice(0, 2).map((tag, index) => (
                          <Badge key={index} variant="secondary" className="text-xs">
                            {tag}
                          </Badge>
                        ))}
                        {project.tags.length > 2 && (
                          <Badge variant="outline" className="text-xs">
                            +{project.tags.length - 2}
                          </Badge>
                        )}
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline">{project.type}</Badge>
                  </TableCell>
                  <TableCell>
                    <Badge variant={getStatusColor(project.status)}>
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
                  <TableCell className="text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <Calendar className="h-4 w-4" />
                      <span className="text-sm">{project.lastModified}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-1">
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

          {filteredProjects.length === 0 && (
            <div className="text-center py-12">
              <Search className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
              <h3 className="text-lg font-medium text-muted-foreground mb-2">
                Aucun projet trouvé
              </h3>
              <p className="text-sm text-muted-foreground mb-4">
                {searchTerm || selectedStatus !== "Tous" || selectedType !== "Tous"
                  ? "Essayez de modifier vos filtres ou votre recherche"
                  : "Vous n'avez pas encore de projets"
                }
              </p>
              {!searchTerm && selectedStatus === "Tous" && selectedType === "Tous" && (
                <Button asChild>
                  <Link href="/create">
                    <Sparkles className="mr-2 h-4 w-4" />
                    Créer votre premier projet
                  </Link>
                </Button>
              )}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
