import { createRoot } from "react-dom/client";
import "@/styles/globals.css";
import DemoOne from "./demo";

const root = document.getElementById("root");
if (root) createRoot(root).render(<DemoOne />);
