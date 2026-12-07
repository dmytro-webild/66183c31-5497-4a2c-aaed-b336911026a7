import HeroWordmarkWindow from "@/components/sections/hero/HeroWordmarkWindow";
import RecipeSlideshow from "@/components/sections/recipes/RecipeSlideshow";
import AboutMeSection from "@/components/sections/about/AboutMeSection";
import RecipePortfolioGallery from "@/components/sections/gallery/RecipePortfolioGallery";
import VideoPortfolioSection from "@/components/sections/media/VideoPortfolioSection";
import ServicesOfferingsSection from "@/components/sections/services/ServicesOfferingsSection";
import BrandsLogoGrid from "@/components/sections/brands/BrandsLogoGrid";
import AudienceReachSection from "@/components/sections/audience/AudienceReachSection";
import ThankYouContactSection from "@/components/sections/contact/ThankYouContactSection";
import LoaderPanelFlick from "@/components/loaders/LoaderPanelFlick";

export default function HomePage() {
  return (
    <>
      <LoaderPanelFlick
        images={[
          "https://images.pexels.com/photos/1099680/pexels-photo-1099680.jpeg?auto=compress&cs=tinysrgb&w=900&h=1600&fit=crop",
          "https://images.pexels.com/photos/1410235/pexels-photo-1410235.jpeg?auto=compress&cs=tinysrgb&w=900&h=1600&fit=crop",
          "https://images.pexels.com/photos/1813466/pexels-photo-1813466.jpeg?auto=compress&cs=tinysrgb&w=900&h=1600&fit=crop",
          "https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=900&h=1600&fit=crop",
          "https://images.pexels.com/photos/3771106/pexels-photo-3771106.jpeg?auto=compress&cs=tinysrgb&w=900&h=1600&fit=crop"
        ]}
        label="/ Food Content Creator & Recipe Developer"
        caption="/ Editorial food photography & brand content"
      />

      {/* 1. Hero */}
      <div id="hero" data-webild-section="HeroWordmarkWindow" data-webild-section-id="HeroWordmarkWindow-1" data-section="hero" data-scene>
        <HeroWordmarkWindow
          title="KathyFit&Well"
          description="Food, Wellness & Lifestyle Content Creator | Custom Recipe Developer & Editorial Food Stylist crafting viral short-form video reels and high-converting brand campaigns."
          primaryButton={{ text: "Work With Kathy", href: "#contact" }}
          imageSrc="https://img.b2bpic.net/free-photo/portrait-beautiful-brunette-woman-kitchen-wearing-bathrobe-chopping-vegetables-board_1258-198014.jpg"
          imageAlt="Portrait of beautiful brunette woman in the kitchen wearing bathrobe chopping vegetables on board"
          leftLabel="Los Angeles, CA"
          rightLabel="hello@kathyfitandwell.com"
          instagramHandle="@kathyfitandwell"
          email="hello@kathyfitandwell.com"
          marquee={[
            "Recipe Developer",
            "Food Content Creator",
            "Short-Form Video Reels",
            "Editorial Food Styling",
            "Brand Collaborations",
            "150K+ Community"
          ]}
          introDelay={1.5}
          handoff
        />
      </div>

      {/* 1. Slideshow Gallery of Recipes */}
      <div id="recipe-slideshow" data-webild-section="RecipeSlideshow" data-webild-section-id="RecipeSlideshow-1" data-section="recipe-slideshow">
        <RecipeSlideshow />
      </div>

      {/* 2. About Me */}
      <div id="about" data-webild-section="AboutMeSection" data-webild-section-id="AboutMeSection-1" data-section="about">
        <AboutMeSection />
      </div>

      {/* 3. Recipe Portfolio */}
      <div id="recipes" data-webild-section="RecipePortfolioGallery" data-webild-section-id="RecipePortfolioGallery-1" data-section="recipes">
        <RecipePortfolioGallery />
      </div>

      {/* 4. Brand Content & Media */}
      <div id="media" data-webild-section="VideoPortfolioSection" data-webild-section-id="VideoPortfolioSection-1" data-section="media">
        <VideoPortfolioSection />
      </div>

      {/* 5. Services */}
      <div id="services" data-webild-section="ServicesOfferingsSection" data-webild-section-id="ServicesOfferingsSection-1" data-section="services">
        <ServicesOfferingsSection />
      </div>

      {/* 6. Brands I've Worked With */}
      <div id="brands" data-webild-section="BrandsLogoGrid" data-webild-section-id="BrandsLogoGrid-1" data-section="brands">
        <BrandsLogoGrid />
      </div>

      {/* 7. Audience & Reach */}
      <div id="audience" data-webild-section="AudienceReachSection" data-webild-section-id="AudienceReachSection-1" data-section="audience">
        <AudienceReachSection />
      </div>

      {/* 8. Thank You / Contact */}
      <div id="contact" data-webild-section="ThankYouContactSection" data-webild-section-id="ThankYouContactSection-1" data-section="contact">
        <ThankYouContactSection />
      </div>
    </>
  );
}
