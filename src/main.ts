import "./styles/app.css";
import { mountWorkbench } from "./features/tools/workbench";

const app = document.querySelector<HTMLDivElement>("#app");

if (!app) {
  throw new Error("Missing #app root element");
}

mountWorkbench(app);
