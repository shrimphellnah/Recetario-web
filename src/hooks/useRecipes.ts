import { useEffect, useState, useCallback } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { Recipe } from '@/components/RecipeCard';
import type { Database } from '@/integrations/supabase/types';

// Tipos para la respuesta de Supabase con joins
type RecipeRow = Database['public']['Tables']['recipes']['Row'];
type RecipeIngredientRow = Database['public']['Tables']['recipe_ingredients']['Row'];
type IngredientRow = Database['public']['Tables']['ingredients']['Row'];
type SourceRow = Database['public']['Tables']['sources']['Row'];

type RecipeWithRelations = RecipeRow & {
  recipe_ingredients: Array<
    RecipeIngredientRow & {
      ingredient: IngredientRow | null;
    }
  >;
  source: SourceRow | null;
};

export const useRecipes = () => {
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchRecipes = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      
      console.log('Fetching recipes from Supabase...');
      
      // Obtener recetas básicas primero
      const { data: recipesData, error: recipesError } = await supabase
        .from('recipes')
        .select('*')
        .order('created_at', { ascending: false });

      if (recipesError) {
        console.error('Error en consulta de recetas:', recipesError);
        throw recipesError;
      }

      console.log(`Recetas encontradas en BD: ${recipesData?.length || 0}`);

      if (!recipesData || recipesData.length === 0) {
        console.log('No hay recetas en la base de datos');
        setRecipes([]);
        return;
      }

      // Tipar las recetas correctamente
      const typedRecipes = recipesData as RecipeRow[];

      // Obtener ingredientes y fuentes por separado para evitar problemas con joins
      const recipeIds = typedRecipes.map(r => r.id);
      
      // Obtener ingredientes
      const { data: ingredientsData } = await supabase
        .from('recipe_ingredients')
        .select('recipe_id, original_text')
        .in('recipe_id', recipeIds);

      // Obtener fuentes
      const sourceIds = typedRecipes.map(r => r.source_id).filter(Boolean) as string[];
      const { data: sourcesData } = sourceIds.length > 0 ? await supabase
        .from('sources')
        .select('id, domain, title')
        .in('id', sourceIds) : { data: [] };

      // Crear mapas para acceso rápido
      const ingredientsMap = new Map<string, string[]>();
      (ingredientsData || []).forEach((ing: any) => {
        if (!ingredientsMap.has(ing.recipe_id)) {
          ingredientsMap.set(ing.recipe_id, []);
        }
        if (ing.original_text) {
          ingredientsMap.get(ing.recipe_id)!.push(ing.original_text);
        }
      });

      const sourcesMap = new Map<string, { domain: string; title: string | null }>();
      (sourcesData || []).forEach((source: any) => {
        sourcesMap.set(source.id, { domain: source.domain, title: source.title });
      });

      // Transformar datos de la BD al formato Recipe
      const transformedRecipes: Recipe[] = typedRecipes.map((recipe, index) => {
        // Extraer ingredientes del mapa
        const ingredients = ingredientsMap.get(recipe.id) || [];
        
        // Obtener información de la fuente
        const source = recipe.source_id ? sourcesMap.get(recipe.source_id) : null;

        // Generar posición en grid para el whiteboard
        // Usamos un grid espaciado para distribuir las recetas
        const gridSize = 400;
        const cols = Math.ceil(Math.sqrt(Math.max(recipesData.length, 1)));
        const row = Math.floor(index / cols);
        const col = index % cols;
        
        // Agregar un poco de aleatoriedad para que no se vea muy rígido
        const randomOffsetX = Math.random() * 100 - 50;
        const randomOffsetY = Math.random() * 100 - 50;
        
        const transformed = {
          id: recipe.id,
          title: recipe.title || 'Receta sin título',
          description: recipe.description || '',
          ingredients: ingredients,
          image: recipe.image_url || 'https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=800&h=600&fit=crop',
          sourceUrl: recipe.url,
          sourceName: source?.title || source?.domain || 'Fuente desconocida',
          position: {
            x: 200 + (col * gridSize) + randomOffsetX,
            y: 200 + (row * gridSize) + randomOffsetY
          }
        };

        console.log(`Receta transformada ${index + 1}:`, transformed.title);
        return transformed;
      });

      console.log(`Total de recetas transformadas: ${transformedRecipes.length}`);
      setRecipes(transformedRecipes);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Error al cargar recetas';
      setError(errorMessage);
      console.error('Error fetching recipes:', err);
      // Asegurar que el estado de loading se resetee incluso si hay error
      setRecipes([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchRecipes();
  }, [fetchRecipes]);

  return { recipes, loading, error, refetch: fetchRecipes };
};

