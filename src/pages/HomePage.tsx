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
          imageSrc="https://img.b2bpic.net/free-photo/young-woman-making-salad-kitchen_1303-20192.jpg"
          imageAlt="Young woman making salad at the kitchen"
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
              imageSrc: "https://img.b2bpic.net/free-photo/pumpkin-soup-white_501050-239.jpg",
              imageAlt: "Pumpkin soup on white"
            },
            {
              name: "Crispy Seeded Avocado Toast",
              price: "Brand Photo",
              imageSrc: "https://img.b2bpic.net/free-photo/various-toasts-with-veggie-cream-plate_23-2148698708.jpg",
              imageAlt: "Various toasts with veggie cream on plate"
            },
            {
              name: "Wild Mushroom & Grain Bowl",
              price: "Recipe Dev",
              imageSrc: "https://img.b2bpic.net/free-photo/top-view-delicious-mushroom-soup-with-fresh-mushrooms-dark-space_140725-75755.jpg",
              imageAlt: "Top view delicious mushroom soup with fresh mushrooms on dark space"
            },
            {
              name: "Creamy Plant Matcha Latte",
              price: "Video Reel",
              imageSrc: "https://img.b2bpic.net/free-photo/bowl-with-matcha-green-tea-with-foam-gray-stone-surface_166373-877.jpg",
              imageAlt: "Bowl with matcha green tea with foam on a gray stone surface"
            },
            {
              name: "Citrus Berry Harvest Tart",
              price: "Food Styling",
              imageSrc: "https://img.b2bpic.net/free-photo/homemade-delicious-rustic-summer-berry-tartles_114579-10242.jpg",
              imageAlt: "Homemade delicious rustic summer berry tartles"
            },
            {
              name: "Fresh Antioxidant Berry Bowl",
              price: "Brand Shoot",
              imageSrc: "https://img.b2bpic.net/free-photo/delicious-sweet-acai-bowl-arrangement_23-2149186008.jpg",
              imageAlt: "Delicious sweet açai bowl arrangement"
            },
            {
              name: "Green Goddess Nourish Bowl",
              price: "Recipe Reel",
              imageSrc: "https://img.b2bpic.net/free-photo/top-view-fresh-salad-with-fried-egg_181624-25458.jpg",
              imageAlt: "Top view of the fresh salad with a fried egg"
            },
            {
              name: "Roasted Summer Veggie Bowl",
              price: "Sponsored",
              imageSrc: "https://img.b2bpic.net/free-photo/front-view-fresh-salad-with-arugula-avocado-tomato_141793-4608.jpg",
              imageAlt: "Front view fresh salad with arugula avocado and tomato"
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
              imageSrc: "https://img.b2bpic.net/free-photo/pleased-young-female-gardener-wearing-gardening-hat-holding-vegetable-basket-showing-look-gesture-with-tomato_141793-126787.jpg",
              caption: "Short-form video creation",
              sticker: "150K+ reach"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/beautiful-young-woman-posing-kitchen_1153-5088.jpg",
              caption: "Editorial food styling",
              sticker: "crafted with care"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/female-product-photographer-studio_23-2148970224.jpg",
              caption: "Daily healthy lifestyle content"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/assortment-fresh-sushi-rolls-nigiri-dark-plate-with-chopsticks_84443-91533.jpg",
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
              imageSrc: "https://img.b2bpic.net/free-photo/top-view-delicious-cream-cake-with-fruits-toys_140725-133249.jpg",
              imageAlt: "Top view delicious cream cake with fruits and toys",
              caption: "Morning Matcha Reel"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/female-food-blogger-streaming-home_23-2148771608.jpg",
              imageAlt: "Female food blogger streaming at home",
              caption: "Raspberry Oat Bowl Shoot"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/root-vegetables-ingredients-making-salad-from-vegetables-baked-oven-healthy-food_127032-2931.jpg",
              imageAlt: "Root vegetables and ingredients for making salad from vegetables baked in the oven Healthy food",
              caption: "Kitchen Creative Session"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/mobile-phone-ingredients-baked-oval-bread-plate-against-wooden-backdrop_23-2147975093.jpg",
              imageAlt: "Mobile phone; ingredients and baked oval bread on plate against wooden backdrop",
              caption: "Cooking Reel Production"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/buddha-bowl-with-healthy-vegetables-plate-closeup_1220-7632.jpg",
              imageAlt: "Buddha bowl with healthy vegetables on plate Closeup",
              caption: "Buddha Bowl Brand Shoot"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/woman-studio-endorsing-laptop-from-brand-sponsoring-video_482257-121783.jpg",
              imageAlt: "Woman in studio endorsing laptop from brand sponsoring video",
              caption: "Culinary Styling Masterclass"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/businesswoman-working-home-quarantine_1157-34049.jpg",
              imageAlt: "Businesswoman working at home on quarantine",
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
              imageSrc: "https://img.b2bpic.net/free-photo/top-view-cooked-italian-pasta-with-meat-different-seasonings-blue-surface_140725-61962.jpg",
              imageAlt: "Top view cooked italian pasta with meat and different seasonings on the blue surface",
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
              imageSrc: "https://img.b2bpic.net/free-photo/healthy-food-lunch-boxes-top-view_23-2149060410.jpg",
              imageAlt: "Healthy food lunch boxes top view",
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
              imageSrc: "https://img.b2bpic.net/free-photo/happy-business-woman-white-shirt_23-2148095748.jpg",
              imageAlt: "Happy business woman in white shirt",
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
