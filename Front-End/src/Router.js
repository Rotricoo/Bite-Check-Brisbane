import { BrowserRouter, HashRouter } from "react-router-dom";
import { isDemo } from "./demoMode.js";

export default isDemo ? HashRouter : BrowserRouter;
