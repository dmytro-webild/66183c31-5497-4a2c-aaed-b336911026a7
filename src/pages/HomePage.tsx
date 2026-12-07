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
        label="/ Plating mindful meals"
        caption="/ Simple recipes & daily wellness"
      />

      <div id="hero" data-webild-section="HeroWordmarkWindow" data-webild-section-id="HeroWordmarkWindow-1" data-section="hero" data-scene>
        <HeroWordmarkWindow
          title="Simple Recipes"
          description="Simple recipes, wholesome habits, and bright lifestyle storytelling curated by Kathy."
          imageSrc="https://img.b2bpic.net/free-photo/healthy-fruits-natural-smoothie_23-2148574142.jpg"
          imageAlt="fresh fruit and smoothie ingredients"
          leftLabel="/Los Angeles, CA"
          rightLabel="/Scroll down"
          marquee={[
            "Simple Recipes",
            "Wholesome Habits",
            "Lifestyle Creator"
          ]}
          introDelay={3}
          handoff
        />
      </div>

      <div id="product" data-webild-section="ProductBestsellerTrack" data-webild-section-id="ProductBestsellerTrack-1" data-section="product" data-scene>
        <ProductBestsellerTrack
          label="/Featured recipes"
          title="Wholesome plates designed for effortless everyday wellness"
          items={[
            {
              name: "Kiwi Chia Bowl",
              price: "10 mins",
              imageSrc: "https://img.b2bpic.net/free-photo/top-view-little-cake-slice-with-apricots-inside-plate-light-background-cake-biscuit-sugar-sweet-bake-dough_140725-22857.jpg",
              imageAlt: "Top view little cake slice with apricots inside plate on the light background cake biscuit sugar sweet bake dough"
            },
            {
              name: "Steamed Greens",
              price: "15 mins",
              imageSrc: "https://img.b2bpic.net/free-photo/organic-broccoli-with-leaves-white-table_114579-76132.jpg",
              imageAlt: "Organic broccoli with leaves on white table."
            },
            {
              name: "Roasted Pumpkin",
              price: "25 mins",
              imageSrc: "https://img.b2bpic.net/free-photo/onions-pumpkin-arrangement_23-2148934789.jpg",
              imageAlt: "pumpkin and onions on table"
            },
            {
              name: "Wild Mushroom Soup",
              price: "20 mins",
              imageSrc: "https://img.b2bpic.net/free-photo/top-view-delicious-mushroom-soup-with-seasonings-dark-desk_140725-75771.jpg",
              imageAlt: "mushroom soup with seasonings"
            },
            {
              name: "Lemon Layer Cake",
              price: "30 mins",
              imageSrc: "https://img.b2bpic.net/free-photo/top-view-delicious-creamy-cake-with-lemon-candies-white-background-biscuit-cream-cake-tea-candy_140725-96369.jpg",
              imageAlt: "creamy cake with lemon slices"
            },
            {
              name: "Berry Harvest Mix",
              price: "5 mins",
              imageSrc: "https://img.b2bpic.net/free-photo/various-healthy-fruits-wooden-table-top_23-2147877136.jpg",
              imageAlt: "assorted healthy fruits on table"
            },
            {
              name: "Green Power Bowl",
              price: "5 mins",
              imageSrc: "https://img.b2bpic.net/free-photo/top-view-sauce-sauce-tomatoes-onion-lemon-oil-bottle-garlic-cream-notebook_140725-73787.jpg",
              imageAlt: "kiwi halves on a plate"
            },
            {
              name: "Roasted Veg Bowl",
              price: "20 mins",
              imageSrc: "https://img.b2bpic.net/free-photo/healthy-food-composition-with-elegant-style_23-2147992932.jpg",
              imageAlt: "bowls of roasted vegetables"
            }
          ]}
          button={{
            text: "Explore recipes",
            href: "#gallery-corner-masks"
          }}
        />
      </div>

      <div id="about" data-webild-section="AboutScatteredPolaroids" data-webild-section-id="AboutScatteredPolaroids-1" data-section="about">
        <AboutScatteredPolaroids
          label="Meet Kathy"
          title="Healthy living made simple and beautiful"
          items={[
            {
              imageSrc: "https://storage.googleapis.com/webild/users/user_3N4K8lzkvjdkxQFZAyYw1vI2Tn8/uploaded-1796654505840-q6b2hpq6.jpg",
              caption: "Simple snack inspiration",
              sticker: "wholesome habits"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/mixed-sliced-fruit_1339-8450.jpg",
              caption: "Everyday vibrant nourishment"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/roasted-sausage-vegetables-pan_140725-1279.jpg",
              caption: "Easy dinner recipes",
              sticker: "made with care"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/top-view-tasty-dessert-cup-appetizing-herbal-tea-bowls-chocolate-cream-colorful-candies-herbs-strawberries-dark-table_140725-111800.jpg",
              caption: "Morning routine rituals"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/top-view-asparagus-with-salad_23-2148622386.jpg",
              caption: "Real food philosophy"
            }
          ]}
        />
      </div>

      <div id="gallery-corner-masks" data-webild-section="GalleryCornerMasks" data-webild-section-id="GalleryCornerMasks-1" data-section="gallery-corner-masks">
        <GalleryCornerMasks
          label="Portfolio"
          title="Plates, clips, and everyday moments"
          ariaLabel="KathyFit&Well food photography and video portfolio"
          items={[
            {
              imageSrc: "https://img.b2bpic.net/free-photo/glass-water-with-vegetable-leaves-white-surface_181624-5545.jpg",
              imageAlt: "glass of water with vegetable leaves on a white surface",
              caption: "Morning Matcha Reel"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/close-up-oatmeal-bowl-with-raspberries-wooden-tray_23-2147916199.jpg",
              imageAlt: "Close-up of oatmeal bowl with raspberries on wooden tray"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/mature-smiling-tattoo-woman-eating-salad-fruits-vegetables-attractive-mature-woman-with-fresh-green-fruit-salad-home-senior-woman-apron-standing-kitchen-counter-relaxing-house_609648-2972.jpg",
              imageAlt: "Mature smiling tattoo woman eating salad fruits and vegetables Attractive mature woman with fresh green fruit salad at home Senior woman apron standing in the kitchen counter relaxing in house",
              caption: "Garden Fresh Shoot"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/happy-young-woman-looking-her-husband-cooking-broccoli-frying-pan_23-2147947707.jpg",
              imageAlt: "Happy young woman looking at her husband cooking broccoli in frying pan"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/vegetarian-buddha-bowl-with-fresh-vegetable-salad-chickpea_1150-42369.jpg",
              imageAlt: "Vegetarian Buddha bowl with fresh vegetable salad and chickpea.",
              caption: "Salad & Grain Art"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/high-angle-woman-learning-make-sushi_23-2151202909.jpg",
              imageAlt: "High angle woman learning to make sushi"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/top-view-broccoli-potatoes-tomatoes-fresh-ripe-brown-desk-grey-floor_140725-13186.jpg",
              imageAlt: "top view broccoli potatoes tomatoes fresh ripe on the brown desk on the grey floor",
              caption: "Market Produce Stills"
            }
          ]}
        />
      </div>

      <div id="services" data-webild-section="FeaturesStackedOffers" data-webild-section-id="FeaturesStackedOffers-1" data-section="services" data-scene>
        <FeaturesStackedOffers
          label="Growth & Services"
          title="Real engagement, thoughtful partnerships"
          items={[
            {
              title: "Video Content",
              description: "High-energy short-form Reels and TikToks highlighting wholesome recipes, healthy living tips, and authentic brand integrations.",
              imageSrc: "https://img.b2bpic.net/free-photo/close-up-jam-with-ingredients-table_23-2147877242.jpg",
              imageAlt: "Close-up of jam with ingredients on table",
              detailSrc: "https://img.b2bpic.net/free-photo/overhead-view-tomatoes-grapes-smoked-sausages-cheese-platter-with-bread-slices_23-2148162068.jpg",
              detailAlt: "An overhead view of tomatoes, grapes, smoked sausages and cheese platter with bread slices",
              cta: {
                text: "Work together",
                href: "#contact-reserve-form"
              }
            },
            {
              title: "Recipe Creation",
              description: "Custom plant-focused and wellness-inspired recipes paired with vibrant, styled food photography ready for brand campaigns.",
              imageSrc: "https://img.b2bpic.net/free-photo/plate-with-salad-toast-bread_23-2148515367.jpg",
              imageAlt: "Plate with salad and toast bread",
              detailSrc: "https://img.b2bpic.net/free-photo/kiwi-slices-marmalade-candies-wooden-plate_114579-32911.jpg",
              detailAlt: "Kiwi slices and marmalade candies on wooden plate. ",
              cta: {
                text: "Get in touch",
                href: "#contact-reserve-form"
              }
            },
            {
              title: "Partnerships",
              description: "Long-term ambassador collaborations, sponsored social posts, and product storytelling reaching over 150K monthly wellness enthusiasts.",
              imageSrc: "https://img.b2bpic.net/free-photo/female-chef-mixing-ingredients-bowl_23-2148491237.jpg",
              imageAlt: "Female chef mixing ingredients in bowl",
              detailSrc: "https://img.b2bpic.net/free-photo/front-view-lemon-cocktails-with-ice-white-table-citrus-drink-juice-cocktail_140725-124830.jpg",
              detailAlt: "Front view lemon cocktails with ice on white table citrus drink juice cocktail",
              cta: {
                text: "Partner with me",
                href: "#contact-reserve-form"
              }
            }
          ]}
        />
      </div>

      <div id="pricing-workshop-tickets" data-webild-section="PricingWorkshopTickets" data-webild-section-id="PricingWorkshopTickets-1" data-section="pricing-workshop-tickets">
        <PricingWorkshopTickets
          label="Live Classes"
          title="Interactive Wellness Workshops"
          description="Join live virtual cooking sessions and content creation masterclasses hosted by Kathy."
          featuredTag="Popular Class"
          items={[
            {
              label: "Virtual Session",
              name: "Simple Meal Prep Class",
              price: "$45",
              period: "per ticket",
              features: [
                "90-min live cook-along",
                "Downloadable recipe card",
                "Q&A session with Kathy"
              ],
              cta: {
                text: "Reserve spot",
                href: "#contact-reserve-form"
              }
            },
            {
              label: "Group Workshop",
              name: "Wholesome Food Styling",
              price: "$75",
              period: "per ticket",
              features: [
                "2-hour interactive video",
                "Plating and lighting guide",
                "Direct photo feedback"
              ],
              cta: {
                text: "Reserve spot",
                href: "#contact-reserve-form"
              },
              featured: true
            },
            {
              label: "Brand Masterclass",
              name: "Creator Strategy Class",
              price: "$120",
              period: "per seat",
              features: [
                "Short video workflow",
                "Recipe development guide",
                "Partnership strategy"
              ],
              cta: {
                text: "Reserve spot",
                href: "#contact-reserve-form"
              }
            }
          ]}
        />
      </div>

      <div id="contact-reserve-form" data-webild-section="ContactReserveForm" data-webild-section-id="ContactReserveForm-1" data-section="contact-reserve-form">
        <ContactReserveForm
          label="Contact Kathy"
          title="Let's create together"
          description="Have a campaign or recipe project in mind? Send a message or request my full media kit."
          submitText="Send message"
          successText="Thanks! I will get back to you shortly."
          sendingText="Sending..."
          errorText="Not sent, please try again"
          details={[
            "hello@kathyfitandwell.com",
            "Los Angeles, CA",
            "Mon - Fri: 9:00 - 17:00"
          ]}
          imageAlt="Fresh fruits and wholesome smoothie ingredients"
          stickerText="let's collaborate"
          labels={{
            name: "Your Name",
            email: "Email Address",
            date: "Estimated Date",
            guests: "Brand or Company",
            note: "Project Details"
          }}
        />
      </div>
    </>
  );
}
