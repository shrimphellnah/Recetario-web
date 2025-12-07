import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

// Lista de sitios populares de recetas en español
const RECIPE_SITES = [
  'recetasgratis.net',
  'recetasderechupete.com',
  'hogarmania.com',
  'cocinafacil.com.mx',
  'directoalpaladar.com',
  'cocinadelirante.com',
  'kiwilimon.com',
  'allrecipes.com',
];

// Términos de búsqueda populares
const SEARCH_TERMS = [
  'receta',
  'cocina',
  'comida',
  'plato',
  'postre',
  'ensalada',
  'pasta',
  'arroz',
  'pollo',
  'pescado'
];

serve(async (req) => {
  // Headers CORS necesarios para que el frontend pueda recibir la respuesta
  const corsHeaders = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  };

  // Manejar preflight requests
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders });
  }

  try {
    // Inicializar cliente de Supabase
    const supabaseUrl = Deno.env.get('SUPABASE_URL')!;
    const supabaseKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
    const supabase = createClient(supabaseUrl, supabaseKey);

    let recipesFound = 0;
    let recipesProcessed = 0;
    const errors: string[] = [];
    const recipeUrls: string[] = [];

    // Términos de búsqueda variados para encontrar diferentes recetas
    const searchTerms = [
      'receta paella valenciana',
      'receta pasta carbonara italiana',
      'receta tacos al pastor',
      'receta sushi roll',
      'receta tiramisu',
      'receta ceviche peruano',
      'receta ramen japonés',
      'receta hamburguesa gourmet',
      'receta pizza margherita',
      'receta lasaña boloñesa',
      'receta risotto',
      'receta gazpacho',
      'receta tortilla española',
      'receta empanadas',
      'receta churros'
    ];

    // Sitios de recetas para filtrar
    const recipeSites = [
      'recetasgratis.net',
      'directoalpaladar.com',
      'kiwilimon.com',
      'recetasderechupete.com',
      'hogarmania.com'
    ];

    console.log('Buscando recetas con DuckDuckGo...');

    // Buscar recetas usando DuckDuckGo
    for (const searchTerm of searchTerms.slice(0, 8)) {
      for (const site of recipeSites.slice(0, 2)) {
        try {
          const query = `${searchTerm} site:${site}`;
          const searchUrl = `https://html.duckduckgo.com/html/?q=${encodeURIComponent(query)}`;
          
          console.log(`Buscando: ${query}`);
          
          const searchResponse = await fetch(searchUrl, {
            headers: {
              'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
              'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
              'Accept-Language': 'es-ES,es;q=0.9'
            }
          });

          if (searchResponse.ok) {
            const html = await searchResponse.text();
            
            // Extraer URLs de resultados de búsqueda
            // DuckDuckGo usa diferentes patrones, intentamos varios
            const urlPatterns = [
              /<a[^>]+class=["']result__a["'][^>]+href=["']([^"']+)["']/gi,
              /<a[^>]+href=["']([^"']*(?:receta|recipe)[^"']*)["'][^>]*>/gi,
              /href=["'](https?:\/\/[^"']*receta[^"']*)["']/gi,
              /<a[^>]+href=["']([^"']+)["'][^>]*class=["'][^"']*result["']/gi
            ];

            for (const pattern of urlPatterns) {
              const matches = html.matchAll(pattern);
              
              for (const match of matches) {
                let url = match[1];
                
                if (!url) continue;
                
                // Limpiar y validar URL
                // Remover parámetros de DuckDuckGo si existen
                if (url.includes('uddg=')) {
                  try {
                    const urlParams = new URL(url);
                    const uddg = urlParams.searchParams.get('uddg');
                    if (uddg) {
                      url = decodeURIComponent(uddg);
                    }
                  } catch {
                    // Si falla, intentar extraer directamente
                    const uddgMatch = url.match(/uddg=([^&]+)/);
                    if (uddgMatch) {
                      url = decodeURIComponent(uddgMatch[1]);
                    }
                  }
                }
                
                // Filtrar URLs válidas de recetas individuales
                // Primero validar que sea una URL HTTP válida y no contenga palabras excluidas
                if (url && 
                    url.startsWith('http') && 
                    !url.includes('listado') && 
                    !url.includes('categoria') &&
                    !url.includes('category') &&
                    !url.includes('duckduckgo.com') &&
                    !url.includes('javascript:') &&
                    !recipeUrls.includes(url) &&
                    recipeUrls.length < 20) {
                  try {
                    const urlObj = new URL(url);
                    // Validar que sea de un sitio de recetas conocido
                    const isValidSite = recipeSites.some(site => urlObj.hostname.includes(site));
                    
                    if (!isValidSite) continue;
                    
                    // Asegurar que sea una receta individual, no una página de listado
                    const isIndividualRecipe = 
                      url.match(/receta-[a-z-]+\.html$/i) ||  // receta-de-paella.html
                      url.match(/Receta-[a-z-]+\.html$/i) ||  // Receta-de-Paella.html
                      (url.includes('/receta/') && !url.includes('/recetas/')) || // /receta/paella pero no /recetas/
                      url.match(/\/receta-de-[a-z-]+/i) || // /receta-de-paella
                      (url.includes('receta') && !url.includes('listado') && !url.includes('categoria'));
                    
                    if (isIndividualRecipe) {
                      recipeUrls.push(url);
                      console.log(`URL encontrada: ${url}`);
                    }
                  } catch {
                    // URL inválida, saltar
                  }
                }
              }
              
              if (recipeUrls.length >= 15) break; // Si ya tenemos suficientes, parar
            }
          }
          
          // Pausa entre búsquedas para no sobrecargar
          await new Promise(resolve => setTimeout(resolve, 3000));
        } catch (error) {
          console.error(`Error buscando "${searchTerm}" en ${site}:`, error);
        }
      }
      
      if (recipeUrls.length >= 15) break; // Si tenemos suficientes URLs, parar
    }

    recipesFound = recipeUrls.length;
    console.log(`Total de URLs encontradas: ${recipesFound}`);

    // Procesar cada URL
    for (const url of recipeUrls) {
      try {
        // Verificar si la receta ya existe
        const { data: existing } = await supabase
          .from('recipes')
          .select('id')
          .eq('url', url)
          .single();

        if (existing) {
          console.log(`Receta ya existe: ${url}`);
          continue;
        }

        // Crear job de scraping
        const { data: job, error: jobError } = await supabase
          .from('scrape_jobs')
          .insert({
            url,
            status: 'pending'
          })
          .select()
          .single();

        if (jobError) {
          console.error(`Error creating job for ${url}:`, jobError);
          errors.push(`Error creando job para ${url}`);
          continue;
        }

        // Intentar hacer scraping
        try {
          const response = await fetch(url, {
            headers: {
              'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
            }
          });

          if (!response.ok) {
            throw new Error(`HTTP ${response.status}`);
          }

          const html = await response.text();
          
          // Extraer datos básicos
          const titleMatch = html.match(/<title[^>]*>([^<]+)<\/title>/i) ||
                           html.match(/<h1[^>]*>([^<]+)<\/h1>/i);
          const title = titleMatch ? titleMatch[1].trim().replace(/\s+/g, ' ') : null;

          // Extraer descripción
          const descMatch = html.match(/<meta[^>]*name=["']description["'][^>]*content=["']([^"']+)["']/i) ||
                           html.match(/<meta[^>]*property=["']og:description["'][^>]*content=["']([^"']+)["']/i);
          const description = descMatch ? descMatch[1].trim() : null;

          // Extraer imagen
          const imgMatch = html.match(/<meta[^>]*property=["']og:image["'][^>]*content=["']([^"']+)["']/i) ||
                          html.match(/<meta[^>]*name=["']twitter:image["'][^>]*content=["']([^"']+)["']/i) ||
                          html.match(/<img[^>]*class=["'][^"']*recipe[^"']*["'][^>]*src=["']([^"']+)["']/i) ||
                          html.match(/<img[^>]*src=["']([^"']+)["'][^>]*class=["'][^"']*recipe[^"']*["']/i);
          let imageUrl = imgMatch ? imgMatch[1].trim() : null;
          
          // Convertir URL relativa a absoluta si es necesario
          if (imageUrl && !imageUrl.startsWith('http')) {
            const urlObj = new URL(url);
            imageUrl = imageUrl.startsWith('/') 
              ? `${urlObj.protocol}//${urlObj.host}${imageUrl}`
              : `${urlObj.protocol}//${urlObj.host}/${imageUrl}`;
          }

          // Extraer ingredientes (búsqueda básica de patrones comunes)
          const ingredients: string[] = [];
          const ingredientPatterns = [
            /<li[^>]*class=["'][^"']*ingredient[^"']*["'][^>]*>([^<]+)<\/li>/gi,
            /<span[^>]*class=["'][^"']*ingredient[^"']*["'][^>]*>([^<]+)<\/span>/gi,
            /<div[^>]*class=["'][^"']*ingredient[^"']*["'][^>]*>([^<]+)<\/div>/gi,
          ];

          for (const pattern of ingredientPatterns) {
            const matches = html.matchAll(pattern);
            for (const match of matches) {
              const ingredient = match[1]?.trim();
              if (ingredient && ingredient.length > 2 && ingredient.length < 100) {
                ingredients.push(ingredient);
              }
            }
            if (ingredients.length > 0) break; // Si encontramos ingredientes, no buscar más
          }

          // Extraer dominio para source
          const urlObj = new URL(url);
          const domain = urlObj.hostname;

          // Buscar o crear source
          let { data: source } = await supabase
            .from('sources')
            .select('id')
            .eq('domain', domain)
            .single();

          if (!source) {
            const { data: newSource } = await supabase
              .from('sources')
              .insert({ domain, title: domain })
              .select()
              .single();
            source = newSource;
          }

          // Guardar receta
          const { data: recipe, error: recipeError } = await supabase
            .from('recipes')
            .insert({
              url,
              title: title || 'Receta sin título',
              description: description || '',
              image_url: imageUrl,
              source_id: source?.id,
              scraped_at: new Date().toISOString(),
              html_snapshot: html.substring(0, 10000) // Primeros 10k caracteres
            })
            .select()
            .single();

          if (recipeError) throw recipeError;

          // Guardar ingredientes
          if (ingredients.length > 0 && recipe) {
            const ingredientInserts = ingredients.map((ingredient, index) => ({
              recipe_id: recipe.id,
              original_text: ingredient,
              position: index
            }));

            await supabase
              .from('recipe_ingredients')
              .insert(ingredientInserts);
          }

          // Actualizar job a "success"
          await supabase
            .from('scrape_jobs')
            .update({ 
              status: 'success',
              finished_at: new Date().toISOString()
            })
            .eq('id', job.id);

          recipesProcessed++;
        } catch (scrapeError) {
          console.error(`Error scraping ${url}:`, scrapeError);
          
          // Actualizar job a "error"
          await supabase
            .from('scrape_jobs')
            .update({ 
              status: 'error',
              error_message: scrapeError instanceof Error ? scrapeError.message : 'Error desconocido',
              finished_at: new Date().toISOString()
            })
            .eq('id', job.id);

          errors.push(`Error procesando ${url}: ${scrapeError instanceof Error ? scrapeError.message : 'Error desconocido'}`);
        }

        // Pequeña pausa para no sobrecargar los servidores
        await new Promise(resolve => setTimeout(resolve, 1000));
      } catch (error) {
        console.error(`Error processing ${url}:`, error);
        errors.push(`Error procesando ${url}`);
      }
    }

    return new Response(
      JSON.stringify({ 
        success: true, 
        recipesFound,
        recipesProcessed,
        errors: errors.length > 0 ? errors : undefined
      }),
      { 
        status: 200, 
        headers: { 
          'Content-Type': 'application/json',
          ...corsHeaders
        } 
      }
    );

  } catch (error) {
    console.error('Search and scrape error:', error);
    
    return new Response(
      JSON.stringify({ error: error instanceof Error ? error.message : 'Error desconocido' }),
      { 
        status: 500, 
        headers: { 
          'Content-Type': 'application/json',
          ...corsHeaders
        } 
      }
    );
  }
});

