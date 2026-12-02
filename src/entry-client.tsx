import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import { pageFor } from "./App";
import "./styles";

const root = document.getElementById("root")!;
const app = <StrictMode>{pageFor(location.pathname)}</StrictMode>;
if (root.firstElementChild) hydrateRoot(root, app);
else createRoot(root).render(app);

// Old single-section URLs now point at anchors on the home page.
const legacy: Record<string, string> = { "/about": "about", "/experience": "experience", "/recognitions": "recognition" };
const anchor = legacy[location.pathname.replace(/\/$/, "")];
if (anchor) requestAnimationFrame(() => document.getElementById(anchor)?.scrollIntoView());
