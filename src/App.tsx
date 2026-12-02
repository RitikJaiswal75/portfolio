import { Home } from "./pages/Home";
import { System } from "./pages/System";

// The design system page is dev only; the DEV check keeps it out of the production bundle.
export const pageFor = (path: string) => (import.meta.env.DEV && path.startsWith("/system") ? <System /> : <Home />);
