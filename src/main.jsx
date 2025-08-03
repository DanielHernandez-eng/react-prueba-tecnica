//importamos createRoot
import { createRoot } from "react-dom/client";
import { App } from "./App.jsx";
//definimos la función createRoot pasándole el elemento del dom donde vamos a renderizar nuestra app o en este caso el h1.

createRoot(document.getElementById("app")).render(<App />);
