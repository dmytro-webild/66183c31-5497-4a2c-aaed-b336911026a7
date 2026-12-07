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
            {
              name: "About Kathy",
              href: "#about"
            },
            {
              name: "Recipe Portfolio",
              href: "#product"
            },
            {
              name: "Brand Content",
              href: "#gallery-corner-masks"
            },
            {
              name: "Creator Services",
              href: "#services"
            },
            {
              name: "Collaboration Packages",
              href: "#pricing-workshop-tickets"
            }
          ]}
          primaryButton={{
            text: "Partner With Me",
            href: "#contact-reserve-form"
          }}
          introDelay={3}
        />
      </header>
      <main className="flex-grow" data-button="pill" data-card="default" data-pattern="stripes">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" data-section="footer">
        <FooterWordmarkMarquee
          wordmark="KathyFit&Well"
          stickerText="food content creator"
          newsletterTitle="Subscribe for Recipe & Creator Updates"
          emailLabel="Email address"
          emailPlaceholder="hello@kathyfitandwell.com"
          submitText="Subscribe"
          imageSrc="https://img.b2bpic.net/free-photo/carrot-juice-glass-with-citrus-by-cutting-board-stylish-kitchen-vitamin-mood_169016-69391.jpg"
          imageAlt="Carrot juice glass with citrus by cutting board in stylish kitchen vitamin mood"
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
              title: "Hours",
              items: [
                {
                  label: "Mon - Fri: 9:00 - 17:00 PST"
                }
              ]
            },
            {
              title: "Contact",
              items: [
                {
                  label: "hello@kathyfitandwell.com",
                  href: "mailto:hello@kathyfitandwell.com"
                }
              ]
            },
            {
              title: "Socials",
              items: [
                {
                  label: "Instagram",
                  href: "https://instagram.com"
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
              title: "Explore",
              items: [
                {
                  label: "Home",
                  href: "#hero"
                },
                {
                  label: "About",
                  href: "#about"
                },
                {
                  label: "Portfolio",
                  href: "#product"
                },
                {
                  label: "Media",
                  href: "#gallery-corner-masks"
                },
                {
                  label: "Services",
                  href: "#services"
                },
                {
                  label: "Packages",
                  href: "#pricing-workshop-tickets"
                },
                {
                  label: "Contact",
                  href: "#contact-reserve-form"
                }
              ]
            }
          ]}
          copyright="© 2026 KathyFit&Well. All rights reserved."
          credit="Designed for KathyFit&Well"
          successText="You are on the list! Welcome to KathyFit&Well updates."
          sendingText="Sending..."
          errorText="Not sent, please try again"
          ariaLabel="Footer"
        />
      </footer>
    </div>
  );
}
