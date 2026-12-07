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
          copyright="© 2026 KathyFit&Well. All rights reserved."
          credit="Designed for KathyFit&Well"
          ariaLabel="Footer"
        />
      </footer>
    </div>
  );
}
