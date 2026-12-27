import { hydrateRoot, createRoot } from "react-dom/client";
import App from "./App";
import "./style.css";
const root = document.getElementById("root")!;
if (root.firstElementChild)
  hydrateRoot(
    root,
    <App study={location.pathname.startsWith("/visionscreen")} />,
  );
else
  createRoot(root).render(
    <App study={location.pathname.startsWith("/visionscreen")} />,
  );
