import { Outlet } from "react-router-dom";
import NavbarSlashLinks from "@/components/navbars/NavbarSlashLinks";
import FooterWordmarkMarquee from "@/components/sections/footer/FooterWordmarkMarquee";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="pill" data-card="default" data-pattern="stripes">
      <header data-webild-section="Header">
        <NavbarSlashLinks
          brand="KathyFit&Well"
          navItems={[
            { name: "Home", href: "/" },
            { name: "About Me", href: "/#about" },
            { name: "Recipe Portfolio", href: "/#recipes" },
            { name: "Brand Content & Media", href: "/#media" },
            { name: "Services", href: "/#services" },
            { name: "Brands", href: "/#brands" },
            { name: "Audience & Reach", href: "/#audience" },
            { name: "Contact", href: "/#contact" }
          ]}
          primaryButton={{
            text: "Work With Kathy",
            href: "/#contact"
          }}
          introDelay={0.2}
        />
      </header>
      <main className="flex-grow pt-16" data-button="pill" data-card="default" data-pattern="stripes">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" data-section="footer">
        <FooterWordmarkMarquee
          wordmark="KathyFit&Well"
          stickerText="food content creator"
          newsletterTitle="Subscribe for Recipe Updates & Media Kit"
          emailLabel="Business email"
          emailPlaceholder="kathyfitandwell@gmail.com"
          submitText="Subscribe"
          imageSrc="https://storage.googleapis.com/webild/users/user_3N4K8lzkvjdkxQFZAyYw1vI2Tn8/uploaded-1796668430210-odzekl1o.jpg"
          imageAlt="Front view nutritious orange smoothie arrangement"
          caption="/ Food Content Creator & Recipe Developer"
          columns={[
            {
              title: "Location",
              items: [
                {
                  label: "Los Angeles, CA"
                }
              ]
            },
            {
              title: "Direct Contact",
              items: [
                {
                  label: "kathyfitandwell@gmail.com",
                  href: "mailto:kathyfitandwell@gmail.com"
                },
                {
                  label: "@kathyfitandwell",
                  href: "https://instagram.com/kathyfitandwell"
                }
              ]
            },
            {
              title: "Socials",
              items: [
                {
                  label: "Instagram",
                  href: "https://instagram.com/kathyfitandwell"
                },
                {
                  label: "TikTok",
                  href: "https://tiktok.com"
                },
                {
                  label: "Pinterest",
                  href: "https://pinterest.com"
                },
                {
                  label: "YouTube",
                  href: "https://youtube.com"
                }
              ]
            },
            {
              title: "Navigation",
              items: [
                {
                  label: "Home",
                  href: "/"
                },
                {
                  label: "About Me",
                  href: "/#about"
                },
                {
                  label: "Recipe Portfolio",
                  href: "/#recipes"
                },
                {
                  label: "Brand Content & Media",
                  href: "/#media"
                },
                {
                  label: "Services",
                  href: "/#services"
                },
                {
                  label: "Brands I've Worked With",
                  href: "/#brands"
                },
                {
                  label: "Audience & Reach",
                  href: "/#audience"
                },
                {
                  label: "Thank You / Contact",
                  href: "/#contact"
                }
              ]
            }
          ]}
          copyright="© 2026 KathyFit&Well. All rights reserved."
          credit="Designed for KathyFit&Well"
          successText="Welcome to KathyFit&Well updates!"
          sendingText="Subscribing..."
          errorText="Could not subscribe, please try again"
          ariaLabel="Footer"
        />
      </footer>
    </div>
  );
}
