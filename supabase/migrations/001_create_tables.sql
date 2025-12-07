-- Migration: Create initial tables for recipe scraping
-- Created: 2025-11-15

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Enum for scrape_status
CREATE TYPE scrape_status AS ENUM ('pending', 'in_progress', 'success', 'error');

-- Table: sources (orígenes / dominios raspados)
CREATE TABLE sources (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    domain VARCHAR NOT NULL,
    title VARCHAR,
    robots_allowed BOOLEAN,
    last_scraped_at TIMESTAMP WITH TIME ZONE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE,
    metadata JSONB
);

-- Create index on domain for faster lookups
CREATE INDEX idx_sources_domain ON sources(domain);

-- Table: recipes (tabla de recetas extraídas)
CREATE TABLE recipes (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    url VARCHAR NOT NULL,
    title VARCHAR,
    description TEXT,
    instructions TEXT[],
    html_snapshot TEXT,
    image_url VARCHAR,
    language VARCHAR,
    servings VARCHAR,
    prep_time_minutes INTEGER,
    cook_time_minutes INTEGER,
    total_time_minutes INTEGER,
    calories INTEGER,
    tags VARCHAR[],
    source_id UUID REFERENCES sources(id),
    published_at TIMESTAMP WITH TIME ZONE,
    scraped_at TIMESTAMP WITH TIME ZONE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE,
    metadata JSONB
);

-- Create indexes on recipes for common queries
CREATE INDEX idx_recipes_url ON recipes(url);
CREATE INDEX idx_recipes_source_id ON recipes(source_id);
CREATE INDEX idx_recipes_created_at ON recipes(created_at);

-- Table: ingredients (tabla de ingredientes normalizados)
CREATE TABLE ingredients (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name VARCHAR NOT NULL,
    normalized VARCHAR,
    synonyms VARCHAR[],
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE,
    metadata JSONB
);

-- Create index on normalized ingredient name for faster lookups
CREATE INDEX idx_ingredients_normalized ON ingredients(normalized);
CREATE INDEX idx_ingredients_name ON ingredients(name);

-- Table: recipe_ingredients (tabla de relación receta <-> ingrediente)
CREATE TABLE recipe_ingredients (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    recipe_id UUID NOT NULL REFERENCES recipes(id) ON DELETE CASCADE,
    ingredient_id UUID REFERENCES ingredients(id) ON DELETE SET NULL,
    original_text VARCHAR NOT NULL,
    quantity DECIMAL(10, 2),
    unit VARCHAR,
    position INTEGER,
    notes VARCHAR,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE,
    metadata JSONB
);

-- Create indexes on recipe_ingredients for common queries
CREATE INDEX idx_recipe_ingredients_recipe_id ON recipe_ingredients(recipe_id);
CREATE INDEX idx_recipe_ingredients_ingredient_id ON recipe_ingredients(ingredient_id);
CREATE INDEX idx_recipe_ingredients_position ON recipe_ingredients(recipe_id, position);

-- Table: scrape_jobs (jobs de scraping para control y reintentos)
CREATE TABLE scrape_jobs (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    url VARCHAR NOT NULL,
    status scrape_status DEFAULT 'pending' NOT NULL,
    http_status INTEGER,
    error_message TEXT,
    attempt INTEGER DEFAULT 1,
    started_at TIMESTAMP WITH TIME ZONE,
    finished_at TIMESTAMP WITH TIME ZONE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE,
    metadata JSONB
);

-- Create indexes on scrape_jobs for common queries
CREATE INDEX idx_scrape_jobs_url ON scrape_jobs(url);
CREATE INDEX idx_scrape_jobs_status ON scrape_jobs(status);
CREATE INDEX idx_scrape_jobs_created_at ON scrape_jobs(created_at);

-- Enable Row Level Security (RLS) if needed
-- ALTER TABLE recipes ENABLE ROW LEVEL SECURITY;
-- ALTER TABLE ingredients ENABLE ROW LEVEL SECURITY;
-- ALTER TABLE recipe_ingredients ENABLE ROW LEVEL SECURITY;
-- ALTER TABLE sources ENABLE ROW LEVEL SECURITY;
-- ALTER TABLE scrape_jobs ENABLE ROW LEVEL SECURITY;
