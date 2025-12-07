import { ExternalLink } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export interface Recipe {
  id: string;
  title: string;
  description: string;
  ingredients: string[];
  image: string;
  sourceUrl: string;
  sourceName: string;
  position: { x: number; y: number };
}

interface RecipeCardProps {
  recipe: Recipe;
}

export const RecipeCard = ({ recipe }: RecipeCardProps) => {
  return (
    <Card 
      className="glass-card overflow-hidden w-80 transition-all duration-300 hover:scale-105 hover:shadow-card"
      style={{
        position: 'absolute',
        left: `${recipe.position.x}px`,
        top: `${recipe.position.y}px`,
      }}
    >
      <div className="relative h-48 overflow-hidden">
        <img 
          src={recipe.image} 
          alt={recipe.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-overlay" />
        <Badge className="absolute top-3 right-3 glass-card border-0">
          {recipe.sourceName}
        </Badge>
      </div>
      
      <div className="p-5 space-y-3">
        <h3 className="text-xl font-bold text-foreground line-clamp-2">
          {recipe.title}
        </h3>
        
        <p className="text-sm text-muted-foreground line-clamp-3">
          {recipe.description}
        </p>
        
        <div className="space-y-2">
          <p className="text-xs font-semibold text-foreground uppercase tracking-wide">
            Ingredientes
          </p>
          <div className="flex flex-wrap gap-1.5">
            {recipe.ingredients.slice(0, 5).map((ingredient, index) => (
              <Badge 
                key={index} 
                variant="secondary"
                className="text-xs"
              >
                {ingredient}
              </Badge>
            ))}
            {recipe.ingredients.length > 5 && (
              <Badge variant="secondary" className="text-xs">
                +{recipe.ingredients.length - 5}
              </Badge>
            )}
          </div>
        </div>
        
        <Button 
          variant="default"
          size="sm"
          className="w-full mt-3"
          onClick={() => window.open(recipe.sourceUrl, '_blank')}
        >
          <ExternalLink className="w-4 h-4 mr-2" />
          Ver Receta Completa
        </Button>
      </div>
    </Card>
  );
};
