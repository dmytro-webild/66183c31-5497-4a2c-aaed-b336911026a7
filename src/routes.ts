export interface Route {
  path: string;
  label: string;
  pageFile: string;
}

export const routes: Route[] = [
  { path: '/', label: 'Home', pageFile: 'HomePage' },
  { path: '/about', label: 'About Me', pageFile: 'AboutPage' },
  { path: '/recipes', label: 'Recipe Portfolio', pageFile: 'RecipesPage' },
  { path: '/media', label: 'Brand Content & Media', pageFile: 'MediaPage' },
  { path: '/services', label: 'Services', pageFile: 'ServicesPage' },
  { path: '/brands', label: 'Brands I\'ve Worked With', pageFile: 'BrandsPage' },
  { path: '/audience', label: 'Audience & Reach', pageFile: 'AudiencePage' },
  { path: '/contact', label: 'Thank You / Contact', pageFile: 'ContactPage' },
];
