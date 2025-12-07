import { TransformWrapper, TransformComponent } from "react-zoom-pan-pinch";
import { RecipeCard, Recipe } from "./RecipeCard";
import { ZoomIn, ZoomOut, Maximize } from "lucide-react";
import { Button } from "@/components/ui/button";

interface RecipeWhiteboardProps {
  recipes: Recipe[];
}

export const RecipeWhiteboard = ({ recipes }: RecipeWhiteboardProps) => {
  return (
    <div className="w-full h-screen relative overflow-hidden">
      <TransformWrapper
        initialScale={1}
        minScale={0.5}
        maxScale={2}
        limitToBounds={false}
        centerOnInit
      >
        {({ zoomIn, zoomOut, resetTransform }) => (
          <>
            {/* Controls */}
            <div className="absolute top-6 right-6 z-10 flex gap-2">
              <Button
                size="icon"
                variant="secondary"
                className="glass-card border-0"
                onClick={() => zoomIn()}
              >
                <ZoomIn className="w-5 h-5" />
              </Button>
              <Button
                size="icon"
                variant="secondary"
                className="glass-card border-0"
                onClick={() => zoomOut()}
              >
                <ZoomOut className="w-5 h-5" />
              </Button>
              <Button
                size="icon"
                variant="secondary"
                className="glass-card border-0"
                onClick={() => resetTransform()}
              >
                <Maximize className="w-5 h-5" />
              </Button>
            </div>

            {/* Canvas */}
            <TransformComponent
              wrapperClass="w-full h-full"
              contentClass="w-full h-full"
            >
              <div 
                className="relative"
                style={{
                  width: '100000px',
                  height: '100000px',
                  background: 'radial-gradient(circle at 20% 30%, hsl(var(--primary) / 0.1) 0%, transparent 50%), radial-gradient(circle at 80% 70%, hsl(var(--secondary) / 0.1) 0%, transparent 50%)',
                }}
              >
                {recipes.map((recipe) => (
                  <RecipeCard key={recipe.id} recipe={recipe} />
                ))}
              </div>
            </TransformComponent>
          </>
        )}
      </TransformWrapper>
    </div>
  );
};
