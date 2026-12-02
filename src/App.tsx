import { Home } from "./pages/Home";
import { System } from "./pages/System";

export const pageFor = (path: string) => (path.startsWith("/system") ? <System /> : <Home />);
