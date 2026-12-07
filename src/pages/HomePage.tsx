import HeroWordmarkWindow from "@/components/sections/hero/HeroWordmarkWindow";
import ProductBestsellerTrack from "@/components/sections/product/ProductBestsellerTrack";
import AboutScatteredPolaroids from "@/components/sections/about/AboutScatteredPolaroids";
import GalleryCornerMasks from "@/components/sections/gallery/GalleryCornerMasks";
import FeaturesStackedOffers from "@/components/sections/features/FeaturesStackedOffers";
import PricingWorkshopTickets from "@/components/sections/pricing/PricingWorkshopTickets";
import ContactReserveForm from "@/components/sections/contact/ContactReserveForm";
import LoaderPanelFlick from "@/components/loaders/LoaderPanelFlick";

export default function HomePage() {
  return (
    <>
      <LoaderPanelFlick
        images={[
          "https://img.b2bpic.net/free-photo/assortment-different-delicious-ingredients_23-2149028674.jpg",
          "https://img.b2bpic.net/free-photo/top-view-sauce-sauce-tomatoes-onion-lemon-oil-bottle-garlic-cream-notebook_140725-73787.jpg",
          "https://img.b2bpic.net/free-photo/woman-cooking-some-healthy-food_23-2149028637.jpg",
          "https://img.b2bpic.net/free-photo/making-pasta_23-2147985213.jpg",
          "https://img.b2bpic.net/free-photo/healthy-fruits-natural-smoothie_23-2148574142.jpg"
        ]}
        label="/ Food Content Creator & Recipe Developer"
        caption="/ Editorial food photography & brand content"
      />

      <div id="hero" data-webild-section="HeroWordmarkWindow" data-webild-section-id="HeroWordmarkWindow-1" data-section="hero" data-scene>
        <HeroWordmarkWindow
          title="KathyFit&Well"
          description="Healthy food content creator, recipe developer & food stylist. Crafting editorial recipe content & high-converting short-form videos for brands."
          imageSrc="https://img.b2bpic.net/free-photo/healthy-fruits-natural-smoothie_23-2148574142.jpg"
          imageAlt="KathyFit&Well fresh healthy smoothie and food content creation setup"
          leftLabel="/Los Angeles, CA"
          rightLabel="/Content Creator & Recipe Developer"
          marquee={[
            "Recipe Developer",
            "Food Content Creator",
            "Brand Collaborations",
            "Short-Form Video",
            "Editorial Food Styling"
          ]}
          introDelay={3}
          handoff
        />
      </div>

      <div id="product" data-webild-section="ProductBestsellerTrack" data-webild-section-id="ProductBestsellerTrack-1" data-section="product" data-scene>
        <ProductBestsellerTrack
          label="/Featured recipe portfolio"
          title="Artfully created recipes & high-converting brand culinary content"
          items={[
            {
              name: "Golden Turmeric Smoothie Bowl",
              price: "Recipe Reel",
              imageSrc: "https://img.b2bpic.net/free-photo/top-view-little-cake-slice-with-apricots-inside-plate-light-background-cake-biscuit-sugar-sweet-bake-dough_140725-22857.jpg",
              imageAlt: "Golden turmeric smoothie bowl with apricot garnish"
            },
            {
              name: "Crispy Seeded Avocado Toast",
              price: "Brand Photo",
              imageSrc: "https://img.b2bpic.net/free-photo/organic-broccoli-with-leaves-white-table_114579-76132.jpg",
              imageAlt: "Avocado toast with fresh organic greens"
            },
            {
              name: "Wild Mushroom & Grain Bowl",
              price: "Recipe Dev",
              imageSrc: "https://img.b2bpic.net/free-photo/onions-pumpkin-arrangement_23-2148934789.jpg",
              imageAlt: "Roasted grain bowl with autumn vegetables"
            },
            {
              name: "Creamy Plant Matcha Latte",
              price: "Video Reel",
              imageSrc: "https://img.b2bpic.net/free-photo/top-view-delicious-mushroom-soup-with-seasonings-dark-desk_140725-75771.jpg",
              imageAlt: "Creamy plant-based matcha latte"
            },
            {
              name: "Citrus Berry Harvest Tart",
              price: "Food Styling",
              imageSrc: "https://img.b2bpic.net/free-photo/top-view-delicious-creamy-cake-with-lemon-candies-white-background-biscuit-cream-cake-tea-candy_140725-96369.jpg",
              imageAlt: "Vibrant berry and citrus tart"
            },
            {
              name: "Fresh Antioxidant Berry Bowl",
              price: "Brand Shoot",
              imageSrc: "https://img.b2bpic.net/free-photo/various-healthy-fruits-wooden-table-top_23-2147877136.jpg",
              imageAlt: "Assorted healthy berries and fresh fruits"
            },
            {
              name: "Green Goddess Nourish Bowl",
              price: "Recipe Reel",
              imageSrc: "https://img.b2bpic.net/free-photo/top-view-sauce-sauce-tomatoes-onion-lemon-oil-bottle-garlic-cream-notebook_140725-73787.jpg",
              imageAlt: "Green goddess nourish bowl with herbs and dressing"
            },
            {
              name: "Roasted Summer Veggie Bowl",
              price: "Sponsored",
              imageSrc: "https://img.b2bpic.net/free-photo/healthy-food-composition-with-elegant-style_23-2147992932.jpg",
              imageAlt: "Roasted vegetables in an elegant food photo arrangement"
            }
          ]}
          button={{
            text: "Explore Creator Portfolio",
            href: "#gallery-corner-masks"
          }}
        />
      </div>

      <div id="about" data-webild-section="AboutScatteredPolaroids" data-webild-section-id="AboutScatteredPolaroids-1" data-section="about">
        <AboutScatteredPolaroids
          label="Meet Kathy"
          title="Healthy food storytelling driven by flavor, aesthetics, and authentic brand partnerships"
          items={[
            {
              imageSrc: "https://storage.googleapis.com/webild/users/user_3N4K8lzkvjdkxQFZAyYw1vI2Tn8/uploaded-1796654505840-q6b2hpq6.jpg",
              caption: "Vibrant recipe development",
              sticker: "food-first"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/mixed-sliced-fruit_1339-8450.jpg",
              caption: "Short-form video creation",
              sticker: "150K+ reach"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/roasted-sausage-vegetables-pan_140725-1279.jpg",
              caption: "Editorial food styling",
              sticker: "crafted with care"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/top-view-tasty-dessert-cup-appetizing-herbal-tea-bowls-chocolate-cream-colorful-candies-herbs-strawberries-dark-table_140725-111800.jpg",
              caption: "Daily healthy lifestyle content"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/top-view-asparagus-with-salad_23-2148622386.jpg",
              caption: "Brand campaign visual assets"
            }
          ]}
        />
      </div>

      <div id="gallery-corner-masks" data-webild-section="GalleryCornerMasks" data-webild-section-id="GalleryCornerMasks-1" data-section="gallery-corner-masks">
        <GalleryCornerMasks
          label="Brand Content & Media"
          title="Editorial food photography, short-form video reels, & brand visual assets"
          ariaLabel="KathyFit&Well brand content portfolio and recipe media"
          items={[
            {
              imageSrc: "https://img.b2bpic.net/free-photo/glass-water-with-vegetable-leaves-white-surface_181624-5545.jpg",
              imageAlt: "Fresh matcha smoothie and hydration content shoot",
              caption: "Morning Matcha Reel"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/close-up-oatmeal-bowl-with-raspberries-wooden-tray_23-2147916199.jpg",
              imageAlt: "Oatmeal bowl with raspberries recipe styling",
              caption: "Raspberry Oat Bowl Shoot"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/mature-smiling-tattoo-woman-eating-salad-fruits-vegetables-attractive-mature-woman-with-fresh-green-fruit-salad-home-senior-woman-apron-standing-kitchen-counter-relaxing-house_609648-2972.jpg",
              imageAlt: "Kathy preparing fresh salad in editorial kitchen",
              caption: "Kitchen Creative Session"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/happy-young-woman-looking-her-husband-cooking-broccoli-frying-pan_23-2147947707.jpg",
              imageAlt: "Healthy cooking video production shoot",
              caption: "Cooking Reel Production"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/vegetarian-buddha-bowl-with-fresh-vegetable-salad-chickpea_1150-42369.jpg",
              imageAlt: "Vegetarian buddha bowl photography",
              caption: "Buddha Bowl Brand Shoot"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/high-angle-woman-learning-make-sushi_23-2151202909.jpg",
              imageAlt: "Culinary content creation behind the scenes",
              caption: "Culinary Styling Masterclass"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/top-view-broccoli-potatoes-tomatoes-fresh-ripe-brown-desk-grey-floor_140725-13186.jpg",
              imageAlt: "Fresh farm produce editorial flatlay",
              caption: "Organic Produce Stills"
            }
          ]}
        />
      </div>

      <div id="services" data-webild-section="FeaturesStackedOffers" data-webild-section-id="FeaturesStackedOffers-1" data-section="services" data-scene>
        <FeaturesStackedOffers
          label="Creator Services"
          title="High-impact video content, custom recipe development, and brand partnerships"
          items={[
            {
              title: "Short-Form Video Content",
              description: "High-energy short-form Reels, TikToks, and UGC videos highlighting wholesome recipes, healthy living tips, and authentic brand integrations.",
              imageSrc: "https://img.b2bpic.net/free-photo/close-up-jam-with-ingredients-table_23-2147877242.jpg",
              imageAlt: "Short form video creation and recipe filming",
              detailSrc: "https://img.b2bpic.net/free-photo/overhead-view-tomatoes-grapes-smoked-sausages-cheese-platter-with-bread-slices_23-2148162068.jpg",
              detailAlt: "Overhead food platter arrangement for social video",
              cta: {
                text: "Work together",
                href: "#contact-reserve-form"
              }
            },
            {
              title: "Recipe Development",
              description: "Custom plant-focused and wellness-inspired recipes designed specifically for your brand, paired with vibrant, styled food photography.",
              imageSrc: "https://img.b2bpic.net/free-photo/plate-with-salad-toast-bread_23-2148515367.jpg",
              imageAlt: "Plated salad and toast recipe development",
              detailSrc: "https://img.b2bpic.net/free-photo/kiwi-slices-marmalade-candies-wooden-plate_114579-32911.jpg",
              detailAlt: "Fresh kiwi slices and food styling details",
              cta: {
                text: "Request recipe dev",
                href: "#contact-reserve-form"
              }
            },
            {
              title: "Brand Partnerships",
              description: "Integrated sponsored posts, dedicated campaign series, and long-term brand ambassador collaborations reaching over 150K monthly health-conscious followers.",
              imageSrc: "https://img.b2bpic.net/free-photo/female-chef-mixing-ingredients-bowl_23-2148491237.jpg",
              imageAlt: "Content creator preparing sponsored brand content",
              detailSrc: "https://img.b2bpic.net/free-photo/front-view-lemon-cocktails-with-ice-white-table-citrus-drink-juice-cocktail_140725-124830.jpg",
              detailAlt: "Vibrant citrus drinks for brand campaign",
              cta: {
                text: "Partner with Kathy",
                href: "#contact-reserve-form"
              }
            }
          ]}
        />
      </div>

      <div id="pricing-workshop-tickets" data-webild-section="PricingWorkshopTickets" data-webild-section-id="PricingWorkshopTickets-1" data-section="pricing-workshop-tickets">
        <PricingWorkshopTickets
          label="Collaboration Packages"
          title="Brand Partnership & Content Creation Packages"
          description="Tailored content packages designed to elevate your food or wellness brand with authentic recipes and high-converting visual assets."
          featuredTag="Most Requested"
          items={[
            {
              label: "Content Starter",
              name: "Social Content Pack",
              price: "Custom",
              period: "per project",
              features: [
                "2 High-Res Recipe Reels / TikToks",
                "5 Styled Food Photographs",
                "Full Social Usage Rights",
                "Cross-Platform Tagging & Reach"
              ],
              cta: {
                text: "Inquire Now",
                href: "#contact-reserve-form"
              }
            },
            {
              label: "Full Campaign",
              name: "Brand Ambassador Pack",
              price: "Custom",
              period: "per campaign",
              features: [
                "Dedicated Recipe Development",
                "3 Video Reels + Story Series",
                "10 High-Res Editorial Photos",
                "30-Day Digital Ad Usage Rights",
                "Monthly Audience Insights Report"
              ],
              cta: {
                text: "Partner With Me",
                href: "#contact-reserve-form"
              },
              featured: true
            },
            {
              label: "Recipe Rights",
              name: "Custom Recipe Creation",
              price: "Custom",
              period: "per recipe",
              features: [
                "Original Kitchen-Tested Recipe",
                "Full Ingredient & Step Guide",
                "5 Hero Recipe Photos",
                "Perpetual Commercial Rights"
              ],
              cta: {
                text: "Request Quote",
                href: "#contact-reserve-form"
              }
            }
          ]}
        />
      </div>

      <div id="contact-reserve-form" data-webild-section="ContactReserveForm" data-webild-section-id="ContactReserveForm-1" data-section="contact-reserve-form">
        <ContactReserveForm
          label="Brand Inquiries"
          title="Let's create something delicious"
          description="Interested in brand partnerships, UGC video campaigns, or recipe development? Send a message to request my media kit and rate sheet."
          submitText="Send Inquiry"
          successText="Thanks! I will get back to you within 24-48 hours."
          sendingText="Sending inquiry..."
          errorText="Not sent, please try again"
          details={[
            "hello@kathyfitandwell.com",
            "Los Angeles, CA",
            "Mon - Fri: 9:00 - 17:00 PST"
          ]}
          imageAlt="Fresh healthy food ingredients and editorial smoothie styling"
          stickerText="let's collaborate"
          labels={{
            name: "Your Name / Brand Contact",
            email: "Business Email",
            date: "Target Launch Date",
            guests: "Company or Brand Name",
            note: "Project Details & Deliverables"
          }}
        />
      </div>
    </>
  );
}
