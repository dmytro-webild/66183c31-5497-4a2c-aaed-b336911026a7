import RecipeSlideshow from "@/components/sections/recipes/RecipeSlideshow";
import RecipePortfolioGallery from "@/components/sections/gallery/RecipePortfolioGallery";

export default function RecipesPage() {
  return (
    <div className="pt-8">
      <RecipeSlideshow />
      <RecipePortfolioGallery />
    </div>
  );
}
