/**
 * src/integrations/supabase/types.ts
 *
 * Tipos TypeScript para la base de datos (Supabase) usada por el proyecto de web-scraping
 * de recetas. Incluye tablas principales: recipes, ingredients, recipe_ingredients, sources,
 * scrape_jobs. Está pensado para facilitar el uso con @supabase/supabase-js y generar tipos
 * seguros para Row / Insert / Update.
 */

/* Utilidad JSON genérica */
export type Json =
    | string
    | number
    | boolean
    | null
    | { [key: string]: Json }
    | Json[];

/* Enumeraciones usadas en la BD */
export interface Database {
    __InternalSupabase: {
        PostgrestVersion: "13.0.5"
    }
    public: {
        Enums: {
            scrape_status: 'pending' | 'in_progress' | 'success' | 'error';
        };
        Tables: {
            /**
             * Tabla de recetas extraídas
             */
            recipes: {
                Row: {
                    id: string; // uuid
                    url: string;
                    title: string | null;
                    description: string | null;
                    instructions: string[] | null; // array de pasos
                    html_snapshot: string | null; // HTML capturado en el scraping
                    image_url: string | null;
                    language: string | null;
                    servings: string | null;
                    prep_time_minutes: number | null;
                    cook_time_minutes: number | null;
                    total_time_minutes: number | null;
                    calories: number | null;
                    tags: string[] | null;
                    source_id: string | null; // FK a sources.id
                    published_at: string | null; // timestamp
                    scraped_at: string | null; // timestamp
                    created_at: string; // timestamp default now()
                    updated_at: string | null;
                    metadata: Json | null; // campo libre para datos adicionales
                };
                Insert: {
                    id?: string;
                    url: string;
                    title?: string | null;
                    description?: string | null;
                    instructions?: string[] | null;
                    html_snapshot?: string | null;
                    image_url?: string | null;
                    language?: string | null;
                    servings?: string | null;
                    prep_time_minutes?: number | null;
                    cook_time_minutes?: number | null;
                    total_time_minutes?: number | null;
                    calories?: number | null;
                    tags?: string[] | null;
                    source_id?: string | null;
                    published_at?: string | null;
                    scraped_at?: string | null;
                    created_at?: string;
                    updated_at?: string | null;
                    metadata?: Json | null;
                };
                Update: {
                    id?: string;
                    url?: string;
                    title?: string | null;
                    description?: string | null;
                    instructions?: string[] | null;
                    html_snapshot?: string | null;
                    image_url?: string | null;
                    language?: string | null;
                    servings?: string | null;
                    prep_time_minutes?: number | null;
                    cook_time_minutes?: number | null;
                    total_time_minutes?: number | null;
                    calories?: number | null;
                    tags?: string[] | null;
                    source_id?: string | null;
                    published_at?: string | null;
                    scraped_at?: string | null;
                    created_at?: string;
                    updated_at?: string | null;
                    metadata?: Json | null;
                };
            };

            /**
             * Tabla de ingredientes normalizados
             */
            ingredients: {
                Row: {
                    id: string; // uuid
                    name: string; // nombre visible (p. ej. "azúcar")
                    normalized: string | null; // forma normalizada (p. ej. "sugar")
                    synonyms: string[] | null;
                    created_at: string;
                    updated_at: string | null;
                    metadata: Json | null;
                };
                Insert: {
                    id?: string;
                    name: string;
                    normalized?: string | null;
                    synonyms?: string[] | null;
                    created_at?: string;
                    updated_at?: string | null;
                    metadata?: Json | null;
                };
                Update: {
                    id?: string;
                    name?: string;
                    normalized?: string | null;
                    synonyms?: string[] | null;
                    created_at?: string;
                    updated_at?: string | null;
                    metadata?: Json | null;
                };
            };

            /**
             * Tabla de relación receta <-> ingrediente con el texto original
             * y campos parseados (cantidad, unidad)
             */
            recipe_ingredients: {
                Row: {
                    id: string; // uuid
                    recipe_id: string; // FK recipes.id
                    ingredient_id: string | null; // FK ingredients.id (si se pudo normalizar)
                    original_text: string; // texto tal como aparece en la receta
                    quantity: number | null;
                    unit: string | null;
                    position: number | null; // orden en la lista
                    notes: string | null; // aclaraciones
                    created_at: string;
                    updated_at: string | null;
                    metadata: Json | null;
                };
                Insert: {
                    id?: string;
                    recipe_id: string;
                    ingredient_id?: string | null;
                    original_text: string;
                    quantity?: number | null;
                    unit?: string | null;
                    position?: number | null;
                    notes?: string | null;
                    created_at?: string;
                    updated_at?: string | null;
                    metadata?: Json | null;
                };
                Update: {
                    id?: string;
                    recipe_id?: string;
                    ingredient_id?: string | null;
                    original_text?: string;
                    quantity?: number | null;
                    unit?: string | null;
                    position?: number | null;
                    notes?: string | null;
                    created_at?: string;
                    updated_at?: string | null;
                    metadata?: Json | null;
                };
            };

            /**
             * Orígenes / dominios raspados
             */
            sources: {
                Row: {
                    id: string; // uuid
                    domain: string; // p. ej. "recetas.com"
                    title: string | null;
                    robots_allowed: boolean | null;
                    last_scraped_at: string | null;
                    created_at: string;
                    updated_at: string | null;
                    metadata: Json | null;
                };
                Insert: {
                    id?: string;
                    domain: string;
                    title?: string | null;
                    robots_allowed?: boolean | null;
                    last_scraped_at?: string | null;
                    created_at?: string;
                    updated_at?: string | null;
                    metadata?: Json | null;
                };
                Update: {
                    id?: string;
                    domain?: string;
                    title?: string | null;
                    robots_allowed?: boolean | null;
                    last_scraped_at?: string | null;
                    created_at?: string;
                    updated_at?: string | null;
                    metadata?: Json | null;
                };
            };

            /**
             * Jobs de scraping para control y reintentos
             */
            scrape_jobs: {
                Row: {
                    id: string; // uuid
                    url: string;
                    status: Database['public']['Enums']['scrape_status'];
                    http_status: number | null;
                    error_message: string | null;
                    attempt: number;
                    started_at: string | null;
                    finished_at: string | null;
                    created_at: string;
                    updated_at: string | null;
                    metadata: Json | null; // duraciones, headers, etc.
                };
                Insert: {
                    id?: string;
                    url: string;
                    status?: Database['public']['Enums']['scrape_status'];
                    http_status?: number | null;
                    error_message?: string | null;
                    attempt?: number;
                    started_at?: string | null;
                    finished_at?: string | null;
                    created_at?: string;
                    updated_at?: string | null;
                    metadata?: Json | null;
                };
                Update: {
                    id?: string;
                    url?: string;
                    status?: Database['public']['Enums']['scrape_status'];
                    http_status?: number | null;
                    error_message?: string | null;
                    attempt?: number;
                    started_at?: string | null;
                    finished_at?: string | null;
                    created_at?: string;
                    updated_at?: string | null;
                    metadata?: Json | null;
                };
            };
        };
        Views: {
            [_: string]: {
                Row: Record<string, unknown>;
            };
        };
        Functions: {
            [_: string]: {
                Args: Record<string, never> | unknown[];
                Returns: unknown;
            };
        };
        CompositeTypes: {
            [_: string]: never;
        };
    };
}

/* Tipos auxiliares útiles en la lógica de la app */

/** Versión enriquecida de receta con ingredientes embebidos */
export type RecipeWithIngredients = {
    recipe: Database['public']['Tables']['recipes']['Row'];
    ingredients: Array<
        Database['public']['Tables']['recipe_ingredients']['Row'] & {
            ingredient?: Database['public']['Tables']['ingredients']['Row'] | null;
        }
    >;
};