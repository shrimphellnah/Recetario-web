import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Loader2, Search } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';

interface ScrapeRecipeFormProps {
  onScraped?: () => void;
}

export const ScrapeRecipeForm = ({ onScraped }: ScrapeRecipeFormProps) => {
  const [loading, setLoading] = useState(false);
  const [progress, setProgress] = useState<string>('');
  const { toast } = useToast();

  const handleSearchRecipes = async () => {
    try {
      setLoading(true);
      setProgress('Buscando recetas en línea...');

      // Llamar a la Edge Function que buscará y hará scraping de recetas
      try {
        const { data: result, error: searchError } = await supabase.functions.invoke('search-and-scrape-recipes', {
          body: {}
        });

        if (searchError) {
          // Si la función no existe aún, mostramos un mensaje informativo
          if (searchError.message?.includes('Function not found') || searchError.message?.includes('404')) {
            toast({
              title: 'Función no disponible',
              description: 'La función de búsqueda automática se configurará próximamente. Por ahora, puedes agregar recetas manualmente.',
              variant: 'destructive'
            });
          } else {
            throw searchError;
          }
        } else {
          const recipesFound = result?.recipesFound || 0;
          const recipesProcessed = result?.recipesProcessed || 0;
          
          toast({
            title: '¡Búsqueda completada!',
            description: `Se encontraron ${recipesFound} recetas. ${recipesProcessed} se procesaron correctamente.`,
          });

          // Esperar un momento para asegurar que los datos se hayan guardado en la BD
          // antes de refrescar la lista
          setTimeout(() => {
            console.log('Refrescando lista de recetas...');
            onScraped?.();
          }, 100);
        }
      } catch (functionError: any) {
        // Si la función no existe, mostramos un mensaje
        if (functionError.message?.includes('Function not found') || functionError.message?.includes('404')) {
          toast({
            title: 'Función no disponible',
            description: 'La función de búsqueda automática aún no está configurada. Se implementará próximamente.',
            variant: 'destructive'
          });
        } else {
          throw functionError;
        }
      }
    } catch (error) {
      console.error('Error searching recipes:', error);
      toast({
        title: 'Error',
        description: error instanceof Error ? error.message : 'Error al buscar recetas',
        variant: 'destructive'
      });
    } finally {
      setLoading(false);
      setProgress('');
    }
  };

  return (
    <Card className="glass-card p-3 border-0">
      <div className="flex gap-2 items-center">
        <Button 
          onClick={handleSearchRecipes} 
          disabled={loading}
          className="shrink-0"
          size="default"
        >
          {loading ? (
            <>
              <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              {progress || 'Buscando...'}
            </>
          ) : (
            <>
              <Search className="w-4 h-4 mr-2" />
              Buscar Recetas
            </>
          )}
        </Button>
        {progress && (
          <span className="text-xs text-muted-foreground ml-2">
            {progress}
          </span>
        )}
      </div>
    </Card>
  );
};

