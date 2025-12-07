import { RecipeWhiteboard } from "@/components/RecipeWhiteboard";
import { useRecipes } from "@/hooks/useRecipes";
import { ScrapeRecipeForm } from "@/components/ScrapeRecipeForm";
import { ChefHat, Loader2, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";

const Index = () => {
  const { recipes, loading, error, refetch } = useRecipes();

  return (
    <div className="relative w-full h-screen overflow-hidden">
      {/* Header */}
      <header className="absolute top-0 left-0 right-0 z-20 p-6">
        <div className="flex items-center gap-4 flex-wrap">
          <div className="glass-card px-6 py-4 rounded-2xl inline-flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-warm flex items-center justify-center">
              <ChefHat className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-2xl font-bold text-foreground">
              Recetario Web
            </h1>
          </div>
          
          {/* Formulario de scraping */}
          <ScrapeRecipeForm onScraped={refetch} />
          
          {/* Botón de refrescar */}
          <Button
            onClick={refetch}
            disabled={loading}
            variant="outline"
            size="default"
            className="glass-card border-0"
          >
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                Cargando...
              </>
            ) : (
              <>
                <RefreshCw className="w-4 h-4 mr-2" />
                Refrescar
              </>
            )}
          </Button>
        </div>
      </header>

      {/* Loading State */}
      {loading && (
        <div className="absolute inset-0 z-30 flex items-center justify-center bg-background/80 backdrop-blur-sm">
          <div className="flex flex-col items-center gap-4">
            <Loader2 className="w-8 h-8 animate-spin text-primary" />
            <p className="text-foreground">Cargando recetas...</p>
          </div>
        </div>
      )}

      {/* Error State */}
      {error && !loading && (
        <div className="absolute bottom-6 left-6 z-20 glass-card px-5 py-3 rounded-xl max-w-sm border border-destructive/50">
          <p className="text-sm text-destructive mb-2">
            <strong>Error:</strong> {error}
          </p>
          <Button 
            variant="outline" 
            size="sm" 
            onClick={refetch}
            className="w-full"
          >
            Reintentar
          </Button>
        </div>
      )}

      {/* Info Overlay */}
      <div className="absolute bottom-6 left-6 z-20 glass-card px-5 py-3 rounded-xl max-w-sm">
        <p className="text-sm text-foreground">
          🖱️ <strong>Arrastra</strong> para moverte • 🔍 <strong>Scroll</strong> para zoom • 👆 <strong>Click</strong> en las recetas
        </p>
        {!loading && (
          <p className="text-xs text-muted-foreground mt-2">
            {recipes.length} receta{recipes.length !== 1 ? 's' : ''} cargada{recipes.length !== 1 ? 's' : ''}
          </p>
        )}
      </div>

      {/* Whiteboard */}
      <RecipeWhiteboard recipes={recipes} />
    </div>
  );
};

export default Index;
