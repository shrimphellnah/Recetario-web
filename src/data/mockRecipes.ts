import { Recipe } from "@/components/RecipeCard";

export const mockRecipes: Recipe[] = [
  {
    id: "1",
    title: "Paella Valenciana Tradicional",
    description: "La auténtica paella valenciana con pollo, conejo y verduras frescas. Un plato emblemático de la cocina española.",
    ingredients: ["Arroz", "Pollo", "Conejo", "Judías verdes", "Garrofón", "Azafrán", "Aceite de oliva"],
    image: "https://images.unsplash.com/photo-1534080564583-6be75777b70a?w=800&h=600&fit=crop",
    sourceUrl: "https://www.example.com/paella",
    sourceName: "Cocina Española",
    position: { x: 200, y: 200 }
  },
  {
    id: "2",
    title: "Pasta Carbonara Auténtica",
    description: "La receta romana clásica con huevo, queso pecorino, guanciale y pimienta negra. Sin nata.",
    ingredients: ["Pasta", "Huevos", "Guanciale", "Pecorino Romano", "Pimienta negra"],
    image: "https://images.unsplash.com/photo-1612874742237-6526221588e3?w=800&h=600&fit=crop",
    sourceUrl: "https://www.example.com/carbonara",
    sourceName: "Italia Auténtica",
    position: { x: 600, y: 300 }
  },
  {
    id: "3",
    title: "Tacos al Pastor",
    description: "Tacos mexicanos con carne de cerdo marinada, piña y especias. Un sabor único de la cocina callejera.",
    ingredients: ["Carne de cerdo", "Piña", "Cilantro", "Cebolla", "Tortillas", "Chile", "Achiote"],
    image: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=800&h=600&fit=crop",
    sourceUrl: "https://www.example.com/tacos",
    sourceName: "Sabor Mexicano",
    position: { x: 1000, y: 250 }
  },
  {
    id: "4",
    title: "Sushi Roll California",
    description: "Roll de sushi con cangrejo, aguacate y pepino. Perfecto para iniciarse en la cocina japonesa.",
    ingredients: ["Arroz para sushi", "Alga nori", "Cangrejo", "Aguacate", "Pepino", "Mayonesa", "Sésamo"],
    image: "https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=800&h=600&fit=crop",
    sourceUrl: "https://www.example.com/sushi",
    sourceName: "Japón en Casa",
    position: { x: 400, y: 600 }
  },
  {
    id: "5",
    title: "Croissant Francés",
    description: "Masa hojaldrada mantecosa y crujiente. El desayuno perfecto de la repostería francesa.",
    ingredients: ["Harina", "Mantequilla", "Leche", "Levadura", "Azúcar", "Sal", "Huevo"],
    image: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=800&h=600&fit=crop",
    sourceUrl: "https://www.example.com/croissant",
    sourceName: "Patisserie Paris",
    position: { x: 800, y: 650 }
  },
  {
    id: "6",
    title: "Pad Thai",
    description: "Fideos de arroz salteados con tamarindo, cacahuetes y vegetales. El plato nacional de Tailandia.",
    ingredients: ["Fideos de arroz", "Camarones", "Tofu", "Cacahuetes", "Tamarindo", "Brotes de soja", "Lima"],
    image: "https://images.unsplash.com/photo-1559314809-0d155014e29e?w=800&h=600&fit=crop",
    sourceUrl: "https://www.example.com/padthai",
    sourceName: "Sabores de Asia",
    position: { x: 1200, y: 500 }
  },
  {
    id: "7",
    title: "Tiramisú Clásico",
    description: "Postre italiano con capas de bizcochos de café, mascarpone y cacao. Un final dulce perfecto.",
    ingredients: ["Mascarpone", "Café expreso", "Bizcochos", "Huevos", "Azúcar", "Cacao en polvo", "Amaretto"],
    image: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=800&h=600&fit=crop",
    sourceUrl: "https://www.example.com/tiramisu",
    sourceName: "Dolce Vita",
    position: { x: 300, y: 950 }
  },
  {
    id: "8",
    title: "Ramen Japonés",
    description: "Sopa de fideos con caldo rico, carne de cerdo y huevo. Reconfortante y lleno de sabor.",
    ingredients: ["Fideos ramen", "Caldo de huesos", "Carne de cerdo", "Huevo", "Nori", "Cebolleta", "Bambú"],
    image: "https://images.unsplash.com/photo-1557872943-16a5ac26437e?w=800&h=600&fit=crop",
    sourceUrl: "https://www.example.com/ramen",
    sourceName: "Ramen Master",
    position: { x: 700, y: 1000 }
  },
  {
    id: "9",
    title: "Hamburguesa Gourmet",
    description: "Burger con carne premium, queso cheddar, bacon y vegetales frescos. El placer culpable perfecto.",
    ingredients: ["Carne de res", "Pan brioche", "Queso cheddar", "Bacon", "Lechuga", "Tomate", "Cebolla caramelizada"],
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800&h=600&fit=crop",
    sourceUrl: "https://www.example.com/burger",
    sourceName: "Burger House",
    position: { x: 1100, y: 900 }
  },
  {
    id: "10",
    title: "Ceviche Peruano",
    description: "Pescado fresco marinado en limón con cebolla morada y cilantro. Refrescante y delicioso.",
    ingredients: ["Pescado blanco", "Limón", "Cebolla morada", "Cilantro", "Ají", "Camote", "Maíz"],
    image: "https://images.unsplash.com/photo-1617093727343-374698b1b08d?w=800&h=600&fit=crop",
    sourceUrl: "https://www.example.com/ceviche",
    sourceName: "Perú Gastronómico",
    position: { x: 500, y: 1300 }
  }
];
